import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, AlertTriangle, Scale, Users } from "lucide-react";
import { Link } from "wouter";

export default function Terms() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600">
            Please read these terms carefully before using Ghhumi
          </p>
          <p className="text-sm text-gray-500 mt-2">Last updated: August 1, 2025</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-8">
            <div className="flex items-center mb-4">
              <FileText className="text-indigo-600" size={24} />
              <h2 className="text-xl font-bold text-gray-900 ml-3 m-0">Agreement to Terms</h2>
            </div>
            <p className="text-gray-700 m-0">
              By accessing and using Ghhumi, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </div>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <Users className="mr-3 text-purple-600" size={24} />
            Use of the Service
          </h2>
          
          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Permitted Use</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>You may use Ghhumi for personal, non-commercial travel planning purposes</li>
            <li>You may generate, view, and export itineraries for your own use</li>
            <li>You may share itineraries with friends and family</li>
            <li>You agree to provide accurate taste preferences to improve recommendations</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">Prohibited Use</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Using the service for any illegal or unauthorized purpose</li>
            <li>Attempting to reverse engineer or copy our algorithms</li>
            <li>Using automated systems to generate excessive requests</li>
            <li>Misrepresenting yourself or providing false information</li>
            <li>Attempting to interfere with the service's security or functionality</li>
          </ul>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <Scale className="mr-3 text-green-600" size={24} />
            Intellectual Property
          </h2>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Content</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Software & Algorithms:</strong> All AI algorithms, software code, and technical implementations are proprietary to Ghhumi</li>
              <li><strong>Branding:</strong> The Ghhumi name, logo, and visual design are our trademarks</li>
              <li><strong>Generated Content:</strong> While itineraries are created for you, the underlying technology and methodology remain our intellectual property</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Content</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li><strong>Taste Profiles:</strong> You retain ownership of your personal taste preferences and cultural data</li>
              <li><strong>Feedback:</strong> Any feedback or suggestions you provide may be used to improve our service</li>
              <li><strong>Generated Itineraries:</strong> You may use, share, and modify itineraries generated for you</li>
            </ul>
          </div>

          <h2 className="flex items-center text-2xl font-bold text-gray-900 mt-8 mb-4">
            <AlertTriangle className="mr-3 text-red-600" size={24} />
            Disclaimers & Limitations
          </h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Travel Recommendations</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Ghhumi provides suggestions based on cultural preferences, not safety or quality guarantees</li>
              <li>You are responsible for verifying venue information, hours, and availability</li>
              <li>We do not guarantee venue quality, safety, or suitability for your specific needs</li>
              <li>Always check current local conditions, regulations, and travel advisories</li>
            </ul>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Service Availability</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Ghhumi is provided "as is" without warranties of any kind</li>
              <li>We do not guarantee uninterrupted or error-free service</li>
              <li>AI-generated recommendations may contain inaccuracies</li>
              <li>Third-party data (Google Places, venue info) may be outdated or incorrect</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          
          <div className="border border-gray-300 rounded-lg p-6 mb-6">
            <p className="text-gray-700 mb-4">
              <strong>To the maximum extent permitted by law, Ghhumi shall not be liable for:</strong>
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Any indirect, incidental, special, or consequential damages</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Travel-related incidents, injuries, or losses</li>
              <li>Venue closures, poor experiences, or unmet expectations</li>
              <li>Any damages arising from your use of third-party services or venues</li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Privacy & Data</h2>
          <p className="text-gray-700 mb-4">
            Your privacy is important to us. Please review our <Link href="/privacy" className="text-indigo-600 hover:text-indigo-800">Privacy Policy</Link> to understand how we collect, use, and protect your information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Changes to Terms</h2>
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <p className="text-gray-700">
              We may modify these terms at any time. When we do, we will post the updated terms on this page and update the "Last updated" date. Your continued use of Ghhumi after any changes constitutes acceptance of the new terms.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Termination</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
            <li>You may stop using Ghhumi at any time</li>
            <li>We may suspend or terminate access for violations of these terms</li>
            <li>Upon termination, your right to use the service ceases immediately</li>
            <li>Provisions regarding intellectual property and liability survive termination</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Information</h2>
          <div className="bg-indigo-50 rounded-lg p-6">
            <p className="text-gray-700 mb-2">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <p className="text-gray-700">
              <strong>Email:</strong> <a href="mailto:pandyajanhvi00@gmail.com" className="text-indigo-600 hover:text-indigo-800">pandyajanhvi00@gmail.com</a>
            </p>
            <p className="text-gray-700 mt-2">
              <strong>Subject Line:</strong> Terms of Service Question - Ghhumi
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Thank You</h3>
            <p className="text-gray-700">
              Thank you for using Ghhumi! We're excited to help you discover culturally aligned places around the world. Safe travels!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}