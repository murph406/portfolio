---
name: site-images
description: Regenerate the favicon files in web/public/favicon and the link preview image web/public/og-image.png from the components. Use after the Logo, PrimaryFill, OgImage, theme colors, profile photo, name, title or location change, or when asked to update the favicons or preview image.
---

# Favicons and preview image

The components are the source of truth. Never edit the images by hand.

- Favicons: `web/src/components/elements/Logo`
- Preview image (`og:image`): `web/scripts/site-images/OgImage.tsx`, on `web/src/components/elements/PrimaryFill`, with the name, title and location from `resume/resume.yaml`

1. From the repo root, run `npm run web:site-images`. It writes both, and needs Google Chrome installed.
2. Open every PNG in `web/public/favicon/` and `web/public/og-image.png`, not a sample. Favicons must match the Logo: one centered copy of the letters, nothing clipped, expected colors. The preview image must be 1200x630, with all its text and the photo drawn and nothing clipped or wrapped badly.
3. Report which files changed (`git status --short web/public`; the run also rebuilds `resume.docx`). Never commit.

Run it on macOS: the text uses the system font, so another OS draws it differently.
