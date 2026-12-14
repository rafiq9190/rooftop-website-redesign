import { PageHero } from "@/components/layout/PageHero";
export const metadata = { title: "Privacy" };
export default function Privacy() {
  return (<><PageHero eyebrow="Policies" title="Privacy" crumbs={[{ href: "/privacy", label: "Privacy" }]} />
    <section className="container-site flex max-w-3xl flex-col gap-4 py-14"><p>This is an independent concept site by Rivora Solutions. Estimate requests are stored only in an isolated demo backend for demonstration, are never sent to J-Conn Roofing &amp; Repair Service, Inc., and are deleted periodically. Form drafts are saved in your browser&apos;s local storage until you send or clear them. No analytics or advertising trackers are used.</p></section></>);
}
