import { z } from "zod";

export const propertyTypes = ["Single-family home", "Townhome or duplex", "Apartment / multifamily", "Commercial building"] as const;
export const problemOptions = [
  { id: "leak", label: "Water leaking" },
  { id: "shingles", label: "Missing shingles" },
  { id: "storm", label: "Storm damage" },
  { id: "old", label: "Old or damaged roof" },
  { id: "commercial", label: "Commercial roofing issue" },
  { id: "inspect", label: "General inspection" },
] as const;
export const urgencyOptions = ["Leaking right now", "In the next few weeks", "Planning ahead"] as const;
export const insuranceOptions = ["Yes", "No", "Not sure"] as const;
export const contactTimes = ["Morning (7:30–12)", "Afternoon (12–5)", "Any time"] as const;

export const MAX_PHOTOS = 6;
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

const problemIds = problemOptions.map((p) => p.id) as [string, ...string[]];

export const estimateSchema = z.object({
  propertyType: z.enum(propertyTypes, { error: "Choose a property type to continue." }),
  problem: z.enum(problemIds, { error: "Choose the closest roofing problem to continue." }),
  urgency: z.enum(urgencyOptions, { error: "Tell us how urgent it is." }),
  street: z.string().trim().min(3, "Enter the street address."),
  city: z.string().trim().min(2, "Enter the city."),
  zip: z.string().trim().regex(/^7\d{4}$/, "Enter a 5-digit Texas ZIP code, like 78745."),
  details: z.string().trim().max(2000, "Please keep this under 2,000 characters.").optional().or(z.literal("")),
  insurance: z.enum(insuranceOptions).optional(),
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().refine((v) => v.replace(/\D/g, "").length === 10 || (v.replace(/\D/g, "").length === 11 && v.replace(/\D/g, "").startsWith("1")), "Enter a 10-digit phone number, like (512) 555-0134."),
  email: z.email("Enter a full email address, like name@example.com."),
  contactTime: z.enum(contactTimes),
  consent: z.literal(true, { error: "Please agree so we can contact you about this request." }),
  /** Honeypot: must stay empty */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type EstimateInput = z.infer<typeof estimateSchema>;

/** Fields validated on each step before moving on */
export const stepFields: (keyof EstimateInput)[][] = [
  ["propertyType"],
  ["problem", "urgency"],
  ["street", "city", "zip"],
  ["details", "insurance"],
  ["name", "phone", "email", "contactTime"],
  ["consent"],
];

export const stepLabels = ["Property type", "Roofing problem", "Location", "Details & photos", "Contact", "Review"];
