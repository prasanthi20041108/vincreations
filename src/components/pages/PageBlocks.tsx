"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import type { DirectoryEntry } from "@/components/pages/data";

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  variant = "default",
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  variant?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`page-hero page-hero-${variant}`}>
      <div className="page-shell page-hero-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title} {accent && <em>{accent}</em>}
        </h1>
        <p>{description}</p>
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
      <span className="page-hero-mark" aria-hidden="true">
        VIN
      </span>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <div className={`page-section-intro${light ? " is-light" : ""}`}>
      <span className="section-kicker">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export function DirectoryCatalog({
  entries,
  basePath,
  noun,
  allowCategories = true,
}: {
  entries: DirectoryEntry[];
  basePath: string;
  noun: string;
  allowCategories?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(entries.map((entry) => entry.category))];
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = entries.filter((entry) => {
    const matchesCategory = category === "All" || entry.category === category;
    const matchesQuery =
      !normalizedQuery ||
      `${entry.name} ${entry.category} ${entry.summary}`
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="directory-browser">
      <label className="directory-search">
        <span className="visually-hidden">Search {noun}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${noun.toLowerCase()}...`}
        />
      </label>
      {allowCategories && (
        <div className="directory-filters" aria-label={`${noun} categories`}>
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "is-selected" : ""}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      <div className="directory-grid">
        {filtered.map((entry, index) => (
          <article className="directory-card" key={entry.slug}>
            <div className={`directory-card-art art-tone-${index % 4}`}>
              <span>{entry.label}</span>
              <strong>{String(index + 1).padStart(2, "0")}</strong>
            </div>
            <div className="directory-card-copy">
              <span>{entry.category}</span>
              <h3>{entry.name}</h3>
              <p>{entry.summary}</p>
              <Link href={`${basePath}/${entry.slug}`}>
                View {noun === "Opportunities" ? "details" : "profile"}
                <span aria-hidden="true"> ↗</span>
              </Link>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <p className="directory-empty" role="status">
            No {noun.toLowerCase()} match those filters. Try another search.
          </p>
        )}
      </div>
    </div>
  );
}

export function DemoForm({ variant }: { variant: "contact" | "brand" | "network" | "login" | "register" | "forgot" }) {
  const [message, setMessage] = useState("");
  const [accountType, setAccountType] = useState("Talent");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      variant === "login"
        ? "Login is not connected yet. No credentials were sent or stored."
        : variant === "forgot"
          ? "Password recovery is not connected yet. No request was sent."
          : "Thanks — this is a demo form. Your information was not sent or stored.",
    );
  }

  return (
    <form className="demo-form" onSubmit={handleSubmit}>
      {variant === "register" && (
        <>
          <label>
            Account type
            <select
              value={accountType}
              onChange={(event) => setAccountType(event.target.value)}
            >
              <option>Celebrity</option>
              <option>Business</option>
              <option>Talent</option>
              <option>Partner</option>
            </select>
          </label>
          <p className="form-context">
            {accountType} onboarding selected. Registration is a preview until
            account services are connected.
          </p>
        </>
      )}
      {variant !== "forgot" && (
        <label>
          {variant === "login" ? "Email or mobile" : "Your name"}
          <input
            required
            autoComplete={variant === "login" ? "username" : "name"}
            type={variant === "login" ? "text" : "text"}
            minLength={variant === "login" ? 3 : 2}
            placeholder={variant === "login" ? "Email address or mobile" : "Full name"}
          />
        </label>
      )}
      {(variant === "register" ||
        variant === "contact" ||
        variant === "brand" ||
        variant === "network") && (
        <>
          <label>
            Email
            <input required type="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          {variant !== "contact" && (
            <label>
              {variant === "register" ? "Mobile" : "Business / organisation"}
              <input
                required
                type={variant === "register" ? "tel" : "text"}
                minLength={variant === "register" ? 7 : 2}
                placeholder={variant === "register" ? "Mobile number" : "Organisation name"}
              />
            </label>
          )}
        </>
      )}
      {variant === "forgot" && (
        <label>
          Email or mobile
          <input required type="text" minLength={3} placeholder="Email address or mobile" />
        </label>
      )}
      {variant === "contact" && (
        <>
          <label>
            Mobile (optional)
            <input type="tel" autoComplete="tel" placeholder="Mobile number" />
          </label>
          <label>
            Subject
            <input required minLength={3} placeholder="How can we help?" />
          </label>
        </>
      )}
      {variant === "brand" && (
        <>
          <label>
            Campaign category
            <select required defaultValue="">
              <option value="" disabled>
                Select a category
              </option>
              <option>Digital content</option>
              <option>Event appearance</option>
              <option>Brand storytelling</option>
              <option>Other / exploring</option>
            </select>
          </label>
          <label>
            Indicative budget range
            <select required defaultValue="">
              <option value="" disabled>
                Choose a range
              </option>
              <option>Under ₹50,000</option>
              <option>₹50,000–₹2,00,000</option>
              <option>₹2,00,000+</option>
              <option>Still exploring</option>
            </select>
          </label>
        </>
      )}
      {(variant === "contact" || variant === "brand" || variant === "network") && (
        <label>
          Message
          <textarea required minLength={10} rows={5} placeholder="Share a little about your enquiry..." />
        </label>
      )}
      {variant === "login" && (
        <label>
          Password
          <input required type="password" autoComplete="current-password" minLength={8} />
        </label>
      )}
      {variant === "register" && (
        <label>
          Create password
          <input required type="password" autoComplete="new-password" minLength={8} />
        </label>
      )}
      {variant === "contact" && (
        <label className="form-checkbox">
          <input required type="checkbox" />
          I agree to be contacted about this enquiry.
        </label>
      )}
      <button className="button button-gold" type="submit">
        {variant === "contact" || variant === "network"
          ? "Prepare enquiry"
          : variant === "brand"
            ? "Send business enquiry"
            : variant === "login"
              ? "Continue"
              : variant === "register"
                ? "Create preview account"
                : "Request recovery"}
      </button>
      {message && (
        <p className="form-message" role="status">
          {message}
        </p>
      )}
    </form>
  );
}

export function EpisodePreview() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="episode-feature">
      <div className="episode-art">
        <span className="episode-art-orbit" aria-hidden="true" />
        <span className="episode-art-copy">VIN<br />PODCASTS</span>
        <button type="button" onClick={() => setPlaying((value) => !value)}>
          {playing ? "Close preview" : "Preview concept"}
        </button>
      </div>
      <div className="episode-feature-copy">
        <span className="section-kicker">Featured concept · not yet published</span>
        <h2>The First Step</h2>
        <p>
          A proposed conversation about beginnings, creative practice and the
          people who help an idea take shape.
        </p>
        {playing && (
          <p className="form-message" role="status">
            This is a sample episode concept. Playback will be available when
            the podcast library launches.
          </p>
        )}
        <Link className="text-link" href="/podcasts/the-first-step">
          Episode details <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
