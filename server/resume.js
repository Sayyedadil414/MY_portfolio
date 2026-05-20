import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { requireAdmin } from "./auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
const META_FILE = path.join(UPLOAD_DIR, "resume-meta.json");

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function readMeta() {
  try {
    const raw = fs.readFileSync(META_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return { filename: null };
  }
}

function writeMeta(meta) {
  ensureUploadDir();
  fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 2), "utf8");
}

const storage = multer.diskStorage({
  destination(_req, _file, cb) {
    ensureUploadDir();
    cb(null, UPLOAD_DIR);
  },
  filename(_req, file, cb) {
    const ext = path.extname(file.originalname) || ".png";
    cb(null, `resume${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const fileExt = path.extname(file.originalname).toLowerCase();
    const ok =
      /^image\/(jpeg|png|webp|gif)$/i.test(file.mimetype) ||
      /^application\/(pdf|x-pdf)$/i.test(file.mimetype) ||
      fileExt === ".pdf";
    if (!ok) {
      return cb(new Error("Sirf PDF ya image (JPEG, PNG, WebP, GIF) allowed hai."));
    }
    cb(null, true);
  },
});

export const resumeRouter = express.Router();

resumeRouter.get("/info", (_req, res) => {
  ensureUploadDir();
  const meta = readMeta();
  res.json({
    hasResume: Boolean(meta.filename),
    filename: meta.filename,
    updatedAt: meta.updatedAt || null,
  });
});

resumeRouter.get("/file", (_req, res) => {
  ensureUploadDir();
  const meta = readMeta();
  if (!meta.filename) {
    return res.status(404).json({ error: "Abhi tak koi resume upload nahi hua." });
  }
  const filePath = path.join(UPLOAD_DIR, meta.filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File server par nahi mili." });
  }
  res.sendFile(filePath);
});

resumeRouter.post("/upload", requireAdmin, (req, res) => {
  upload.single("resume")(req, res, (err) => {
    if (err) {
      const msg = err.message || "Upload failed";
      return res.status(400).json({ error: msg });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Koi file nahi mili. Field name: resume" });
    }
    const meta = {
      filename: req.file.filename,
      updatedAt: new Date().toISOString(),
    };
    writeMeta(meta);
    res.json({ ok: true, ...meta });
  });
});

resumeRouter.delete("/", requireAdmin, (_req, res) => {
  ensureUploadDir();
  const meta = readMeta();
  if (meta.filename) {
    const filePath = path.join(UPLOAD_DIR, meta.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
  writeMeta({ filename: null, updatedAt: null });
  res.json({ ok: true, deleted: true });
});
