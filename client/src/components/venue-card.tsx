import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ExternalLink, MapPin, Camera, Star } from "lucide-react";
import type { Venue } from "@shared/schema";

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);
  
  // Access Google Places data if available
  const venueWithGoogleData = venue as any;
  const isGooglePhoto = venueWithGoogleData.isGooglePhoto;
  const rating = venueWithGoogleData.rating;

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Coffee': 'bg-accent/20 text-accent',
      'Books': 'bg-emerald-500/20 text-emerald-600',
      'Dining': 'bg-secondary/20 text-secondary',
      'Art': 'bg-purple-500/20 text-purple-600',
      'Jazz': 'bg-secondary/20 text-secondary',
      'Gallery': 'bg-purple-500/20 text-purple-600',
      'Restaurant': 'bg-secondary/20 text-secondary',
      'Bar': 'bg-secondary/20 text-secondary',
      'Design': 'bg-primary/20 text-primary',
    };
    return colors[category] || 'bg-gray-100 text-gray-600';
  };

  const getVenueImage = (category: string, name: string, neighborhood?: string) => {
    // Create a search query combining venue name, category, and location
    const searchTerms = [
      name.replace(/[^\w\s]/gi, ''), // Remove special characters
      category,
      neighborhood,
      'interior',
      'restaurant',
      'cafe'
    ].filter(Boolean).join(' ').replace(/\s+/g, '-').toLowerCase();
    
    // Use Unsplash with specific search terms for more relevant images
    const queries = {
      'Coffee': `coffee-shop-interior-${neighborhood || 'modern'}`,
      'Books': `bookstore-interior-${neighborhood || 'cozy'}`, 
      'Dining': `restaurant-interior-${neighborhood || 'elegant'}`,
      'Art': `art-gallery-interior-${neighborhood || 'contemporary'}`,
      'Jazz': `jazz-bar-interior-${neighborhood || 'intimate'}`,
      'Gallery': `gallery-interior-${neighborhood || 'modern'}`,
      'Restaurant': `restaurant-dining-${neighborhood || 'elegant'}`,
      'Bar': `bar-interior-${neighborhood || 'sophisticated'}`,
      'Design': `design-museum-${neighborhood || 'modern'}`,
    };
    
    const query = queries[category as keyof typeof queries] || searchTerms;
    
    // Multiple high-quality fallback images per category
    const categoryImages = {
      'Coffee': [
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3'
      ],
      'Books': [
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?ixlib=rb-4.0.3'
      ],
      'Restaurant': [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3'
      ],
      'Bar': [
        'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3'
      ],
      'Gallery': [
        'https://images.unsplash.com/photo-1518674660708-0e2c0473e68e?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1554224311-beee415835a7?ixlib=rb-4.0.3',
        'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3'
      ]
    };
    
    const images = categoryImages[category as keyof typeof categoryImages] || categoryImages['Restaurant'];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    
    return `${randomImage}&auto=format&fit=crop&w=800&h=400&q=80`;
  };

  // Image handling with proper fallbacks
  const imageUrl = venue.imageUrl;
  const isRealPhoto = !!venue.imageUrl;
  const hasImage = !!imageUrl;

  const handleImageClick = () => {
    const searchQuery = `${venue.name} ${venue.neighborhood}`;
    const googleMapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border border-gray-200">
      <div 
        className="cursor-pointer relative group"
        onClick={handleImageClick}
      >
        {hasImage ? (
          <img 
            src={imageUrl}
            alt={`${venue.name} interior`}
            className="w-full h-48 object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center transition-all group-hover:bg-gray-200">
            <div className="text-center text-gray-500">
              <Camera size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">Image Not Available</p>
            </div>
          </div>
        )}
        {/* Photo source indicator */}
        {hasImage && (
          <div className="absolute top-3 left-3">
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
              isGooglePhoto 
                ? 'bg-green-500/90 text-white' 
                : 'bg-gray-500/90 text-white'
            }`}>
              <Camera size={12} />
              <span>{isGooglePhoto ? 'Real Photo' : 'Stock Photo'}</span>
            </div>
          </div>
        )}

        {/* Rating indicator */}
        {rating && (
          <div className="absolute top-3 right-3">
            <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-500/90 rounded-full text-xs font-medium text-white">
              <Star size={12} fill="currentColor" />
              <span>{rating.toFixed(1)}</span>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 rounded-full p-2">
            <ExternalLink size={16} className="text-gray-700" />
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold text-gray-900 truncate">{venue.name}</h4>
          <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(venue.category)}`}>
            {venue.category}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {venue.description}
        </p>
        
        {venue.culturalAlignment && (
          <div className="mb-4 p-3 bg-indigo-50 rounded-lg">
            <p className="text-xs font-medium text-indigo-700 mb-1">Why this matches your taste:</p>
            <p className="text-xs text-indigo-600">{venue.culturalAlignment}</p>
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <MapPin size={14} />
            <span className="truncate">{venue.neighborhood}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className={`p-2 ${isFavorited ? 'text-red-500' : 'text-gray-400'} hover:text-red-500`}
              onClick={() => setIsFavorited(!isFavorited)}
            >
              <Heart size={16} fill={isFavorited ? 'currentColor' : 'none'} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="p-2 text-gray-400 hover:text-primary"
              onClick={() => {
                const searchQuery = `${venue.name} ${venue.neighborhood}`;
                const googleMapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(searchQuery)}`;
                window.open(googleMapsUrl, '_blank');
              }}
              title="View on Google Maps"
            >
              <ExternalLink size={16} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
