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
  
  // Generate itinerary from user input
  app.post("/api/itinerary/generate", async (req, res) => {
    try {
      const { userInput, destination, days: requestedDays = 3, venuesPerDay = 4 } = req.body;
      
      if (!userInput || !destination) {
        return res.status(400).json({ message: "User input and destination are required" });
      }

      // Step 1: Analyze taste profile with OpenAI
      const tasteProfile = await openaiService.analyzeTasteProfile(userInput, destination);
      
      // Step 2: Get culturally aligned venues from Qloo
      const qllooVenues = await qllooService.searchByTasteProfile(tasteProfile, destination);
      
      // Step 3: Generate itinerary with OpenAI
      const generatedDays = await openaiService.generateItinerary(destination, tasteProfile, qllooVenues, requestedDays, venuesPerDay);
      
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

  // Famous places endpoint
  app.get('/api/famous-places', async (req, res) => {
    try {
      const city = req.query.city as string;
      if (!city) {
        return res.status(400).json({ error: 'City parameter is required' });
      }

      console.log(`[Famous Places] Getting famous places for: ${city}`);

      // Use OpenAI to get famous places information
      
      const prompt = `You are a travel expert. List the top 8-10 most famous and iconic places to visit in ${city}. 

For each place, provide:
1. Name of the place
2. Brief description (1-2 sentences)
3. Category (Monument, Museum, Landmark, Park, Religious, Architecture, Cultural, Entertainment)
4. Address (if known)
5. Typical opening hours (if applicable)

Format your response as a JSON array with this structure:
[
  {
    "name": "Place Name",
    "description": "Brief description of the place and why it's famous",
    "category": "Monument/Museum/Landmark/etc",
    "address": "Street address if known",
    "openingHours": "Opening hours if applicable"
  }
]

Focus on the most iconic, must-see attractions that tourists should not miss. Include a mix of historical sites, cultural landmarks, and popular attractions.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const famousPlaces = completion.choices[0].message.content;
      
      // Parse the response to extract the places array
      let places: any[] = [];
      try {
        // Try to parse as JSON first
        const responseData = JSON.parse(famousPlaces);
        places = responseData.places || responseData;
      } catch {
        // If not JSON, try to extract JSON from the response
        const jsonMatch = famousPlaces.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          places = JSON.parse(jsonMatch[0]);
        } else {
          // Fallback: create places from text response
          const lines = famousPlaces.split('\n').filter((line: string) => line.trim());
          places = lines.slice(0, 8).map((line: string, index: number) => ({
            name: line.replace(/^\d+\.\s*/, '').trim(),
            description: `Famous landmark in ${city}`,
            category: 'Landmark',
            address: '',
            openingHours: ''
          }));
        }
      }

      // Get photos for each place using Google Places
      const placesWithPhotos = await Promise.all(places.map(async (place) => {
        try {
          const photoData = await googlePlacesService.getVenuePhoto(place.name, place.category, city);
          return {
            ...place,
            photoUrl: photoData?.photoUrl || null,
            isGooglePhoto: photoData?.isGooglePhoto || false,
            rating: photoData?.rating
          };
        } catch (error) {
          console.log(`[Famous Places] No photo found for ${place.name}`);
          return {
            ...place,
            photoUrl: null,
            isGooglePhoto: false,
            rating: null
          };
        }
      }));

      console.log(`[Famous Places] Found ${placesWithPhotos.length} famous places for ${city}`);
      res.json(placesWithPhotos);

    } catch (error) {
      console.error('[Famous Places] Error:', error);
      res.status(500).json({ error: 'Failed to get famous places' });
    }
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
