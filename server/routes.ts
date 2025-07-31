import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRsvpSchema, insertGiftItemSchema, updateGiftItemSchema } from "@shared/schema";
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

  // Gift Registry Routes

  // Get all gift items
  app.get("/api/gifts", async (req, res) => {
    try {
      const gifts = await storage.getAllGiftItems();
      res.json(gifts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gift items" });
    }
  });

  // Create new gift item (admin only)
  app.post("/api/gifts", async (req, res) => {
    try {
      const validatedData = insertGiftItemSchema.parse(req.body);
      const gift = await storage.createGiftItem(validatedData);
      res.status(201).json(gift);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid gift item data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create gift item" });
    }
  });

  // Update gift item (mark as purchased)
  app.patch("/api/gifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateGiftItemSchema.parse(req.body);
      const gift = await storage.updateGiftItem(id, validatedData);
      res.json(gift);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid update data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to update gift item" });
    }
  });

  // Delete gift item (admin only)
  app.delete("/api/gifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteGiftItem(id);
      if (success) {
        res.json({ message: "Gift item deleted successfully" });
      } else {
        res.status(404).json({ message: "Gift item not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to delete gift item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
