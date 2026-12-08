import Link from "next/link";

// Shown for unknown paths under either locale; the route params are not available here, so it is bilingual.
export default function NotFound() {
  return <main className="legal" data-marker="— 404">
    <div className="container">
      <h1>404</h1>
      <div className="legal-body">
        <p>Хуудас олдсонгүй. <Link href="/mn">Нүүр хуудас руу буцах →</Link></p>
        <p>Page not found. <Link href="/en">Back to the home page →</Link></p>
      </div>
    </div>
  </main>;
}
