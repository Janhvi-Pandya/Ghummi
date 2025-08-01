# 🌍 Ghhumi - Cultural Travel AI

> Travel by taste, not trends. Discover places that match your unique cultural DNA.

Ghhumi is an AI-powered travel companion that creates personalized, culturally intelligent itineraries using advanced taste profiling and cultural matching algorithms. Instead of showing popular tourist attractions, Ghhumi analyzes your aesthetic preferences through films, music, art, and design to find venues that truly resonate with your personal style.

## ✨ Features

### 🎨 Cultural Intelligence
- **Taste Profile Analysis**: Natural language processing of cultural preferences
- **Aesthetic DNA Matching**: Cross-domain recommendations based on your unique taste
- **Cultural Alignment**: Find venues that share your aesthetic sensibilities

### 🤖 Advanced AI Integration
- **OpenAI GPT-4o**: Natural language understanding and taste analysis
- **Qloo Cultural AI**: 3.7+ billion entity knowledge graph for cultural matching
- **Google Places API**: Real venue photos, ratings, and location data

### 🗺️ Smart Itinerary Planning
- **Customizable Duration**: 1-7 day trip planning
- **Flexible Venue Count**: 1-7 venues per day
- **Neighborhood Organization**: Logical grouping to reduce travel fatigue
- **Time-based Scheduling**: Morning, afternoon, and evening recommendations

### 📱 User Experience
- **Clean PDF Export**: Functional format for saving travel information
- **Share Functionality**: Web Share API with clipboard fallback
- **Responsive Design**: Mobile-first UI with progressive enhancement
- **Global Support**: 200+ cities and countries worldwide

## 🚀 Live Demo

**[Try Ghhumi Live](https://ghhumi.replit.app)** - Create your first culturally aligned itinerary

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** + shadcn/ui components
- **Wouter** for lightweight routing
- **TanStack Query** for state management
- **React Hook Form** with Zod validation

### Backend
- **Node.js** + Express.js
- **TypeScript** with ES modules
- **RESTful API** design
- **Hot reload** with Vite integration

### AI & External APIs
- **OpenAI GPT-4o** - Taste profile analysis
- **Qloo API** - Cultural venue matching
- **Google Places API** - Real venue data and photos

### Database & Storage
- **PostgreSQL** with Drizzle ORM
- **Neon Database** serverless connection
- **Type-safe** database operations

## 🎯 How It Works

1. **Taste Analysis**: Describe your cultural preferences in natural language
2. **AI Processing**: OpenAI extracts aesthetic themes and cultural patterns
3. **Cultural Matching**: Qloo finds venues with similar cultural DNA
4. **Itinerary Assembly**: AI organizes venues into logical multi-day plans
5. **Enhancement**: Google Places adds real photos and location data

## 🌟 Example Use Cases

### Wes Anderson Enthusiast
*"I love Wes Anderson films, vintage design, and quirky bookstores"*
→ Finds symmetrical cafes, retro hotels, and whimsical cultural spaces

### Indie Culture Explorer
*"I'm into indie films, vinyl records, and minimalist design"*
→ Discovers underground music venues, independent bookstores, and artisanal coffee shops

## 🏗️ Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Route components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and config
├── server/                 # Express backend
│   ├── services/           # AI and external API services
│   └── routes.ts           # API endpoints
├── shared/                 # Shared TypeScript schemas
└── components.json         # shadcn/ui configuration
```

## 🔧 Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- API keys for OpenAI, Qloo, and Google Places

### Environment Variables
```bash
OPENAI_API_KEY=your_openai_key
QLOO_API_KEY=your_qloo_key
GOOGLE_PLACES_API_KEY=your_google_places_key
DATABASE_URL=your_database_url
```

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/ghhumi-travel-ai.git
cd ghhumi-travel-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📊 Key Metrics

- **Global Coverage**: 200+ cities and countries
- **Cultural Entities**: 3.7+ billion in Qloo's knowledge graph
- **Response Time**: ~45-60 seconds for complete itinerary generation
- **Accuracy**: Venue count precision matching user requirements

## 🎨 Design Philosophy

Ghhumi believes that the best travel experiences happen when you discover places that truly resonate with who you are, not just what's trending. Our cultural intelligence approach creates deeply personal connections between travelers and destinations.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions, suggestions, or support:
- **Email**: pandyajanhvi00@gmail.com
- **Website**: [ghhumi.replit.app](https://ghhumi.replit.app)

## 🙏 Acknowledgments

- **Qloo** for providing the cultural intelligence API
- **OpenAI** for GPT-4o language processing
- **Google Places** for venue data and photos
- **Replit** for hosting and deployment platform

---

**Built with ❤️ for cultural travelers who seek authentic experiences over tourist crowds.**