// The Zod form of the shape and length limits in ../SCHEMA.md
import { z } from 'zod'

const MAX_SUMMARY = 700
const MAX_BULLET = 240
const MAX_SKILL_LINE = 130

// Values are written into the document as they are, so leftover Markdown would show up on the page
const MARKDOWN = /^(#{1,6}|[-+*>])\s|\*[^*]+\*|\*\*|`|\[[^\]]*\]\([^)]*\)/

const balancedParentheses = (value: string) => {
  let rest = value
  while (/\([^()]*\)/.test(rest)) rest = rest.replace(/\([^()]*\)/, '')
  return !/[()]/.test(rest)
}

const text = z.string().trim().min(1).refine((value) => !MARKDOWN.test(value), 'contains Markdown formatting')
const website = text.regex(/^([a-z0-9-]+\.)+[a-z]{2,}$/i, 'expected a host name such as "www.example.com"')
const label = text.refine((value) => !value.endsWith(':'), 'has an extra colon')
const item = text.refine(balancedParentheses, 'has an unmatched parenthesis')
const startDate = z.string().regex(
  /^((Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) )?\d{4}$/,
  'expected "YYYY" or "Mon YYYY"'
)
const endDate = z.union([startDate, z.literal('Present')], { error: 'expected "YYYY", "Mon YYYY" or "Present"' })

const bullet = z.strictObject({
  text: text.max(MAX_BULLET).endsWith('.'),
  sourceId: text.optional()
})
const bullets = z.array(bullet).min(2).max(5)

const skill = z.strictObject({ label, items: z.array(item).min(1) }).refine(
  ({ label, items }) => `${label}:  ${items.join(', ')}`.length <= MAX_SKILL_LINE,
  `skill line is over ${MAX_SKILL_LINE} characters`
)

export const contactSchema = z.strictObject({
  email: z.email(),
  phone: text.optional()
})

export const resumeSchema = z.strictObject({
  header: z.strictObject({
    name: text,
    location: text,
    phone: text.optional(),
    email: z.email(),
    website
  }),
  summary: text.max(MAX_SUMMARY),
  skills: z.array(skill).length(4),
  experience: z.array(z.strictObject({ title: text, company: text, startDate, endDate, bullets })).min(2).max(3),
  projects: z.array(z.strictObject({ name: text, descriptor: text, startDate, endDate, bullets })).length(2),
  volunteer: z.array(z.strictObject({ organization: text, role: text, description: text })).length(1),
  education: z.array(z.strictObject({ school: text, degree: text, startDate, endDate })).length(1)
})

export type Resume = z.infer<typeof resumeSchema>
