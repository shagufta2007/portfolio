import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const db = new Database("portfolio.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    tech_stack TEXT NOT NULL,
    live_demo TEXT,
    github_link TEXT
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial projects if empty
const projectCount = db.prepare("SELECT COUNT(*) as count FROM projects").get() as { count: number };
if (projectCount.count === 0) {
  const insert = db.prepare("INSERT INTO projects (title, description, image, tech_stack, live_demo, github_link) VALUES (?, ?, ?, ?, ?, ?)");
  insert.run(
    "Personal Portfolio Website",
    "A modern, responsive portfolio built with React and Tailwind CSS featuring dark mode and smooth animations.",
    "https://picsum.photos/seed/portfolio/800/600",
    "React, Tailwind CSS, Framer Motion",
    "https://example.com",
    "https://github.com/shguftarani"
  );
  insert.run(
    "Restaurant Landing Page",
    "A beautiful landing page for a restaurant with a full menu, reservation system, and backend API.",
    "https://picsum.photos/seed/restaurant/800/600",
    "React, Node.js, Express, SQLite",
    "https://example.com",
    "https://github.com/shguftarani"
  );
  insert.run(
    "Dashboard Web App",
    "A comprehensive admin dashboard with data visualization, user management, and real-time updates.",
    "https://picsum.photos/seed/dashboard/800/600",
    "React, Node.js, MongoDB, Recharts",
    "https://example.com",
    "https://github.com/shguftarani"
  );
}

app.use(express.json());

// API Routes
app.get("/api/projects", (req, res) => {
  const projects = db.prepare("SELECT * FROM projects").all();
  res.json(projects);
});

app.post("/api/projects", (req, res) => {
  const { title, description, image, tech_stack, live_demo, github_link } = req.body;
  try {
    const insert = db.prepare("INSERT INTO projects (title, description, image, tech_stack, live_demo, github_link) VALUES (?, ?, ?, ?, ?, ?)");
    insert.run(title, description, image, tech_stack, live_demo, github_link);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to add project" });
  }
});

app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  try {
    db.prepare("DELETE FROM projects WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete project" });
  }
});

app.get("/api/messages", (req, res) => {
  const messages = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
  res.json(messages);
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const insert = db.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    insert.run(name, email, message);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save message" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
