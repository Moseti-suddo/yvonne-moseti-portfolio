# Yvonne Moseti — Portfolio

Personal portfolio highlighting my work in penetration testing, web security, and AI security.

- **Live website:** [yvonne-moseti-portfolio.vercel.app](https://yvonne-moseti-portfolio.vercel.app)
- **Source code:** [github.com/Moseti-suddo/yvonne-moseti-portfolio](https://github.com/Moseti-suddo/yvonne-moseti-portfolio)

## Built with

- React
- TypeScript
- Vite

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

The generated site is in `dist/`. Run the linter with `npm run lint`.

## Update portfolio content

Edit [`src/content.ts`](./src/content.ts) to update the introduction, positioning statement, skills, projects, artifact links, education, certifications, contact links, and last-updated date.

To enable the CV download, place the PDF in `public/` and update the `cv` settings in `src/content.ts`. Replace the remaining bracketed placeholder text with your details before submitting.

## Contact form

The contact form requires the `VITE_WEB3FORMS_ACCESS_KEY` environment variable. Set it in a local `.env.local` file for development and in the Vercel project settings for deployment. Do not commit `.env.local` or put the key in this README.

## Deploy with Vercel

Import this repository into Vercel with the Vite preset. Use `npm run build` as the build command and `dist` as the output directory. Vercel provides the deployed site over HTTPS.
