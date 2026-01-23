import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8080;

// CORS configuration
app.use(
  cors({
    origin: [
      "https://focusflow-frontendabc-9293i2y2c.vercel.app", // Vercel frontend
      "http://localhost:5173", // Local dev
    ],
    methods: ["GET", "POST", "PUT"], // allowed HTTP methods
    credentials: true,
  })
);

app.use(express.json());

// In-memory tasks storage
let tasks = [{ id: 0, name: "No active task", lastSession: 0 }];
let nextId = 1; // for new tasks

// Health check route
app.get("/", (req, res) => {
  res.send("FocusFlow backend is running 🚀");
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post("/tasks", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Task name required" });

  const newTask = { id: nextId++, name, lastSession: 0 };
  tasks.push(newTask);
  res.json(tasks);
});

// Update lastSession for a task by id
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { lastSession } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });

  tasks[taskIndex].lastSession = lastSession;
  res.json(tasks[taskIndex]);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
