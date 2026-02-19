# Smart Campus Twin Application

A comprehensive full-stack application featuring an interactive 3D campus map, AI assistant, marketplace, and booking system with light/dark mode support.

## 🎯 Features

- **3D Campus Twin**: Interactive 3D map of campus buildings with Three.js
- **AI Agent**: Smart chatbot for campus information and assistance
- **Marketplace**: Buy/sell campus products and services
- **Booking System**: Reserve classrooms, study rooms, gym, and labs
- **Dark/Light Mode**: Theme toggle with persistent storage
- **Responsive Design**: Wine, grey, black and white color scheme
- **Real-time Updates**: WebSocket-ready architecture

## 📋 Tech Stack

### Frontend
- React 18.2
- Vite
- Three.js + React Three Fiber
- Tailwind CSS
- React Router
- Zustand (state management)
- Lucide Icons

### Backend
- Node.js + Express
- CORS enabled
- RESTful API
- Mock database (ready for MongoDB/PostgreSQL)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone/Navigate to project**
```bash
cd "class project"
```

2. **Install dependencies**
```bash
npm install
```

This will install dependencies for both frontend and backend (monorepo setup).

### Running the Application

**Development Mode (Both Frontend & Backend):**
```bash
npm run dev
```

This starts:
- Backend API on `http://localhost:5000`
- Frontend on `http://localhost:3000`

**Backend Only:**
```bash
cd backend
npm run dev
```

**Frontend Only:**
```bash
cd frontend
npm run dev
```

### Building for Production

```bash
npm run build
```

## 📁 Project Structure

```
class project/
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── AIAgent.jsx
│   │   │   ├── Marketplace.jsx
│   │   │   ├── BookingSystem.jsx
│   │   │   ├── Campus3DMap.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/           # Page components
│   │   │   └── HomePage.jsx
│   │   ├── context/         # React context
│   │   │   └── ThemeContext.jsx
│   │   ├── styles/          # Global styles
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── backend/
│   ├── server.js            # Express server
│   ├── routes/              # API routes
│   ├── controllers/         # Business logic
│   ├── models/              # Data models
│   ├── middleware/          # Custom middleware
│   ├── .env
│   └── package.json
└── package.json             # Root monorepo config
```

## 🎨 Design System

### Colors
- **Wine**: #722c46 (primary)
- **Wine Light**: #8b3a52
- **Grey**: #505050 (secondary)
- **Grey Light**: #8a8a8a
- **Accent**: #d4a574 (gold)
- **White**: #f5f5f5 (light mode background)
- **Black**: #1a1a1a (light mode text)

### Theme Support
- Light Mode: Clean, bright interface
- Dark Mode: Easy on the eyes, high contrast

## 📡 API Endpoints

### Campus
- `GET /api/campus/buildings` - List all buildings

### Marketplace
- `GET /api/marketplace` - List all items
- `GET /api/marketplace/:id` - Get item details
- `POST /api/marketplace/cart` - Add to cart

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:userId` - Get user bookings
- `DELETE /api/bookings/:id` - Cancel booking

### AI Chat
- `POST /api/ai/chat` - Chat with AI assistant

### Health
- `GET /api/health` - API status check

## 🔧 Configuration

### Environment Variables
Backend `.env`:
```
PORT=5000
NODE_ENV=development
```

### Vite Proxy
Frontend automatically proxies `/api/*` requests to `http://localhost:5000`

## 🎮 Usage

1. **Navigate Campus**: Use the 3D map to explore buildings
2. **Book Resources**: Reserve facilities from the booking system
3. **Shop**: Browse and purchase from the marketplace
4. **Chat with AI**: Click the campus AI button for instant help
5. **Toggle Theme**: Click sun/moon icon to switch modes

## 🚀 Future Enhancements

- MongoDB/PostgreSQL integration
- User authentication & profiles
- Real 3D models for buildings
- Payment gateway integration
- WebSocket for real-time updates
- Mobile app (React Native)
- Advanced AI with NLP
- Analytics dashboard

## 📝 License

This is a class project.

## 👨‍💻 Development

For development, ensure both servers are running:
- Terminal 1: `npm run dev` (runs both concurrently)
- Or Terminal 1: `cd backend && npm run dev`
- And Terminal 2: `cd frontend && npm run dev`

Access the app at `http://localhost:3000`
