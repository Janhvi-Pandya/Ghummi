import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { openaiService } from "./services/openai";
import { qllooService } from "./services/qloo";
import { insertItinerarySchema, insertChatMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate itinerary from user input
  app.post("/api/itinerary/generate", async (req, res) => {
    try {
      const { userInput, destination, days: requestedDays = 3 } = req.body;
      
      if (!userInput || !destination) {
        return res.status(400).json({ message: "User input and destination are required" });
      }

      // Step 1: Analyze taste profile with OpenAI
      const tasteProfile = await openaiService.analyzeTasteProfile(userInput, destination);
      
      // Step 2: Get culturally aligned venues from Qloo
      const qllooVenues = await qllooService.searchByTasteProfile(tasteProfile, destination);
      
      // Step 3: Generate itinerary with OpenAI
      const generatedDays = await openaiService.generateItinerary(destination, tasteProfile, qllooVenues, requestedDays);
      
      // Step 4: Store itinerary
      const itinerary = await storage.createItinerary({
        userInput,
        destination,
        tasteProfile,
        venues: generatedDays,
        chatMessages: []
      });

      res.json({
        id: itinerary.id,
        destination: itinerary.destination,
        tasteProfile: itinerary.tasteProfile,
        days: itinerary.venues,
        chatMessages: []
      });
    } catch (error) {
      console.error("Error generating itinerary:", error);
      res.status(500).json({ 
        message: "Failed to generate itinerary", 
        error: (error as Error).message 
      });
    }
  });

  // Get itinerary by ID
  app.get("/api/itinerary/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const itinerary = await storage.getItinerary(id);
      
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      const chatMessages = await storage.getChatMessages(id);

      res.json({
        id: itinerary.id,
        destination: itinerary.destination,
        tasteProfile: itinerary.tasteProfile,
        days: itinerary.venues,
        chatMessages
      });
    } catch (error) {
      console.error("Error fetching itinerary:", error);
      res.status(500).json({ 
        message: "Failed to fetch itinerary",
        error: (error as Error).message 
      });
    }
  });

  // Modify itinerary through chat
  app.post("/api/itinerary/:id/modify", async (req, res) => {
    try {
      const { id } = req.params;
      const { request } = req.body;
      
      if (!request) {
        return res.status(400).json({ message: "Modification request is required" });
      }

      const itinerary = await storage.getItinerary(id);
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      // Add user message
      await storage.addChatMessage({
        itineraryId: id,
        role: "user",
        content: request
      });

      // Modify itinerary with OpenAI
      const { updatedItinerary, explanation } = await openaiService.modifyItinerary(
        itinerary.venues as any,
        request,
        itinerary.tasteProfile as any
      );

      // Update stored itinerary
      const updated = await storage.updateItinerary(id, {
        venues: updatedItinerary
      });

      // Add assistant response
      await storage.addChatMessage({
        itineraryId: id,
        role: "assistant", 
        content: explanation
      });

      const allMessages = await storage.getChatMessages(id);

      res.json({
        id: updated?.id,
        destination: updated?.destination,
        tasteProfile: updated?.tasteProfile,
        days: updated?.venues,
        chatMessages: allMessages,
        explanation
      });
    } catch (error) {
      console.error("Error modifying itinerary:", error);
      res.status(500).json({ 
        message: "Failed to modify itinerary",
        error: (error as Error).message 
      });
    }
  });

  // Get venues from Qloo (for testing/debugging)
  app.get("/api/venues/search", async (req, res) => {
    try {
      const { destination, taste } = req.query;
      
      if (!destination) {
        return res.status(400).json({ message: "Destination is required" });
      }

      const venues = await qllooService.findCulturallyAlignedVenues(
        destination as string,
        taste ? [taste as string] : []
      );

      res.json(venues);
    } catch (error) {
      console.error("Error searching venues:", error);
      res.status(500).json({ 
        message: "Failed to search venues",
        error: (error as Error).message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
