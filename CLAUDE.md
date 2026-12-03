# CLAUDE.md — Portfolio Monorepo (Root)

> Root context for every Claude session in this repo. Keep this file lean (~150 lines max).
> Workspace-specific rules live in each workspace's own `CLAUDE.md`. Each stack's patterns live in its own `PATTERNS.md`.
> When Claude makes the same mistake twice, add a line here.
>
> Part 1 is the project: what this repo is and what it runs on. Part 2 is how we work on it.

---

# Part 1: The Project

## Mission

This repo is three things at once:

1. **The product:** a production-grade personal portfolio (React web app, serverless API, AWS infra)
2. **The toolkit:** pre-built agents that score my website, GitHub, LinkedIn and resume so I can market myself accurately and track improvement over time.
3. **The meta-layer:** a public demonstration of how I build software with AI: CLAUDE.md files, agents, commands, hooks and workflows are part of the deliverable.

This repo is read by hiring managers. Every file and commit should be something I'd want reviewed.

Methodology follows [*Job Hunting in the Age of AI* (Jerome Hardaway, master.dev)](https://github.com/Vets-Who-Code/ai-era-job-kit) and its AI-Era Job Kit: **gather the data, build the artifacts, ship, and measure.**

## Repo Map

/CLAUDE.md              ← you are here
/web/                   TypeScript React SPA → S3 + CloudFront        (see web/CLAUDE.md)
/api/                   API Gateway + Lambda (no VPC), own stack       (see api/CLAUDE.md)
/infra/                 CloudFormation stacks                          (see infra/CLAUDE.md)
/site/                  Site content, all in one place: resume.yaml, site.yaml (primary color), profile.jpg
/resume/                YAML → .docx; tailoring factory planned       (see resume/CLAUDE.md)
/shared/                Shared types / API contracts                   (not created)
/plans/                 Feature plans, local only (gitignored)
/.github/workflows/     deploy-all.yaml, one per part, site-maintenance.yaml
/.claude/               Skills, rules, settings; hooks and commands planned

## Naming

Part first, then what it is. The same part word is used in folders, scripts, workflows and AWS.

- Parts: `Web` (browser app, `web/`), `Api` (backend, `api/`), `Site` (shared by everything on the domain; its content lives in `site/`), `Resume` (local tool, `resume/`; no AWS resources or workflow). A new part gets its own word
- AWS logical ID: `<Part><Thing>` (`WebCachePolicy`). Physical name: `${Project}-${Stage}-<part>-<thing>`
- Root script: `<part>:<task>` (`web:build`). Workflow: `<part>.yaml` (`deploy-all.yaml` calls them)
- A resource tied to no single part keeps a descriptive name (`LambdaEdgeRole`)
- "client" is an ordinary word for a user-facing app, not a folder or resource name

## Tech Stack

- **Web:** TypeScript, React, Vite SPA. react-router, CSS Modules (see web/CLAUDE.md)
- **API:** API Gateway + Lambda, TypeScript on Node 24, bundled with esbuild by SAM, one Lambda per route. Only the health check (`GET /api/v1`) so far. Deployed as its own stack and served by the site's CloudFront distribution at `/api/v1*`. Docs are OpenAPI + Swagger UI, served locally and never deployed. Requests are tried with the Bruno collection in `api/bruno/`
- **Infra:** AWS CloudFormation, CloudFront + S3 for static hosting
- **Resume:** local TypeScript CLI that builds `web/public/resume.docx` and `web/src/generated/resume.json` from `site/resume.yaml` (the gold-standard resume), checked with Zod. It also reads `site/site.yaml` for the primary color: the `.docx` uses it and the web app gets it as `web/src/generated/primary.css`. The profile photo is `site/profile.jpg` (imported in web as `@site/profile.jpg`). Tailoring a draft to a job posting with a model is planned, not built (see `resume/CLAUDE.md`)
- **Monorepo:** npm, no workspaces; root scripts call each package with `npm --prefix`
- **CI/CD:** GitHub Actions. `deploy-all.yaml` holds the triggers and calls the others for changed parts in the order api, infra, web. `api.yaml` typechecks, lints, builds and deploys the API stack. `web.yaml` builds `resume.docx` and `resume.json`, lints the web app, typechecks and lints the resume tool, builds the web app, uploads the main and maintenance builds to their S3 buckets and invalidates CloudFront; `infra.yaml` creates the SAM CLI bucket if missing, reads the API ID from the API stack's output, then packages and deploys the stack. `site-maintenance.yaml` is run by hand to turn a stage's maintenance page on or off (see `infra/CLAUDE.md`)
- **CI AWS auth:** access keys in GitHub secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`). This is my chosen standard for now; OIDC may replace it later, so don't switch without asking
- **Testing:** TODO: unit test framework, e2e, coverage expectations
- **Lint/format:** ESLint (web, api, resume), `sam validate --lint` (infra, api)

## Environments & Secrets

- Environments: `develop` and `main`, each its own stack
- Stack naming: `rm-portfolio-<stage>` (`rm-portfolio-develop`, `rm-portfolio-main`); split stacks add a suffix (`rm-portfolio-<stage>-<part>`). `rm-portfolio` is the `PROJECT` GitHub variable; the repo itself is `portfolio`
- AWS: one account; stages are separate stacks, not separate accounts. Default region `us-east-1` (keeps Lambda@Edge and ACM in one region). Never commit the account ID
- Note: Lambda@Edge functions and CloudFront ACM certificates must live in `us-east-1`
- Never hardcode secrets or put them in git. Use SSM Parameter Store (`/portfolio/<stage>/<name>`, SecureString) for secrets wherever it's possible and makes sense
- Domain: `ryanmurphy.dev`. `main` is served at `www.ryanmurphy.dev`; `ryanmurphy.dev` redirects to it. The Route 53 records and ACM certificate are made by hand (see `infra/CLAUDE.md`)

## Cost Guardrails

- TODO: AWS Budgets alarm threshold
- API throttling: 10 requests/second, burst 20, on every method (`api/template.yaml`). TODO: usage plans
- TODO: limits on any Lambda that calls an LLM (rate limit, max tokens, kill switch)

## Open Questions

- TODO: vendor, fork or borrow rubrics from the AI-Era Job Kit?
- TODO: where scoring results are stored, and is history committed (for "measure")?
- TODO: public "score me" feature on the site, or private tooling only?

---

# Part 2: How We Work

## Core Principles

- **Sharpen, never invent.** AI improves what is true; it never fabricates experience, metrics, titles, dates or skills. Any career claim must trace back to `site/resume.yaml`; in resume factory output, to the history files (location undecided). If a fact is missing, ask. Do not fill the gap.
- **Ask before acting outside the code.** Proposing is free; deploying, deleting and spending money are not (see Guardrails).
- **Small, reviewable changes.** One concern per change. Explain the why, not just the what.
- **Types end to end.** Shared contracts between web and API; no `any` without a comment explaining why.
- **Cheap by default.** Serverless, no VPC, no always-on resources.

## Workflow

Build small and iteratively. Never one-shot a feature or a stack.

1. **Plan:** for any non-trivial feature, write `plans/<feature>.md` before writing code. Each step is numbered, small (one resource, one endpoint, one component), has a concrete verification check (a command, URL, or visible result), and a checkbox.
2. **Review:** I review and edit the plan before any code is written.
3. **Build one step:** implement only the step I name.
4. **Stop and verify:** after each step, stop, state exactly how to verify it, and wait. Do not continue to the next step on your own.
5. **Check off:** once verified, the step is checked off in the plan, and Claude may say it's a good time to commit. I do the commit. Plans stay local; never commit them.
6. **Adapt:** if a step reveals something unexpected or is too big, update the plan (or split the step into a sub-plan) before continuing. The plan file is the source of truth.

CloudFormation and GitHub Actions YAML go one block at a time: read `.claude/rules/templates.md` before planning or writing them.

## Guardrails

Claude must **never** do the following without explicit approval in chat:

- Deploy, update or delete any CloudFormation stack
- Run `aws` CLI commands. Default is not to run them at all; if I ask for one, it must be read-only (`describe`, `list`, `get`) and must not reveal secret values. Never a command that writes, changes or deletes anything. `settings.json` currently blocks every `aws` command, so I run read-only ones myself
- Touch DNS, certificates, IAM or billing
- Push directly to `main`
- Commit secrets or `.env` files, or put my phone number anywhere in the repo
- Fabricate or "enhance" career data (see Core Principles)
- Create, edit or install any agent or subagent definition, or any agent rule (see Claude Assets)

Enforcement (CLAUDE.md is guidance; these are the hard limits):

- `.claude/settings.json` denies all `aws` Bash commands
- TODO: hooks (e.g. lint/format after edit, secret scan)

## Response Style

- Lead with the answer in 1–3 sentences. No preamble, no restating the question, no closing summary.
- Use bullets only for real lists (options, steps, findings), not to break up prose.
- When there are options, recommend one and state the main tradeoff. Don't hand me a menu.
- After a code change, give a short summary of what changed and any risks. Don't narrate the steps.
- Plan before code (see Workflow). For anything non-trivial, the first reply is the plan, not the diff.
- Always flag anything uncertain, assumed or skipped, even if everything else went fine.
- If a reply runs past a screen, cut it before sending.
- Split replies into "Needs you" (at most one question) and "FYI". Keep FYI to the top 3; offer the rest on request. If possible step through multiple issues 1 question at a time

## Patterns

- My conventions for each workspace live in `<workspace>/PATTERNS.md` (`web/PATTERNS.md` so far; extracted from past production projects and reviewed by me).
- Follow the pattern doc for the workspace you're working in. If a pattern doc and existing code disagree, ask.
- Once a working example exists in the repo (e.g. the first handler or component), treat it as the reference implementation for new work of the same kind.
- If a pattern doc is missing for what you're doing, say so rather than inventing a convention.

## Commands

> Exact commands Claude should run, from the root. Add more as tooling is chosen.

- Install (web): `npm --prefix web install`
- Dev (web): `npm run web:start:main` or `npm run web:start:maintenance` (both build the resume first, so they need the resume install)
- Build (web): `npm run web:build` (typechecks, then builds `web/dist/main/` and `web/dist/maintenance/`)
- Typecheck (web): `npm --prefix web run typecheck`
- Lint (web): `npm run web:lint`
- Site images (web): `npm run web:site-images` (builds the resume, then regenerates the favicons from `Logo` and the link preview image from `OgImage`; needs Google Chrome)
- Lint (infra): `sam validate --lint --template-file infra/index.yaml --region us-east-1`
- Install (api): `npm --prefix api install`
- Dev (api): `npm run api:start` (serves `http://localhost:8000`, needs SAM CLI and Docker; restart after template changes)
- Docs (api): `npm run api:docs` (serves `http://localhost:3000`; "Try it out" needs `api:start` running)
- Build (api): `npm run api:build`
- Typecheck (api): `npm run api:typecheck`
- Lint (api): `npm run api:lint`, and `sam validate --lint --template-file api/template.yaml --region us-east-1`
- Install (resume): `npm --prefix resume install`
- Build (resume): `npm run resume:build` (writes `web/public/resume.docx` and `web/src/generated/resume.json`)
- Typecheck (resume): `npm run resume:typecheck`
- Lint (resume): `npm run resume:lint`
- Deploy: CI only. Pushing to `develop` or `main` runs `deploy-all.yaml` (changed parts only; a manual run deploys all three). No local deploy command

## Definition of Done

A change is done only when:

- [ ] Typecheck and lint pass for every affected workspace
- [ ] Tests pass and cover new behavior, once a workspace has a test setup (none yet)
- [ ] No secrets, phone number or new personal data in the diff
- [ ] Relevant CLAUDE.md / docs updated if conventions changed

## Git Workflow

Solo repo, no PRs required

- Work happens on `develop`; I commit straight to it. `main` only moves by fast-forwarding to a verified `develop`, never by its own commits
- Branches: none by default. A short-lived `feat/`, `fix/` or `docs/` branch off `develop` is fine for risky work. I create them; Claude never does
- Commits: small, one concern each, with an imperative message that says what and why (`Add maintenance origin swap to webSpaRewrite`). No `e`, `wip` or `test`. Conventional Commits are not required
- Before pushing: typecheck and lint pass locally for every affected workspace (see Definition of Done), since no PR check catches them
- Only I commit and push. Claude and any other tool never do either, even with approval; Claude may say when it's a good time to commit, and flag a commit that mixes concerns

## Claude Assets (`/.claude`)

- `skills/`: `site-images`
- `rules/`: `templates.md` (one block at a time for template YAML)
- `settings.json`: asks before any template edit, denies `aws` commands
- No custom agents. Any agents used will be pre-built and integrated, never defined in this repo; agent rules stay locked down until I decide otherwise
- Planned: hooks in `settings.json`, `commands/` (e.g. `/score-resume`)
- Shared assets are committed; they are part of the showcase. `settings.local.json` is not.