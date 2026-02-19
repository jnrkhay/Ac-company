import React, { useState, useEffect } from 'react';
import { ShoppingCart, Eye, EyeOff } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Marketplace = () => {
  const { isDark } = useTheme();
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch('/api/marketplace')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error(err));
  }, []);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={`p-8 min-h-screen ${isDark ? 'bg-gray-800 text-white' : 'bg-gray-50 text-black'}`}>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-wine-500">Campus Marketplace</h1>
        <button
          onClick={() => setShowCart(!showCart)}
          className="relative flex items-center gap-2 bg-wine-500 text-white px-4 py-2 rounded-lg hover:bg-wine-600"
        >
          <ShoppingCart size={24} />
          Cart ({cart.length})
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div
            key={item.id}
            className={`rounded-lg p-6 shadow-lg transition hover:shadow-xl ${
              isDark ? 'bg-gray-700' : 'bg-white'
            }`}
          >
            <div className={`w-full h-40 rounded-lg mb-4 flex items-center justify-center text-4xl ${
              isDark ? 'bg-gray-600' : 'bg-gray-100'
            }`}>
              📦
            </div>
            <h3 className="text-xl font-bold mb-2">{item.name}</h3>
            <p className={`text-sm mb-3 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              {item.category}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-wine-500">${item.price.toFixed(2)}</span>
              <button
                onClick={() => addToCart(item)}
                className="bg-accent-500 text-black px-4 py-2 rounded-lg hover:bg-opacity-90"
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCart && (
        <div className={`fixed right-0 top-0 h-full w-96 shadow-lg overflow-y-auto ${
          isDark ? 'bg-gray-700' : 'bg-white'
        }`}>
          <div className="p-6 border-b border-wine-500">
            <h2 className="text-2xl font-bold">Shopping Cart</h2>
            <button
              onClick={() => setShowCart(false)}
              className="float-right text-2xl cursor-pointer"
            >
              ×
            </button>
          </div>
          
          <div className="p-6 space-y-4">
            {cart.length === 0 ? (
              <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>Your cart is empty</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} className={`flex justify-between items-center p-3 rounded ${
                    isDark ? 'bg-gray-600' : 'bg-gray-100'
                  }`}>
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-wine-500">${item.price.toFixed(2)}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className={`border-t pt-4 mt-4 ${isDark ? 'border-gray-600' : 'border-gray-200'}`}>
                  <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
                  <button className="w-full mt-3 bg-wine-500 text-white py-2 rounded-lg hover:bg-wine-600">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
