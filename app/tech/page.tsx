import Link from "next/link";

const sections = [
  {
    title: "Core Stack",
    items: [
      "Next.js 16 (App Router + React Server Components) for both UI and API routes.",
      "TypeScript with strict mode for type-safe React components and server handlers.",
      "Prisma ORM for schema management and type-safe database queries.",
      "SQLite database (via Prisma datasource) for local persistence and quick prototyping.",
    ],
  },
  {
    title: "Security & Auth",
    items: [
      "Custom email/password login with bcryptjs hashing.",
      "HttpOnly cookie session (`session_user`) to gate every task CRUD and viewer page.",
      "API middlewares ensure each task belongs to the authenticated user before writing.",
    ],
  },
  {
    title: "Interface & Experience",
    items: [
      "Next.js `app` directory layouts, shared fonts (Geist) and global Porsche-inspired theme.",
      "Client components for login/register forms, task dashboards, and nav bar state.",
      "Responsive grids and cards styled with handcrafted CSS mimicking Porsche Studio aesthetic.",
    ],
  },
  {
    title: "What the site can do",
    items: [
      "Register + login users, protected with cookie-based session.",
      "Create, view, update (via API), and delete tasks tied to the logged-in user, each with hero imagery.",
      "Dedicated read-only gallery, tech showcase, and profile/“Seen more” presentation page.",
      "Fully responsive landing page that mirrors Porsche design cues with custom hero, showcase, and call-to-action sections.",
    ],
  },
];

export default function TechPage() {
  return (
    <div className="tech-shell">
      <section className="panel">
        <p className="eyebrow">Technologic Using</p>
        <h1>Inside the Oneless stack</h1>
        <p className="muted">
          Every layer that powers authentication, CRUD, and the Porsche-inspired interface.
        </p>
        <div className="tech-grid">
          {sections.map(section => (
            <article key={section.title} className="tech-card">
              <h3>{section.title}</h3>
              <ul>
                {section.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="profile-actions">
          <Link className="ghost" href="/">
            Back to home
          </Link>
          <Link className="ghost" href="/tasks/view">
            View gallery
          </Link>
        </div>
      </section>
    </div>
  );
}



