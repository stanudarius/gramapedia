import path from 'node:path';
import { parseArgs } from 'node:util';
import matter from 'gray-matter';
import { liveDir, readCards } from './dilemma-data.mjs';
import { isIsoDate, localDate, reportsDir, runCli, writeAtomic, writeIfChanged } from './cli-utils.mjs';

// High-frequency syllabus topics for Evaluarea Națională (clasa a VIII-a) & Bacalaureat (clasa a XII-a)
const EXAM_TOPIC_RULES = [
  {
    topic: "Acordul predicatului cu subiectul",
    slugs: ["subiect-predicat", "dilema-el-si-ea", "dilema-fiecare-inculpati", "dilema-director-impreuna", "dilema-eu-si-colegul", "dilema-tu-si-martorul", "dilema-niciunul-martori", "dilema-presedinte-complet"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "CRITICĂ"
  },
  {
    topic: "Pronumele relativ «care» cu funcția de complement direct (anticipat de «pe»)",
    slugs: ["pe-care"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "CRITICĂ"
  },
  {
    topic: "Acordul pronumelui și adjectivului pronominal relativ-interogativ în genitiv («al/a/ai/ale cărui/cărei/căror»)",
    slugs: ["al-carui", "dilema-a-carei-activitate", "dilema-a-carei-masina", "dilema-a-caror-vina", "dilema-ai-carui-colegi", "dilema-al-carei-sot", "dilema-al-carui-avocat", "dilema-ale-carui-declaratii"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "CRITICĂ"
  },
  {
    topic: "Adjectivul pronominal de întărire («însumi/însăți/înșiși/însele»)",
    slugs: ["dilema-judecatorul-insusi"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "ÎNALTĂ"
  },
  {
    topic: "Ortografia formelor verbale (desinențe «-i», «-ii», «-iii», «așază», «voiam», «creează»)",
    slugs: ["sa-fii", "creeaza", "apropii-sau-apropi"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "CRITICĂ"
  },
  {
    topic: "Confuzii paronimice și sensul cuvintelor",
    slugs: ["dilema-iminent", "dilema-emigranti", "dilema-familial", "dilema-adoptata"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "ÎNALTĂ"
  },
  {
    topic: "Pleonasmul",
    slugs: ["pleonasm-coborat", "dilema-repetat-din-nou", "dilema-monopol-exclusiv", "dilema-iesit-afara", "dilema-colaborare-eficienta"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "ÎNALTĂ"
  },
  {
    topic: "Regimul prepozițiilor («datorită» vs «din cauza», «conform», «contrar»)",
    slugs: ["dilema-datorita-pregatirii", "dilema-din-cauza-accident", "dilema-conform-legii", "dilema-contrar-asteptarilor", "dilema-potrivit-probelor"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "MEDIE"
  },
  {
    topic: "Punctuația și folosirea virgulei (coordonare adversativă, vocativ)",
    slugs: ["virgula-dar", "vocativ", "dilema-ci-nu-dar", "dilema-ci-nu-procuror"],
    exams: ["Evaluarea Națională", "Bacalaureat"],
    priority: "ÎNALTĂ"
  },
  {
    topic: "Scrierea cuvintelor compuse / locuțiunilor («niciun», «într-adevăr», «decat/doar»)",
    slugs: ["niciun", "intr-adevar", "decat-doar", "maximum", "serviciu"],
    exams: ["Evaluarea Națională"],
    priority: "CRITICĂ"
  }
];

export function runExamSeasonReview() {
  const { values } = parseArgs({ options: {
    help: { type: 'boolean' }, 'exam-date': { type: 'string' }, 'tag-cards': { type: 'boolean' },
  } });
  if (values.help) return console.log('npm run exam:review -- [--exam-date YYYY-MM-DD] [--tag-cards]');
  const examDate = values['exam-date'];
  if (examDate !== undefined && !isIsoDate(examDate)) throw new Error('Data examenului trebuie să aibă formatul YYYY-MM-DD.');
  const today = localDate('Europe/Bucharest');
  const cards = readCards(liveDir);
  const cardById = new Map(cards.map(card => [card.id, card]));
  const tagsById = new Map();
  const examTags = { 'Evaluarea Națională': 'evaluare-nationala', Bacalaureat: 'bacalaureat' };
  const lines = ['# Acoperirea temelor de examen', '', `Data auditului: ${today}`, ''];
  if (examDate) {
    const days = (Date.parse(examDate) - Date.parse(today)) / 86400000;
    lines.push(`Data furnizată: ${examDate}. ${days >= 0 ? `Zile rămase: ${days}.` : `Zile de la examen: ${-days}.`}`, '');
  }
  for (const group of EXAM_TOPIC_RULES) {
    const matches = group.slugs.flatMap(id => cardById.has(id) ? [cardById.get(id)] : []);
    lines.push(`## ${group.topic}`, '', `Prioritate: ${group.priority}. Examene: ${group.exams.join(', ')}.`, '');
    if (!matches.length) lines.push('Nicio dilemă asociată.');
    for (const card of matches) {
      lines.push(`- ${card.id}: ${card.data.question_title || card.data.prompt}`);
      const tags = tagsById.get(card.id) ?? new Set(Array.isArray(card.data.tags) ? card.data.tags : []);
      group.exams.forEach(exam => tags.add(examTags[exam]));
      tagsById.set(card.id, tags);
    }
    lines.push('');
  }
  const reportFile = path.join(reportsDir, 'exam-season-review.md');
  writeAtomic(reportFile, lines.join('\n'));
  console.log(`Raport: ${path.relative(process.cwd(), reportFile)} · ${tagsById.size} din ${cards.length} dileme.`);
  if (values['tag-cards']) {
    let updated = 0;
    for (const [id, tags] of tagsById) {
      const { data, content, filePath } = cardById.get(id);
      const nextTags = [...tags];
      if (JSON.stringify(data.tags) !== JSON.stringify(nextTags) && writeIfChanged(filePath, matter.stringify(content, { ...data, tags: nextTags }))) updated++;
    }
    console.log(`Dileme etichetate: ${updated}.`);
  }
}

runCli(import.meta.url, runExamSeasonReview);
