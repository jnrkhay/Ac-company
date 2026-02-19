import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const marketplaceItems = [
  { id: 1, name: 'Campus Cafe Coffee', price: 4.99, category: 'Food', image: 'coffee' },
  { id: 2, name: 'Library Access Pass', price: 0, category: 'Services', image: 'book' },
  { id: 3, name: 'Gym Membership', price: 29.99, category: 'Fitness', image: 'dumbbell' }
];

const bookings = [];

// Marketplace Routes
app.get('/api/marketplace', (req, res) => {
  res.json(marketplaceItems);
});

app.get('/api/marketplace/:id', (req, res) => {
  const item = marketplaceItems.find(i => i.id === parseInt(req.params.id));
  res.json(item || { error: 'Item not found' });
});

// Booking Routes
app.post('/api/bookings', (req, res) => {
  const { userId, resourceId, startTime, endTime, type } = req.body;
  const booking = {
    id: bookings.length + 1,
    userId,
    resourceId,
    startTime,
    endTime,
    type,
    status: 'confirmed',
    createdAt: new Date()
  };
  bookings.push(booking);
  res.status(201).json(booking);
});

app.get('/api/bookings/:userId', (req, res) => {
  const userBookings = bookings.filter(b => b.userId === req.params.userId);
  res.json(userBookings);
});

// AI Agent Routes
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  
  // Simple AI responses based on keywords
  let response = 'I can help you with campus information, bookings, or marketplace items.';
  
  if (message.toLowerCase().includes('location') || message.toLowerCase().includes('where')) {
    response = 'You can find campus buildings on the 3D map. Which building are you looking for?';
  } else if (message.toLowerCase().includes('book') || message.toLowerCase().includes('reserve')) {
    response = 'You can book classrooms, study rooms, or gym slots. What would you like to book?';
  } else if (message.toLowerCase().includes('cafe') || message.toLowerCase().includes('food')) {
    response = 'Our campus cafe offers coffee, snacks, and meals. Check the marketplace for menu and prices.';
  }
  
  res.json({ response, timestamp: new Date() });
});

// Campus Info Routes
app.get('/api/campus/buildings', (req, res) => {
  const buildings = [
    { id: 1, name: 'Science Block', position: [0, 0, 0], description: 'Main science and research facility' },
    { id: 2, name: 'Library', position: [10, 0, 0], description: 'Central library with 2 million books' },
    { id: 3, name: 'Student Union', position: [-10, 0, 0], description: 'Student activities and events' },
    { id: 4, name: 'Gym', position: [0, 0, 10], description: 'Sports and fitness facilities' },
    { id: 5, name: 'Cafeteria', position: [0, 0, -10], description: 'Main dining hall' }
  ];
  res.json(buildings);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
