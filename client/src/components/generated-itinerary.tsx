import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import VenueCard from "./venue-card";
import ChatInterface from "./chat-interface";
import ItineraryEditor from "./itinerary-editor";
import { 
  Palette, 
  Download, 
  Share, 
  ArrowLeft,
  Sun,
  Sunset,
  Moon,
  Film,
  Music,
  Coffee,
  Book,
  ExternalLink
} from "lucide-react";
import type { GeneratedItinerary, ItineraryDay, ItinerarySection } from "@shared/schema";

interface GeneratedItineraryProps {
  itinerary: GeneratedItinerary;
  onBack: () => void;
}

export default function GeneratedItinerary({ itinerary, onBack }: GeneratedItineraryProps) {
  const [activeDay, setActiveDay] = useState(1);
  const [currentItinerary, setCurrentItinerary] = useState(itinerary);
  const [showEditor, setShowEditor] = useState(false);

  const handleItineraryUpdate = (updatedItinerary: GeneratedItinerary) => {
    setCurrentItinerary(updatedItinerary);
  };

  const openFamousPlaces = () => {
    const cityName = currentItinerary.destination;
    window.open(`/famous-places?city=${encodeURIComponent(cityName)}`, '_blank');
  };

  const getTimeIcon = (timeOfDay: string) => {
    switch (timeOfDay) {
      case 'morning': return <Sun className="text-white" size={20} />;
      case 'afternoon': return <Sunset className="text-white" size={20} />;
      case 'evening': return <Moon className="text-white" size={20} />;
      default: return <Sun className="text-white" size={20} />;
    }
  };

  const getTimeIconColor = (timeOfDay: string) => {
    switch (timeOfDay) {
      case 'morning': return 'bg-accent';
      case 'afternoon': return 'bg-primary';
      case 'evening': return 'bg-secondary';
      default: return 'bg-gray-500';
    }
  };

  const currentDay = currentItinerary.days.find(day => day.day === activeDay);

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="mb-6"
        >
          <ArrowLeft className="mr-2" size={16} />
          Start Over
        </Button>
      </div>

      {/* Taste Profile Summary */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-none">
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Palette className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Your Taste Profile</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Aesthetic Preferences</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        {currentItinerary.tasteProfile.aestheticPreferences.map((pref, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Film className="text-primary" size={14} />
                            <span>{pref}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Cultural Alignment</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        {currentItinerary.tasteProfile.culturalAlignment.map((alignment, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <Music className="text-secondary" size={14} />
                            <span>{alignment}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Itinerary Header */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Your {currentItinerary.destination} Itinerary</h2>
              <p className="text-gray-600">{currentItinerary.days.length} day{currentItinerary.days.length !== 1 ? 's' : ''} of culturally curated experiences • No tourist traps</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <Button 
                variant="outline" 
                onClick={openFamousPlaces}
                className="flex items-center space-x-2 hover:bg-blue-50 border-blue-200 text-blue-700"
              >
                <ExternalLink size={16} />
                <span>Famous Places</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <Download size={16} />
                <span>Export</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <Share size={16} />
                <span>Share</span>
              </Button>
            </div>
          </div>

          {/* Days Navigation */}
          <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-xl w-fit">
            {currentItinerary.days.map((day) => (
              <Button
                key={day.day}
                variant={activeDay === day.day ? "default" : "ghost"}
                className={`px-6 py-2 rounded-lg ${
                  activeDay === day.day
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
                onClick={() => setActiveDay(day.day)}
              >
                Day {day.day}
              </Button>
            ))}
          </div>

          {/* Day Itinerary */}
          {currentDay && (
            <div className="space-y-8">
              {currentDay.sections.map((section: ItinerarySection, sectionIndex) => (
                <div key={sectionIndex} className="relative">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-10 h-10 ${getTimeIconColor(section.timeOfDay)} rounded-full flex items-center justify-center`}>
                      {getTimeIcon(section.timeOfDay)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 capitalize">{section.timeOfDay}</h3>
                      <p className="text-gray-600">{section.neighborhood} • {section.timeRange}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 ml-14">
                    {section.venues.map((venue, venueIndex) => (
                      <VenueCard key={venueIndex} venue={venue} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editing/Chat Interface */}
      {showEditor ? (
        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Edit Your Itinerary</h2>
              <p className="text-gray-600">Add or remove places, or change how many venues you visit each day.</p>
            </div>
            <ItineraryEditor 
              itinerary={currentItinerary}
              onItineraryUpdated={handleItineraryUpdate}
            />
          </div>
        </section>
      ) : (
        <ChatInterface 
          itinerary={currentItinerary}
          onItineraryUpdate={handleItineraryUpdate}
        />
      )}
    </div>
  );
}
