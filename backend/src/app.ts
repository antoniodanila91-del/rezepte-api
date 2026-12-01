import express from "express";
import cors from "cors";
import recipesRouter from "./recipes/recipes.router.ts";
import { logger } from "./middlewares/logger.ts";
import { errorHandler } from "./middlewares/error.middleware.ts";

import { getPostgresPool } from "./pool.postgres.ts";

const app = express();

// Bonus 3.2: CORS-Alternative zum Vite-Proxy.
// Das Backend schreibt in jede Antwort "Access-Control-Allow-Origin: http://localhost:5173".
// Damit erlaubt es dem Browser, die Antwort an das Frontend auf Port 5173 weiterzugeben.
// Andere Seiten (andere Origins) bekommen diese Erlaubnis NICHT.
app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());              // JSON im Request-Body lesen
app.use(logger);                      // vor den Routen -> sieht jede Anfrage

app.get("/", (req, res) => {
  res.send("Willkommen bei der Rezepte-API 👋 – jetzt im Docker-Container 🐳");
});
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/date", async (req, res) => {
  const pool = getPostgresPool();
  const result = await pool.query("SELECT NOW() AS current_time");
  res.status(200).json({ current_time: result.rows[0].current_time } );
});

// Bonus: absichtlich kaputte Route – die Error-Middleware fängt den Absturz ab
app.get("/crash", (req, res) => {
  throw new Error("Absichtlicher Absturz zum Testen");
});

app.use("/recipes", recipesRouter);    // alle Rezept-Routen hängen unter /recipes

// 404-Fallback: Middleware ohne Pfad – greift nur, wenn keine Route oben gepasst hat
app.use((req, res) => {
  res.status(404).json({ fehler: `Route ${req.method} ${req.originalUrl} existiert nicht` });
});

app.use(errorHandler);                // muss NACH den Routen stehen (ganz unten)

export default app;                   // die fertige App exportieren (NICHT starten)
