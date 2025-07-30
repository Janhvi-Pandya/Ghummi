import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ExternalLink, MapPin } from "lucide-react";
import type { Venue } from "@shared/schema";

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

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

  const getUnsplashImage = (category: string, name: string) => {
    const keywords = {
      'Coffee': 'minimalist-cafe-tokyo',
      'Books': 'modern-bookstore-interior',
      'Dining': 'japanese-restaurant-minimalist',
      'Art': 'contemporary-art-gallery',
      'Jazz': 'intimate-jazz-bar',
      'Gallery': 'art-gallery-white-walls',
      'Restaurant': 'elegant-restaurant-interior',
      'Bar': 'sophisticated-cocktail-bar',
      'Design': 'design-museum-interior',
    };
    
    const keyword = keywords[category as keyof typeof keywords] || 'modern-interior';
    return `https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400&q=${keyword}`;
  };

  const imageUrl = venue.imageUrl || getUnsplashImage(venue.category, venue.name);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow border border-gray-200">
      <img 
        src={imageUrl}
        alt={`${venue.name} interior`}
        className="w-full h-48 object-cover"
        onError={(e) => {
          // Fallback to a generic image if the specific one fails
          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
        }}
      />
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
            >
              <ExternalLink size={16} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
