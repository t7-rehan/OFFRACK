import { z } from "zod";

export const emailPasswordLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const emailSignupSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
});

export function normalizePhoneE164(raw: string, defaultCode = "+91"): string {
  const cleaned = raw.replace(/[\s()-]/g, "");
  if (!cleaned) return "";
  if (cleaned.startsWith("+")) return cleaned;
  if (/^\d{10}$/.test(cleaned)) return `${defaultCode}${cleaned}`;
  return `+${cleaned}`;
}

export const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .transform((v) => normalizePhoneE164(v))
    .refine((v) => /^\+[1-9]\d{6,14}$/.test(v), "Enter a valid mobile number (e.g. +919876543210)."),
});

export const verifyOtpSchema = z.object({
  phone: z
    .string()
    .trim()
    .transform((v) => normalizePhoneE164(v))
    .refine((v) => /^\+[1-9]\d{6,14}$/.test(v), "Enter a valid mobile number (e.g. +919876543210)."),
  token: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit verification code."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters.").max(128),
    confirmPassword: z.string().min(8, "Confirm your new password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const profileUpdateSchema = z.object({
  full_name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  dob: z
    .string()
    .trim()
    .regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional(),
  gender: z.enum(["", "women", "men", "unisex", "prefer_not_to_say"]).optional(),
  avatar_url: z.string().trim().url().optional().or(z.literal("")),
});

export const addressSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required.").max(100),
  phone: z.string().trim().min(7, "Valid phone number is required.").max(20),
  line1: z.string().trim().min(3, "Address line 1 is required.").max(160),
  line2: z.string().trim().max(160).optional(),
  landmark: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2, "City is required.").max(80),
  state: z.string().trim().min(2, "State is required.").max(80),
  pincode: z.string().trim().min(4, "Pincode is required.").max(12),
  country: z.string().trim().min(2).max(60).default("India"),
  is_default: z.boolean().default(false),
});

export const supportRequestSchema = z.object({
  order_id: z.string().uuid().optional().or(z.literal("")),
  category: z.enum(["order", "delivery", "returns", "sizing", "account", "other"]),
  subject: z.string().trim().min(4, "Subject is required.").max(140),
  description: z.string().trim().min(10, "Please describe your issue (min 10 characters).").max(2000),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        colour: z.string().min(1),
        size: z.string().min(1),
        qty: z.number().int().min(1).max(9),
      }),
    )
    .min(1, "Your bag is empty."),
  address: addressSchema.omit({ is_default: true }),
  saveAddress: z.boolean().optional(),
});

export const wishlistMergeSchema = z.object({
  productIds: z.array(z.string().min(1)).max(100),
});

export const wishlistToggleSchema = z.object({
  productId: z.string().min(1),
});
