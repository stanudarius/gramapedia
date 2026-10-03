import { Fragment, type ReactNode } from "react";
import { AlertTriangle, Info } from "lucide-react";
import { Lexer, type MarkedToken, type Token, type Tokens } from "marked";
import { countLabel, stripDiacritics, stripMarkdown, toSentenceCase } from "@/lib/text";

type KnowledgeContentProps = {
  content: string;
};

type LessonHeading = Tokens.Heading & { anchor?: string };

const headingTags = ["h2", "h3", "h4", "h5", "h6"] as const;

function renderText(text: string): ReactNode {
  if (!text.includes("!!")) return text;
  return text.split(/(!![^!]+!!)/g).map((part, index) =>
    part.startsWith("!!") && part.endsWith("!!")
      ? <span className="knowledge-highlight" key={index}>{part.slice(2, -2)}</span>
      : part.replace(/!!/g, "")
  );
}

function KnowledgeAlert({ warning, children }: { warning: boolean; children: ReactNode }) {
  const Icon = warning ? AlertTriangle : Info;
  return (
    <div className={`knowledge-alert knowledge-alert--${warning ? "warning" : "info"}`}>
      <div className="knowledge-alert__icon"><Icon size={18} aria-hidden="true" /></div>
      <div className="knowledge-alert__content">{children}</div>
    </div>
  );
}

function renderTokens(tokens: Token[], headingOffset: number, wrapText = false): ReactNode {
  const render = (children: Token[]) => renderTokens(children, headingOffset);

  return (tokens as MarkedToken[]).map((token, index) => {
    switch (token.type) {
      case "heading": {
        const Heading = headingTags[Math.min(Math.max(token.depth + headingOffset, 0), headingTags.length - 1)];
        return <Heading id={(token as LessonHeading).anchor} key={index}>{render(token.tokens)}</Heading>;
      }
      case "paragraph": {
        const note = token.text.match(/^(!!(?:OBS|DAR)?!!\s*|Observa[tț]ie:\s*|Dar:\s*)/i);
        if (note) {
          return (
            <KnowledgeAlert key={index} warning={/dar/i.test(note[0])}>
              {render(Lexer.lexInline(token.text.slice(note[0].length)))}
            </KnowledgeAlert>
          );
        }
        return <p key={index}>{render(token.tokens)}</p>;
      }
      case "list": {
        const items = token.items.map((item, itemIndex) => (
          <li key={itemIndex}>{renderTokens(item.tokens, headingOffset, token.loose)}</li>
        ));
        return token.ordered
          ? <ol key={index} start={token.start === 1 ? undefined : Number(token.start)}>{items}</ol>
          : <ul key={index}>{items}</ul>;
      }
      case "table":
        return (
          <div className="knowledge-table-wrap" key={index} role="region" aria-label={`Tabel: ${token.header.map((cell) => stripMarkdown(cell.text)).join(", ")}`} tabIndex={0}>
            <table>
              <thead>
                <tr>{token.header.map((cell, cellIndex) => <th scope="col" key={cellIndex}>{render(cell.tokens)}</th>)}</tr>
              </thead>
              <tbody>
                {token.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{render(cell.tokens)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "blockquote": {
        const marker = token.text.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\][ \t]*\n?/i);
        const warning = Boolean(marker && /warning|important|caution/i.test(marker[1]));
        const children = marker ? Lexer.lex(token.text.slice(marker[0].length).trimStart()) : token.tokens;
        return <KnowledgeAlert key={index} warning={warning}>{render(children)}</KnowledgeAlert>;
      }
      case "strong":
        return <strong key={index}>{render(token.tokens)}</strong>;
      case "em":
        return <em key={index}>{render(token.tokens)}</em>;
      case "del":
        return <del key={index}>{render(token.tokens)}</del>;
      case "link":
        return /^(https?:\/\/|\/(?!\/|\\)|#)/i.test(token.href)
          ? <a key={index} href={token.href}>{render(token.tokens)}</a>
          : <Fragment key={index}>{render(token.tokens)}</Fragment>;
      case "codespan":
        return <code className="knowledge-code" key={index}>{token.text}</code>;
      case "code":
        return <pre key={index}><code>{token.text}</code></pre>;
      case "br":
        return <br key={index} />;
      case "hr":
        return <hr key={index} />;
      case "text": {
        const children = token.tokens ? render(token.tokens) : renderText(token.text);
        return wrapText ? <p key={index}>{children}</p> : <Fragment key={index}>{children}</Fragment>;
      }
      case "space":
      case "def":
      case "checkbox":
        return null;
      default:
        return <Fragment key={index}>{token.raw}</Fragment>;
    }
  });
}

function parseProse(content: string) {
  const tokens = Lexer.lex(content
    .replace(/\$*\\?(?:r?ightarrow)\$*/gi, "→")
    .replace(/\$*\\?(?:l?eftarrow)\$*/gi, "←"));
  const headings = tokens.filter((token): token is LessonHeading => token.type === "heading");
  const minDepth = headings.reduce((depth, heading) => Math.min(depth, heading.depth), 6);
  // Never skip a level on the way down, e.g. a lesson that opens with a fourth-level heading.
  let previousDepth = minDepth - 1;
  for (const heading of headings) {
    heading.depth = Math.min(heading.depth, previousDepth + 1);
    previousDepth = heading.depth;
  }
  return { tokens, headings, minDepth };
}

export function KnowledgeProse({ content }: KnowledgeContentProps) {
  const { tokens, minDepth } = parseProse(content);
  return <div className="knowledge-prose">{renderTokens(tokens, 1 - minDepth)}</div>;
}

const LONG_LESSON_CHARACTERS = 4000;
const MIN_CONTENTS_ENTRIES = 4;

/** Main sections, plus their subsections when there are too few to be useful on their own. */
function getContents(headings: LessonHeading[], minDepth: number) {
  const main = headings.filter((heading) => heading.depth === minDepth);
  return main.length >= MIN_CONTENTS_ENTRIES ? main : headings.filter((heading) => heading.depth <= minDepth + 1);
}

const headingLabel = (heading: LessonHeading) =>
  toSentenceCase(heading.text.replace(/!!|[*`]/g, "").replace(/:\s*$/, "").trim());

/** A lesson: headings can be linked to, and long lessons start with a table of contents. */
export function KnowledgeContent({ content }: KnowledgeContentProps) {
  const { tokens, headings, minDepth } = parseProse(content);
  const used = new Set(["continut"]);
  for (const heading of headings) {
    const slug = stripDiacritics(headingLabel(heading)).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "sectiune";
    let anchor = slug;
    for (let copy = 2; used.has(anchor); copy++) anchor = `${slug}-${copy}`;
    used.add(anchor);
    heading.anchor = anchor;
  }
  const contents = content.length >= LONG_LESSON_CHARACTERS ? getContents(headings, minDepth) : [];

  return (
    <div className="knowledge-content">
      {contents.length >= MIN_CONTENTS_ENTRIES ? (
        <details className="knowledge-toc">
          <summary>Cuprins <span>{countLabel(contents.length, "secțiune", "secțiuni")}</span></summary>
          <nav aria-label="Cuprinsul lecției">
            <ul>
              {contents.map((heading) => (
                <li className={heading.depth > minDepth ? "is-nested" : undefined} key={heading.anchor}>
                  <a href={`#${heading.anchor}`}>{headingLabel(heading)}</a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      ) : null}
      <div className="knowledge-prose">{renderTokens(tokens, -minDepth)}</div>
    </div>
  );
}
