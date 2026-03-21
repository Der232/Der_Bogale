import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.projects.list.path, async (req, res) => {
    const list = await storage.getProjects();
    res.json(list);
  });

  app.get(api.experiences.list.path, async (req, res) => {
    const list = await storage.getExperiences();
    res.json(list);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/admin/messages", async (req, res) => {
    const list = await storage.getMessages();
    res.json(list);
  });

  // Seed database if empty
  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const { db } = await import("./db");
  const { projects, experiences } = await import("@shared/schema");
  
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await db.insert(projects).values([
      {
        title: "E-Commerce Web Application",
        description: "Built a comprehensive web application integrating front-end frameworks with back-end databases.",
        category: "Full-Stack Development"
      },
      {
        title: "Cross-Platform Mobile App",
        description: "Developed a cross-platform mobile application using Flutter for local clients.",
        category: "Mobile App Development"
      },
      {
        title: "RESTful API Service",
        description: "Created and implemented RESTful APIs for seamless data communication between server and client.",
        category: "API Design"
      }
    ]);
  }

  const existingExperiences = await storage.getExperiences();
  if (existingExperiences.length === 0) {
    await db.insert(experiences).values([
      {
        role: "Web Developer Freelancer",
        company: "Self-Employed (Adama)",
        period: "2024 - Present",
        description: "Design and develop responsive websites and web applications for local clients. Apply full-stack development skills to build and maintain dynamic web solutions. Manage all aspects of the development process, from client consultation to deployment."
      }
    ]);
  }
}
