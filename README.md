# Portfolio — Lalith Rupasinghe

Personal portfolio site: backend developer (Java/Spring, learning Go).
Built with **Astro + Tailwind CSS** — fully static, no client-side framework.
Live at <https://lalithbd.github.io/portfolio/>.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check (astro check) + build → dist/
```

## Customize

All content lives in `src/config.ts` — name, links, `cvFile`, `skillCards`,
`codeProjects`, `docs`, `featuredHobby`/`hobbies`. Images go in `public/images/`
and the CV PDF in `public/`; reference them as `${base}images/...` /
`${base}<cvFile>` (already handled in config).

Project statuses use one scheme: `Live` · `In development` · `Complete`.

## Deploy

Push to `main` — `.github/workflows/deploy.yml` builds and publishes to GitHub
Pages automatically (repo must be public, Pages source = "GitHub Actions").
`SITE_URL`/`BASE_PATH` are derived from the repo name, so renaming the repo
re-points the site without code changes.

## Credit

Based on the [dark-minimal](https://github.com/Gothsec/Portfolio) template by
Gothsec (MIT), heavily customized: React/Firebase/Formspree/Spotify removed.
