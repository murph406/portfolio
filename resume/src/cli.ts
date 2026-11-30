// Usage: npm run resume:build [path/to/resume.md]
import { readFile } from 'node:fs/promises'
import path from 'node:path'

import { z } from 'zod'

import { parseResume } from './parse.ts'
import { contactSchema, resumeSchema } from './schema.ts'

const resumeDir = path.resolve(import.meta.dirname, '..')
const contactPath = path.join(resumeDir, 'private', 'contact.json')

// npm runs scripts from resume/. Through the root resume:build script, a relative path argument is from the repo root
const inputPath = process.argv[2]
  ? path.resolve(process.env.INIT_CWD ?? process.cwd(), process.argv[2])
  : path.join(resumeDir, 'gold-resume.md')

const check = <T>(schema: z.ZodType<T>, value: unknown, file: string): T => {
  const result = schema.safeParse(value)
  if (result.success) return result.data
  throw new Error(`${file} is invalid\n${z.prettifyError(result.error)}`)
}

const readContact = async () => {
  const json = await readFile(contactPath, 'utf8')
  let value: unknown
  try {
    value = JSON.parse(json)
  } catch {
    // The parser's own message can quote the file, which holds personal data
    throw new Error(`${contactPath} is not valid JSON`)
  }
  return check(contactSchema, value, contactPath)
}

const main = async () => {
  const parsed = parseResume(await readFile(inputPath, 'utf8'))
  const contact = await readContact()
  const resume = check(resumeSchema, { ...parsed, header: { ...parsed.header, ...contact } }, inputPath)

  const bulletCount = [...resume.experience, ...resume.projects].flatMap((entry) => entry.bullets).length
  console.log(
    `Valid: ${resume.skills.length} skill groups, ${resume.experience.length} experience, ` +
    `${resume.projects.length} projects, ${bulletCount} bullets, ${resume.volunteer.length} volunteer, ` +
    `${resume.education.length} education`
  )
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
