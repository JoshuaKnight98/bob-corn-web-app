// app.ts
import express from "express";
import cors from "cors";
import { corsOptions } from "./config/cors.config";
import { authRouter } from "@routes/auth";
import { storeRouter } from "@routes/store";

const app = express();
app.use(express.json());

app.use(cors(corsOptions));

const PORT = 3000;
const API_BASE = "/api/v1/bob-corns";

// prefijo general de API
app.use(API_BASE + "/auth", authRouter);
app.use(API_BASE + "/store", storeRouter);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}${API_BASE}`);
});
