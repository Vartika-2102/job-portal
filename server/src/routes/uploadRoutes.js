import { Router } from "express";
import { readDb, writeDb } from "../db.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.post("/resume", protect, upload.single("resume"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded." });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });

  user.resume = `/uploads/${req.file.filename}`;
  await writeDb(db);

  res.json({ message: "Resume uploaded successfully.", resume: user.resume });
});

export default router;
