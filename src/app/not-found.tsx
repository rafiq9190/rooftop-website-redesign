import Link from "next/link";
export default function NotFound() {
  return (
    <section className="container-site flex flex-col items-start gap-4 py-24">
      <p className="eyebrow">404</p>
      <h1 className="text-4xl font-extrabold">We couldn&apos;t find that page</h1>
      <div className="flex gap-3"><Link href="/" className="btn-navy">Home</Link><Link href="/estimate" className="btn-primary">Free Estimate</Link></div>
    </section>
  );
}
