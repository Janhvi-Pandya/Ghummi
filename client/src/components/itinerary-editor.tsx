import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Settings, MapPin } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ItineraryEditorProps {
  itinerary: any;
  onItineraryUpdated: (updatedItinerary: any) => void;
}

export default function ItineraryEditor({ itinerary, onItineraryUpdated }: ItineraryEditorProps) {
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [newVenueCount, setNewVenueCount] = useState<number>(4);
  const { toast } = useToast();

  const editItineraryMutation = useMutation({
    mutationFn: async ({ day, action, venueId, newVenueCount }: any) => {
      const response = await apiRequest("POST", `/api/itinerary/${itinerary.id}/edit`, {
        day,
        action,
        venueId,
        newVenueCount
      });
      return response.json();
    },
    onSuccess: (data) => {
      onItineraryUpdated(data);
      setEditingDay(null);
      toast({
        title: "Itinerary Updated!",
        description: "Your changes have been saved.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update itinerary. Please try again.",
        variant: "destructive",
      });
      console.error("Error updating itinerary:", error);
    },
  });

  const handleAddVenue = (day: number) => {
    editItineraryMutation.mutate({
      day,
      action: 'add_venue'
    });
  };

  const handleRemoveVenue = (day: number, venueName: string) => {
    editItineraryMutation.mutate({
      day,
      action: 'remove_venue',
      venueId: venueName
    });
  };

  const handleChangeVenueCount = (day: number, count: number) => {
    editItineraryMutation.mutate({
      day,
      action: 'change_venues_count',
      newVenueCount: count
    });
  };

  const getVenueCount = (day: any) => {
    return day.sections?.reduce((total: number, section: any) => total + (section.venues?.length || 0), 0) || 0;
  };

  return (
    <div className="space-y-6">
      {itinerary.days?.map((day: any) => (
        <Card key={day.day} className="border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Day {day.day}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {getVenueCount(day)} places
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingDay(editingDay === day.day ? null : day.day)}
                  className="h-8 w-8 p-0"
                >
                  <Settings size={14} />
                </Button>
              </div>
            </div>

            {editingDay === day.day && (
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">
                      Places this day:
                    </label>
                    <Input
                      type="number"
                      min="3"
                      max="6"
                      value={newVenueCount}
                      onChange={(e) => setNewVenueCount(parseInt(e.target.value))}
                      className="w-16 h-8 text-center"
                    />
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleChangeVenueCount(day.day, newVenueCount)}
                    disabled={editItineraryMutation.isPending}
                    className="h-8"
                  >
                    Update
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddVenue(day.day)}
                    disabled={editItineraryMutation.isPending}
                    className="h-8 flex items-center space-x-1"
                  >
                    <Plus size={14} />
                    <span>Add Place</span>
                  </Button>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {day.sections?.map((section: any, sectionIndex: number) => (
                <div key={sectionIndex}>
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="text-sm font-medium text-gray-700 capitalize">
                      {section.timeOfDay}
                    </div>
                    <div className="text-sm text-gray-500">
                      {section.timeRange}
                    </div>
                    {section.neighborhood && (
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <MapPin size={12} />
                        <span>{section.neighborhood}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    {section.venues?.map((venue: any, venueIndex: number) => (
                      <div key={venueIndex} className="relative">
                        <Card className="border border-gray-100 hover:border-gray-200 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-gray-900 text-sm">
                                {venue.name}
                              </h4>
                              {editingDay === day.day && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveVenue(day.day, venue.name)}
                                  disabled={editItineraryMutation.isPending}
                                  className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                                >
                                  <Minus size={12} />
                                </Button>
                              )}
                            </div>
                            <div className="text-xs text-gray-600 mb-2">
                              {venue.category} • {venue.neighborhood}
                            </div>
                            <p className="text-sm text-gray-700 line-clamp-2">
                              {venue.description || venue.culturalAlignment}
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}