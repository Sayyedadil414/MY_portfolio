import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import { createServer as createViteServer } from "vite";
import { resumeRouter } from "./server/resume.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd =
  process.argv.includes("--prod") || String(process.env.NODE_ENV).toLowerCase() === "production";
const PORT = Number(process.env.PORT) || 3000;

async function main() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "portfolio" });
  });
  app.use("/api/resume", resumeRouter);

  if (isProd) {
    const dist = path.join(__dirname, "dist");
    if (!fs.existsSync(dist)) {
      console.error("Pehle `npm run build` chalao — `dist/` folder missing hai.");
      process.exit(1);
    }
    app.use(express.static(dist));
    app.get("*", (req, res) => {
      if (req.path.startsWith("/api")) {
        return res.status(404).json({ error: "Not found" });
      }
      res.sendFile(path.join(dist, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      root: __dirname,
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  });

  app.listen(PORT, () => {
    console.log(`\n  Portfolio:  http://localhost:${PORT}\n`);
    if (!process.env.ADMIN_API_KEY) {
      console.warn("  (ADMIN_API_KEY missing — resume upload band)\n");
    }
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
