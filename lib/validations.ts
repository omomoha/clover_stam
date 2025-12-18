import { z } from "zod";

export const inquirySchema = z.object({
  // Contact Info
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  company: z
    .string()
    .max(100, "Company name must be less than 100 characters")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .max(20, "Phone number must be less than 20 characters")
    .optional()
    .or(z.literal("")),

  // Project Details
  projectType: z.enum(["web", "mobile", "both", "other"], {
    message: "Please select a project type",
  }),
  description: z
    .string()
    .min(20, "Please provide more details (at least 20 characters)")
    .max(2000, "Description must be less than 2000 characters"),
  features: z
    .string()
    .max(1000, "Features must be less than 1000 characters")
    .optional()
    .or(z.literal("")),
  references: z
    .string()
    .max(500, "References must be less than 500 characters")
    .optional()
    .or(z.literal("")),

  // Budget & Timeline
  budget: z.enum(["under5k", "5k-15k", "15k-50k", "over50k", "discuss"], {
    message: "Please select a budget range",
  }),
  timeline: z.enum(["asap", "1-3months", "3-6months", "flexible"], {
    message: "Please select a timeline",
  }),
  contactMethod: z.enum(["email", "phone", "either"], {
    message: "Please select a contact method",
  }),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;

export const projectTypeOptions = [
  { value: "web", label: "Web Application", icon: "Globe" },
  { value: "mobile", label: "Mobile App", icon: "Smartphone" },
  { value: "both", label: "Web & Mobile", icon: "Layers" },
  { value: "other", label: "Other", icon: "Sparkles" },
] as const;

export const budgetOptions = [
  { value: "under5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 - $15,000" },
  { value: "15k-50k", label: "$15,000 - $50,000" },
  { value: "over50k", label: "$50,000+" },
  { value: "discuss", label: "Let's Discuss" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "ASAP" },
  { value: "1-3months", label: "1-3 Months" },
  { value: "3-6months", label: "3-6 Months" },
  { value: "flexible", label: "Flexible" },
] as const;

export const contactMethodOptions = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "either", label: "Either" },
] as const;
