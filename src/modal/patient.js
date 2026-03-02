import mongoose from "mongoose";
import { minLength, required } from "zod/mini";

const patSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: 1,
    },
    email: {
      type: String,
      required: true,
      unique: true, // create index automatically
      lowercase: true,
      trim: true,
      minLength: 1,
    },
    phone: {
      type: String,
      required: true,
      minLength: 1,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120,
      minLength: 1,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    address: {
      type: {
        city: {
          type: String,
          required: true,
          minLength: 1,
        },
        state: {
          type: String,
          required: true,
          minLength: 1,
        },
        pincode: {
          type: String,
          required: true,
          minLength: 1,
        },
      },
      required: true,
    },
    emergencyContact: {
      type: {
        name: {
          type: String,
          required: true,
          minLength: 1,
        },
        phone: {
          type: String,
          required: true,
          minLength: 1,
        },
      },
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Patient", patSchema);
