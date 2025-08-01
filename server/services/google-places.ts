import { z } from "zod";

const PlacePhotoSchema = z.object({
  photo_reference: z.string(),
  height: z.number(),
  width: z.number(),
  html_attributions: z.array(z.string())
});

const PlaceDetailsSchema = z.object({
  result: z.object({
    place_id: z.string(),
    name: z.string(),
    photos: z.array(PlacePhotoSchema).optional(),
    rating: z.number().optional(),
    vicinity: z.string().optional(),
    formatted_address: z.string().optional()
  }),
  status: z.string()
});

const PlaceSearchSchema = z.object({
  results: z.array(z.object({
    place_id: z.string(),
    name: z.string(),
    rating: z.number().optional(),
    vicinity: z.string().optional(),
    photos: z.array(PlacePhotoSchema).optional()
  })),
  status: z.string()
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
        key: this.apiKey,
        fields: 'place_id,name,photos,rating'
      });

      const response = await fetch(`${url}?${params}`);
      const data = await response.json();
      
      const parsed = PlaceSearchSchema.safeParse(data);
      if (!parsed.success || parsed.data.status !== 'OK') {
        console.error('Google Places search failed:', data.status);
        return null;
      }

      // Return the first result's place_id
      return parsed.data.results[0]?.place_id || null;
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
      
      const parsed = PlaceDetailsSchema.safeParse(data);
      if (!parsed.success || parsed.data.status !== 'OK') {
        console.error('Google Places details failed:', data.status);
        return null;
      }

      const photos = parsed.data.result.photos?.map(photo => 
        this.getPhotoUrl(photo.photo_reference, 400)
      ) || [];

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
    // Try Google Places first
    if (this.apiKey) {
      try {
        const placeId = await this.searchPlace(venueName, location);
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

    // Fallback to Unsplash with better search terms
    const searchQuery = this.getCategorySearchQuery(category, location);
    const unsplashUrl = `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop`;
    
    return {
      photoUrl: unsplashUrl,
      isGooglePhoto: false
    };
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