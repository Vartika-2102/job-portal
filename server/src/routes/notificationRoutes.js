import { Router } from "express";
import { readDb, writeDb } from "../db.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.get("/", protect, (req, res) => {
  const db = readDb();
  const notifications = db.notifications.filter(
    (n) => n.role === req.user.role || n.userId === req.user.id
  );
  res.json(notifications);
});

router.patch("/:id", protect, async (req, res) => {
  const db = readDb();
  const notification = db.notifications.find((n) => n.id === req.params.id);
  if (!notification) return res.status(404).json({ message: "Notification not found." });

  Object.assign(notification, req.body);
  await writeDb(db);
  res.json(notification);
});

router.patch("/read/all", protect, async (req, res) => {
  const db = readDb();
  db.notifications.forEach((n) => {
    if (n.role === req.user.role || n.userId === req.user.id) n.unread = false;
  });
  await writeDb(db);
  res.json({ message: "All notifications marked as read." });
});

router.delete("/:id", protect, async (req, res) => {
  const db = readDb();
  db.notifications = db.notifications.filter((n) => n.id !== req.params.id);
  await writeDb(db);
  res.status(204).end();
});

export default router;
