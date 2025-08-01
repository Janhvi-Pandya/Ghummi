import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, MapPin, ExternalLink, Camera, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface FamousPlace {
  name: string;
  description: string;
  category: string;
  rating?: number;
  photoUrl: string;
  isGooglePhoto: boolean;
  address?: string;
  openingHours?: string;
}

export default function FamousPlaces() {
  const [, setLocation] = useLocation();
  const [cityName, setCityName] = useState<string>("");

  useEffect(() => {
    // Get city name from URL search params
    const params = new URLSearchParams(window.location.search);
    const city = params.get('city') || 'Unknown City';
    setCityName(city);
  }, []);

  const { data: famousPlaces, isLoading } = useQuery({
    queryKey: ['/api/famous-places', cityName],
    queryFn: async () => {
      const response = await fetch(`/api/famous-places?city=${encodeURIComponent(cityName)}`);
      if (!response.ok) throw new Error('Failed to fetch famous places');
      return response.json();
    },
    enabled: !!cityName
  });

  const handleGoBack = () => {
    setLocation('/');
  };

  const openGoogleMaps = (placeName: string) => {
    const query = encodeURIComponent(`${placeName} ${cityName}`);
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-8">
            <Button variant="ghost" onClick={handleGoBack} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to TailorTrip
            </Button>
          </div>
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-lg text-muted-foreground">Finding famous places in {cityName}...</p>
          </div>
        </div>
      </div>
    );
  }

  // Check if it's a "Coming Soon" response
  if (famousPlaces && famousPlaces.message === "Coming Soon") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-8">
            <Button variant="ghost" onClick={handleGoBack} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Ghhumi
            </Button>
          </div>
          <div className="text-center py-20">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Famous Places in {cityName}
              </h1>
              <div className="text-6xl mb-6">🚧</div>
              <h2 className="text-3xl font-semibold text-primary mb-4">Coming Soon!</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {famousPlaces.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button variant="ghost" onClick={handleGoBack} className="mr-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to TailorTrip
            </Button>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Famous Places in {cityName}
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Discover the most iconic attractions and landmarks
              </p>
            </div>
          </div>
        </div>

        {/* Famous Places Grid */}
        {famousPlaces && famousPlaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {famousPlaces.map((place: FamousPlace, index: number) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <img
                    src={place.photoUrl}
                    alt={place.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&q=80&w=400&auto=format&fit=crop';
                    }}
                  />
                  
                  {/* Photo Source Badge */}
                  <div className="absolute top-2 right-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      place.isGooglePhoto 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                    }`}>
                      <Camera className="w-3 h-3 mr-1" />
                      {place.isGooglePhoto ? 'Real Photo' : 'Stock Photo'}
                    </span>
                  </div>

                  {/* Rating Badge */}
                  {place.rating && (
                    <div className="absolute top-2 left-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        {place.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                      {place.name}
                    </h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(place.category)}`}>
                      {place.category}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-3 line-clamp-3">
                    {place.description}
                  </p>

                  {place.address && (
                    <div className="flex items-center text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {place.address}
                    </div>
                  )}

                  {place.openingHours && (
                    <div className="text-sm text-muted-foreground mb-3">
                      <strong>Hours:</strong> {place.openingHours}
                    </div>
                  )}

                  <Button 
                    onClick={() => openGoogleMaps(place.name)}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on Google Maps
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">
              No famous places found for {cityName}. Please try a different city.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Monument': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'Museum': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
    'Landmark': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'Park': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'Religious': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
    'Architecture': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    'Cultural': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    'Entertainment': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
  };
  return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
}