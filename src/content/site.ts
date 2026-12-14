import type { Business, Credential, Faq, Problem, Project, Service, ServiceArea } from "@/lib/data/types";
import { images } from "./images";

/**
 * Local content source. Facts below come from J-Conn's current public website
 * (audited 2026-12-14, see docs/research/existing-website-audit.md), reworded.
 * Anything not verified is either omitted or clearly labelled (sample/proposed).
 */

export const business: Business = {
  legalName: "J-Conn Roofing & Repair Service, Inc.",
  shortName: "J-Conn Roofing",
  foundedYear: 1979,
  phone: "512-479-0510",
  phoneHref: "tel:+15124790510",
  email: "info@j-connroofing.com",
  address: { street: "7302 Elm Forest Road", city: "Austin", region: "TX", postalCode: "78745", country: "US" },
  hours: { label: "Mon–Fri 7:30 a.m.–5 p.m.", schema: ["Mo-Fr 07:30-17:00"] },
  paymentMethods: ["Visa", "Mastercard", "Discover", "American Express"],
  segments: ["Residential", "Apartments", "Commercial"],
};

export const yearsInBusiness = (now = new Date()) => now.getFullYear() - business.foundedYear;

/** Only entries with verifiedAt are displayed. */
export const credentials: Credential[] = [
  { id: "oc", name: "Owens Corning", detail: "Preferred Contractor", verifiedAt: "2026-12", source: "owenscorning.com contractor profile #205178" },
  { id: "bbb", name: "BBB", detail: "Accredited, A+ rating", verifiedAt: "2026-12", source: "BBB.org listing" },
  { id: "gaf", name: "GAF", detail: "Master Elite (claimed on original site)", verifiedAt: null, source: "Not verified on gaf.com" },
  { id: "ct", name: "CertainTeed", detail: "Golden Star (claimed on original site)", verifiedAt: null, source: "Not verified" },
];
export const verifiedCredentials = credentials.filter((c) => c.verifiedAt);

export const services: Service[] = [
  {
    slug: "roof-replacement",
    title: "Roof replacement",
    shortTitle: "Roof replacement",
    summary: "Complete re-roofs of every type, from pitched to flat, in shingle, metal, tile, modified and built-up systems.",
    body: [
      "When repairs stop making sense, a full re-roof protects your home for the long run. J-Conn removes the old roof, checks the decking underneath and installs a complete new system.",
      "You'll get a written estimate first, and you can see materials and colours in person at our Austin showroom.",
    ],
    signs: ["Roof is 20+ years old", "Curling, cracked or bald shingles", "Leaks in more than one place", "Sagging or soft decking"],
    includes: ["Tear-off and disposal", "Decking inspection and repair", "Underlayment and flashing", "New roofing system", "Clean-up and final walkthrough"],
    image: images.service["roof-replacement"],
  },
  {
    slug: "roof-leak-repair",
    title: "Roof leak repair",
    shortTitle: "Leak repair",
    summary: "A crew dedicated to repairs finds where the water is getting in, whether flashing, valleys, vents or walls, and fixes it properly.",
    body: [
      "Most leaks start somewhere other than where the stain appears. Our repair crew traces the water back to its source before fixing anything.",
      "We repair flashing, valley, vent, wall and roof-addition leaks, plus missing shingles and tree, wind or animal damage.",
    ],
    signs: ["Ceiling or wall stains", "Drips after rain", "Damp attic insulation", "Peeling paint near the roofline"],
    includes: ["Source tracing", "Flashing and sealant repair", "Shingle or tile replacement", "Decking repair where needed"],
    image: images.service["roof-leak-repair"],
  },
  {
    slug: "storm-damage-repair",
    title: "Storm & hail damage repair",
    shortTitle: "Storm & hail damage",
    summary: "Wind, hail, tree and animal damage repaired, with photos and notes you can share with your insurer. Insurance claims welcome.",
    body: [
      "After a Central Texas storm, damage isn't always visible from the ground. We inspect the roof, document what we find with photos, and explain your options.",
      "J-Conn welcomes insurance claims and is a local, established company, not a storm chaser.",
    ],
    signs: ["Missing or lifted shingles", "Dented vents or gutters", "Granules collecting in gutters", "Branches on the roof"],
    includes: ["Inspection and photo documentation", "Emergency and permanent repairs", "Full replacement if needed"],
    image: images.service["storm-damage-repair"],
  },
  {
    slug: "flat-roofing",
    title: "Flat roofing",
    shortTitle: "Flat roofing",
    summary: "Low-slope roofs for homes, apartments and commercial buildings: repairs, coatings and full replacements.",
    body: [
      "Flat and low-slope roofs need different materials and details than pitched roofs. We work on modified, built-up and tar-and-gravel systems, and apply roof coatings.",
    ],
    signs: ["Standing water after rain", "Blisters or bubbles", "Cracked or open seams"],
    includes: ["Leak repair", "Roof coatings", "Full flat-roof replacement"],
    image: images.service["flat-roofing"],
  },
  {
    slug: "shingle-roofing",
    title: "Shingle roofing",
    shortTitle: "Shingle roofing",
    summary: "New shingle roofs and shingle repairs in all brands, colours and styles. See samples in our showroom.",
    body: ["Whether you need a few shingles replaced or a full new shingle roof, we can help you choose a style and colour that suits your home."],
    signs: ["Missing or broken shingles", "Visible nail heads", "Granule loss"],
    includes: ["Shingle repair", "New shingle roofs", "Showroom samples"],
    image: images.service["shingle-roofing"],
  },
  {
    slug: "roof-maintenance",
    title: "Roof maintenance & cleaning",
    shortTitle: "Roof maintenance",
    summary: "Preventive maintenance and cleaning that can extend the life of your roof and help prevent leaks.",
    body: ["Regular care keeps small problems small. We clear debris, check flashing and seals, and point out anything that needs attention."],
    signs: ["Debris in valleys", "Moss or staining", "No check-up in several years"],
    includes: ["Inspection", "Cleaning", "Minor sealing and fixes"],
    image: images.service["roof-maintenance"],
  },
  {
    slug: "chimney-leak-repair",
    title: "Chimney leak repair",
    shortTitle: "Chimney leaks",
    summary: "Chimney flashing, siding and cap leaks traced and repaired. These are among the most common leak sources we see.",
    body: ["Where a chimney meets the roof, flashing has to move with the house. When it fails, water runs straight inside. We repair or replace chimney flashing, siding and caps."],
    signs: ["Stains near the chimney", "Water in the firebox", "Rusted or loose flashing"],
    includes: ["Step and counter flashing", "Chimney siding repair", "Chimney cap repair"],
    image: images.service["chimney-leak-repair"],
  },
  {
    slug: "skylight-leak-repair",
    title: "Skylight leak repair",
    shortTitle: "Skylight leaks",
    summary: "Skylight flashing and dome leaks repaired, and cracked skylights replaced.",
    body: ["Skylights bring in light, and sometimes water. We fix the flashing around them, repair or replace domes, and replace cracked units."],
    signs: ["Drips around the frame", "Persistent condensation", "Cracked dome"],
    includes: ["Flashing repair", "Dome repair", "Skylight replacement"],
    image: images.service["skylight-leak-repair"],
  },
];

