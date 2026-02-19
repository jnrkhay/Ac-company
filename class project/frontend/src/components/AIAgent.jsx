import React, { useState, useEffect } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const AIAgent = () => {
  const { isDark } = useTheme();
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I am your Campus Assistant AI. How can I help you today?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), text: input, sender: 'user' };
    setMessages([...messages, userMessage]);
    setInput('');

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { id: Date.now() + 1, text: data.response, sender: 'bot' }]);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-xl`}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 p-4 bg-wine-500 text-white rounded-lg hover:bg-wine-600 transition"
        >
          <MessageCircle size={24} />
          Campus AI
        </button>
      ) : (
        <div className="w-96 h-96 flex flex-col">
          <div className="bg-wine-500 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3>Campus Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl">×</button>
          </div>
          
          <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs p-3 rounded-lg ${
                  msg.sender === 'user' 
                    ? 'bg-wine-500 text-white' 
                    : isDark ? 'bg-gray-600 text-white' : 'bg-gray-200 text-black'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-300 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className={`flex-1 p-2 border rounded-lg focus:outline-none ${
                isDark 
                  ? 'bg-gray-600 text-white border-gray-500' 
                  : 'bg-white border-gray-300'
              }`}
            />
            <button
              onClick={handleSend}
              className="bg-wine-500 text-white p-2 rounded-lg hover:bg-wine-600"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAgent;
