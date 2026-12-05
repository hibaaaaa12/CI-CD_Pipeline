// server/index.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { randomUUID } = require("crypto");
const UNLOCK_DATE = new Date(process.env.UNLOCK_DATE || "2027-01-01T00:00:00Z");
const isUnlocked = () => Date.now() >= UNLOCK_DATE.getTime();


const FILE = process.env.DATA_FILE || "./data.json";
const PORT = process.env.PORT || 5000;


const load = () =>
  fs.existsSync(FILE)
    ? JSON.parse(fs.readFileSync(FILE))
    : { users: [], letters: [] };
const save = (db) => fs.writeFileSync(FILE, JSON.stringify(db, null, 2));

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Create user
app.post("/api/users", (req, res) => {
  const username = (req.body.username || "").trim();
  const email = (req.body.email || "").trim().toLowerCase();

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  if (username.length < 2) {
    return res.status(400).json({ message: "Username must be at least 2 characters" });
  }

  const db = load();
  if (db.users.some((u) => u.email === email)) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const user = { id: randomUUID(), username, email };
  db.users.push(user);
  save(db);

  res.status(201).json({ data: { user } });
});

// Create letter
app.post("/api/letters", (req, res) => {
  const { userId, type, content } = req.body;

  if (!userId || !type || !content) {
    return res.status(400).json({ message: "userId, type and content are required" });
  }

  const db = load();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  if (db.letters.some((l) => l.userId === userId && l.type === type)) {
    return res.status(400).json({ message: "Letter already submitted" });
  }

  const letter = {
    id: randomUUID(),
    userId,
    type,
    content,
    sender: user.username,
    receiver: type === "self" ? `Future ${user.username}` : "Verivery",
    writtenDate: new Date().toISOString(),
  };
  db.letters.push(letter);
  save(db);

  res.status(201).json({ data: { letter } });
});

app.get("/api/letters/user/:userId", (req, res) => {
  const db = load();
  if (!db.users.some((u) => u.id === req.params.userId)) {
    return res.status(404).json({ message: "User not found" });
  }

  const letters = db.letters
    .filter((l) => l.userId === req.params.userId)
    .sort((a, b) => (a.type === "self" ? 0 : 1) - (b.type === "self" ? 0 : 1));

  res.json({ data: { letters } });
});

app.get("/api/letters/event-status", (req, res) => {
  res.json({
    data: { event: { unlockDate: UNLOCK_DATE.toISOString(), isUnlocked: isUnlocked() } },
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));