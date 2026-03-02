import express from "express";
import { createPatient } from "../service/service.js";
import { patValidSchema } from "../validator/validSchemas.js";
import { fieldValidator } from "../validator/fieldValidator.js";

const router = express.Router();

router.post("/createPatient", fieldValidator(patValidSchema), createPatient);

export default router;
