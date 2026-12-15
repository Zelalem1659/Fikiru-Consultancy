# Fikiru Consultancy

A responsive, frontend-only portfolio for Fikiru Tadesse, bringing together mechanical engineering, HR, and recruitment. Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

Install a current Node.js LTS release, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check a production build:

```bash
npm run build
npm run preview
```

There is no backend, database, authentication, or form submission service.

## Content and approval

All profile data and editable collections are in `src/config.js`. **Review and obtain approval before making this site public.** Education and career information has been added from the supplied CV for local review; the HR role's dates are still missing. Personal contact details, a photograph, the CV download, and actual job listings remain absent. Services are explicitly identified as unconfirmed placeholders. No placeholder links pretend to be real contact or application links.

- Set `site.photo` to the path of an approved, optimized portrait, such as `/portrait.webp` after placing it in `public`. Until then, a labeled monogram is shown.
- Set `site.email` to an approved email address, `site.linkedIn` to an approved profile URL, `site.whatsApp` to a full `https://wa.me/...` URL, and `site.cv` to the path or URL of an approved CV. Contact and download actions appear only when supplied.
- Set `site.developer.linkedIn` to the developer's approved LinkedIn URL. The supplied GitHub username is already linked.
- Review the CV-derived `education` and `experience` arrays and add the missing HR dates after confirmation. The experience timeline expands to show details.
- Update or remove the `services` entries after confirming the offerings. The placeholder labels in `src/App.jsx` must also be updated when services are approved.
- Add approved real listings to `opportunities`, for example:

  ```js
  { title: 'Role title', company: 'Organization', location: 'Location', category: 'Engineering', url: 'https://example.com/apply' }
  ```

  Categories and filters are generated from the listings. Supply real external application URLs only. An empty array displays a coming-soon state.

## Search and sharing

Edit the title, description, and Open Graph metadata in `index.html` when content is approved. Before launch, replace `og:image` with an **absolute HTTPS URL** to an approved, publicly accessible social image. `public/og-image.svg` is an editable local design source; LinkedIn sharing works best with a 1200 × 630 PNG or JPEG hosted at the final URL. Add the final canonical URL and `og:url` once the deployment domain is known. The FT favicon is in `public/favicon.svg`.

The site loads Google Fonts; system font fallbacks are included. For fully offline or privacy-sensitive hosting, self-host approved fonts or remove the font import from `src/styles.css`.

## Deployment to Vercel

After content and privacy approval, import the `Zelalem1659/Fikiru-consultancy` repository into Vercel and select:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

No environment variables are required. Deployment is not performed by this project automatically.

## Structure

- `src/config.js` — editable profile, education, services, experience, and opportunities
- `src/components/` — reusable navigation and section heading components
- `src/App.jsx` — page sections and interactions
- `src/styles.css` — design tokens, responsive layout, and theme styles
- `public/` — favicon and editable sharing image

The theme toggle persists locally when browser storage is available. Navigation and filters are keyboard accessible, and animations respect reduced-motion preferences.
