import { type Itinerary, type InsertItinerary, type Venue, type InsertVenue, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Itinerary operations
  createItinerary(itinerary: InsertItinerary): Promise<Itinerary>;
  getItinerary(id: string): Promise<Itinerary | undefined>;
  updateItinerary(id: string, updates: Partial<Itinerary>): Promise<Itinerary | undefined>;
  
  // Venue operations
  createVenue(venue: InsertVenue): Promise<Venue>;
  getVenuesByItinerary(itineraryId: string): Promise<Venue[]>;
  
  // Chat operations
  addChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(itineraryId: string): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private itineraries: Map<string, Itinerary>;
  private venues: Map<string, Venue>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.itineraries = new Map();
    this.venues = new Map();
    this.chatMessages = new Map();
  }

  async createItinerary(insertItinerary: InsertItinerary): Promise<Itinerary> {
    const id = randomUUID();
    const itinerary: Itinerary = {
      ...insertItinerary,
      id,
      createdAt: new Date(),
      chatMessages: insertItinerary.chatMessages || [],
    };
    this.itineraries.set(id, itinerary);
    return itinerary;
  }

  async getItinerary(id: string): Promise<Itinerary | undefined> {
    return this.itineraries.get(id);
  }

  async updateItinerary(id: string, updates: Partial<Itinerary>): Promise<Itinerary | undefined> {
    const existing = this.itineraries.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.itineraries.set(id, updated);
    return updated;
  }

  async createVenue(insertVenue: InsertVenue): Promise<Venue> {
    const id = randomUUID();
    const venue: Venue = { 
      ...insertVenue, 
      id,
      address: insertVenue.address || null,
      imageUrl: insertVenue.imageUrl || null,
      qllooData: insertVenue.qllooData || null,
    };
    this.venues.set(id, venue);
    return venue;
  }

  async getVenuesByItinerary(itineraryId: string): Promise<Venue[]> {
    return Array.from(this.venues.values()).filter(venue => 
      // In this implementation, venues are stored in the itinerary JSON
      // This method is for potential future use
      false
    );
  }

  async addChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
      itineraryId: insertMessage.itineraryId || null,
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChatMessages(itineraryId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.itineraryId === itineraryId)
      .sort((a, b) => (a.timestamp?.getTime() || 0) - (b.timestamp?.getTime() || 0));
  }
}

export const storage = new MemStorage();
