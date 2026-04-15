import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { ProjectState } from "./src/types";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // In-memory "Database"
  let projects: ProjectState[] = [];

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Project Management
  app.get("/api/projects", (req, res) => {
    res.json(projects);
  });

  app.post("/api/projects", (req, res) => {
    const newProject = req.body;
    projects.push(newProject);
    res.status(201).json(newProject);
  });

  app.put("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    const updatedProject = req.body;
    projects = projects.map(p => p.id === id ? updatedProject : p);
    res.json(updatedProject);
  });

  app.delete("/api/projects/:id", (req, res) => {
    const { id } = req.params;
    projects = projects.filter(p => p.id !== id);
    res.status(204).send();
  });

  app.post("/api/projects/:id/approve-stage", (req, res) => {
    const { id } = req.params;
    const { currentStage, nextStage } = req.body;
    const project = projects.find(p => p.id === id);

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const stages = project.stages as any;
    if (stages[currentStage]) {
      stages[currentStage].status = 'completed';
    }
    if (stages[nextStage]) {
      stages[nextStage].status = 'active';
    }
    project.currentStage = nextStage;

    res.json(project);
  });
  // Simulated Jira Endpoints
  app.post("/api/jira/sync", (req, res) => {
    const { projectId, tasks } = req.body;
    console.log(`Syncing ${tasks.length} tasks for project ${projectId} to Jira...`);
    
    // Simulate network delay and potential failure
    setTimeout(() => {
      if (Math.random() > 0.1) {
        res.json({ success: true, message: "Successfully synced to Jira" });
      } else {
        res.status(500).json({ success: false, message: "Jira API Connection Timeout" });
      }
    }, 2000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
