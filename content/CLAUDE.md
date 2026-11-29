# CLAUDE.md — content

> Single source of truth for my career data. Goal: the site renders it and the resume is
> generated from it. Neither is built yet.
> Root rules in `/CLAUDE.md` apply here too.

## Rules

- Only I add or change facts here. Claude may propose edits but must not apply them without approval.
- Every claim must be true and defensible in an interview.
- Metrics need a source or a note explaining how they were measured.

## Structure

- TODO: format (JSON with a schema? Markdown with frontmatter?)
- TODO: files (profile, experience, projects, skills, education, impact statements)
- TODO: schema location and validation command

## Consumers

- `web`: will render the portfolio
- Resume factory (planned, see `resume/CLAUDE.md`): its history files are private and live in `resume/private/`, not here
- TODO: how those history files relate to `/content` (which feeds which)

## Public Only

- Everything here is public (committed). There is no private folder
- Don't add drafts, exports or anything sensitive
- TODO: how to handle private content
- TODO: decide what personal info is OK to publish elsewhere (email? location? phone: no)

## Temporary Exception

Until `/content` has a format, the web app may hardcode a short bio and tagline. Every claim must still be true.
