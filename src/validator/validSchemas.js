import * as z from "zod";
import { GENDERS } from "../constant.js";

export const patValidSchema = z.object({
  name: z.string({ error: "Name required" }),
  email: z.string({ error: "Required valid email" }).email(),
  phone: z.string({ error: "Required valid Phone Number" }),
  age: z.number({ error: "invalid age" }).min(0).max(120),
  gender: z.enum(GENDERS),
  address: z.object({
    city: z.string().trim().min(1, "city missing"),
    state: z.string().trim().min(1, "state missing"),
    pincode: z.string().trim().min(1, "pincode missing"),
  }),
  emergencyContact: z.object({
    name: z.string().trim().min(1, "emergencyContact name missing"),
    phone: z.string().trim().min(10, "emergencyContact phone missing"),
  }),
  isActive: z.string().optional(),
});
