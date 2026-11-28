# Ghazanfar Abbas | Portfolio

Professional IT and literary portfolio of **Ghazanfar Abbas** (literary pen name **Ghazni**), BS Software Engineering student at the University of Sindh, Jamshoro.

Built for the *Parallel and Distributed Computing* additional learning activity (Professional IT Portfolio Development & Web Deployment).

- **Live website:** _add your Vercel / Netlify URL here after deploying_
- **Repository:** https://github.com/ghazanfarabbasghazni71-tech/ghazanfarabbasghazni

## What is on the site

| Page | Required section(s) covered |
| --- | --- |
| Home (`/`) | Hero, introduction, career objective, navigation |
| About (`/about`) | About me, career objective, education |
| Skills (`/skills`) | Technical skills, specializations, tools and working process, languages and soft skills |
| Projects (`/projects`) | Projects portfolio (6 projects with honest status) |
| Case study (`/case-study`) | Featured project case study (LMS-FET) |
| Experience (`/experience`) | Experience, certifications, achievements |
| Resume (`/resume`) | CV view and download, GitHub and LinkedIn profiles |
| Contact (`/contact`) | Email (mailto) and profile links |
| Literature, Poetry, Prose, Philosophy, Journey, Book | Personal literary work (optional sections) |

The header, footer, skip link and sitemap-style links are shared across all pages.

## Tech stack

React 19, TypeScript, TanStack Start / Router, Vite, Tailwind CSS v4, shadcn/ui (Radix UI), Vitest. Package manager: Bun (npm also works).

## Run locally

```sh
git clone https://github.com/ghazanfarabbasghazni71-tech/ghazanfarabbasghazni.git
cd ghazanfarabbasghazni
bun install        # or: npm install
bun run dev        # or: npm run dev
```

Other scripts: `build`, `preview`, `lint`, `test`, `format`.

## Where to edit content

All text content lives in `src/lib/portfolio.ts`; pages in `src/routes/` only display it. Fields marked `TODO(Ghazanfar)` (project problem/solution/role/tech, the case study, certificate URLs, GitHub links per project) are intentionally empty until filled with true information. Empty fields are hidden on the site.

Static files live in `public/`:

- `public/images/` portrait, cover artwork, project screenshots (`public/images/projects/`)
- `public/fonts/NotoNastaliqUrdu.ttf` Urdu font (see below)
- `public/Ghazanfar-Abbas-CV.pdf` the CV

### Urdu font

Download **Noto Nastaliq Urdu** (free, SIL Open Font License) from Google Fonts and save the regular weight as `public/fonts/NotoNastaliqUrdu.ttf`. Without it, Urdu text falls back to a system font.

## Deploy (Vercel or Netlify)

1. Push this repository to GitHub.
2. In Vercel or Netlify choose **Import from Git** and select this repository.
3. Use the detected framework settings (build command `bun run build` or `npm run build`).
4. If the build uses the wrong output target, set the environment variable `NITRO_PRESET` to `vercel` or `netlify` and redeploy.
5. Open the live URL in a private/incognito window and test navigation, images, the CV download and the contact links.

## Credits and honesty note

- The project was **started with [Lovable](https://lovable.dev)** (an AI site builder), which produced the original design and code structure. The professional sections, content data, new pages, CV and deployment preparation were added afterwards for this course activity.
- Content describes my real education, experience, certifications and projects. Projects marked *In development* are not finished.
- Fonts: Cormorant Garamond and Manrope (Google Fonts), Noto Nastaliq Urdu (Google Fonts, SIL OFL). Icons: lucide-react.

## License

Source code is shared for course assessment. Poetry, prose and photographs are © Ghazanfar Abbas Ghazni, all rights reserved.
