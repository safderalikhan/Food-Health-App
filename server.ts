import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "NutriMind AI API is running" });
  });

  // Mock Nutrition Data API
  app.get("/api/nutrition/suggestions", (req, res) => {
    res.json([
      { id: 1, name: "Avocado Toast", calories: 350, protein: 8, carbs: 45, fats: 18 },
      { id: 2, name: "Grilled Salmon", calories: 450, protein: 42, carbs: 0, fats: 25 },
      { id: 3, name: "Quinoa Salad", calories: 320, protein: 12, carbs: 55, fats: 10 },
    ]);
  });

  // Vite middleware for development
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
