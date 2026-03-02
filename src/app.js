import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

// app.use(express.json());

app.use(bodyParser.json({ limit: "32mb" }));
app.use(bodyParser.urlencoded({ limit: "32mb" }));

app.use(cors());

export default app;
