# Personal Portfolio & Headless CMS

**A full-stack portfolio site with its own admin panel. Programming projects, artwork and the resume are managed from a password-protected dashboard instead of being hard-coded.**

Built with **Next.js 16 (App Router, Server Actions), React 19, TypeScript, PostgreSQL and Drizzle ORM**, plus NextAuth, Cloudinary and Resend.

![Next.js](https://img.shields.io/badge/Next.js_16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-C5F74F?logo=drizzle&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?logo=cloudinary&logoColor=white)

<!-- TODO: add the live link, e.g. 🔗 **Live site:** https://your-domain.com -->

🚧 Currently under active development 🚧

---

## Highlights

- **Custom CMS, no third-party headless service:** add, edit, publish and reorder projects and artwork from an `/admin` dashboard.
- **Modern Next.js:**
  - App Router with route groups (`(public)` and `admin`)
  - dynamic `[slug]` pages
  - **Server Actions** for every change
  - `revalidatePath` so the public pages update as soon as content is saved
- **Authentication:**
  - NextAuth v5 with a credentials provider
  - admin password checked against a **bcrypt** hash
  - JWT sessions
  - all `/admin` routes protected by middleware
- **Type-safe end to end:** a Drizzle ORM schema with versioned SQL migrations, and **Zod** checks on every form and action.
- **Media pipeline:** images upload to **Cloudinary**. Google Drive share links are turned into embeddable previews, which is how the resume page is shown.
- **Contact form:** visitors can attach reference images. Submissions are emailed through **Resend**.
- **Feature-based structure:** each domain (`projects`, `art`, `contact`, `settings`) keeps its own actions, queries, types and validation in one folder.

## Features

**Public site**
- Home page with featured projects and featured art
- Project pages: summary, full description, "What I learned", tech tags, GitHub and live links, image gallery
- Art gallery with detail pages: tags, time spent, character credits
- Resume page (embedded PDF)
- Contact form with image attachments

**Admin dashboard**
- Secure login
- Create and edit projects and art pieces, with draft or published status, "featured" flag and sort order
- Image uploads to Cloudinary
- Site settings, such as the current resume link

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions, middleware), React 19, TypeScript |
| Database | PostgreSQL, Drizzle ORM, drizzle-kit migrations |
| Auth | NextAuth v5 (Auth.js), bcrypt |
| Validation | Zod |
| UI | Tailwind CSS 4, Headless UI, clsx |
| Services | Cloudinary (images), Resend (email) |

## Project Structure

```
app/
  (public)/            # home, projects/[slug], art/[slug], resume, contact
  admin/               # protected dashboard: login, projects, art, settings
  api/auth/            # NextAuth route handler
  api/upload/          # Cloudinary upload endpoint
features/              # projects | art | contact | settings  (actions, queries, types, validation)
db/schema/             # Drizzle tables and enums
db/migrations/         # SQL migrations
lib/                   # auth, cloudinary, email, drive-embed helpers
proxy.ts               # route protection for /admin
```

## Getting Started

```bash
npm install
npx drizzle-kit migrate   # apply the database migrations
npm run dev               # http://localhost:3000
```

### Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | Admin login (bcrypt hash) |
| `AUTH_SECRET` | NextAuth secret |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image uploads |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` | Contact form email |

## Author

**[Alona Mostova](https://github.com/FenrisuIven)**, Full-Stack Web Developer <!-- TODO: add your name and LinkedIn / portfolio link -->
