# My site

## Run it
    bun install
    bun run dev        → http://localhost:4321

## Make it yours
- **Name, tagline, links:** `src/site.config.ts`
- **Colours, fonts, width:** `src/styles/theme.css`

## Write a blog post
Add a Markdown file to `src/content/blog/`, e.g. `my-thoughts.md`:

    ---
    title: My thoughts
    date: 2027-01-10
    ---
    Write here.

Add `draft: true` to hide it until it's ready.

## Add a project
1. Write the simulation in `src/sims/<name>.ts` — it exports `mount(canvas)`.
2. Add `src/content/projects/<name>.md` with `sim: <name>` in the front matter.

## The physics engine
Lives in `src/engine/` — pure TypeScript, no drawing code.

## Publish
Push to `main`. GitHub Actions builds and deploys to GitHub Pages.
