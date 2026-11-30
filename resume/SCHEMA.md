# Resume shape and format

The structure and formatting of the gold-standard resume. Content changes; these rules do not.
This file is the home of the shape until a Zod schema exists. Values here are placeholders only.

## Object shape

```
Resume
  header:     { name, location, phone?, email, website }
  summary:    string
  skills:     [{ label, items: string[] }]
  experience: [{ title, company, startDate, endDate, bullets: Bullet[] }]
  projects:   [{ name, descriptor, startDate, endDate, bullets: Bullet[] }]
  volunteer:  [{ organization, role, description }]
  education:  [{ school, degree, startDate, endDate }]

Bullet = { text, sourceId? }
```

## Fields

Every field is required unless marked optional. Strings are trimmed and non-empty, and objects reject unknown keys
(`z.strictObject`). Values are plain text: no Markdown inside them (bold, italics, code, links or a leading list or
heading marker). Parentheses in skill items must be matched, and no line may be indented. The Zod form is
`src/schema.ts`.

| Field | Type | Constraints | Zod |
|---|---|---|---|
| `header.name`, `header.location` | string | | `z.string().trim().min(1)` (`text` below) |
| `header.phone` | string, optional | from the contact file | `text.optional()` |
| `header.email` | string | email address, from the contact file | `z.email()` |
| `header.website` | string | host name, no protocol (`www.example.com`) | `text` |
| `summary` | string | one paragraph, no line breaks | `text.max(n)` |
| `skills[].label` | string | no trailing colon | `text` |
| `skills[].items[]` | string | may contain commas inside parentheses | `z.array(text).min(1)` |
| `experience[].title`, `.company` | string | | `text` |
| `projects[].name`, `.descriptor` | string | | `text` |
| `volunteer[].organization`, `.role`, `.description` | string | | `text` |
| `education[].school`, `.degree` | string | | `text` |
| `startDate` | string | `YYYY` or `Mon YYYY` | `z.string().regex(...)` |
| `endDate` | string | `YYYY`, `Mon YYYY` or `Present` | `z.string().regex(...)` |
| `bullets[].text` | string | one sentence, ends with a period | `text.max(n)` |
| `bullets[].sourceId` | string, optional | will be required once history files have a shape | `text.optional()` |

### Contact file

`email` and `phone` are never written in the Markdown. They live in the gitignored `resume/private/contact.json` and
are added to the header when the resume is generated. The Markdown contact line is `{location}␣␣|␣␣{website}`.

```json
{ "email": "name@example.com", "phone": "555-555-5555" }
```

## Length limits

| What | Gold resume | Limit |
|---|---|---|
| Summary | 656 characters | 700 |
| Bullet | 91 to 237 characters | 240 |
| Bullets per experience or project entry | 3 to 5 | 1 to 6 |
| Skill groups | 4 | exactly 4 |
| Skill line, label included | up to 124 characters | 130 |
| Experience entries | 3 | 1 to 5 |
| Project entries | 2 | 0 to 4 |
| Volunteer and education entries | 1 each | exactly 1 |

Per-field limits do not guarantee the page count. Check that on the rendered document.

With no projects, the document leaves out the `PROJECTS` heading. The Markdown still has `## PROJECTS`, left empty.

## Format

### Page

- US Letter, portrait. Margins: 0.75in top and bottom, 0.875in left and right. Header and footer are empty
- Calibri everywhere, single line spacing, left aligned

### Section order

Header, `SUMMARY`, `TECHNICAL SKILLS`, `EXPERIENCE`, `PROJECTS`, `VOLUNTEER`, `EDUCATION`.

### Elements

Spacing is before / after the paragraph.

| Element | Size | Color | Weight | Spacing |
|---|---|---|---|---|
| Name | 20pt | `#222222` | bold | 0 / 2pt |
| Contact line | 9pt | `#555555` | regular | 0 / 1pt |
| Section heading (uppercase) | 11pt | `#1d7a4e` | bold | 16pt / 4pt |
| Summary | 10pt | black | regular | none |
| Skill line, first | 10pt | `#222222` | bold label, regular items | 4pt / 2pt |
| Skill line, rest | 10pt | `#222222` | bold label, regular items | 2pt / 2pt |
| Job heading: title | 10pt | black | bold | 10pt / 2pt |
| Project heading: name | 11pt | `#222222` | bold | 10pt / 2pt |
| Rest of a job or project heading | 10pt | `#555555` | regular | same line |
| Bullet | 10pt | `#222222` | regular | see below |
| Volunteer: organization | 10pt | black | bold | 4pt / 0 |
| Volunteer: rest of the line | 10pt | black | regular | same line |
| Education: school | 11pt | `#222222` | bold | 4pt / 0 |
| Education: rest of the line | 10pt | `#555555` | regular | same line |

- Section headings have a 0.5pt bottom rule in `#1d7a4e`
- Bullets use `●`, indented 0.5in with a 0.25in hanging indent and no right indent. The first bullet of an entry has
  2pt before, the last has 2pt after, and there is no space between bullets

### Line patterns

`␣␣` is two spaces. Date ranges use a spaced en dash (`–`).

| Line | Pattern |
|---|---|
| Contact (generated document) | `{location}␣␣\|␣␣{phone}␣␣\|␣␣{email}␣␣\|␣␣{website}` |
| Skill | `{label}:␣␣{items joined by ", "}` |
| Job | `{title}␣␣\|␣␣{company}␣␣\|␣␣{startDate} – {endDate}` |
| Project | `{name}␣␣\|␣␣{descriptor}␣␣\|␣␣{startDate} – {endDate}` |
| Volunteer | `{organization} \| {role} — {description}` |
| Education | `{school}␣␣\|␣␣{degree}␣␣\|␣␣{startDate} – {endDate}` |

Without a phone number, the contact line drops that part and its separator.

## Differences from the original document

The gold `.docx` is not perfectly consistent. The rules above follow the majority; these are the exceptions:

- Separators: single spaces appear in place of double spaces in the contact line and one job heading, and one job
  heading has no space before its first `|`
- One job's bullets have an extra right indent (about 0.42in) and a 12pt gap after the last bullet
- Some bullets and skill items have no color set, so they render black instead of `#222222`
- One skill line has a double space between two items

## Not covered

Markdown versions of the resume carry content only. Reproducing this format needs a renderer that either fills a copy
of the `.docx` or builds the document from these rules. That choice is still open (see `CLAUDE.md`). Calibri is not
embedded in the `.docx`, so a machine without it will substitute another font.
