import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, MessageCircle, Clock, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Contact() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help & Contact</h1>
          <p className="text-xl text-gray-600">
            Need help with Ghhumi? We're here to assist you with your cultural travel planning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
            <div className="flex items-center mb-6">
              <Mail className="text-indigo-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 ml-3">Get in Touch</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
                <a 
                  href="mailto:pandyajanhvi00@gmail.com" 
                  className="text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  pandyajanhvi00@gmail.com
                </a>
                <p className="text-sm text-gray-600 mt-1">
                  For general inquiries, technical support, and feedback
                </p>
              </div>
              <div className="pt-4">
                <div className="flex items-center text-gray-600 text-sm">
                  <Clock size={16} className="mr-2" />
                  <span>Response time: Within 24 hours</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8">
            <div className="flex items-center mb-6">
              <MessageCircle className="text-purple-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900 ml-3">Common Questions</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">How does Ghummi work?</h3>
                <p className="text-sm text-gray-600">
                  We analyze your cultural preferences and use AI to match you with venues that share your aesthetic DNA.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Is Ghummi free to use?</h3>
                <p className="text-sm text-gray-600">
                  Yes! Ghummi is completely free to use for generating cultural travel itineraries.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Which cities are supported?</h3>
                <p className="text-sm text-gray-600">
                  We support 200+ cities worldwide. Just enter any major city and we'll create an itinerary for you.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <Globe className="text-green-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900 ml-3">What We Can Help With</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Technical Issues</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Itinerary generation problems</li>
                <li>• PDF export not working</li>
                <li>• Website loading issues</li>
                <li>• Mobile app problems</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Travel Planning</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Improving taste profile accuracy</li>
                <li>• Understanding venue recommendations</li>
                <li>• Customizing itinerary length</li>
                <li>• Finding specific types of venues</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Account & Data</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Privacy and data questions</li>
                <li>• Saving and sharing itineraries</li>
                <li>• Deleting personal information</li>
                <li>• Export format preferences</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Feedback & Suggestions</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Feature requests</li>
                <li>• City addition requests</li>
                <li>• General feedback</li>
                <li>• Partnership inquiries</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">We Love to Hear From You</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ghhumi is constantly evolving based on user feedback. Whether you have a question, suggestion, or just want to share your amazing travel discoveries, we'd love to hear from you!
          </p>
          <Button 
            className="bg-primary hover:bg-primary/90"
            onClick={() => window.location.href = 'mailto:pandyajanhvi00@gmail.com'}
          >
            Send us an Email
          </Button>
        </div>
      </div>
    </div>
  );
}