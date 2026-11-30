# CLAUDE.md — resume

> Local tool that drafts a tailored resume (and cover letter) for one job posting.
> **Planned, not built.** Don't write code here until asked.
> Root rules in `/CLAUDE.md` apply here too.

## Purpose

Tailoring by hand is slow and one generic resume undersells me. The tool writes the first draft and I proofread it. It is also part of the showcase: a small, guarded AI tool.

## Flow

```
gold-standard resume  ┐
history files         ├─► factory ─► tailored resume (.md, fixed template) ─► I proofread
job posting           ┘
```

- Gold-standard resume: my best general resume. Sets voice, format, length and the default selection of content. The original `.docx` is in `private/`; its content is committed as `gold-resume.md`, and its shape and formatting are in `SCHEMA.md`
- History files: one Markdown file per role, project or experience, in full detail. The source of truth the factory selects and sharpens from
- Job posting: pasted text, saved alongside the output
- Output: Markdown in the exact shape my pre-made resume template expects. The AI only fills content, not layout or styling

## Privacy

- Everything personal lives in `resume/private/` (gitignored): gold resume `.docx`, history files, saved postings, generated resumes and cover letters. Never commit any of it
- One exception: `resume/gold-resume.md` is committed, without the email or phone number
- Email and phone live only in `private/contact.json` and are filled in when a resume is generated (shape in `SCHEMA.md`)
- Otherwise only the tool itself (schema, prompt, renderer) is committed. No real career data in code, examples or fixtures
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
- TODO: where the resume template lives and how it is rendered (the format is in `SCHEMA.md`)
- TODO: language, tooling, folder layout and commands
