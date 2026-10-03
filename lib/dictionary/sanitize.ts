const ALLOWED_TAGS = new Set([
  "A", "ABBR", "B", "BLOCKQUOTE", "BR", "CODE", "DIV", "EM",
  "I", "LI", "OL", "P", "S", "SMALL", "SPAN", "STRONG", "SUB", "SUP", "U", "UL",
]);

const DROP_CONTENT = new Set([
  "SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "FORM", "INPUT", "BUTTON", "TEMPLATE",
]);

function cleanElements(parent: ParentNode) {
  for (const element of Array.from(parent.children)) {
    if (element.namespaceURI !== "http://www.w3.org/1999/xhtml" || DROP_CONTENT.has(element.tagName)) {
      element.remove();
      continue;
    }

    cleanElements(element);
    if (!ALLOWED_TAGS.has(element.tagName)) {
      element.replaceWith(...element.childNodes);
      continue;
    }

    const href = element.tagName === "A" ? element.getAttribute("href") : null;
    const target = element.getAttribute("target");
    const tooltip = element.tagName === "ABBR" ? element.getAttribute("data-bs-content") : null;
    for (const name of element.getAttributeNames()) {
      if (name !== "class" && name !== "title") element.removeAttribute(name);
    }
    if (tooltip) element.setAttribute("title", tooltip);
    if (href) {
      try {
        const url = new URL(href, "https://dexonline.ro/");
        if (url.protocol === "https:" || url.protocol === "http:") {
          element.setAttribute("href", url.href);
          if (target === "_blank") {
            element.setAttribute("target", target);
            element.setAttribute("rel", "noopener noreferrer");
          }
        }
      } catch {
        // Keep the link text when the dictionary supplies an invalid URL.
      }
    }
  }
}

export function sanitizeDictionaryHtml(rawHtml: string): string {
  if (!rawHtml) return "";
  if (typeof document === "undefined") {
    return rawHtml.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }
  const template = document.createElement("template");
  template.innerHTML = rawHtml;
  cleanElements(template.content);
  return template.innerHTML;
}
