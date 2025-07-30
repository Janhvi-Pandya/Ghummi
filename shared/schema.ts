import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const itineraries = pgTable("itineraries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userInput: text("user_input").notNull(),
  destination: text("destination").notNull(),
  tasteProfile: jsonb("taste_profile").notNull(),
  venues: jsonb("venues").notNull(),
  chatMessages: jsonb("chat_messages").default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const venues = pgTable("venues", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  neighborhood: text("neighborhood").notNull(),
  culturalAlignment: text("cultural_alignment").notNull(),
  timeOfDay: text("time_of_day").notNull(),
  day: integer("day").notNull(),
  imageUrl: text("image_url"),
  address: text("address"),
  qllooData: jsonb("qlloo_data"),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  itineraryId: varchar("itinerary_id").references(() => itineraries.id),
  role: text("role").notNull(), // 'user' | 'assistant'
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Insert schemas
export const insertItinerarySchema = createInsertSchema(itineraries).omit({
  id: true,
  createdAt: true,
});

export const insertVenueSchema = createInsertSchema(venues).omit({
  id: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

// Types
export type Itinerary = typeof itineraries.$inferSelect;
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;

export type Venue = typeof venues.$inferSelect;
export type InsertVenue = z.infer<typeof insertVenueSchema>;

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

// Extended types for API responses
export interface TasteProfile {
  aestheticPreferences: string[];
  culturalAlignment: string[];
  movieTaste: string[];
  musicTaste: string[];
  foodTaste: string[];
  designTaste: string[];
  avoidances: string[];
}

export interface GeneratedItinerary {
  id: string;
  destination: string;
  tasteProfile: TasteProfile;
  days: ItineraryDay[];
  chatMessages: ChatMessage[];
}

export interface ItineraryDay {
  day: number;
  sections: ItinerarySection[];
}

export interface ItinerarySection {
  timeOfDay: 'morning' | 'afternoon' | 'evening';
  neighborhood: string;
  timeRange: string;
  venues: Venue[];
}

export interface ItineraryRequest {
  destination: string;
  tasteProfile: TasteProfile;
  days: number;
  venuesPerDay?: number;
}

export interface EditItineraryRequest {
  itineraryId: string;
  day: number;
  action: 'add_venue' | 'remove_venue' | 'replace_venue' | 'change_venues_count';
  venueId?: string;
  newVenueCount?: number;
  preferences?: string;
}

export interface ModificationRequest {
  itineraryId: string;
  request: string;
  type: 'swap' | 'add' | 'remove' | 'modify';
}
