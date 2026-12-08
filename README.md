# Angel Hernandez — Portfolio

Personal portfolio of a Full-Stack Software Engineer, designed around a code-editor theme with an interactive terminal.

![Home page with the interactive terminal](docs/preview.jpg)

## Features

- **Interactive terminal:** try `help`, `skills`, `experience` or `sudo hire-me`
- **Bento grid layout** for projects, skills and experience
- **Motion:** typing effects, cards that appear on scroll and a scroll progress bar
- **Light and dark themes**, remembered between visits with no flash on load
- **Accessibility:** keyboard focus styles, skip link and support for reduced motion
- **Content in one file**, separate from the components

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, statically prerendered) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Icons | react-icons |

Animations use CSS and `IntersectionObserver`, with no animation library.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Lint the code |

## Project structure

```
src/
├── app/           # Page, layout and global styles
├── components/    # Terminal, navbar, theme toggle, contact links, effects
└── data/
    └── profile.ts # All portfolio content
public/projects/   # Project images
```

To update the content, edit [`src/data/profile.ts`](src/data/profile.ts). When adding a skill, register its icon in [`src/components/skill-icon.tsx`](src/components/skill-icon.tsx).

## Contact

[LinkedIn](https://linkedin.com/in/angelhernandezmaldonado) · [GitHub](https://github.com/Angel877898)

---

Product names, logos and app screenshots belong to their respective owners and are shown only to illustrate professional experience.
