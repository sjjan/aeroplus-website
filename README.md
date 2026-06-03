# AeroPlus Aviation

Marketing site for AeroPlus Aviation — comprehensive aviation management software for flight
planning, filing, invoicing, maintenance, and training.

## Tech stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- A small set of [shadcn/ui](https://ui.shadcn.com/) primitives (button, card, input, textarea)
- [React Router](https://reactrouter.com/) for the landing (`/`) and login (`/login`) routes
- [lucide-react](https://lucide.dev/) icons

## Getting started

```bash
npm install
npm run dev      # start the dev server at http://localhost:8080
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
src/
  assets/        Images (logo, hero cockpit, dashboard preview, login background)
  components/    Page sections (Header, Hero, Features, Solutions, About, Contact, Footer)
    ui/          shadcn/ui primitives in use
  lib/           Utilities (cn class helper)
  pages/         Routed pages (Index, Login, NotFound)
  App.tsx        Router
  main.tsx       App entry
```

## Notes

- The contact and login forms are currently presentational; wire them to your backend or form
  service to handle submissions.
- The header, "Book a Demo", and "Learn More" buttons are not yet linked to destinations.
