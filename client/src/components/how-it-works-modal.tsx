import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface HowItWorksModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function HowItWorksModal({ open, onOpenChange }: HowItWorksModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center mb-4">
            How G<span className="font-serif italic">h</span>ummi Works
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            Our three-API system creates truly personalized travel experiences by analyzing your taste and finding culturally aligned venues worldwide.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-8">
          
          {/* Step-by-step Process */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Share Your Taste</h3>
              <p className="text-sm text-gray-600">
                Tell us about your favorite movies, music, books, and design styles in natural language.
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
              <p className="text-sm text-gray-600">
                <strong>OpenAI GPT-4o</strong> analyzes your preferences to extract your unique cultural DNA.
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Cultural Matching</h3>
              <p className="text-sm text-gray-600">
                <strong>Qloo's Cultural AI</strong> uses 3.7+ billion cultural entities to find venues that share your aesthetic DNA.
              </p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Real Photos & Info</h3>
              <p className="text-sm text-gray-600">
                <strong>Google Places API</strong> adds authentic photos, ratings, and details to complete your itinerary.
              </p>
            </div>
          </div>

          {/* API Technology Details */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">The Technology Behind Your Perfect Trip</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">AI</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">OpenAI GPT-4o</h4>
                    <p className="text-sm text-gray-500">Natural Language Processing</p>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Analyzes movies, music, books, design preferences</li>
                  <li>• Extracts aesthetic and cultural themes</li>
                  <li>• Creates detailed taste profiles for matching</li>
                </ul>
              </div>
              
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-purple-600 font-bold">Q</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Qloo Cultural AI</h4>
                    <p className="text-sm text-gray-500">Cultural Intelligence Engine</p>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Cross-domain taste correlations and insights</li>
                  <li>• Venue cultural alignment scoring system</li>
                  <li>• Hidden gem discovery beyond tourist attractions</li>
                </ul>
              </div>
              
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-green-600 font-bold">G</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Google Places API</h4>
                    <p className="text-sm text-gray-500">Real-World Venue Data</p>
                  </div>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• High-quality venue photos and images</li>
                  <li>• Live ratings, reviews, and opening hours</li>
                  <li>• Accurate addresses and contact information</li>
                </ul>
              </div>
            </div>
          </div>

          {/* What Makes Us Different */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">What Makes G<span className="font-serif italic">h</span>ummi Different</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold mb-2">Cultural Intelligence vs. Popularity</h4>
                <p className="text-sm text-gray-600">We find places that match your personal aesthetic DNA through advanced cultural analysis, not trending spots.</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold mb-2">Global Coverage with Local Insights</h4>
                <p className="text-sm text-gray-600">Works for 200+ cities worldwide with intelligent location recognition and spelling tolerance.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-4 border-t border-gray-200">
            <Button 
              className="bg-primary hover:bg-primary/90 px-8 py-3"
              onClick={() => {
                onOpenChange(false);
                setTimeout(() => {
                  document.getElementById('taste-form')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Try G<span className="font-serif italic">h</span>ummi Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}