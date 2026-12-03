# CLAUDE.md — resume

> Local resume tool. Today it builds the `.docx`; later it drafts a tailored resume (and cover letter) for one job posting.
> **The factory (model drafting) is planned, not built.** Don't write code for it until asked.
> Root rules in `/CLAUDE.md` apply here too.

## Career Data Rules

These apply to `site/resume.yaml`, today's source of career facts.

- Only I add or change facts here. Claude may propose edits but must not apply them without approval
- Every claim must be true and defensible in an interview
- Metrics need a source or a note explaining how they were measured

## What Exists

- `npm run resume:build [path/to/resume.yaml]` reads the YAML (default `site/resume.yaml`), checks it with Zod and writes `web/public/resume.docx` and `web/src/generated/resume.json`. It also reads `site/site.yaml` (`primaryColor`, a 6-digit hex), uses it for the `.docx` headings and writes `web/src/generated/primary.css` for the web app
- Every build overwrites all three files, including a build from another path. They are gitignored; never commit them
- The web pipeline builds both from `resume.yaml` before linting and building the web app, and typechecks and lints this tool. The site serves the `.docx` and renders from the JSON: the home page's resume blocks, the Hero, the footer, the name in page titles and the logo initials. A change to the shape in `src/schema.ts` can break the web build. After editing `resume.yaml`, commit only the YAML
- TypeScript run directly by Node, with `docx`, `yaml` and `zod`, in `src/`. Check with `npm run resume:typecheck` and `npm run resume:lint`

The rest of this file describes the planned factory.

## Purpose

Tailoring by hand is slow and one generic resume undersells me. The tool writes the first draft and I proofread it. It is also part of the showcase: a small, guarded AI tool.

## Flow

```
gold-standard resume  ┐
history files         ├─► factory ─► tailored resume (.yaml, same shape) ─► I proofread
job posting           ┘
```

- Gold-standard resume: my best general resume. Sets voice, format, length and the default selection of content. Its content is `resume.yaml`, and its shape and formatting are in `SCHEMA.md`
- History files: one Markdown file per role, project or experience, in full detail. The source of truth the factory selects and sharpens from
- Job posting: pasted text, saved alongside the output
- Output: YAML in the same shape as `resume.yaml`, which `resume:build` turns into the `.docx`. The AI only fills content, not layout or styling

## Privacy

- `site/resume.yaml`, `web/public/resume.docx` and `web/src/generated/resume.json` are public, email included
- No phone number anywhere: not in the YAML, the `.docx`, the JSON or the schema
- No real career data in code, examples or fixtures
- History files, saved postings, tailored resumes and cover letters have no home yet (see Open TODOs). Don't create or commit any until one is decided
- History files describe my own work at resume and interview level: no internal systems, client data or anything confidential

## Design Intent

- The Zod schema in `src/schema.ts` defines the resume shape (header, summary, skills groups, roles with bullets, projects, volunteer, education); `SCHEMA.md` describes it
- The same schema, converted to JSON Schema, is the model's structured output format
- The response is parsed with Zod before anything is written. A failed parse is an error, not a retry loop
- The parsed object is written as YAML for me to proofread, then built like `resume.yaml`
- Every bullet carries a `sourceId` (history file and entry). Any that doesn't resolve to a real entry is flagged

## Guardrails

- Sharpen, never invent: select, reorder, reword and tighten only. No skills, metrics, titles, dates or scope that aren't in the history files
- No keyword inflation: use the posting's wording only when the underlying fact is true
- Zod checks shape, not truth, so unsourced claims must stand out
- Nothing is sent without me reading it

## Scope (v1)

- In: local CLI, one posting in, one resume out, Zod schema, `sourceId` check, YAML output
- Out: anything deployed, a "score me" site feature, scraping postings, auto-applying, PDF generation if the template already handles it, agent definitions
- Cover letter comes second: same inputs, its own small schema

## Open TODOs

Undecided. Ask before settling any of these.

- TODO: history file shape (a heading per entry as the `sourceId`, or frontmatter)
- TODO: model, API and per-run token limit
- TODO: where history files, postings and tailored output live, and whether any are committed
