import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInstitutionSchema, insertTeacherSchema, insertReviewSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Institutions endpoints
  app.get("/api/institutions", async (req, res) => {
    try {
      const institutions = await storage.getAllInstitutions();
      res.json(institutions);
    } catch (error) {
      console.error("Error fetching institutions:", error);
      res.status(500).json({ error: "Failed to fetch institutions" });
    }
  });

  app.post("/api/institutions", async (req, res) => {
    try {
      const validatedData = insertInstitutionSchema.parse(req.body);
      const institution = await storage.createInstitution(validatedData);
      res.status(201).json(institution);
    } catch (error) {
      console.error("Error creating institution:", error);
      res.status(400).json({ error: "Invalid institution data" });
    }
  });

  // Teachers endpoints
  app.get("/api/teachers", async (req, res) => {
    try {
      const teachers = await storage.getAllTeachersWithStats();
      res.json(teachers);
    } catch (error) {
      console.error("Error fetching teachers:", error);
      res.status(500).json({ error: "Failed to fetch teachers" });
    }
  });

  app.get("/api/teachers/:id", async (req, res) => {
    try {
      const teacher = await storage.getTeacherWithStats(req.params.id);
      if (!teacher) {
        return res.status(404).json({ error: "Teacher not found" });
      }
      res.json(teacher);
    } catch (error) {
      console.error("Error fetching teacher:", error);
      res.status(500).json({ error: "Failed to fetch teacher" });
    }
  });

  app.post("/api/teachers", async (req, res) => {
    try {
      const validatedData = insertTeacherSchema.parse(req.body);
      const teacher = await storage.createTeacher(validatedData);
      res.status(201).json(teacher);
    } catch (error) {
      console.error("Error creating teacher:", error);
      res.status(400).json({ error: "Invalid teacher data" });
    }
  });

  // Reviews endpoints
  app.get("/api/reviews/:teacherId", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByTeacher(req.params.teacherId);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Failed to fetch reviews" });
    }
  });

  app.post("/api/reviews", async (req, res) => {
    try {
      const validatedData = insertReviewSchema.parse(req.body);
      const review = await storage.createReview(validatedData);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(400).json({ error: "Invalid review data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
