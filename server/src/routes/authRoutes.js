import { Router } from "express";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "../db.js";
import { signToken, protect } from "../middleware/auth.js";

const router = Router();

const withoutPassword = (user) => {
  const { passwordHash, ...safeUser } = user;
  void passwordHash;
  return safeUser;
};

router.post("/register", async (req, res) => {
  const { fullName, email, password, role = "candidate", company } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: "Full name, email, and password are required." });
  }
  if (!["candidate", "recruiter", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role." });
  }

  const db = readDb();
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = db.users.find((u) => u.email === normalizedEmail);
  if (existingUser) {
    return res.status(409).json({ message: "User already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: randomUUID(),
    fullName,
    email: normalizedEmail,
    role,
    company: company || null,
    skills: [],
    bio: "",
    resume: null,
    passwordHash,
    createdAt: new Date().toISOString()
  };

  db.users.push(user);
  await writeDb(db);

  const token = signToken(user);
  res.status(201).json({
    message: "Account created successfully.",
    token,
    user: withoutPassword(user)
  });
});

router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;
  const db = readDb();
  const user = db.users.find(
    (u) => u.email === String(email || "").toLowerCase().trim()
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  const match = await bcrypt.compare(password || "", user.passwordHash);
  if (!match) {
    return res.status(401).json({ message: "Invalid email or password." });
  }
  if (role && user.role !== role) {
    return res.status(403).json({ message: `This account is registered as ${user.role}.` });
  }

  const token = signToken(user);
  res.json({
    message: "Login successful.",
    token,
    user: withoutPassword(user)
  });
});

router.get("/profile", protect, (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json(withoutPassword(user));
});

router.put("/profile", protect, async (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });

  const { fullName, bio, skills, company } = req.body;
  if (fullName !== undefined) user.fullName = fullName;
  if (bio !== undefined) user.bio = bio;
  if (skills !== undefined) user.skills = skills;
  if (company !== undefined) user.company = company;

  await writeDb(db);
  res.json(withoutPassword(user));
});

export default router;
