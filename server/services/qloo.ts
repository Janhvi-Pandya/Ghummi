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

/**
 * Qloo Cultural Intelligence Service
 * Interfaces with Qloo's 3.7+ billion entity knowledge graph to find venues
 * that share cultural DNA with user's aesthetic preferences
 */
class QlooService {
  private baseUrl = "https://api.qloo.com/v1";
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.QLOO_API_KEY || process.env.QLOO_API_KEY_ENV_VAR || "default_key";
  }

  /**
   * Core cultural matching algorithm
   * Uses taste references to find venues with similar aesthetic DNA
   * Falls back to curated venues if Qloo API is unavailable
   */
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
    const city = destination.toLowerCase().trim();
    
    // Major cities and variations - comprehensive global coverage
    const cityCountryMap: Record<string, string> = {
      // Japan
      'tokyo': 'JP', 'kyoto': 'JP', 'osaka': 'JP', 'hiroshima': 'JP', 'yokohama': 'JP', 'nagoya': 'JP', 'sapporo': 'JP', 'fukuoka': 'JP', 'kobe': 'JP', 'kawasaki': 'JP',
      'tokio': 'JP', 'kyôto': 'JP', 'ôsaka': 'JP', 'japan': 'JP', 'nihon': 'JP', 'nippon': 'JP',
      
      // France
      'paris': 'FR', 'marseille': 'FR', 'lyon': 'FR', 'toulouse': 'FR', 'nice': 'FR', 'nantes': 'FR', 'strasbourg': 'FR', 'montpellier': 'FR', 'bordeaux': 'FR', 'lille': 'FR',
      'marseilles': 'FR', 'lyons': 'FR', 'france': 'FR', 'frança': 'FR',
      
      // United Kingdom
      'london': 'GB', 'birmingham': 'GB', 'manchester': 'GB', 'glasgow': 'GB', 'liverpool': 'GB', 'leeds': 'GB', 'sheffield': 'GB', 'edinburgh': 'GB', 'bristol': 'GB', 'cardiff': 'GB',
      'england': 'GB', 'scotland': 'GB', 'wales': 'GB', 'uk': 'GB', 'britain': 'GB', 'great britain': 'GB', 'united kingdom': 'GB',
      
      // United States
      'new york': 'US', 'nyc': 'US', 'los angeles': 'US', 'chicago': 'US', 'houston': 'US', 'phoenix': 'US', 'philadelphia': 'US', 'san antonio': 'US', 'san diego': 'US', 'dallas': 'US',
      'miami': 'US', 'atlanta': 'US', 'boston': 'US', 'seattle': 'US', 'denver': 'US', 'washington': 'US', 'las vegas': 'US', 'detroit': 'US', 'minneapolis': 'US', 'tampa': 'US',
      'usa': 'US', 'america': 'US', 'united states': 'US', 'états-unis': 'US',
      
      // Germany
      'berlin': 'DE', 'hamburg': 'DE', 'munich': 'DE', 'cologne': 'DE', 'frankfurt': 'DE', 'stuttgart': 'DE', 'düsseldorf': 'DE', 'dortmund': 'DE', 'essen': 'DE', 'leipzig': 'DE',
      'münchen': 'DE', 'köln': 'DE', 'dusseldorf': 'DE', 'germany': 'DE', 'deutschland': 'DE', 'allemagne': 'DE',
      
      // Italy
      'rome': 'IT', 'milan': 'IT', 'naples': 'IT', 'turin': 'IT', 'palermo': 'IT', 'genoa': 'IT', 'bologna': 'IT', 'florence': 'IT', 'bari': 'IT', 'catania': 'IT',
      'roma': 'IT', 'milano': 'IT', 'napoli': 'IT', 'torino': 'IT', 'firenze': 'IT', 'venezia': 'IT', 'venice': 'IT', 'italy': 'IT', 'italia': 'IT', 'italie': 'IT',
      
      // Spain
      'madrid': 'ES', 'barcelona': 'ES', 'valencia': 'ES', 'seville': 'ES', 'zaragoza': 'ES', 'málaga': 'ES', 'murcia': 'ES', 'palma': 'ES', 'las palmas': 'ES', 'bilbao': 'ES',
      'sevilla': 'ES', 'malaga': 'ES', 'spain': 'ES', 'españa': 'ES', 'espagne': 'ES',
      
      // Netherlands
      'amsterdam': 'NL', 'rotterdam': 'NL', 'the hague': 'NL', 'utrecht': 'NL', 'eindhoven': 'NL', 'tilburg': 'NL', 'groningen': 'NL', 'almere': 'NL', 'breda': 'NL', 'nijmegen': 'NL',
      'den haag': 'NL', 'netherlands': 'NL', 'holland': 'NL', 'pays-bas': 'NL',
      
      // Canada
      'toronto': 'CA', 'montreal': 'CA', 'vancouver': 'CA', 'calgary': 'CA', 'edmonton': 'CA', 'ottawa': 'CA', 'winnipeg': 'CA', 'quebec': 'CA', 'hamilton': 'CA', 'kitchener': 'CA',
      'montréal': 'CA', 'québec': 'CA', 'canada': 'CA', 'kanada': 'CA',
      
      // Australia
      'sydney': 'AU', 'melbourne': 'AU', 'brisbane': 'AU', 'perth': 'AU', 'adelaide': 'AU', 'gold coast': 'AU', 'newcastle': 'AU', 'canberra': 'AU', 'sunshine coast': 'AU', 'wollongong': 'AU',
      'australia': 'AU', 'australie': 'AU',
      
      // Brazil
      'são paulo': 'BR', 'rio de janeiro': 'BR', 'brasília': 'BR', 'salvador': 'BR', 'fortaleza': 'BR', 'belo horizonte': 'BR', 'manaus': 'BR', 'curitiba': 'BR', 'recife': 'BR', 'porto alegre': 'BR',
      'sao paulo': 'BR', 'rio': 'BR', 'brasilia': 'BR', 'brazil': 'BR', 'brasil': 'BR', 'brésil': 'BR',
      
      // India
      'mumbai': 'IN', 'delhi': 'IN', 'bangalore': 'IN', 'hyderabad': 'IN', 'ahmedabad': 'IN', 'chennai': 'IN', 'kolkata': 'IN', 'surat': 'IN', 'pune': 'IN', 'jaipur': 'IN',
      'bombay': 'IN', 'bengaluru': 'IN', 'calcutta': 'IN', 'new delhi': 'IN', 'india': 'IN', 'inde': 'IN',
      
      // China
      'beijing': 'CN', 'shanghai': 'CN', 'guangzhou': 'CN', 'shenzhen': 'CN', 'tianjin': 'CN', 'wuhan': 'CN', 'dongguan': 'CN', 'chengdu': 'CN', 'nanjing': 'CN', 'foshan': 'CN',
      'peking': 'CN', 'canton': 'CN', 'china': 'CN', 'chine': 'CN',
      
      // South Korea
      'seoul': 'KR', 'busan': 'KR', 'incheon': 'KR', 'daegu': 'KR', 'daejeon': 'KR', 'gwangju': 'KR', 'suwon': 'KR', 'ulsan': 'KR', 'changwon': 'KR', 'goyang': 'KR',
      'south korea': 'KR', 'korea': 'KR', 'corée': 'KR',
      
      // Mexico
      'mexico city': 'MX', 'guadalajara': 'MX', 'monterrey': 'MX', 'puebla': 'MX', 'tijuana': 'MX', 'león': 'MX', 'juárez': 'MX', 'zapopan': 'MX', 'nezahualcóyotl': 'MX', 'chihuahua': 'MX',
      'ciudad de méxico': 'MX', 'cdmx': 'MX', 'mexico': 'MX', 'méxico': 'MX', 'mexique': 'MX',
      
      // Russia
      'moscow': 'RU', 'saint petersburg': 'RU', 'novosibirsk': 'RU', 'yekaterinburg': 'RU', 'nizhny novgorod': 'RU', 'kazan': 'RU', 'chelyabinsk': 'RU', 'omsk': 'RU', 'samara': 'RU', 'rostov-on-don': 'RU',
      'moskva': 'RU', 'st petersburg': 'RU', 'petersburg': 'RU', 'russia': 'RU', 'russie': 'RU',
      
      // Argentina
      'buenos aires': 'AR', 'córdoba': 'AR', 'rosario': 'AR', 'mendoza': 'AR', 'tucumán': 'AR', 'la plata': 'AR', 'mar del plata': 'AR', 'salta': 'AR', 'santa fe': 'AR', 'san juan': 'AR',
      'cordoba': 'AR', 'tucuman': 'AR', 'argentina': 'AR', 'argentine': 'AR',
      
      // Thailand
      'bangkok': 'TH', 'chiang mai': 'TH', 'phuket': 'TH', 'pattaya': 'TH', 'chiang rai': 'TH', 'hua hin': 'TH', 'krabi': 'TH', 'koh samui': 'TH', 'ayutthaya': 'TH', 'sukhothai': 'TH',
      'thailand': 'TH', 'siam': 'TH', 'thaïlande': 'TH',
      
      // Singapore
      'singapore': 'SG', 'singapour': 'SG',
      
      // More countries and variations
      'istanbul': 'TR', 'ankara': 'TR', 'izmir': 'TR', 'turkey': 'TR', 'türkiye': 'TR', 'turquie': 'TR',
      'cairo': 'EG', 'alexandria': 'EG', 'egypt': 'EG', 'égypte': 'EG',
      'tel aviv': 'IL', 'jerusalem': 'IL', 'haifa': 'IL', 'israel': 'IL', 'israël': 'IL',
      'dubai': 'AE', 'abu dhabi': 'AE', 'uae': 'AE', 'emirates': 'AE',
      'riyadh': 'SA', 'jeddah': 'SA', 'mecca': 'SA', 'saudi arabia': 'SA',
      'stockholm': 'SE', 'gothenburg': 'SE', 'malmö': 'SE', 'sweden': 'SE', 'suède': 'SE',
      'oslo': 'NO', 'bergen': 'NO', 'trondheim': 'NO', 'norway': 'NO', 'norvège': 'NO',
      'helsinki': 'FI', 'tampere': 'FI', 'turku': 'FI', 'finland': 'FI', 'finlande': 'FI',
      'copenhagen': 'DK', 'aarhus': 'DK', 'odense': 'DK', 'denmark': 'DK', 'danemark': 'DK',
      'zurich': 'CH', 'geneva': 'CH', 'basel': 'CH', 'bern': 'CH', 'switzerland': 'CH', 'suisse': 'CH',
      'vienna': 'AT', 'graz': 'AT', 'linz': 'AT', 'salzburg': 'AT', 'austria': 'AT', 'autriche': 'AT',
      'brussels': 'BE', 'antwerp': 'BE', 'ghent': 'BE', 'bruges': 'BE', 'belgium': 'BE', 'belgique': 'BE',
      'prague': 'CZ', 'brno': 'CZ', 'ostrava': 'CZ', 'czech republic': 'CZ', 'tchéquie': 'CZ',
      'warsaw': 'PL', 'krakow': 'PL', 'gdansk': 'PL', 'wroclaw': 'PL', 'poland': 'PL', 'pologne': 'PL',
      'budapest': 'HU', 'debrecen': 'HU', 'szeged': 'HU', 'hungary': 'HU', 'hongrie': 'HU',
      'bucharest': 'RO', 'cluj-napoca': 'RO', 'timisoara': 'RO', 'romania': 'RO', 'roumanie': 'RO',
      'athens': 'GR', 'thessaloniki': 'GR', 'patras': 'GR', 'greece': 'GR', 'grèce': 'GR',
      'lisbon': 'PT', 'porto': 'PT', 'braga': 'PT', 'portugal': 'PT',
      'dublin': 'IE', 'cork': 'IE', 'galway': 'IE', 'ireland': 'IE', 'irlande': 'IE'
    };
    
    // Check for exact matches and partial matches
    for (const [cityName, countryCode] of Object.entries(cityCountryMap)) {
      if (city.includes(cityName)) {
        return countryCode;
      }
    }
    
    // Default fallback - let API determine
    return '';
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