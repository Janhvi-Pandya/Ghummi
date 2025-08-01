import OpenAI from "openai";
import { TasteProfile, Venue, ItineraryDay } from "@shared/schema";

// Initialize OpenAI client with GPT-4o - the newest model released May 13, 2024
// Uses environment variable fallback pattern for different deployment scenarios
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export class OpenAIService {
  /**
   * Analyzes user's cultural preferences and extracts structured taste profile
   * Uses GPT-4o to parse natural language into categorized preferences
   * This is the first step in our 3-API cultural intelligence pipeline
   */
  async analyzeTasteProfile(userInput: string, destination: string): Promise<TasteProfile> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are Ghummi, an AI travel assistant that analyzes cultural preferences to create personalized travel itineraries. 

            Analyze the user's input and extract their taste profile across different cultural domains. Focus on understanding their aesthetic preferences, cultural alignment, and what they want to avoid.

            Respond with JSON in this exact format:
            {
              "aestheticPreferences": ["array of aesthetic styles they prefer"],
              "culturalAlignment": ["array of cultural themes they connect with"],
              "movieTaste": ["array of films, directors, or film styles mentioned"],
              "musicTaste": ["array of music genres, artists, or styles mentioned"],
              "foodTaste": ["array of food preferences, restaurant styles, or dining experiences"],
              "designTaste": ["array of design styles, architecture, or spatial preferences"],
              "avoidances": ["array of things they explicitly want to avoid"]
            }`
          },
          {
            role: "user",
            content: `Destination: ${destination}\n\nUser preferences: ${userInput}`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result as TasteProfile;
    } catch (error) {
      throw new Error("Failed to analyze taste profile: " + (error as Error).message);
    }
  }

  /**
   * Generates structured itinerary from Qloo venue recommendations
   * Organizes venues by day, time period, and neighborhood for optimal travel flow
   * Ensures exact venue count matching user requirements (critical for accuracy)
   */
  async generateItinerary(
    destination: string, 
    tasteProfile: TasteProfile, 
    qllooVenues: any[],
    days: number = 3,
    venuesPerDay: number = 4
  ): Promise<ItineraryDay[]> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are Ghummi, an AI travel assistant. Create a ${days}-day personalized itinerary based on the user's taste profile and culturally aligned venues from Qloo.

            CRITICAL: The itinerary MUST be specifically for ${destination}. Every venue, restaurant, and recommendation must actually exist in ${destination}. Do not include venues from other cities.

            Important guidelines:
            - ALL venues must be actual places that exist in ${destination}
            - Organize venues by actual neighborhoods in ${destination}
            - Explain WHY each venue matches the user's taste
            - Focus on cultural fit over popularity
            - Include hidden gems and local-only spots specific to ${destination}
            - CRITICAL: Include EXACTLY ${venuesPerDay} venues per day total, no more, no less
            - Each day must have exactly ${venuesPerDay} venues distributed across time periods
            - Example for 4 venues per day: 2 morning + 1 afternoon + 1 evening OR 1 morning + 2 afternoon + 1 evening
            - Example for 3 venues per day: 1 morning + 1 afternoon + 1 evening
            - Example for 2 venues per day: 1 morning + 1 afternoon OR 1 afternoon + 1 evening
            - NEVER exceed ${venuesPerDay} venues per day, NEVER have fewer than ${venuesPerDay} venues per day
            - Be warm, intelligent, and culturally savvy in explanations
            - Use real neighborhood names from ${destination}
            - Ensure venues are geographically sensible and accessible within ${destination}

            Respond with JSON in this format:
            {
              "days": [
                {
                  "day": 1,
                  "sections": [
                    {
                      "timeOfDay": "morning",
                      "neighborhood": "District Name",
                      "timeRange": "9:00 AM - 12:00 PM",
                      "venues": [
                        {
                          "name": "Venue Name",
                          "category": "Coffee/Restaurant/Art/etc",
                          "description": "Detailed explanation of why this matches user's taste",
                          "neighborhood": "District Name",
                          "culturalAlignment": "Specific taste connection explanation",
                          "timeOfDay": "morning",
                          "day": 1,
                          "imageUrl": null,
                          "address": "approximate address"
                        }
                      ]
                    }
                  ]
                }
              ]
            }`
          },
          {
            role: "user",
            content: `Destination: ${destination}
            
Taste Profile: ${JSON.stringify(tasteProfile, null, 2)}

Qloo Venues: ${JSON.stringify(qllooVenues.slice(0, 20), null, 2)}

Create a ${days}-day itinerary that perfectly matches this taste profile.`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return result.days as ItineraryDay[];
    } catch (error) {
      throw new Error("Failed to generate itinerary: " + (error as Error).message);
    }
  }

  async modifyItinerary(
    currentItinerary: ItineraryDay[],
    modificationRequest: string,
    tasteProfile: TasteProfile
  ): Promise<{ updatedItinerary: ItineraryDay[], explanation: string }> {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `You are Ghummi, helping modify a personalized travel itinerary. 

            The user wants to make changes to their itinerary. Analyze their request and provide:
            1. Updated itinerary with the requested changes
            2. Explanation of what was changed and why the new option fits their taste

            Keep the same cultural alignment and taste-based approach. Maintain neighborhood grouping when possible.

            Respond with JSON in this format:
            {
              "updatedItinerary": [same format as original itinerary],
              "explanation": "Friendly explanation of the changes made"
            }`
          },
          {
            role: "user",
            content: `Current Itinerary: ${JSON.stringify(currentItinerary, null, 2)}

Taste Profile: ${JSON.stringify(tasteProfile, null, 2)}

Modification Request: ${modificationRequest}`
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return {
        updatedItinerary: result.updatedItinerary as ItineraryDay[],
        explanation: result.explanation as string
      };
    } catch (error) {
      throw new Error("Failed to modify itinerary: " + (error as Error).message);
    }
  }
}

export const openaiService = new OpenAIService();
