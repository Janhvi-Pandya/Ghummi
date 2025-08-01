import { Card, CardContent } from "@/components/ui/card";
import { Brain, Network, Sparkles, Users, Globe, TrendingUp } from "lucide-react";

export default function QlooExplanation() {
  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Brain className="text-purple-600" size={32} />
            <h2 className="text-3xl font-bold text-gray-900">Powered by Qloo Cultural AI</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The world's most advanced Cultural AI that understands your taste across movies, music, food, and places
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Network className="text-purple-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                3.7+ Billion Cultural Entities
              </h3>
              <p className="text-gray-600 text-sm">
                Qloo maps connections between movies, music, restaurants, books, and places in a massive cultural knowledge graph
              </p>
            </CardContent>
          </Card>

          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cross-Domain Predictions
              </h3>
              <p className="text-gray-600 text-sm">
                Love Wes Anderson films? Qloo knows you'll probably enjoy minimalist cafes and jazz bars too
              </p>
            </CardContent>
          </Card>

          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-pink-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Trusted by Giants
              </h3>
              <p className="text-gray-600 text-sm">
                Used by Netflix, Starbucks, and Michelin Guide for personalized recommendations
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
              <Globe className="text-white" size={20} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">How Qloo Powers TailorTrip</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-purple-600 font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Taste Analysis</h4>
                  <p className="text-gray-600 text-sm">
                    OpenAI analyzes your preferences, then Qloo maps them to its cultural knowledge graph
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-indigo-600 font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Cultural Matching</h4>
                  <p className="text-gray-600 text-sm">
                    Qloo finds venues that share cultural DNA with your movie, music, and aesthetic preferences
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-pink-600 font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Visual Verification</h4>
                  <p className="text-gray-600 text-sm">
                    Google Places provides real photos so you see exactly what these culturally-aligned venues look like
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="text-purple-600" size={20} />
                <h4 className="font-semibold text-gray-900">Beyond Tourist Traps</h4>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                Traditional travel apps show popular places. TailorTrip shows places that match 
                <strong> your cultural identity</strong>. If you love Studio Ghibli films, we won't just 
                recommend anime cafes - we'll find quiet bookstores, whimsical gardens, and 
                intimate jazz bars that share the same aesthetic sensibility.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-100 rounded-full">
            <Brain className="text-purple-600" size={16} />
            <span className="text-purple-700 font-medium text-sm">
              Cultural AI in action - discovering your aesthetic tribe
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}