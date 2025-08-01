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
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <Compass className="text-white" size={16} />
              </div>
              <span className="text-xl font-bold text-gray-900">TailorTrip</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a 
                href="#how-it-works" 
                className="text-gray-600 hover:text-primary transition-colors cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                How it works
              </a>
              <a href="#" className="text-gray-600 hover:text-primary transition-colors">Examples</a>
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
                  AI-powered travel assistant that creates personalized itineraries using cultural intelligence. 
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

          {/* How It Works - Comprehensive API Flow */}
          <section id="how-it-works" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How TailorTrip Works</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Our three-API system creates truly personalized travel experiences by analyzing your taste and finding culturally aligned venues worldwide.
                </p>
              </div>
              
              {/* Step-by-step Process */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Share Your Taste</h3>
                  <p className="text-gray-600">
                    Tell us about your favorite movies, music, books, and design styles in natural language. No forms or checkboxes.
                  </p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-purple-600">2</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">AI Analysis</h3>
                  <p className="text-gray-600">
                    <strong>OpenAI GPT-4o</strong> analyzes your preferences to extract your unique cultural DNA and aesthetic themes.
                  </p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-green-600">3</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Cultural Matching</h3>
                  <p className="text-gray-600">
                    <strong>Qloo's Cultural AI</strong> uses 3.7+ billion cultural entities to find venues that share your aesthetic DNA.
                  </p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <span className="text-2xl font-bold text-orange-600">4</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Real Photos & Info</h3>
                  <p className="text-gray-600">
                    <strong>Google Places API</strong> adds authentic photos, ratings, and details to complete your personalized itinerary.
                  </p>
                </div>
              </div>

              {/* Detailed API Technology Breakdown */}
              <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100 mb-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">The Technology Behind Your Perfect Trip</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-blue-600 font-bold text-lg">AI</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold">OpenAI GPT-4o</h4>
                        <p className="text-sm text-gray-500">Natural Language Processing</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">The newest OpenAI model processes your taste description and extracts cultural themes with advanced understanding.</p>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        Analyzes movies, music, books, design preferences
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        Extracts aesthetic and cultural themes
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        Creates detailed taste profiles for matching
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-purple-600 font-bold text-lg">Q</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold">Qloo Cultural AI</h4>
                        <p className="text-sm text-gray-500">Cultural Intelligence Engine</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">The world's largest cultural taste graph with 3.7+ billion entity connections across entertainment, food, and lifestyle.</p>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        Cross-domain taste correlations and insights
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        Venue cultural alignment scoring system
                      </li>
                      <li className="flex items-start">
                        <span className="text-purple-500 mr-2">•</span>
                        Hidden gem discovery beyond tourist attractions
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-6">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-green-600 font-bold text-lg">G</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold">Google Places API</h4>
                        <p className="text-sm text-gray-500">Real-World Venue Data</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">Live venue information with high-quality photos and current details for authentic travel planning.</p>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        High-quality venue photos and images
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        Live ratings, reviews, and opening hours
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        Accurate addresses and contact information
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* What Makes Us Different */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What Makes TailorTrip Different</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-lg mb-3">Cultural Intelligence vs. Popularity</h4>
                    <p className="text-gray-600">Instead of showing you what's trending, we find places that match your personal aesthetic DNA through advanced cultural analysis.</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-lg mb-3">Global Coverage with Local Insights</h4>
                    <p className="text-gray-600">Works for 200+ cities worldwide with intelligent location recognition and spelling tolerance for international destinations.</p>
                  </div>
                </div>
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
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Compass className="text-white" size={16} />
                </div>
                <span className="text-xl font-bold">TailorTrip</span>
              </div>
              <p className="text-gray-400">Travel by taste, not trends. Discover places that match your unique cultural preferences.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Examples</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">&copy; 2024 TailorTrip. All rights reserved.</p>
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
