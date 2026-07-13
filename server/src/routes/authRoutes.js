import { Router } from "express";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { body, validationResult } from "express-validator";
import { readDb, writeDb } from "../db.js";
import { signToken, protect } from "../middleware/auth.js";

const router = Router();

const withoutPassword = (user) => {
  const { passwordHash, ...safeUser } = user;
  void passwordHash;
  return safeUser;
};

// Validation middleware helper
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }
  next();
};

// Register validation rules
const registerRules = [
  body("fullName")
    .trim()
    .notEmpty().withMessage("Full name is required.")
    .isLength({ min: 2 }).withMessage("Full name must be at least 2 characters."),

  body("email")
    .trim()
    .notEmpty().withMessage("Email is required.")
    .isEmail().withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .notEmpty().withMessage("Password is required.")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters.")
    .matches(/\d/).withMessage("Password must contain at least one number."),

  body("role")
    .optional()
    .isIn(["candidate", "recruiter", "admin"]).withMessage("Invalid role."),
];

// Login validation rules
const loginRules = [
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required.")
    .isEmail().withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("password")
    .notEmpty().withMessage("Password is required."),
];

router.post("/register", registerRules, validate, async (req, res) => {
  const { fullName, email, password, role = "candidate", company } = req.body;

  const db = readDb();
  const existingUser = db.users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: randomUUID(),
    fullName,
    email,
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

router.post("/login", loginRules, validate, async (req, res) => {
  const { email, password, role } = req.body;
  const db = readDb();
  const user = db.users.find((u) => u.email === email);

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

router.put("/profile", protect, [
  body("fullName").optional().trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters."),
  body("bio").optional().trim().isLength({ max: 500 }).withMessage("Bio must be under 500 characters."),
], validate, async (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });

  const { fullName, bio, skills, company, companyMeta } = req.body;
  if (fullName !== undefined) user.fullName = fullName;
  if (bio !== undefined) user.bio = bio;
  if (skills !== undefined) user.skills = skills;
  if (company !== undefined) user.company = company;
  if (companyMeta !== undefined) user.companyMeta = companyMeta;

  await writeDb(db);
  res.json(withoutPassword(user));
});

// Change password
router.put("/change-password", protect, [
  body("currentPassword").notEmpty().withMessage("Current password is required."),
  body("newPassword")
    .isLength({ min: 6 }).withMessage("New password must be at least 6 characters.")
    .matches(/\d/).withMessage("New password must contain at least one number."),
], validate, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: "User not found." });

  const match = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!match) {
    return res.status(401).json({ message: "Current password is incorrect." });
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);
  await writeDb(db);

  res.json({ message: "Password changed successfully." });
});

export default router;