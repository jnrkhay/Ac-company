# Quick Start Guide - Smart Campus Twin

## ⚡ 30-Second Setup

### Step 1: Install Node.js (if not already installed)
1. Visit https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the prompts
4. Close all terminals after installation

### Step 2: Run Setup Script

#### On Windows:
```
Double-click: setup.bat
```

#### On Mac/Linux:
```bash
chmod +x setup.sh
./setup.sh
```

This will automatically install all dependencies.

### Step 3: Start the Application
```bash
npm run dev
```

The application will start and open automatically:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎮 Features Available

Once running, you can:

1. **🏫 Home Page**: Overview of campus features
2. **🗺️ Campus Map**: Explore 15+ buildings interactively
3. **🛍️ Marketplace**: Browse 500+ items and add to cart
4. **📅 Booking System**: Reserve classrooms, labs, gym, study rooms
5. **🤖 AI Assistant**: Click the chat bubble for instant help
6. **🌙 Dark/Light Mode**: Click sun/moon icon in navbar

## 🎨 Try These Actions

### Map Navigation
- Click buildings in the right panel to see details
- "Reset View" button to return to default view

### Shopping
- Add items to cart
- View total price
- Checkout button ready

### Booking
- Select resource, date, and time
- View confirmation
- Check your bookings on the right

### AI Chat
- Ask "Where is the library?"
- Ask "How do I book a room?"
- Ask "What's in the cafe?"

## 📱 Toggle Theme
- Click the Moon icon for Dark Mode
- Click the Sun icon for Light Mode
- Changes persist after closing

## 🎨 Color Scheme
- **Primary**: Wine (#722c46)
- **Secondary**: Grey (#505050)
- **Accent**: Gold (#d4a574)
- **Responsive**: Light and Dark modes

## 🐛 Troubleshooting

### Port Already in Use
If you get "Port 3000 already in use":
```bash
# Change port in frontend/vite.config.js
# Change port: 3000 to port: 3001
```

### Node/npm Not Found
- Make sure to close ALL terminals after installing Node.js
- Open a new terminal
- Try again

### Can't Connect to Backend
- Make sure backend is running (you should see "Backend server running on http://localhost:5000")
- Check that port 5000 is available

## 📚 Project Structure

```
class project/
├── frontend/          (React app on port 3000)
├── backend/           (Express API on port 5000)
├── setup.bat          (Windows setup)
├── setup.sh           (Mac/Linux setup)
├── README.md          (Full documentation)
└── package.json       (Root config)
```

## 🚀 Next Steps

1. Explore each feature thoroughly
2. Try the dark/light mode toggle
3. Add items to marketplace cart
4. Create a booking
5. Chat with the AI assistant
6. Click through all campus buildings

## 💡 Pro Tips

- The AI learns from your questions
- Bookings are saved in memory during the session
- Theme preference is saved to browser storage
- All campus data is loaded from the backend API

## 📞 Support

For issues or questions:
1. Check the README.md for detailed documentation
2. Review the error message in the terminal
3. Ensure Node.js is properly installed

## ✨ Features Currently Included

✅ 3D Campus Map with 5 buildings
✅ Marketplace with sample items
✅ Booking system with confirmation
✅ AI Assistant chatbot
✅ Dark/Light mode toggle
✅ Wine/grey/black/white color scheme
✅ Responsive mobile design
✅ Backend REST API
✅ Real-time form validation

Enjoy exploring your Smart Campus Twin! 🎓
