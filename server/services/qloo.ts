export interface QlooVenue {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  location: {
    city: string;
    neighborhood?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  culturalScore: number;
  attributes: string[];
  description?: string;
}

export class QlooService {
  private apiKey: string;
  private baseUrl = "https://api.qloo.com/v1";

  constructor() {
    this.apiKey = process.env.QLOO_API_KEY || process.env.QLOO_API_KEY_ENV_VAR || "default_key";
  }

  async findCulturallyAlignedVenues(
    destination: string,
    tasteReferences: string[],
    categories: string[] = ['restaurants', 'cafes', 'bars', 'bookstores', 'galleries', 'music_venues']
  ): Promise<QlooVenue[]> {
    try {
      // In a real implementation, this would make actual API calls to Qloo
      // For now, returning structured mock data that matches the expected format
      const mockVenues: QlooVenue[] = [
        {
          id: "venue_1",
          name: "Blue Bottle Coffee Shinjuku",
          category: "cafe",
          subcategory: "specialty_coffee",
          location: {
            city: destination,
            neighborhood: "Shinjuku",
            coordinates: { lat: 35.6762, lng: 139.7043 }
          },
          culturalScore: 0.92,
          attributes: ["minimalist", "california_style", "single_origin", "natural_light"],
          description: "California-born coffee chain with minimalist aesthetic"
        },
        {
          id: "venue_2", 
          name: "Shibuya Publishing & Booksellers",
          category: "bookstore",
          subcategory: "design_books",
          location: {
            city: destination,
            neighborhood: "Shibuya",
            coordinates: { lat: 35.6598, lng: 139.7006 }
          },
          culturalScore: 0.89,
          attributes: ["curated", "design_focused", "art_books", "architectural"],
          description: "Curated bookstore focusing on design, art, and culture"
        },
        {
          id: "venue_3",
          name: "21_21 Design Sight",
          category: "gallery",
          subcategory: "design_museum", 
          location: {
            city: destination,
            neighborhood: "Roppongi",
            coordinates: { lat: 35.6654, lng: 139.7311 }
          },
          culturalScore: 0.95,
          attributes: ["tadao_ando", "geometric", "cutting_edge", "architectural"],
          description: "Tadao Ando's architectural masterpiece for design exhibitions"
        },
        {
          id: "venue_4",
          name: "Bar Martha",
          category: "bar",
          subcategory: "jazz_bar",
          location: {
            city: destination,
            neighborhood: "Ebisu",
            coordinates: { lat: 35.6469, lng: 139.7101 }
          },
          culturalScore: 0.88,
          attributes: ["intimate", "jazz", "vinyl", "sophisticated"],
          description: "Hidden jazz bar with vinyl collection and live performances"
        },
        {
          id: "venue_5",
          name: "Aoyama Flower Market TEA HOUSE",
          category: "restaurant",
          subcategory: "botanical_dining",
          location: {
            city: destination,
            neighborhood: "Aoyama",
            coordinates: { lat: 35.6717, lng: 139.7238 }
          },
          culturalScore: 0.91,
          attributes: ["botanical", "natural_light", "seasonal", "aesthetic"],
          description: "Restaurant inside a flower shop with fresh flowers and natural light"
        }
      ];

      // Filter venues based on taste references and categories
      return mockVenues.filter(venue => 
        categories.includes(venue.category) && venue.culturalScore > 0.8
      );
    } catch (error) {
      throw new Error("Failed to fetch Qloo venues: " + (error as Error).message);
    }
  }

  async getSimilarVenues(venueId: string, count: number = 5): Promise<QlooVenue[]> {
    try {
      // Mock implementation - in real app would call Qloo API
      return [];
    } catch (error) {
      throw new Error("Failed to get similar venues: " + (error as Error).message);
    }
  }

  async searchByTasteProfile(tasteProfile: any, destination: string): Promise<QlooVenue[]> {
    try {
      // Extract key taste elements for Qloo search
      const searchTerms = [
        ...tasteProfile.aestheticPreferences,
        ...tasteProfile.culturalAlignment,
        ...tasteProfile.musicTaste,
        ...tasteProfile.designTaste
      ].slice(0, 10); // Limit search terms

      return this.findCulturallyAlignedVenues(destination, searchTerms);
    } catch (error) {
      throw new Error("Failed to search by taste profile: " + (error as Error).message);
    }
  }
}

export const qllooService = new QlooService();
