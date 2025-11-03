import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSampleRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/sample-requests", async (req, res) => {
    try {
      const validatedData = insertSampleRequestSchema.parse(req.body);
      const sampleRequest = await storage.createSampleRequest(validatedData);
      res.json(sampleRequest);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/sample-requests", async (_req, res) => {
    try {
      const requests = await storage.getAllSampleRequests();
      res.json(requests);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
