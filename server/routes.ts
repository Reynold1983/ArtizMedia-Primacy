import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAssessmentSchema, insertContactSchema, insertFranchiseSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/assessment", async (req, res) => {
    try {
      const validatedData = insertAssessmentSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const validationError = fromError(validatedData.error);
        return res.status(400).json({ 
          message: validationError.toString() 
        });
      }

      const assessment = await storage.createAssessment(validatedData.data);
      
      return res.status(201).json({ 
        message: "Assessment request submitted successfully",
        id: assessment.id 
      });
    } catch (error) {
      console.error("Error creating assessment:", error);
      return res.status(500).json({ 
        message: "Failed to submit assessment request" 
      });
    }
  });

  app.get("/api/assessment", async (req, res) => {
    try {
      const assessments = await storage.getAssessments();
      return res.json(assessments);
    } catch (error) {
      console.error("Error fetching assessments:", error);
      return res.status(500).json({ 
        message: "Failed to fetch assessments" 
      });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const validationError = fromError(validatedData.error);
        return res.status(400).json({ 
          message: validationError.toString() 
        });
      }

      const contact = await storage.createContact(validatedData.data);
      
      return res.status(201).json({ 
        message: "Contact inquiry submitted successfully",
        id: contact.id 
      });
    } catch (error) {
      console.error("Error creating contact inquiry:", error);
      return res.status(500).json({ 
        message: "Failed to submit contact inquiry" 
      });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      return res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      return res.status(500).json({ 
        message: "Failed to fetch contacts" 
      });
    }
  });

  app.post("/api/franchise", async (req, res) => {
    try {
      const validatedData = insertFranchiseSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const validationError = fromError(validatedData.error);
        return res.status(400).json({ 
          message: validationError.toString() 
        });
      }

      const franchise = await storage.createFranchise(validatedData.data);
      
      return res.status(201).json({ 
        message: "Franchise inquiry submitted successfully",
        id: franchise.id 
      });
    } catch (error) {
      console.error("Error creating franchise inquiry:", error);
      return res.status(500).json({ 
        message: "Failed to submit franchise inquiry" 
      });
    }
  });

  app.get("/api/franchise", async (req, res) => {
    try {
      const franchises = await storage.getFranchises();
      return res.json(franchises);
    } catch (error) {
      console.error("Error fetching franchises:", error);
      return res.status(500).json({ 
        message: "Failed to fetch franchises" 
      });
    }
  });

  return httpServer;
}
