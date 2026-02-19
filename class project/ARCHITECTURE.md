# Smart Campus Twin - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Web Browser (Client)                        │
│              (http://localhost:3000)                            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                      │
│                   Port: 3000                                     │
├─────────────────────────────────────────────────────────────────┤
│  Pages:                    Components:                          │
│  ├─ HomePage              ├─ Navbar (Navigation)               │
│  └─ (Others via routing)  ├─ Campus3DMap (3D visualization)   │
│                           ├─ Marketplace (Shopping)            │
│  Context:                 ├─ BookingSystem (Reservations)      │
│  └─ ThemeContext          └─ AIAgent (Chatbot)                │
│     (Dark/Light Mode)                                          │
│                           UI Library:                          │
│                           ├─ Tailwind CSS                      │
│                           ├─ Lucide Icons                      │
│                           ├─ Three.js                          │
│                           └─ React Router                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ REST API Calls
                              │ /api/marketplace
                              │ /api/bookings
                              │ /api/ai/chat
                              │ /api/campus/*
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Express + Node.js)                   │
│                   Port: 5000                                     │
├─────────────────────────────────────────────────────────────────┤
│  Routes:                                                        │
│  ├─ /api/campus/buildings        → Campus info                │
│  ├─ /api/marketplace             → Product listing             │
│  ├─ /api/marketplace/:id         → Product details             │
│  ├─ /api/bookings                → Booking management          │
│  ├─ /api/bookings/:userId        → User bookings              │
│  ├─ /api/ai/chat                 → AI assistant               │
│  └─ /api/health                  → Server status              │
│                                                                 │
│  Middleware:                                                    │
│  ├─ CORS (enabled for localhost:3000)                         │
│  ├─ JSON Parser                                                │
│  └─ Error Handling                                             │
│                                                                 │
│  Data (In-Memory for Development):                             │
│  ├─ Buildings Array (5 campus buildings)                       │
│  ├─ Marketplace Items (sample products)                        │
│  └─ Bookings (stored per session)                             │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Feature Flow Diagrams

### Campus Map Feature
```
User → 3D Map Component → Fetch /api/campus/buildings
                       → Render buildings in Three.js
                       → Click building → Show details
```

### Marketplace Feature
```
User → Marketplace Page → Fetch /api/marketplace
                       → Display products in grid
                       → Click "Add" → Add to cart state
                       → View cart sidebar
                       → Click checkout
```

### Booking Feature
```
User → Booking Page → Fill form
                   → Submit → POST /api/bookings
                   → Backend creates booking
                   → Display confirmation
                   → Show in "My Bookings" section
```

### AI Chat Feature
```
User → Chat button → Message → POST /api/ai/chat
                             → AI processes input
                             → Returns response
                             → Display in chat
```

### Theme System
```
User → Click sun/moon icon
    → Toggle isDark state in ThemeContext
    → Save to localStorage
    → Apply CSS variables
    → Update all components
```

## 🔗 Data Flow

### Marketplace Example
```javascript
Frontend
  ├─ useState([items]) 
  ├─ useEffect(() => fetch('/api/marketplace'))
  └─ map(items).render()
  
Backend
  ├─ GET /api/marketplace
  ├─ Return marketplaceItems array
  └─ Response: [{id, name, price, category}]
```

### Booking Example
```javascript
Frontend
  ├─ Form submission
  ├─ POST /api/bookings with formData
  ├─ Receive booking confirmation
  └─ Add to local bookings state
  
Backend
  ├─ Receive POST request
  ├─ Create booking object with ID
  ├─ Add to bookings array
  └─ Return booking with confirmation
```

## 🎨 Component Hierarchy

```
App
├─ ThemeProvider (Context)
│  └─ Navbar
│     ├─ Theme Toggle
│     └─ Navigation Menu
├─ Page Router
│  ├─ HomePage
│  ├─ Campus3DMap
│  ├─ Marketplace
│  └─ BookingSystem
└─ AIAgent (Floating Widget)
```

## 🔌 API Contract Examples

### GET /api/marketplace
```json
Response:
[
  {
    "id": 1,
    "name": "Campus Cafe Coffee",
    "price": 4.99,
    "category": "Food",
    "image": "coffee"
  }
]
```

### POST /api/bookings
```json
Request:
{
  "userId": "user123",
  "resourceId": "classroom",
  "startTime": "2024-02-10T09:00:00",
  "endTime": "2024-02-10T11:00:00",
  "type": "Class"
}

Response:
{
  "id": 1,
  "userId": "user123",
  "resourceId": "classroom",
  "startTime": "2024-02-10T09:00:00",
  "endTime": "2024-02-10T11:00:00",
  "type": "Class",
  "status": "confirmed",
  "createdAt": "2024-02-06T10:30:00"
}
```

### POST /api/ai/chat
```json
Request:
{
  "message": "Where is the library?"
}

Response:
{
  "response": "You can find campus buildings on the 3D map. Which building are you looking for?",
  "timestamp": "2024-02-06T10:35:00"
}
```

## 🚀 Deployment Ready

The application is structured for easy deployment:
- Frontend: Can be built and deployed to Vercel, Netlify, or static hosting
- Backend: Can be deployed to Heroku, Railway, or any Node.js hosting
- Environment variables configured for different environments

## 📦 Future Integration Points

Ready to integrate:
- **Database**: MongoDB/PostgreSQL for persistent storage
- **Authentication**: JWT tokens, OAuth
- **Payment**: Stripe, PayPal for marketplace
- **Real-time**: WebSocket for live updates
- **3D Models**: Detailed campus building models
- **Maps API**: Google Maps, Mapbox integration
- **AI**: OpenAI, Claude for advanced chatbot

## 🔒 Security Considerations

Current implementation includes:
- CORS enabled for localhost
- JSON payload validation ready
- Environment variables for sensitive data
- Prepared for authentication middleware

Ready for production hardening:
- Add authentication/authorization
- Implement rate limiting
- Add input validation
- Implement logging
- Add error handling middleware
