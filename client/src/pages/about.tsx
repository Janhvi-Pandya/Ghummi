import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Globe, Sparkles, Heart } from "lucide-react";
import { Link } from "wouter";

export default function About() {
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
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft size={16} />
                <span>Back to Home</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Ghhumi</h1>
          <p className="text-xl text-gray-600">
            Your AI-powered cultural travel companion that creates personalized itineraries based on your unique taste profile
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
            <div className="flex items-center mb-4">
              <Sparkles className="text-indigo-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 ml-3">Our Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              We believe travel should be deeply personal and culturally meaningful. Ghhumi uses advanced AI to understand your aesthetic preferences and cultural tastes, creating itineraries that feel authentically "you" rather than generic tourist recommendations.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8">
            <div className="flex items-center mb-4">
              <Globe className="text-purple-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 ml-3">How We're Different</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Instead of showing you the most popular attractions, we analyze your cultural DNA through your preferences in films, music, art, and design to find venues that match your aesthetic sensibilities and personal style.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <Users className="text-green-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900 ml-3">The Technology</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">OpenAI GPT-4o</h3>
              <p className="text-sm text-gray-600">Natural language processing for taste analysis</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎭</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Qloo Cultural AI</h3>
              <p className="text-sm text-gray-600">3.7+ billion entity knowledge graph for cultural matching</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Google Places</h3>
              <p className="text-sm text-gray-600">Real venue photos and location data</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="text-red-500" size={24} />
            <h2 className="text-2xl font-bold text-gray-900 ml-3">Built with Love</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ghhumi was created to transform how we discover and experience new places. We believe that the best travel experiences happen when you find places that truly resonate with who you are, not just what's trending or most popular.
          </p>
          <p className="text-gray-600 text-sm">
            Whether you're a minimalist design enthusiast, indie film lover, or coffee culture explorer, Ghhumi helps you find your tribe of places around the world.
          </p>
        </div>
      </div>
    </div>
  );
}