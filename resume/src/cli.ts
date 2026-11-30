// Usage: npm run resume:build [path/to/resume.yaml]
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { parse } from 'yaml'
import { z } from 'zod'

import { renderDocx } from './render.ts'
import { resumeSchema } from './schema.ts'

const resumeDir = path.resolve(import.meta.dirname, '..')
const outputDir = path.resolve(resumeDir, '..', 'web', 'public')
const resumeFileName = 'resume.yaml'

// npm runs scripts from resume/. Through the root resume:build script, a relative path argument is from the repo root
const inputPath = process.argv[2]
  ? path.resolve(process.env.INIT_CWD ?? process.cwd(), process.argv[2])
  : path.join(resumeDir, resumeFileName)

const check = <T>(schema: z.ZodType<T>, value: unknown, file: string): T => {
  const result = schema.safeParse(value)
  if (result.success) return result.data
  throw new Error(`${file} is invalid\n${z.prettifyError(result.error)}`)
}

const main = async () => {
  // The failsafe schema reads every value as a string, so a year such as 2023 doesn't become a number
  const data: unknown = parse(await readFile(inputPath, 'utf8'), { schema: 'failsafe' })
  const resume = check(resumeSchema, data, inputPath)

  await mkdir(outputDir, { recursive: true })
  const docxPath = path.join(outputDir, 'resume.docx')
  await writeFile(docxPath, await renderDocx(resume))
  console.log(`Wrote ${docxPath}`)
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
