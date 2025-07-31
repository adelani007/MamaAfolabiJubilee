import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRsvpSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create RSVP
  app.post("/api/rsvps", async (req, res) => {
    try {
      const validatedData = insertRsvpSchema.parse(req.body);
      
      // Check if email already exists
      const existingRsvp = await storage.getRsvpByEmail(validatedData.email);
      if (existingRsvp) {
        return res.status(400).json({ 
          message: "An RSVP with this email already exists. Please contact us if you need to update your response." 
        });
      }

      const rsvp = await storage.createRsvp(validatedData);
      res.status(201).json(rsvp);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid RSVP data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create RSVP" });
    }
  });

  // Get all RSVPs (for admin/organizer use)
  app.get("/api/rsvps", async (req, res) => {
    try {
      const rsvps = await storage.getAllRsvps();
      res.json(rsvps);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch RSVPs" });
    }
  });

  // Get RSVP by email (for checking existing RSVP)
  app.get("/api/rsvps/check/:email", async (req, res) => {
    try {
      const email = decodeURIComponent(req.params.email);
      const rsvp = await storage.getRsvpByEmail(email);
      res.json({ exists: !!rsvp, rsvp: rsvp || null });
    } catch (error) {
      res.status(500).json({ message: "Failed to check RSVP" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
