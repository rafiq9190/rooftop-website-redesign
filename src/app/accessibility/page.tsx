import { PageHero } from "@/components/layout/PageHero";
export const metadata = { title: "Accessibility" };
export default function A11y() {
  return (<><PageHero eyebrow="Policies" title="Accessibility" crumbs={[{ href: "/accessibility", label: "Accessibility" }]} />
    <section className="container-site flex max-w-3xl flex-col gap-4 py-14"><p>This site targets WCAG 2.2 AA: text contrast of at least 4.5:1, full keyboard support, visible focus, labelled form fields with clear error messages, touch targets of at least 44px, and reduced motion when your device asks for it. The before/after comparison can be used by dragging, with the slider, or with the Before/After buttons.</p></section></>);
}
