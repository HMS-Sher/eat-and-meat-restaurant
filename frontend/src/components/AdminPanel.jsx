import { useState } from 'react';
import { menuCategories } from '../data/menuData';

function AdminPanel({ items, onAddItem, onDeleteItem, onUpdatePrice, onClose, onLogout }) {
  // New Item State
  const [name, setName] = useState('');
  const [category, setCategory] = useState(menuCategories[1] || 'Desi Delights');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Handle Add Item Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const newItem = {
      id: Date.now(), // Unique ID generate karne ke liye
      name,
      category,
      price: Number(price),
      rating: 5.0,
      description,
      // Agar admin URL na de to fallback Unsplash image:
      image: imageUrl.trim() !== '' ? imageUrl : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'
    };

    onAddItem(newItem);

    // Form Reset
    setName('');
    setPrice('');
    setDescription('');
    setImageUrl('');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-[#181818] border border-neutral-800 rounded-2xl p-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-800">
          <h2 className="text-2xl font-bold text-amber-500">Admin Management Panel</h2>
          <div className="flex gap-3">
            <button onClick={onLogout} className="px-4 py-2 bg-red-600/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-600 hover:text-white transition">
              Logout
            </button>
            <button onClick={onClose} className="px-4 py-2 bg-neutral-800 text-gray-300 rounded-lg hover:bg-neutral-700 transition">
              Close
            </button>
          </div>
        </div>

        {/* 1. Add New Item Form */}
        <form onSubmit={handleSubmit} className="mb-8 bg-[#121212] p-5 rounded-xl border border-neutral-800 space-y-4">
          <h3 className="text-lg font-semibold text-white">Add New Dish</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="Dish Name" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="bg-[#1f1f1f] border border-neutral-700 p-3 rounded-lg text-white focus:outline-none focus:border-amber-500"
              required 
            />

            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#1f1f1f] border border-neutral-700 p-3 rounded-lg text-white focus:outline-none focus:border-amber-500"
            >
              {menuCategories.filter(cat => cat !== 'All Items').map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>

            <input 
              type="number" 
              placeholder="Price (PKR)" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)}
              className="bg-[#1f1f1f] border border-neutral-700 p-3 rounded-lg text-white focus:outline-none focus:border-amber-500"
              required 
            />

            <input 
              type="url" 
              placeholder="Image URL (e.g. Unsplash link)" 
              value={imageUrl} 
              onChange={(e) => setImageUrl(e.target.value)}
              className="bg-[#1f1f1f] border border-neutral-700 p-3 rounded-lg text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <textarea 
            placeholder="Short Description..." 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-[#1f1f1f] border border-neutral-700 p-3 rounded-lg text-white focus:outline-none focus:border-amber-500"
            rows="2"
          ></textarea>

          <button type="submit" className="w-full py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition">
            + Add Dish to Menu
          </button>
        </form>

        {/* 2. Existing Items List & Management */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white mb-2">Manage Menu Items ({items.length})</h3>
          
          <div className="max-h-[350px] overflow-y-auto space-y-3 pr-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-[#121212] p-3 rounded-xl border border-neutral-800 gap-4">
                <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{item.name}</h4>
                  <span className="text-xs text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded-full">{item.category}</span>
                </div>

                {/* Price Edit */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm">Rs.</span>
                  <input 
                    type="number" 
                    value={item.price} 
                    onChange={(e) => onUpdatePrice(item.id, Number(e.target.value))}
                    className="w-20 bg-[#1f1f1f] border border-neutral-700 px-2 py-1 rounded text-white text-center"
                  />
                </div>

                {/* Delete Button */}
                <button 
                  onClick={() => onDeleteItem(item.id)}
                  className="px-3 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition text-sm"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminPanel;