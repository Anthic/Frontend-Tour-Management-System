import { z } from "zod";
import {
  Regex_Pattern,
  Validation_Message,
} from "../../Constants/validation.constants";
import { userRole } from "../../Types/user.types";

export const createUserSchema = z.object({
  name: z
    .string()
    .min(2, Validation_Message.NAME.MIN)
    .max(50, Validation_Message.NAME.MAX)
    .regex(Regex_Pattern.NAME, Validation_Message.NAME.INVALID)
    .trim(),

  email: z

    .email(Validation_Message.EMAIL.INVALID)
    .regex(Regex_Pattern.EMAIL, Validation_Message.EMAIL.FORMAT)
    .toLowerCase(),

  password: z
    .string()
    .min(8, Validation_Message.PASSWORD.MIN)
    .max(128, Validation_Message.PASSWORD.MAX)
    .regex(Regex_Pattern.PASSWORD, Validation_Message.PASSWORD.PATTERN),

  phone: z
    .string()
    .regex(Regex_Pattern.BD_PHONE, Validation_Message.PHONE.INVALID)
    .optional(),

  address: z
    .string()
    .min(5, Validation_Message.ADDRESS.MIN)
    .max(200, Validation_Message.ADDRESS.MAX)
    .optional(),
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, Validation_Message.NAME.MIN)
    .max(50, Validation_Message.NAME.MAX)
    .regex(Regex_Pattern.NAME, Validation_Message.NAME.INVALID)
    .trim()
    .optional(),

  password: z
    .string()
    .min(8, Validation_Message.PASSWORD.MIN)
    .max(128, Validation_Message.PASSWORD.MAX)
    .regex(Regex_Pattern.PASSWORD, Validation_Message.PASSWORD.PATTERN)
    .optional(),

  phone: z
    .string()
    .regex(Regex_Pattern.BD_PHONE, Validation_Message.PHONE.INVALID)
    .optional(),

  address: z
    .string()
    .min(5, Validation_Message.ADDRESS.MIN)
    .max(200, Validation_Message.ADDRESS.MAX)
    .optional(),

  role: z.enum(userRole).optional(),

  isDeleted: z.boolean().optional(),
  isActive: z.boolean().optional(),
  isVerified: z.boolean().optional(),
});


export type CreateUserFormData = z.infer<typeof createUserSchema>;
export type UpdateUserFormData = z.infer<typeof updateUserSchema>;
