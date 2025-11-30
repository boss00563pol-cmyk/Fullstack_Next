import Link from "next/link";
import styles from "./page.module.css";

const showcase = [
  {
    title: "Personalized Presence",
    description: "Craft a luxury-grade landing page that mirrors Porsche-inspired visuals and copy.",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Secure Auth",
    description: "Cookie-based authentication keeps every CRUD operation private to the logged-in creator.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Visual Task Gallery",
    description: "Attach hero imagery, categories, and status to each concept to pitch ideas with flair.",
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Next Launch Teaser",
    description: "Dedicated read-only and tech pages explain what the platform does and how it’s built.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Home() {
  return (
    <div className={styles.landing}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className="eyebrow">Personal Website Studio</p>
          <h1>Present your brand like a Oneless hero site</h1>
          <p>
            Inspired by{" "}
            <a href="https://www.porsche.com/international/" target="_blank" rel="noreferrer">Porsche.com</a>, this
            full-stack experience helps you register, log in, and manage content inside a premium dashboard while every
            pixel feels like a flagship landing page.
          </p>
          <div className={styles.ctaRow}>
            <Link className="primary" href="/register">
              Get started
            </Link>
            <Link className="ghost" href="/tasks/view">
              View tasks
            </Link>
            <Link className="ghost" href="/seen-more">
              See more
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.glow}></div>
          <img
            src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1600&q=80"
            alt="Oneless hero sports car"
          />
        </div>
      </section>

      <section className={styles.showcase}>
        {showcase.map(car => (
          <article key={car.title} className={styles.card}>
            <img src={car.image} alt={car.title} />
            <div>
              <p className="eyebrow">{car.title}</p>
              <p>{car.description}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.actions}>
        <article>
          <h3>Register</h3>
          <p>Quickly create an account and get redirected home with a polished onboarding flow.</p>
          <Link href="/register">Create account →</Link>
        </article>
        <article>
          <h3>Login</h3>
          <p>Sign in to access your Porsche-inspired dashboard experience.</p>
          <Link href="/login">Enter dashboard →</Link>
        </article>
        <article>
          <h3>Technologic Using</h3>
          <p>See every layer behind this experience—from database to UI stack.</p>
          <Link href="/tech">View technologic →</Link>
        </article>
        <article>
          <h3>Read-only Gallery</h3>
          <p>Need a clean presentation view? Jump into the viewer-only section.</p>
          <Link href="/tasks/view">View gallery →</Link>
        </article>
      </section>
    </div>
  );
}
