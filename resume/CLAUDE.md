# CLAUDE.md — resume

> Local resume tool. Today it builds the `.docx`; later it drafts a tailored resume (and cover letter) for one job posting.
> **The factory (model drafting) is planned, not built.** Don't write code for it until asked.
> Root rules in `/CLAUDE.md` apply here too.

## What Exists

- `npm run resume:build [path/to/resume.md]` parses the Markdown (default `gold-resume.md`), checks it with Zod and writes `web/public/resume.docx`
- Every build overwrites that file, including one from another path. The site serves it, so commit it only when it holds the public resume
- CI deploys the committed `.docx`; it doesn't build it. After editing `gold-resume.md`, rebuild and commit both
- TypeScript run directly by Node, with `docx` and `zod`, in `src/`. Check with `npm run resume:typecheck` and `npm run resume:lint`

The rest of this file describes the planned factory.

## Purpose

Tailoring by hand is slow and one generic resume undersells me. The tool writes the first draft and I proofread it. It is also part of the showcase: a small, guarded AI tool.

## Flow

```
gold-standard resume  ┐
history files         ├─► factory ─► tailored resume (.md, fixed template) ─► I proofread
job posting           ┘
```

- Gold-standard resume: my best general resume. Sets voice, format, length and the default selection of content. Its content is `gold-resume.md`, and its shape and formatting are in `SCHEMA.md`
- History files: one Markdown file per role, project or experience, in full detail. The source of truth the factory selects and sharpens from
- Job posting: pasted text, saved alongside the output
- Output: Markdown in the exact shape my pre-made resume template expects. The AI only fills content, not layout or styling

## Privacy

- `gold-resume.md` and `web/public/resume.docx` are public, email included
- No phone number anywhere: not in the Markdown, the `.docx` or the schema
- No real career data in code, examples or fixtures
- History files, saved postings, tailored resumes and cover letters have no home yet (see Open TODOs). Don't create or commit any until one is decided
- History files describe my own work at resume and interview level: no internal systems, client data or anything confidential

## Design Intent

- A Zod schema defines the resume shape (summary, skills groups, roles with bullets, projects, education). Until it exists, `SCHEMA.md` is the home of the shape
- The same schema, converted to JSON Schema, is the model's structured output format
- The response is parsed with Zod before anything is written. A failed parse is an error, not a retry loop
- The parsed object is rendered to Markdown in the template's format
- Every bullet carries a `sourceId` (history file and entry). Any that doesn't resolve to a real entry is flagged

## Guardrails

- Sharpen, never invent: select, reorder, reword and tighten only. No skills, metrics, titles, dates or scope that aren't in the history files
- No keyword inflation: use the posting's wording only when the underlying fact is true
- Zod checks shape, not truth, so unsourced claims must stand out
- Nothing is sent without me reading it

## Scope (v1)

- In: local CLI, one posting in, one resume out, Zod schema, `sourceId` check, Markdown output
- Out: anything deployed, a "score me" site feature, scraping postings, auto-applying, PDF generation if the template already handles it, agent definitions
- Cover letter comes second: same inputs, its own small schema

## Open TODOs

Undecided. Ask before settling any of these.

- TODO: history file shape (a heading per entry as the `sourceId`, or frontmatter)
- TODO: model, API and per-run token limit
- TODO: whether the gold resume also becomes the data the site renders (see `content/CLAUDE.md`)
- TODO: where history files, postings and tailored output live, and whether any are committed
