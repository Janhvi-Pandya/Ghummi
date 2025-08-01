import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { openaiService } from "./services/openai";
import { qllooService } from "./services/qloo";
import { googlePlacesService } from "./services/google-places";
import { insertItinerarySchema, insertChatMessageSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function registerRoutes(app: Express): Promise<Server> {
  
  /**
   * Main itinerary generation endpoint
   * Implements 3-step cultural intelligence pipeline:
   * 1. OpenAI analyzes taste profile from natural language
   * 2. Qloo finds culturally aligned venues using 3.7B entity knowledge graph
   * 3. Google Places enhances with real photos and ratings
   */
  app.post("/api/itinerary/generate", async (req, res) => {
    try {
      const { userInput, destination, days: requestedDays = 3, venuesPerDay = 4 } = req.body;
      
      if (!userInput || !destination) {
        return res.status(400).json({ message: "User input and destination are required" });
      }

      // Validate and clamp parameters to supported ranges (1-7 days, 1-7 venues per day)
      // This prevents API abuse and ensures reasonable response times
      const validDays = Math.min(Math.max(parseInt(requestedDays) || 3, 1), 7);
      const validVenuesPerDay = Math.min(Math.max(parseInt(venuesPerDay) || 4, 1), 7);
      
      console.log(`[Itinerary] Generating ${validDays} day(s) with ${validVenuesPerDay} places per day for ${destination}`);

      // Step 1: Analyze taste profile with OpenAI
      const tasteProfile = await openaiService.analyzeTasteProfile(userInput, destination);
      
      // Step 2: Get culturally aligned venues from Qloo
      const qllooVenues = await qllooService.searchByTasteProfile(tasteProfile, destination);
      
      // Step 3: Generate itinerary with OpenAI
      const generatedDays = await openaiService.generateItinerary(destination, tasteProfile, qllooVenues, validDays, validVenuesPerDay);
      
      // Step 4: Enhance with real venue photos from Google Places
      for (const day of generatedDays) {
        for (const section of day.sections) {
          for (const venue of section.venues) {
            try {
              const photoData = await googlePlacesService.getVenuePhoto(
                venue.name, 
                venue.category, 
                destination
              );
              venue.imageUrl = photoData.photoUrl;
              (venue as any).isGooglePhoto = photoData.isGooglePhoto;
              if (photoData.rating) {
                (venue as any).rating = photoData.rating;
              }
            } catch (error) {
              console.error(`Failed to get photo for ${venue.name}:`, error);
              // Keep existing fallback image
            }
          }
        }
      }
      
      // Step 5: Store itinerary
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

  // Edit itinerary - add/remove venues, change venue count per day
  app.post("/api/itinerary/:id/edit", async (req, res) => {
    try {
      const { id } = req.params;
      const { day, action, venueId, newVenueCount, preferences } = req.body;
      
      const itinerary = await storage.getItinerary(id);
      if (!itinerary) {
        return res.status(404).json({ message: "Itinerary not found" });
      }

      const days = itinerary.venues as any[];
      const targetDay = days.find(d => d.day === day);
      
      if (!targetDay) {
        return res.status(400).json({ message: "Invalid day specified" });
      }

      let updatedDays = [...days];
      let explanation = "";

      switch (action) {
        case 'add_venue':
          // Get additional venues from Qloo
          const additionalVenues = await qllooService.searchByTasteProfile(
            itinerary.tasteProfile as any, 
            itinerary.destination
          );
          
          if (additionalVenues.length > 0) {
            const newVenue = additionalVenues[0];
            // Add to afternoon section by default
            const afternoonSection = targetDay.sections.find((s: any) => s.timeOfDay === 'afternoon');
            if (afternoonSection) {
              afternoonSection.venues.push({
                name: newVenue.name,
                category: newVenue.category,
                description: newVenue.description,
                neighborhood: newVenue.location.neighborhood || newVenue.location.city,
                culturalAlignment: `This venue aligns with your taste preferences: ${newVenue.attributes.join(', ')}`,
                timeOfDay: 'afternoon',
                day: day,
                imageUrl: newVenue.imageUrl,
                address: `${newVenue.location.neighborhood}, ${newVenue.location.city}`
              });
              explanation = `Added ${newVenue.name} to your afternoon in ${newVenue.location.neighborhood}`;
            }
          }
          break;
          
        case 'remove_venue':
          // Remove venue from all sections
          targetDay.sections.forEach((section: any) => {
            section.venues = section.venues.filter((v: any) => v.name !== venueId);
          });
          explanation = `Removed venue from day ${day}`;
          break;
          
        case 'change_venues_count':
          if (newVenueCount && newVenueCount !== targetDay.sections.reduce((total: number, section: any) => total + section.venues.length, 0)) {
            // Regenerate day with new venue count
            const qllooVenues = await qllooService.searchByTasteProfile(itinerary.tasteProfile as any, itinerary.destination);
            const newDay = await openaiService.generateItinerary(
              itinerary.destination, 
              itinerary.tasteProfile as any, 
              qllooVenues, 
              1, 
              newVenueCount
            );
            
            if (newDay.length > 0) {
              updatedDays = updatedDays.map(d => d.day === day ? { ...newDay[0], day } : d);
              explanation = `Updated day ${day} to include ${newVenueCount} venues`;
            }
          }
          break;
      }

      // Update stored itinerary
      const updated = await storage.updateItinerary(id, {
        venues: updatedDays
      });

      // Add assistant response about the edit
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
      console.error("Error editing itinerary:", error);
      res.status(500).json({ 
        message: "Failed to edit itinerary",
        error: (error as Error).message 
      });
    }
  });

  // Famous places endpoint - Coming Soon
  app.get('/api/famous-places', async (req, res) => {
    res.json({
      message: "Coming Soon",
      description: "Famous places discovery feature is being enhanced and will be available soon!"
    });
  });

  // Get venue photos endpoint
  app.post("/api/venues/photos", async (req, res) => {
    try {
      const { venues, location } = req.body;
      
      if (!venues || !Array.isArray(venues)) {
        return res.status(400).json({ message: "Venues array is required" });
      }

      const venuesWithPhotos = await googlePlacesService.getVenuePhotos(
        venues.map(v => ({
          name: v.name,
          category: v.category,
          location: location || v.location || 'Unknown'
        }))
      );

      res.json({ venues: venuesWithPhotos });
    } catch (error) {
      console.error("Error getting venue photos:", error);
      res.status(500).json({ 
        message: "Failed to get venue photos", 
        error: (error as Error).message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
