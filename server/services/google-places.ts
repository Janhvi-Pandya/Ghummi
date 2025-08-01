import { z } from "zod";

const PlacePhotoSchema = z.object({
  photo_reference: z.string(),
  height: z.number(),
  width: z.number(),
  html_attributions: z.array(z.string())
});

const PlaceDetailsSchema = z.object({
  result: z.object({
    place_id: z.string().optional(),
    name: z.string().optional(),
    photos: z.array(PlacePhotoSchema).optional(),
    rating: z.number().optional(),
    vicinity: z.string().optional(),
    formatted_address: z.string().optional()
  }).optional(),
  status: z.string(),
  error_message: z.string().optional()
});

const PlaceSearchSchema = z.object({
  results: z.array(z.object({
    place_id: z.string(),
    name: z.string(),
    rating: z.number().optional(),
    vicinity: z.string().optional(),
    photos: z.array(PlacePhotoSchema).optional()
  })),
  status: z.string(),
  error_message: z.string().optional()
});

class GooglePlacesService {
  private readonly apiKey: string;
  private readonly baseUrl = 'https://maps.googleapis.com/maps/api/place';

  constructor() {
    this.apiKey = process.env.GOOGLE_PLACES_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Google Places API key not found. Photo features will be limited.');
    }
  }

  /**
   * Search for a place by name and location
   */
  async searchPlace(venueName: string, location: string): Promise<string | null> {
    if (!this.apiKey) return null;

    try {
      const query = `${venueName} ${location}`;
      const url = `${this.baseUrl}/textsearch/json`;
      const params = new URLSearchParams({
        query,
        key: this.apiKey
      });

      const response = await fetch(`${url}?${params}`);
      const data = await response.json();
      
      console.log(`Google Places search for "${query}":`, data.status, data.results?.length || 0, 'results');
      
      const parsed = PlaceSearchSchema.safeParse(data);
      if (!parsed.success || parsed.data.status !== 'OK') {
        console.error('Google Places search failed:', data.status, data.error_message);
        return null;
      }

      // Return the first result's place_id
      const placeId = parsed.data.results[0]?.place_id;
      if (placeId) {
        console.log(`Found place ID for "${venueName}":`, placeId);
      }
      return placeId || null;
    } catch (error) {
      console.error('Error searching Google Places:', error);
      return null;
    }
  }

  /**
   * Get place details including photos
   */
  async getPlaceDetails(placeId: string): Promise<{ photos: string[], rating?: number } | null> {
    if (!this.apiKey) return null;

    try {
      const url = `${this.baseUrl}/details/json`;
      const params = new URLSearchParams({
        place_id: placeId,
        fields: 'photos,rating,name',
        key: this.apiKey
      });

      const response = await fetch(`${url}?${params}`);
      const data = await response.json();
      
      console.log(`Place details API response status:`, data.status);
      console.log(`Place details result:`, JSON.stringify(data.result, null, 2));
      
      const parsed = PlaceDetailsSchema.safeParse(data);
      if (!parsed.success) {
        console.error('Google Places details parsing failed:', parsed.error);
        return null;
      }
      
      if (parsed.data.status !== 'OK') {
        console.error('Google Places details failed:', data.status, data.error_message);
        return null;
      }

      if (!parsed.data.result || !parsed.data.result.photos || parsed.data.result.photos.length === 0) {
        console.log('No photos found for place:', placeId);
        return null;
      }

      const photos = parsed.data.result.photos.map(photo => 
        this.getPhotoUrl(photo.photo_reference, 400)
      );

      console.log(`Found ${photos.length} photos for place:`, placeId);

      return {
        photos,
        rating: parsed.data.result.rating
      };
    } catch (error) {
      console.error('Error getting place details:', error);
      return null;
    }
  }

  /**
   * Generate photo URL from photo reference
   */
  private getPhotoUrl(photoReference: string, maxWidth: number = 400): string {
    return `${this.baseUrl}/photo?photo_reference=${photoReference}&maxwidth=${maxWidth}&key=${this.apiKey}`;
  }

  /**
   * Get venue photo with fallbacks
   */
  async getVenuePhoto(venueName: string, category: string, location: string): Promise<{
    photoUrl: string;
    isGooglePhoto: boolean;
    rating?: number;
  }> {
    // Try Google Places first with normalized search terms
    if (this.apiKey) {
      try {
        const normalizedVenueName = this.normalizeVenueName(venueName);
        const normalizedLocation = this.normalizeLocation(location);
        
        const placeId = await this.searchPlace(normalizedVenueName, normalizedLocation);
        if (placeId) {
          const details = await this.getPlaceDetails(placeId);
          if (details?.photos && details.photos.length > 0) {
            return {
              photoUrl: details.photos[0],
              isGooglePhoto: true,
              rating: details.rating
            };
          }
        }
      } catch (error) {
        console.error('Google Places photo fetch failed:', error);
      }
    }

    // Fallback to high-quality Unsplash images based on category
    const categoryImages = {
      'Coffee': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop',
      'Books': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop',
      'Restaurant': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop',
      'Bar': 'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop',
      'Art': 'https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop',
      'Gallery': 'https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop'
    };
    
    const fallbackImage = categoryImages[category as keyof typeof categoryImages] || categoryImages['Restaurant'];
    
    return {
      photoUrl: fallbackImage,
      isGooglePhoto: false
    };
  }

  /**
   * Normalize venue names for better search accuracy
   */
  private normalizeVenueName(venueName: string): string {
    return venueName
      .replace(/[^\w\s&'-]/g, '') // Remove special characters except common ones
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();
  }

  /**
   * Normalize location names and handle common variations
   */
  private normalizeLocation(location: string): string {
    const locationMap: Record<string, string> = {
      // Common abbreviations and variations
      'nyc': 'New York',
      'la': 'Los Angeles',
      'sf': 'San Francisco',
      'philly': 'Philadelphia',
      'chi': 'Chicago',
      'vegas': 'Las Vegas',
      'dc': 'Washington DC',
      
      // International variations
      'tokio': 'Tokyo',
      'peking': 'Beijing',
      'bombay': 'Mumbai',
      'calcutta': 'Kolkata',
      'leningrad': 'Saint Petersburg',
      'constantinople': 'Istanbul',
      
      // Common misspellings
      'berling': 'Berlin',
      'londn': 'London',
      'parise': 'Paris',
      'tokoyo': 'Tokyo',
      'moskow': 'Moscow',
      'instanbul': 'Istanbul',
      'barcelone': 'Barcelona',
      'muenchen': 'Munich',
      'koeln': 'Cologne',
      'venezia': 'Venice',
      'firenze': 'Florence',
      'moskva': 'Moscow'
    };

    const normalized = location.toLowerCase().trim();
    return locationMap[normalized] || location;
  }

  /**
   * Get optimized search query for Unsplash fallback
   */
  private getCategorySearchQuery(category: string, location: string): string {
    const queries: Record<string, string> = {
      'Coffee': 'coffee shop interior modern',
      'Books': 'bookstore library interior cozy',
      'Restaurant': 'restaurant dining interior elegant',
      'Bar': 'bar interior sophisticated atmosphere',
      'Art': 'art gallery interior contemporary',
      'Gallery': 'gallery exhibition space modern',
      'Jazz': 'jazz club interior intimate',
      'Design': 'design museum contemporary interior'
    };

    return queries[category] || `${category} ${location} interior`;
  }

  /**
   * Batch get photos for multiple venues
   */
  async getVenuePhotos(venues: Array<{ name: string; category: string; location: string }>): Promise<Array<{
    name: string;
    photoUrl: string;
    isGooglePhoto: boolean;
    rating?: number;
  }>> {
    const results = await Promise.all(
      venues.map(async (venue) => {
        const photo = await this.getVenuePhoto(venue.name, venue.category, venue.location);
        return {
          name: venue.name,
          ...photo
        };
      })
    );

    return results;
  }
}

export const googlePlacesService = new GooglePlacesService();