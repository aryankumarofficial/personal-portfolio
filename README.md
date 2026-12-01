# Aryan Kumar’s portfolio

This Next.js app serves the public portfolio, project case studies, résumé and website packages. Project and pricing edits ship through this repository.

| Change | File |
| --- | --- |
| Homepage name and role | [hero.ts](src/lib/data/profile/hero.ts) |
| Project descriptions, links and featured selection | [projects.ts](src/lib/data/profile/projects.ts) |
| Project screenshots | [public/images/projects](public/images/projects) |
| Package prices, care fees and inclusions | [plans.ts](src/lib/data/plans.ts) |
| Enquiry form and email fallback | [ContactForm.tsx](src/components/shared/Home/ContactForm.tsx) |

## Run locally

Install Bun and Node.js 20.9 or newer. From this checkout run `bun install --frozen-lockfile`. For contact submissions, set `NEXT_PUBLIC_BACKEND_URL=http://localhost:5000` in `.env.local` before building or starting the site. Run `bun run dev` and open `http://localhost:3000`. Without an API URL, Contact displays the portfolio email address.

## How enquiries reach the inbox

A package button opens an editable contact message. The form sends it to the Fastify API’s `POST /contact` route. The API saves accepted enquiries in PostgreSQL before attempting moderation. The authenticated admin inbox lists them and can mark them as read. Run the API on port 5000 and the admin on port 3001 alongside the public site.

- [Fastify API setup and routes](https://github.com/aryankumarofficial/portfolio-backend)
- [Admin inbox setup](https://github.com/aryankumarofficial/portfolio-admin)
- [Cross-app release check](docs/enquiry-smoke-test.md)
