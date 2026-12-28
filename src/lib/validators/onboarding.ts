import { z } from "zod";

export const dayScheduleSchema = z.object({
  day: z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]),
  isOpen: z.boolean(),
  openTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
  closeTime: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
});

export const serviceItemSchema = z.object({
  name: z.string().trim().min(2, "Service name is required").max(120),
  durationMin: z.coerce.number().int().min(5).max(480),
  priceInr: z.string().trim().max(40).optional().default("0"),
  description: z.string().trim().max(300).optional().default(""),
});

export const faqItemSchema = z.object({
  question: z.string().trim().min(5, "Question must be at least 5 characters").max(300),
  answer: z.string().trim().min(3, "Answer is required").max(1000),
});

export const onboardingSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(120),
  industry: z.enum([
    "CLINIC_HEALTHCARE",
    "COACHING_EDUCATION",
    "REAL_ESTATE",
    "SALON_SPA",
    "GYM_FITNESS",
    "SMB_OTHER",
  ]),
  description: z
    .string()
    .trim()
    .min(15, "Describe your business in at least 15 characters")
    .max(1500),
  email: z.string().trim().toLowerCase().email("Valid business email required"),
  phone: z
    .string()
    .trim()
    .min(8, "Valid phone number required")
    .max(20),
  website: z
    .string()
    .trim()
    .max(250)
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || /^https?:\/\//i.test(val),
      "Website must start with http:// or https://"
    ),
  address: z.string().trim().min(5, "Business address is required").max(400),
  operatingHours: z
    .array(dayScheduleSchema)
    .length(7, "Provide schedule for all 7 days"),
  services: z
    .array(serviceItemSchema)
    .min(1, "Add at least one service or offering")
    .max(25),
  appointmentDurationMin: z.coerce
    .number()
    .int()
    .min(10, "Minimum slot duration is 10 minutes")
    .max(240, "Maximum slot duration is 240 minutes"),
  faqs: z.array(faqItemSchema).min(1, "Add at least one FAQ").max(30),
  preferredLanguage: z.enum([
    "BILINGUAL_HINDI_ENGLISH",
    "ENGLISH",
    "HINDI",
  ]),
  timezone: z.string().trim().min(2).max(80).default("Asia/Kolkata"),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;
