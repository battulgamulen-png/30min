import { contact } from "./data";

// Shared shell for the privacy policy and terms pages.
export default function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return <main className="legal" data-marker="— LEGAL">
    <div className="container">
      <h1>{title}</h1>
      <p className="legal-meta">Сүүлд шинэчилсэн: {updated} · {contact.company}</p>
      <div className="legal-body">{children}</div>
      <p className="legal-contact">Асуулт байвал: <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    </div>
  </main>;
}
