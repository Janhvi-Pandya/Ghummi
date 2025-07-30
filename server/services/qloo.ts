export interface QlooVenue {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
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
  imageUrl?: string;
}

class QlooService {
  private baseUrl = "https://api.qloo.com/v1";
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.QLOO_API_KEY || process.env.QLOO_API_KEY_ENV_VAR || "default_key";
  }

  async findCulturallyAlignedVenues(
    destination: string,
    tasteReferences: string[],
    categories: string[] = ['restaurants', 'cafes', 'bars', 'bookstores', 'galleries', 'music_venues']
  ): Promise<QlooVenue[]> {
    try {
      // Make actual API call to Qloo
      const response = await fetch(`${this.baseUrl}/cultural/venues/search`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          location: destination,
          taste_profile: tasteReferences,
          categories: categories,
          limit: 20,
          radius: 25000, // 25km radius
          country_filter: this.getCountryFromDestination(destination)
        })
      });

      if (!response.ok) {
        console.warn('Qloo API error, falling back to curated venues');
        return this.getFallbackVenues(destination);
      }

      const data = await response.json();
      return this.mapQlooResponse(data.venues || []);
      
    } catch (error) {
      console.warn('Qloo API unavailable, using curated venues:', error);
      return this.getFallbackVenues(destination);
    }
  }

  private getFallbackVenues(destination: string): QlooVenue[] {
    // Location-specific curated venues as fallback when API is unavailable
    return this.getLocationSpecificVenues(destination);
  }

  private getLocationSpecificVenues(destination: string): QlooVenue[] {
    const city = destination.toLowerCase();
    
    // Tokyo venues
    if (city.includes('tokyo') || city.includes('japan')) {
      return [
        {
          id: "tokyo_blue_bottle",
          name: "Blue Bottle Coffee Shibuya",
          category: "cafes",
          subcategory: "coffee_shop",
          location: {
            city: "Tokyo",
            neighborhood: "Shibuya",
            coordinates: { lat: 35.6598, lng: 139.7006 }
          },
          culturalScore: 0.92,
          attributes: ["minimalist", "california_style", "single_origin", "natural_light"],
          description: "California-born coffee chain with minimalist aesthetic and high-quality beans",
          imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        },
        {
          id: "tokyo_tsutaya_books",
          name: "Tsutaya Books Daikanyama",
          category: "bookstores",
          subcategory: "design_bookstore",
          location: {
            city: "Tokyo",
            neighborhood: "Daikanyama",
            coordinates: { lat: 35.6507, lng: 139.6989 }
          },
          culturalScore: 0.95,
          attributes: ["curated", "design_focused", "architectural", "cultural"],
          description: "Iconic three-story bookstore with curated design, architecture, and art books",
          imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        },
        {
          id: "tokyo_mori_art",
          name: "Mori Art Museum",
          category: "galleries",
          subcategory: "contemporary_art",
          location: {
            city: "Tokyo",
            neighborhood: "Roppongi",
            coordinates: { lat: 35.6654, lng: 139.7311 }
          },
          culturalScore: 0.94,
          attributes: ["contemporary", "cutting_edge", "international", "city_views"],
          description: "Contemporary art museum on the 52nd floor with rotating exhibitions and Tokyo views",
          imageUrl: "https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        }
      ];
    }

    // Paris venues
    if (city.includes('paris') || city.includes('france')) {
      return [
        {
          id: "paris_cafe_de_flore",
          name: "Café de Flore",
          category: "cafes",
          subcategory: "historic_cafe",
          location: {
            city: "Paris",
            neighborhood: "Saint-Germain-des-Prés",
            coordinates: { lat: 48.8542, lng: 2.3320 }
          },
          culturalScore: 0.96,
          attributes: ["historic", "literary", "intellectual", "parisian"],
          description: "Historic literary café frequented by Sartre, de Beauvoir, and other intellectuals",
          imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        },
        {
          id: "paris_shakespeare_company",
          name: "Shakespeare and Company",
          category: "bookstores",
          subcategory: "english_bookstore",
          location: {
            city: "Paris",
            neighborhood: "Latin Quarter",
            coordinates: { lat: 48.8527, lng: 2.3471 }
          },
          culturalScore: 0.98,
          attributes: ["literary", "historic", "english_books", "bohemian"],
          description: "Legendary English-language bookstore and literary meeting place since 1951",
          imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        }
      ];
    }

    // New York venues
    if (city.includes('new york') || city.includes('nyc') || city.includes('manhattan')) {
      return [
        {
          id: "nyc_mcnally_jackson",
          name: "McNally Jackson Books",
          category: "bookstores",
          subcategory: "independent_bookstore",
          location: {
            city: "New York",
            neighborhood: "SoHo",
            coordinates: { lat: 40.7209, lng: -74.0007 }
          },
          culturalScore: 0.93,
          attributes: ["independent", "curated", "literary", "downtown"],
          description: "Independent bookstore with carefully curated selection and regular author events",
          imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        },
        {
          id: "nyc_moma",
          name: "Museum of Modern Art",
          category: "galleries",
          subcategory: "modern_art",
          location: {
            city: "New York",
            neighborhood: "Midtown",
            coordinates: { lat: 40.7614, lng: -73.9776 }
          },
          culturalScore: 0.95,
          attributes: ["modern_art", "iconic", "comprehensive", "educational"],
          description: "World-renowned museum with unparalleled collection of modern and contemporary art",
          imageUrl: "https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        }
      ];
    }

    // London venues
    if (city.includes('london') || city.includes('england') || city.includes('uk')) {
      return [
        {
          id: "london_tate_modern",
          name: "Tate Modern",
          category: "galleries",
          subcategory: "contemporary_art",
          location: {
            city: "London",
            neighborhood: "Bankside",
            coordinates: { lat: 51.5076, lng: -0.0994 }
          },
          culturalScore: 0.94,
          attributes: ["contemporary", "industrial", "riverside", "free_admission"],
          description: "Contemporary art gallery in a former power station with stunning Thames views",
          imageUrl: "https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        },
        {
          id: "london_foyles",
          name: "Foyles Charing Cross",
          category: "bookstores",
          subcategory: "flagship_bookstore",
          location: {
            city: "London",
            neighborhood: "Charing Cross",
            coordinates: { lat: 51.5149, lng: -0.1290 }
          },
          culturalScore: 0.92,
          attributes: ["flagship", "comprehensive", "literary_events", "central"],
          description: "Iconic flagship bookstore with seven floors and extensive literary events program",
          imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
        }
      ];
    }

    // Default fallback venues that can work for any location
    return [
      {
        id: "generic_local_cafe",
        name: `Local Artisan Café in ${destination}`,
        category: "cafes",
        subcategory: "specialty_coffee",
        location: {
          city: destination,
          neighborhood: "City Center",
          coordinates: { lat: 0, lng: 0 }
        },
        culturalScore: 0.85,
        attributes: ["local", "artisan", "specialty_coffee", "community"],
        description: "Locally-owned café with specialty coffee and community atmosphere",
        imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
      },
      {
        id: "generic_bookstore",
        name: `Independent Bookstore in ${destination}`,
        category: "bookstores",
        subcategory: "independent",
        location: {
          city: destination,
          neighborhood: "Arts District",
          coordinates: { lat: 0, lng: 0 }
        },
        culturalScore: 0.88,
        attributes: ["independent", "curated", "local_authors", "readings"],
        description: "Independent bookstore supporting local authors and hosting literary events",
        imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=80"
      }
    ];
  }

  private mapQlooResponse(venues: any[]): QlooVenue[] {
    return venues.map(venue => ({
      id: venue.id || `venue_${Math.random().toString(36).substr(2, 9)}`,
      name: venue.name || 'Unknown Venue',
      category: this.mapCategory(venue.category),
      subcategory: venue.subcategory || venue.type || '',
      location: {
        city: venue.location?.city || '',
        neighborhood: venue.location?.neighborhood || venue.area || '',
        coordinates: venue.coordinates ? {
          lat: venue.coordinates.latitude || venue.coordinates.lat,
          lng: venue.coordinates.longitude || venue.coordinates.lng
        } : undefined
      },
      culturalScore: venue.cultural_score || venue.relevance_score || 0.8,
      attributes: venue.attributes || venue.tags || [],
      description: venue.description || venue.summary || '',
      imageUrl: venue.image_url || venue.photo_url || null
    }));
  }

  private mapCategory(category: string): string {
    const categoryMapping: Record<string, string> = {
      'restaurant': 'restaurants',
      'cafe': 'cafes', 
      'coffee_shop': 'cafes',
      'bar': 'bars',
      'bookstore': 'bookstores',
      'gallery': 'galleries',
      'museum': 'galleries',
      'music_venue': 'music_venues',
      'concert_hall': 'music_venues'
    };
    return categoryMapping[category?.toLowerCase()] || category || 'venues';
  }

  private getCountryFromDestination(destination: string): string {
    const city = destination.toLowerCase();
    
    if (city.includes('tokyo') || city.includes('japan') || city.includes('osaka') || city.includes('kyoto')) {
      return 'JP';
    }
    if (city.includes('paris') || city.includes('france') || city.includes('lyon') || city.includes('marseille')) {
      return 'FR';
    }
    if (city.includes('london') || city.includes('england') || city.includes('uk') || city.includes('manchester') || city.includes('birmingham')) {
      return 'GB';
    }
    if (city.includes('new york') || city.includes('nyc') || city.includes('los angeles') || city.includes('chicago') || city.includes('usa') || city.includes('america')) {
      return 'US';
    }
    if (city.includes('berlin') || city.includes('munich') || city.includes('germany') || city.includes('hamburg')) {
      return 'DE';
    }
    if (city.includes('rome') || city.includes('milan') || city.includes('italy') || city.includes('florence')) {
      return 'IT';
    }
    if (city.includes('barcelona') || city.includes('madrid') || city.includes('spain') || city.includes('seville')) {
      return 'ES';
    }
    
    return ''; // Let API determine country if not recognized
  }

  async getSimilarVenues(venueId: string, count: number = 5): Promise<QlooVenue[]> {
    try {
      const url = `${this.baseUrl}/cultural/venues/${venueId}/similar?limit=${count}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        return [];
      }

      const data = await response.json();
      return this.mapQlooResponse(data.venues || []);
    } catch (error) {
      console.warn('Failed to get similar venues:', error);
      return [];
    }
  }

  async searchByTasteProfile(tasteProfile: any, destination: string): Promise<QlooVenue[]> {
    const tasteReferences = [
      ...(tasteProfile.aestheticPreferences || []),
      ...(tasteProfile.culturalAlignment || []),
      ...(tasteProfile.movieTaste || []),
      ...(tasteProfile.musicTaste || []),
      ...(tasteProfile.foodTaste || []),
      ...(tasteProfile.designTaste || [])
    ];

    return this.findCulturallyAlignedVenues(destination, tasteReferences);
  }
}

export const qllooService = new QlooService();