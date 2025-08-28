import { z } from "zod";
import type { ContactFormData } from "../types";

// Contact form validation schema
export const contactFormSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(50, "Name cannot exceed 50 characters")
        .regex(/^[a-zA-Z\s]*$/, "Name can only contain letters and spaces"),

    email: z
        .string()
        .email("Please enter a valid email address")
        .min(1, "Email is required"),

    subject: z
        .string()
        .min(5, "Subject must be at least 5 characters")
        .max(100, "Subject cannot exceed 100 characters"),

    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(1000, "Message cannot exceed 1000 characters"),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;

// Utility function to validate contact form data
export const validateContactForm = (data: ContactFormData) => {
    return contactFormSchema.safeParse(data);
};

// // Newsletter signup validation (if needed later)
// export const newsletterSchema = z.object({
//     email: z
//         .string()
//         .email("Please enter a valid email address")
//         .min(1, "Email is required"),
// });

// export type NewsletterSchema = z.infer<typeof newsletterSchema>;

// // Social link validation
// export const socialLinkSchema = z.object({
//     platform: z.string().min(1, "Platform is required"),
//     url: z.string().url("Please enter a valid URL"),
//     icon: z.string().min(1, "Icon is required"),
// });

// // Technology validation
// export const technologySchema = z.object({
//     id: z.string().min(1, "ID is required"),
//     name: z.string().min(1, "Name is required"),
//     category: z.enum([
//         "Frontend",
//         "Backend",
//         "Tools",
//         "Design",
//         "Database",
//         "Mobile",
//     ]),
//     // proficiency: z.number().min(0).max(100),
//     icon: z.string().min(1, "Icon is required"),
//     description: z.string().optional(),
// });

// // Project validation
// export const projectSchema = z.object({
//     id: z.string().min(1, "ID is required"),
//     title: z.string().min(1, "Title is required"),
//     description: z.string().min(1, "Description is required"),
//     longDescription: z.string().optional(),
//     thumbnail: z.string().url("Please enter a valid image URL"),
//     images: z.array(z.string().url()).optional(),
//     technologies: z
//         .array(z.string())
//         .min(1, "At least one technology is required"),
//     features: z.array(z.string()).min(1, "At least one feature is required"),
//     links: z.object({
//         demo: z.string().url().optional(),
//         github: z.string().url().optional(),
//         website: z.string().url().optional(),
//     }),
//     status: z.enum(["completed", "in-progress", "planned"]),
//     featured: z.boolean(),
// });
