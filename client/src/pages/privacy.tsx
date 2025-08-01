import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Database, Lock } from "lucide-react";
import { Link } from "wouter";

export default function Privacy() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            Your privacy is important to us. Here's how we handle your data.
          </p>
          <p className="text-sm text-gray-500 mt-2">Last updated: August 1, 2025</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <Shield className="text-indigo-600" size={24} />
              <h2 className="text-xl font-bold text-gray-900 ml-3 m-0">Our Commitment</h2>
            </div>
            <p className="text-gray-700 m-0">
              Ghhumi is committed to protecting your privacy and being transparent about how we collect, use, and protect your personal information.
            </p>
          </div>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <Database className="mr-3 text-purple-600" size={24} />
            Information We Collect
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Taste Profile Data</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Cultural preferences you provide (films, music, design aesthetics)</li>
            <li>Travel destinations and itinerary preferences</li>
            <li>Feedback and interactions with generated itineraries</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Technical Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Browser type and version</li>
            <li>IP address (anonymized)</li>
            <li>Usage analytics and performance data</li>
            <li>Error logs for debugging purposes</li>
          </ul>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <Eye className="mr-3 text-green-600" size={24} />
            How We Use Your Information
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Primary Uses</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Generate Personalized Itineraries:</strong> We use your taste profile to create culturally aligned travel recommendations</li>
              <li><strong>Improve AI Accuracy:</strong> Your preferences help us refine our cultural matching algorithms</li>
              <li><strong>Enhance User Experience:</strong> We analyze usage patterns to improve app functionality</li>
              <li><strong>Provide Customer Support:</strong> We use your data to help resolve technical issues and answer questions</li>
            </ul>
          </div>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <Lock className="mr-3 text-red-600" size={24} />
            Data Protection & Security
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Encryption</h3>
              <p className="text-gray-700 text-sm">
                All data is encrypted in transit using HTTPS and stored securely using industry-standard encryption methods.
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Access Control</h3>
              <p className="text-gray-700 text-sm">
                Access to your data is restricted to authorized personnel only and is logged for security monitoring.
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Data Minimization</h3>
              <p className="text-gray-700 text-sm">
                We only collect and store data that is necessary for providing our service and improving user experience.
              </p>
            </div>
            <div className="bg-orange-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Regular Audits</h3>
              <p className="text-gray-700 text-sm">
                We conduct regular security audits and updates to ensure your data remains protected.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Sharing & Third Parties</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">We DO NOT sell your personal data</h3>
            <p className="text-gray-700">
              Ghhumi never sells, rents, or trades your personal information to third parties for marketing purposes.
            </p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Limited Third-Party Sharing</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li><strong>AI Services:</strong> Anonymous taste profiles are processed by OpenAI and Qloo for itinerary generation</li>
            <li><strong>Maps & Places:</strong> Location queries are sent to Google Places API for venue information</li>
            <li><strong>Analytics:</strong> Anonymized usage data may be shared with analytics providers</li>
            <li><strong>Legal Requirements:</strong> We may disclose data if required by law or legal process</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Your Rights & Choices</h2>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Access Your Data</h3>
              <p className="text-gray-700 text-sm">Request a copy of all personal data we have about you</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Correct Your Data</h3>
              <p className="text-gray-700 text-sm">Update or correct any inaccurate personal information</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Delete Your Data</h3>
              <p className="text-gray-700 text-sm">Request deletion of your personal data (subject to legal requirements)</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Data Portability</h3>
              <p className="text-gray-700 text-sm">Export your data in a machine-readable format</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about this Privacy Policy or want to exercise your rights, please contact us:
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700">
              <strong>Email:</strong> <a href="mailto:pandyajanhvi00@gmail.com" className="text-indigo-600 hover:text-indigo-800">pandyajanhvi00@gmail.com</a>
            </p>
            <p className="text-gray-700 mt-2">
              <strong>Subject Line:</strong> Privacy Policy Question - Ghhumi
            </p>
          </div>

          <div className="bg-indigo-50 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Policy Updates</h3>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time. When we do, we will post the updated policy on this page and update the "Last updated" date. We encourage you to review this policy periodically.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}