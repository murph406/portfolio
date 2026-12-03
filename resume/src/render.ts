// Builds the .docx from the format rules in ../SCHEMA.md.
// Units: font sizes are half-points; spacing, indents and page sizes are twips (1440 per inch)
import { AlignmentType, BorderStyle, Document, LevelFormat, Packer, Paragraph, TextRun } from 'docx'
import type { IParagraphOptions } from 'docx'

import type { Resume, Site } from './schema.ts'

const FONT = 'Calibri'
const BLACK = '000000'
const DARK = '222222'
const GRAY = '555555'

const SIZE = { name: 40, contact: 18, heading: 22, large: 22, body: 20 }

const BULLETS = 'bullets'
const SEPARATOR = '  |  '

const run = (text: string, color = BLACK, size = SIZE.body, bold = false) =>
  new TextRun({ text, color, size, bold })

const paragraph = (before: number, after: number, children: TextRun[], options: IParagraphOptions = {}) =>
  new Paragraph({ ...options, spacing: { before, after }, children })

const heading = (title: string, color: string) =>
  paragraph(320, 80, [run(title, color, SIZE.heading, true)], {
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color, space: 0 } }
  })

const bulletList = (bullets: { text: string }[]) =>
  bullets.map((bullet, index) =>
    paragraph(index === 0 ? 40 : 0, index === bullets.length - 1 ? 40 : 0, [run(bullet.text, DARK)], {
      numbering: { reference: BULLETS, level: 0 }
    })
  )

const dates = ({ startDate, endDate }: { startDate: string, endDate: string }) => `${startDate} – ${endDate}`

const fullName = ({ firstName, lastName }: Resume['header']) => `${firstName} ${lastName}`

const body = ({ header, summary, skills, experience, projects, volunteer, education }: Resume, color: string) => [
  paragraph(0, 40, [run(fullName(header), DARK, SIZE.name, true)]),
  paragraph(0, 20, [run(
    [header.location, header.email, header.website].join(SEPARATOR),
    GRAY,
    SIZE.contact
  )]),

  heading('SUMMARY', color),
  paragraph(0, 0, [run(summary)]),

  heading('TECHNICAL SKILLS', color),
  ...skills.map(({ label, items }, index) =>
    paragraph(index === 0 ? 80 : 40, 40, [
      run(`${label}:  `, DARK, SIZE.body, true),
      run(items.join(', '), DARK)
    ])
  ),

  heading('EXPERIENCE', color),
  ...experience.flatMap((job) => [
    paragraph(200, 40, [
      run(job.title, BLACK, SIZE.body, true),
      run(SEPARATOR + job.company + SEPARATOR + dates(job), GRAY)
    ]),
    ...bulletList(job.bullets)
  ]),

  ...(projects.length > 0 ? [heading('PROJECTS', color)] : []),
  ...projects.flatMap((project) => [
    paragraph(200, 40, [
      run(project.name, DARK, SIZE.large, true),
      run(SEPARATOR + project.descriptor + SEPARATOR + dates(project), GRAY)
    ]),
    ...bulletList(project.bullets)
  ]),

  heading('VOLUNTEER', color),
  ...volunteer.map(({ organization, role, description }) =>
    paragraph(80, 0, [
      run(organization, BLACK, SIZE.body, true),
      run(` | ${role} — ${description}`)
    ])
  ),

  heading('EDUCATION', color),
  ...education.map((entry) =>
    paragraph(80, 0, [
      run(entry.school, DARK, SIZE.large, true),
      run(SEPARATOR + entry.degree + SEPARATOR + dates(entry), GRAY)
    ])
  )
]

export const renderDocx = (resume: Resume, { primaryColor }: Site): Promise<Buffer> => {
  const name = fullName(resume.header)
  const document = new Document({
    title: `${name} Resume`,
    creator: name,
    lastModifiedBy: name,
    styles: {
      default: {
        document: {
          run: { font: FONT, size: SIZE.body },
          paragraph: { spacing: { line: 240, lineRule: 'auto' } }
        }
      }
    },
    numbering: {
      config: [{
        reference: BULLETS,
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: '●',
          alignment: AlignmentType.LEFT,
          style: {
            paragraph: { indent: { left: 720, hanging: 360 } },
            run: { font: FONT, size: SIZE.body, color: DARK }
          }
        }]
      }]
    },
    sections: [{
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: { top: 1080, bottom: 1080, left: 1260, right: 1260, header: 708, footer: 708 }
        }
      },
      // docx wants the hex without the leading #
      children: body(resume, primaryColor.slice(1))
    }]
  })

  return Packer.toBuffer(document)
}