export const problems: Problem[] = [
  { id: "leak", label: "Water leaking", serviceSlug: "roof-leak-repair", title: "Roof leak repair", body: "Our repair crew traces the source (flashing, valleys, vents or chimney) and fixes it properly." },
  { id: "shingles", label: "Missing shingles", serviceSlug: "shingle-roofing", title: "Shingle repair", body: "Replace missing or broken shingles and check the decking underneath." },
  { id: "storm", label: "Storm damage", serviceSlug: "storm-damage-repair", title: "Storm & hail damage", body: "Inspection and photo documentation, and we work with your insurance claim." },
  { id: "old", label: "Old or damaged roof", serviceSlug: "roof-replacement", title: "Roof replacement", body: "Repair or re-roof? We inspect first and give you an honest written estimate." },
  { id: "commercial", label: "Commercial roofing issue", serviceSlug: "flat-roofing", title: "Flat & commercial roofing", body: "Flat, modified and built-up roofs for businesses and apartment buildings." },
  { id: "inspect", label: "General inspection", serviceSlug: "roof-maintenance", title: "Roof maintenance", body: "A preventive check and cleaning to help extend the life of your roof." },
];

/** City list from J-Conn's current site (spellings corrected). ZIP coverage to be confirmed by J-Conn. */
const areaNames = ["Austin", "Round Rock", "Cedar Park", "Pflugerville", "Leander", "Lakeway", "Bee Cave", "Westlake", "Rollingwood", "Oak Hill", "Manchaca", "Driftwood", "Dripping Springs", "Buda", "Kyle", "Manor"];
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const serviceAreas: ServiceArea[] = areaNames.map((name) => ({ slug: slugify(name), name, zipCodes: [] }));

export const projects: Project[] = [
  { slug: "sample-architectural-shingle-reroof", title: "Architectural shingle re-roof", category: "reroof", location: "South Austin", material: "Architectural shingles", scope: "Tear-off, new underlayment and flashing", sample: true, image: images.project.reroof, before: images.before, after: images.after },
  { slug: "sample-hail-damage-repair", title: "Hail damage repair", category: "storm", location: "Round Rock", material: "Asphalt shingles", scope: "Damaged slopes replaced, insurance documentation", sample: true, image: images.project.storm },
  { slug: "sample-chimney-flashing-leak", title: "Chimney flashing leak", category: "repair", location: "Westlake", material: "Step and counter flashing", scope: "Re-flashed chimney, repaired decking", sample: true, image: images.project.repair },
  { slug: "sample-flat-roof-replacement", title: "Flat roof replacement", category: "commercial", location: "Pflugerville", material: "Modified bitumen", scope: "Low-slope roof on a small commercial building", sample: true, image: images.project.commercial },
];

export const projectCategories: { id: "all" | Project["category"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reroof", label: "Re-roofs" },
  { id: "repair", label: "Repairs" },
  { id: "storm", label: "Storm damage" },
  { id: "commercial", label: "Commercial" },
];

export const faqs: Faq[] = [
  { topic: "Estimates", q: "Is the estimate really free?", a: "Yes. Estimates are free and come with no obligation. References are available on request." },
  { topic: "Replacement", q: "Should I repair or replace my roof?", a: "It depends on the roof's age and condition. We inspect first and explain both options in a written estimate, so you can decide without pressure." },
  { topic: "Storm damage", q: "Do you work with insurance claims?", a: "Yes, insurance claims are welcome. We document storm damage with photos and notes you can share with your insurer." },
  { topic: "Scheduling", q: "How soon can someone come out?", a: "Call 512-479-0510 during business hours (Mon–Fri 7:30–5) or request online, and we'll offer the next available inspection time." },
  { topic: "Financing", q: "Do you offer financing?", a: "Yes, financing is available. Your estimator will go through the options with you. We also accept Visa, Mastercard, Discover and American Express." },
  { topic: "Coverage", q: "Which areas do you serve?", a: "Greater Austin, including Round Rock, Cedar Park, Pflugerville, Leander, Lakeway, Westlake, Buda, Kyle, Dripping Springs and surrounding areas." },
  { topic: "Repairs", q: "Do you do commercial and apartment roofs?", a: "Yes. We work on residential, apartment and commercial roofs, including flat and built-up systems." },
];
