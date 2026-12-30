# Prompt 01: Project setup

Read CLAUDE.md first. This folder already holds CLAUDE.md, .env, .gitignore, prompts/, and public/images/. Do not overwrite or delete any of them.

Goal: a running Next.js project with the design tokens, fonts, and four component registries in place, and an empty homepage. No sections are built in this prompt.

## Steps

1. Scaffold Next.js into a temporary subfolder, because this folder is not empty:
   `npx create-next-app@latest scaffold-tmp --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm`
   Move everything from scaffold-tmp into this folder, then remove scaffold-tmp. Keep the existing .gitignore and add any lines the scaffold's version has that it lacks. Set the package name to "personal-site-v3".
2. Run `npx shadcn@latest init`. Choose neutral as the base color and CSS variables.
3. In components.json, set "registries" to exactly:
   ```json
   "registries": {
     "@shadcnblocks": {
       "url": "https://www.shadcnblocks.com/r/{name}",
       "headers": { "Authorization": "Bearer ${SHADCNBLOCKS_API_KEY}" }
     },
     "@magicui": "https://magicui.design/r/{name}",
     "@aceternity": "https://ui.aceternity.com/registry/{name}.json",
     "@ai-elements": "https://ai-sdk.dev/elements/api/registry/{name}.json"
   }
   ```
4. Run `npx shadcn@latest mcp init --client claude`.
5. Fonts, loaded with next/font/google in app/layout.tsx: Newsreader (weights 400, 500, 600) as the heading font, Inter (400, 500, 600) as the body font. Expose them as the Tailwind font families `font-serif` and `font-sans`.
6. In app/globals.css, set the shadcn theme variables to the colors in CLAUDE.md: background #FBFBF9, foreground #111418, primary #12305B, primary-foreground #FFFFFF, muted #F1F2F0, muted-foreground #5A616B, border #DADDE2. Set the radius to 0.25rem. Remove the dark theme block and any dark-mode class handling.
7. Replace app/page.tsx with one centered line, "Max Gregori", in the heading font on the background color. Set the page title to "Max Gregori" and remove the scaffold's default content, icons, and images.
8. Test the Shadcnblocks key by installing one block: `npx shadcn@latest add @shadcnblocks/navbar37`
   Do not place it on the page. If it returns 401, stop and report. Do not print the key.
9. `git init` with `main` as the branch, then one commit: "Prompt 01: project setup". Confirm .env is not tracked before committing.
10. Connect the repository and push:
    `git remote add origin https://github.com/maximusgregori/personal-website-v3.git`
    `git push -u origin main`
    The repository is new and empty. If the push is rejected or asks for credentials you do not have, stop and report. Do not force push.

## Done when

- `npm run build` and `npm run lint` pass.
- `npm run dev` shows "Max Gregori" in Newsreader on a #FBFBF9 background.
- components.json lists the four registries, and navbar37 installed without an auth error.
- The commit is on `main` at github.com/maximusgregori/personal-website-v3, and .env is not in it.

## Report back

The Next.js, Tailwind, and shadcn versions installed, the result of step 8, and anything that did not go as written.
