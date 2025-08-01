import { useState } from "react";
import TasteProfileForm from "../components/taste-profile-form";
import ProcessingState from "../components/processing-state";
import GeneratedItinerary from "../components/generated-itinerary";
import HowItWorksModal from "../components/how-it-works-modal";
import { Compass, Play, Film, Music, Coffee, Book } from "lucide-react";
import { Button } from "@/components/ui/button";


type AppState = 'input' | 'processing' | 'itinerary';

export default function Home() {
  const [currentState, setCurrentState] = useState<AppState>('input');
  const [currentItinerary, setCurrentItinerary] = useState<any>(null);
  const [showHowItWorksModal, setShowHowItWorksModal] = useState(false);

  const handleItineraryGenerated = (itinerary: any) => {
    setCurrentItinerary(itinerary);
    setCurrentState('itinerary');
  };

  const handleStartProcessing = () => {
    setCurrentState('processing');
  };

  const handleBackToInput = () => {
    setCurrentState('input');
    setCurrentItinerary(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="/assets/ChatGPT Image Aug 1, 2025, 04_27_42 AM_1754047671843.png" 
                alt="Ghhumi Logo" 
                className="w-10 h-10 rounded-lg object-cover"
              />
              <span className="text-xl font-bold text-gray-900">
                G<span className="font-serif italic">h</span>humi
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button 
                className="text-gray-600 hover:text-primary transition-colors cursor-pointer"
                onClick={() => setShowHowItWorksModal(true)}
              >
                How it works
              </button>
              <button 
                className="text-gray-600 hover:text-primary transition-colors cursor-pointer"
                onClick={() => document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Examples
              </button>
              <a href="/about" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">
                About
              </a>
              <a href="/contact" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">
                Help
              </a>
              <Button 
                className="bg-primary hover:bg-primary/90"
                onClick={() => document.getElementById('taste-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {currentState === 'input' && (
        <>
          {/* Hero Section */}
          <section className="gradient-hero py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                  Travel by <span className="text-gradient-primary">Taste</span>, 
                  Not Trends
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  G<span className="font-serif italic">h</span>humi creates personalized itineraries using cultural intelligence. 
                  Discover hidden gems that match your aesthetic DNA, not tourist crowds.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-lg px-8 py-4 h-auto"
                    onClick={() => document.getElementById('taste-form')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Create My Itinerary
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="text-lg px-8 py-4 h-auto"
                    onClick={() => setShowHowItWorksModal(true)}
                  >
                    <Play className="mr-2" size={16} />
                    See How It Works
                  </Button>
                </div>
                
                {/* Taste Examples */}
                <div className="mt-12 flex flex-wrap justify-center gap-3">
                  <span className="bg-white/60 backdrop-blur border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-600 flex items-center">
                    <Film className="mr-2 text-primary" size={14} />Wes Anderson films
                  </span>
                  <span className="bg-white/60 backdrop-blur border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-600 flex items-center">
                    <Music className="mr-2 text-secondary" size={14} />Japanese jazz
                  </span>
                  <span className="bg-white/60 backdrop-blur border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-600 flex items-center">
                    <Coffee className="mr-2 text-accent" size={14} />Minimalist cafes
                  </span>
                  <span className="bg-white/60 backdrop-blur border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-600 flex items-center">
                    <Book className="mr-2 text-emerald-500" size={14} />Independent bookstores
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Taste Profile Form */}
          <div id="taste-form">
            <TasteProfileForm 
              onSubmit={handleStartProcessing}
              onItineraryGenerated={handleItineraryGenerated}
            />
          </div>

          {/* Examples Section */}
          <section id="examples" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">See G<span className="font-serif italic">h</span>humi in Action</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Real examples of how taste preferences transform into personalized travel experiences
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Example 1: Wes Anderson Fan */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 border border-blue-200">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">The Wes Anderson Enthusiast</h3>
                    <div className="bg-white/80 rounded-lg p-4 mb-4">
                      <p className="text-sm text-gray-700 italic">
                        "I love Wes Anderson films, Japanese jazz, minimalist design, and independent bookstores. 
                        I'm drawn to symmetrical architecture and places with unique color palettes."
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Tokyo Itinerary Generated:</h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Tsutaya Bookstore</span>
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Bookstore</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Perfectly symmetrical interior design with clean lines</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Blue Note Tokyo</span>
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Jazz Club</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Intimate jazz venue with exceptional acoustics</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Cafe Aaliya</span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Cafe</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Retro aesthetic with geometric patterns</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Example 2: Indie Film Lover */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl p-8 border border-purple-200">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">The Indie Culture Explorer</h3>
                    <div className="bg-white/80 rounded-lg p-4 mb-4">
                      <p className="text-sm text-gray-700 italic">
                        "I'm into French New Wave cinema, vinyl record collecting, artisanal coffee, 
                        and small galleries. I prefer authentic, lived-in spaces over polished venues."
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Paris Itinerary Generated:</h4>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 border-l-4 border-purple-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Cinémathèque Française</span>
                          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">Cinema</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Home to film archives and rare screenings</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-l-4 border-orange-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Born Bad Records</span>
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">Record Store</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Underground vinyl haven for rare finds</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-l-4 border-emerald-500">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Café de Flore</span>
                          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Historic Cafe</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">Literary heritage with authentic Parisian charm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="text-center mt-12">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-lg px-10 py-4 h-auto"
                  onClick={() => document.getElementById('taste-form')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Create Your Personalized Itinerary
                </Button>
              </div>
            </div>
          </section>

        </>
      )}

      {currentState === 'processing' && (
        <ProcessingState />
      )}

      {currentState === 'itinerary' && currentItinerary && (
        <GeneratedItinerary 
          itinerary={currentItinerary}
          onBack={handleBackToInput}
        />
      )}

      {/* How It Works Modal */}
      <HowItWorksModal 
        open={showHowItWorksModal} 
        onOpenChange={setShowHowItWorksModal} 
      />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/assets/ChatGPT Image Aug 1, 2025, 04_27_42 AM_1754047671843.png" 
                  alt="Ghhumi Logo" 
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="text-xl font-bold">
                  G<span className="font-serif italic">h</span>humi
                </span>
              </div>
              <p className="text-gray-400">Travel by taste, not trends. Discover places that match your unique cultural preferences.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button 
                  onClick={() => setShowHowItWorksModal(true)}
                  className="hover:text-white transition-colors text-left"
                >How it works</button></li>
                <li><button 
                  onClick={() => document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors text-left"
                >Examples</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Help & Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">&copy; 2025 Ghhumi. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
