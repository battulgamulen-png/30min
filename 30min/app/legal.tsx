import { contact } from "./data";
import type { Dict } from "./i18n";

// Shared shell for the privacy policy and terms pages. Draft wording — have it reviewed by legal before launch.
export default function Legal({ t, doc }: { t: Dict["legal"]; doc: Dict["legal"]["privacy"] }) {
  return <main className="legal" data-marker="— LEGAL">
    <div className="container">
      <h1>{doc.title}</h1>
      <p className="legal-meta">{t.updated}: {doc.updated} · {contact.company}</p>
      <div className="legal-body">{doc.sections.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div>
      <p className="legal-contact">{t.questions} <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
    </div>
  </main>;
}
