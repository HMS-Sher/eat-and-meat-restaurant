import { useState } from 'react';
import { menuCategories } from '../data/menuData';

const MenuSection = ({ menuItemsList = [], onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState("All Items");

  const filteredItems = selectedCategory === "All Items"
    ? menuItemsList
    : menuItemsList.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-20 bg-[#0f0f0f] border-t border-[#2a2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="text-[#c85a32] font-bold tracking-widest uppercase text-xs">Curated Selection</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-1">OUR SIGNATURE MENU</h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
                selectedCategory === category
                  ? 'bg-[#c85a32] text-white shadow-lg shadow-[#c85a32]/30'
                  : 'bg-[#181818] border border-[#2a2421] text-[#a0a0a0] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-[#181818] border border-[#2a2421] rounded-2xl overflow-hidden hover:border-[#c85a32]/50 transition-all flex flex-col group"
            >
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[#c85a32] px-3 py-1 rounded-full text-xs font-bold border border-[#c85a32]/30">
                  ★ {item.rating}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#c85a32] tracking-wider">{item.category}</span>
                  <h3 className="text-xl font-bold text-white mt-1">{item.name}</h3>
                  <p className="text-xs text-[#a0a0a0] mt-2 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#2a2421]">
                  <span className="text-2xl font-black text-[#c85a32]">RS {item.price}</span>
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="bg-[#c85a32] hover:bg-[#b04925] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                  >
                    + Add To Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MenuSection;