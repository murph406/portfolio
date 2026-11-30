// Strict line-based parser for the resume Markdown. It only reads structure;
// lengths, counts and date formats are checked by the schema
import type { Resume } from './schema.ts'

type ParsedResume = Omit<Resume, 'header'> & {
  header: Pick<Resume['header'], 'name' | 'location' | 'website'>
}

const SECTIONS = ['SUMMARY', 'TECHNICAL SKILLS', 'EXPERIENCE', 'PROJECTS', 'VOLUNTEER', 'EDUCATION']

interface Line {
  number: number
  text: string
}

const fail = (line: Line, expected: string): never => {
  throw new Error(`line ${line.number}: expected ${expected}\n  ${line.text}`)
}

const match = (line: Line, pattern: RegExp, expected: string): string[] =>
  pattern.exec(line.text)?.slice(1) ?? fail(line, expected)

const columns = (line: Line, value: string, count: number, expected: string): string[] => {
  const parts = value.split('|').map((part) => part.trim())
  return parts.length === count ? parts : fail(line, expected)
}

const dateRange = (line: Line, value: string) => {
  const [startDate, endDate] = match({ ...line, text: value }, /^(.+?)\s+–\s+(.+)$/, 'dates as "start – end"')
  return { startDate, endDate }
}

// Splits on commas that are not inside parentheses
const splitItems = (value: string): string[] =>
  value.split(/,(?![^()]*\))/).map((item) => item.trim())

const parseEntries = (lines: Line[], pattern: string) => {
  const entries: { first: string, second: string, startDate: string, endDate: string, bullets: { text: string }[] }[] = []

  for (const line of lines) {
    if (line.text.startsWith('- ')) {
      const entry = entries.at(-1) ?? fail(line, `a "### ${pattern}" heading before the first bullet`)
      entry.bullets.push({ text: line.text.slice(2).trim() })
      continue
    }

    const expected = `"### ${pattern}" or "- bullet"`
    const [heading] = match(line, /^###\s+(.+)$/, expected)
    const [first, second, dates] = columns(line, heading, 3, expected)
    entries.push({ first, second, ...dateRange(line, dates), bullets: [] })
  }

  return entries
}

export const parseResume = (markdown: string): ParsedResume => {
  const lines = markdown
    .split(/\r?\n/)
    .map((text, index) => ({ number: index + 1, text: text.trimEnd() }))
    .filter((line) => line.text !== '')

  const indented = lines.find((line) => /^\s/.test(line.text))
  if (indented) fail(indented, 'no indentation (nested lists are not supported)')

  const [nameLine, contactLine, ...body] = lines
  if (!nameLine || !contactLine) throw new Error('the file needs a "# name" line and a contact line')

  const [name] = match(nameLine, /^#\s+(.+)$/, '"# name"')
  const [location, website] = columns(contactLine, contactLine.text, 2, '"location | website"')

  const sections: Line[][] = []
  for (const line of body) {
    if (line.text.startsWith('## ')) {
      const expected = SECTIONS[sections.length]
      if (line.text.slice(3).trim() !== expected) fail(line, expected ? `"## ${expected}"` : 'no further sections')
      sections.push([])
      continue
    }

    const section = sections.at(-1) ?? fail(line, `"## ${SECTIONS[0]}"`)
    section.push(line)
  }

  if (sections.length < SECTIONS.length) throw new Error(`missing section "## ${SECTIONS[sections.length]}"`)
  const [summary, skills, experience, projects, volunteer, education] = sections

  if (summary.length > 1) fail(summary[1], 'the summary as a single paragraph')

  return {
    header: { name, location, website },
    summary: summary[0]?.text ?? '',

    skills: skills.map((line) => {
      const [label, items] = match(line, /^\*\*(.+?):\*\*\s+(.+)$/, '"**Label:** item, item"')
      return { label, items: splitItems(items) }
    }),

    experience: parseEntries(experience, 'title | company | start – end')
      .map(({ first, second, ...rest }) => ({ title: first, company: second, ...rest })),

    projects: parseEntries(projects, 'name | descriptor | start – end')
      .map(({ first, second, ...rest }) => ({ name: first, descriptor: second, ...rest })),

    volunteer: volunteer.map((line) => {
      const [organization, role, description] = match(
        line,
        /^\*\*(.+?)\*\*\s*\|\s*(.+?)\s+—\s+(.+)$/,
        '"**Organization** | Role — description"'
      )
      return { organization, role, description }
    }),

    education: education.map((line) => {
      const expected = '"**School** | degree | start – end"'
      const [school, rest] = match(line, /^\*\*(.+?)\*\*\s*\|(.+)$/, expected)
      const [degree, dates] = columns(line, rest, 2, expected)
      return { school, degree, ...dateRange(line, dates) }
    })
  }
}
