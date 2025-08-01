import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import VenueCard from "./venue-card";
// Removed slow chat interface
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

  const exportItinerary = () => {
    const itineraryText = formatItineraryForExport(currentItinerary);
    const blob = new Blob([itineraryText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentItinerary.destination}-itinerary.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const exportPDF = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();
    
    // Define colors and styling
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    let y = margin;

    // Brand colors (matching the app)
    const primaryBlue = [79, 70, 229]; // indigo-600
    const lightGray = [248, 250, 252]; // slate-50
    const darkGray = [30, 41, 59]; // slate-800
    const accentPurple = [147, 51, 234]; // purple-600

    // Helper function to add a colored background box
    const addColoredBox = (x: number, y: number, width: number, height: number, color: number[]) => {
      doc.setFillColor(color[0], color[1], color[2]);
      doc.rect(x, y, width, height, 'F');
    };

    // Header section with gradient-like effect
    addColoredBox(0, 0, pageWidth, 40, primaryBlue);
    
    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('✈️ Travel Itinerary', margin, 25);
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text(`${currentItinerary.destination}`, margin, 35);
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    y = 55;

    // Taste profile section with background
    addColoredBox(margin - 5, y - 5, contentWidth + 10, 40, lightGray);
    
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('🎨 Your Cultural DNA', margin, y + 8);
    
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    
    y += 18;
    
    // Aesthetic preferences
    if (currentItinerary.tasteProfile.aestheticPreferences.length > 0) {
      const aestheticText = `✨ Aesthetic: ${currentItinerary.tasteProfile.aestheticPreferences.join(', ')}`;
      const splitAesthetic = doc.splitTextToSize(aestheticText, contentWidth - 10);
      doc.text(splitAesthetic, margin + 5, y);
      y += splitAesthetic.length * 5 + 3;
    }
    
    // Cultural alignment
    if (currentItinerary.tasteProfile.culturalAlignment.length > 0) {
      const culturalText = `🎭 Cultural: ${currentItinerary.tasteProfile.culturalAlignment.join(', ')}`;
      const splitCultural = doc.splitTextToSize(culturalText, contentWidth - 10);
      doc.text(splitCultural, margin + 5, y);
      y += splitCultural.length * 5 + 3;
    }

    y += 20;

    // Itinerary days
    currentItinerary.days.forEach((day, dayIndex) => {
      // Check if we need a new page
      if (y > pageHeight - 60) {
        doc.addPage();
        y = margin;
      }

      // Day header with colored background
      addColoredBox(margin - 5, y - 5, contentWidth + 10, 25, accentPurple);
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text(`📅 Day ${day.day}`, margin, y + 10);
      
      doc.setTextColor(0, 0, 0);
      y += 35;

      day.sections.forEach((section) => {
        // Time section header
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
        
        const timeEmoji = section.timeOfDay === 'morning' ? '🌅' : 
                         section.timeOfDay === 'afternoon' ? '☀️' : '🌙';
        doc.text(`${timeEmoji} ${section.timeOfDay.toUpperCase()}`, margin, y);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        doc.text(`📍 ${section.neighborhood} • ${section.timeRange}`, margin, y + 8);
        
        doc.setTextColor(0, 0, 0);
        y += 20;

        section.venues.forEach((venue, index) => {
          // Check if we need a new page
          if (y > pageHeight - 80) {
            doc.addPage();
            y = margin;
          }

          // Venue box with light background
          const venueBoxHeight = 45;
          addColoredBox(margin + 5, y - 5, contentWidth - 10, venueBoxHeight, [252, 252, 253]);
          
          // Venue number circle
          doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2]);
          doc.circle(margin + 15, y + 8, 6, 'F');
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(10);
          doc.setFont('helvetica', 'bold');
          doc.text(`${index + 1}`, margin + 12, y + 11);
          
          // Venue name
          doc.setTextColor(0, 0, 0);
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text(venue.name, margin + 25, y + 5);
          
          // Category
          doc.setFontSize(9);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(100, 100, 100);
          doc.text(`🏷️ ${venue.category}`, margin + 25, y + 12);
          
          // Cultural alignment
          doc.setTextColor(0, 0, 0);
          doc.setFontSize(9);
          const alignmentText = `💭 ${venue.culturalAlignment}`;
          const splitAlignment = doc.splitTextToSize(alignmentText, contentWidth - 35);
          doc.text(splitAlignment, margin + 25, y + 18);
          
          // Google Maps link
          if (venue.address) {
            doc.setTextColor(0, 100, 200);
            doc.setFontSize(8);
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.name + ' ' + venue.address)}`;
            doc.textWithLink(`📍 Open in Google Maps`, margin + 25, y + 30, { url: mapsUrl });
            doc.setTextColor(0, 0, 0);
          }
          
          y += venueBoxHeight + 10;
        });

        y += 10;
      });

      y += 15;
    });

    // Footer
    if (y > pageHeight - 40) {
      doc.addPage();
      y = margin;
    }

    // Footer with background
    addColoredBox(0, pageHeight - 30, pageWidth, 30, lightGray);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text('✨ Generated with love by Ghhumi', margin, pageHeight - 15);
    
    doc.setTextColor(0, 100, 200);
    doc.textWithLink('🌐 Create your own at ghhumi.replit.app', margin, pageHeight - 8, { 
      url: 'https://ghhumi.replit.app' 
    });

    // Save the PDF
    doc.save(`${currentItinerary.destination}-Cultural-Itinerary.pdf`);
  };

  const shareItinerary = async () => {
    const shareText = formatItineraryForShare(currentItinerary);
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${currentItinerary.destination} Travel Itinerary`,
          text: shareText,
          url: window.location.href
        });
      } catch (error) {
        console.log('Share cancelled or failed');
        fallbackShare(shareText);
      }
    } else {
      fallbackShare(shareText);
    }
  };

  const fallbackShare = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Itinerary copied to clipboard!');
    }).catch(() => {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Itinerary copied to clipboard!');
    });
  };

  const formatItineraryForExport = (itinerary: GeneratedItinerary): string => {
    let text = `🧳 ${itinerary.destination} Travel Itinerary\n`;
    text += `Generated by Ghhumi - Cultural Travel AI\n\n`;
    
    text += `📋 TASTE PROFILE:\n`;
    text += `Aesthetic Preferences: ${itinerary.tasteProfile.aestheticPreferences.join(', ')}\n`;
    text += `Cultural Alignment: ${itinerary.tasteProfile.culturalAlignment.join(', ')}\n`;
    if (itinerary.tasteProfile.movieTaste.length > 0) {
      text += `Movies: ${itinerary.tasteProfile.movieTaste.join(', ')}\n`;
    }
    if (itinerary.tasteProfile.musicTaste.length > 0) {
      text += `Music: ${itinerary.tasteProfile.musicTaste.join(', ')}\n`;
    }
    text += `\n`;

    itinerary.days.forEach((day) => {
      text += `📅 DAY ${day.day}\n`;
      text += `${'='.repeat(20)}\n`;
      
      day.sections.forEach((section) => {
        text += `\n🕐 ${section.timeOfDay.toUpperCase()} (${section.timeRange})\n`;
        text += `📍 ${section.neighborhood}\n\n`;
        
        section.venues.forEach((venue, index) => {
          text += `${index + 1}. ${venue.name}\n`;
          text += `   Category: ${venue.category}\n`;
          text += `   Why it matches: ${venue.culturalAlignment}\n`;
          if (venue.address) {
            text += `   Address: ${venue.address}\n`;
          }
          text += `\n`;
        });
      });
      text += `\n`;
    });

    text += `\n✨ Generated with love by Ghhumi\n`;
    text += `Visit ghhumi.replit.app to create your own cultural travel itinerary\n`;
    
    return text;
  };

  const formatItineraryForShare = (itinerary: GeneratedItinerary): string => {
    let text = `🧳 My ${itinerary.destination} Cultural Travel Itinerary\n\n`;
    text += `Generated by Ghhumi AI based on my taste preferences:\n`;
    text += `✨ ${itinerary.tasteProfile.aestheticPreferences.slice(0, 2).join(' & ')}\n\n`;
    
    text += `${itinerary.days.length} day${itinerary.days.length !== 1 ? 's' : ''} of curated experiences:\n\n`;
    
    itinerary.days.forEach((day) => {
      text += `Day ${day.day}:\n`;
      day.sections.forEach((section) => {
        const venueNames = section.venues.map(v => v.name).join(' → ');
        text += `${section.timeOfDay}: ${venueNames}\n`;
      });
      text += `\n`;
    });

    text += `Create your own at ghhumi.replit.app 🌟`;
    
    return text;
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
              <Button 
                variant="outline" 
                onClick={exportPDF}
                className="flex items-center space-x-2 hover:bg-blue-50 border-blue-200 text-blue-700"
              >
                <Download size={16} />
                <span>Export PDF</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={shareItinerary}
                className="flex items-center space-x-2 hover:bg-purple-50 border-purple-200 text-purple-700"
              >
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

      {/* Editing Interface */}
      {showEditor && (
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
      )}
    </div>
  );
}
