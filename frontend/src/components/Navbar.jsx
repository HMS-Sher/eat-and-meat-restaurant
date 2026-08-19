

const Navbar = ({ cartCount = 0, onOpenCart, onOpenAdmin, onOpenBookTable, onOpenMenuModal }) => {
  return (
    <nav className="sticky top-0 z-40 bg-[#0f0f0f]/90 backdrop-blur-md border-b border-white/10 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-2xl">🍔</span>
          <h1 className="text-xl font-extrabold tracking-wider text-white">
            EAT <span className="text-[#E65100]">&</span> MEET
          </h1>
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-gray-300">
          <a href="#hero" className="hover:text-[#E65100] transition">Home</a>
          <a href="#menu" className="hover:text-[#E65100] transition">Menu</a>
          <button onClick={onOpenMenuModal} className="hover:text-[#E65100] transition cursor-pointer">
            PDF Card
          </button>
          <button onClick={onOpenBookTable} className="hover:text-[#E65100] transition cursor-pointer">
            Book Table
          </button>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-3">
          {/* Cart Button */}
          <button 
            onClick={onOpenCart}
            className="relative bg-[#E65100] hover:bg-[#C84300] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-md cursor-pointer"
          >
            <span>🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="bg-white text-[#E65100] font-black rounded-full px-1.5 py-0.2 text-[10px]">
                {cartCount}
              </span>
            )}
          </button>

          {/* Admin Login Button */}
          <button 
            onClick={onOpenAdmin}
            className="bg-white/5 hover:bg-white/10 text-gray-300 p-2 rounded-xl text-xs border border-white/10 cursor-pointer"
            title="Admin Login"
          >
            🔐
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;