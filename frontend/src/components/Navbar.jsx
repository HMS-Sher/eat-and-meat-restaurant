import { useState } from 'react';

const Navbar = ({ cartCount = 0, onOpenCart, onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0B0F19]/90 backdrop-blur-md sticky top-0 z-50 border-b border-[#2A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo with Professional Fork, Knife & Flame Badge */}
    <a href="#home" className="flex items-center gap-3.5 group">
  <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#E65100] to-[#992600] p-[1px] shadow-lg shadow-[#E65100]/20 group-hover:shadow-[#E65100]/40 transition-all duration-300">
    <div className="w-full h-full bg-[#0B0F19] rounded-[11px] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[#E65100]/10 group-hover:bg-[#E65100]/20 transition-colors" />

      {/* Perfectly Spaced & Clear Cutlery SVG */}
      <svg className="w-6 h-6 text-[#FFB74D] group-hover:scale-110 transition-transform duration-300 relative z-10 fill-current" viewBox="0 0 24 24">
        {/* Fork (Left) - Clear 4 Tines & Handle */}
        <path d="M2.5 3h1v4.5h-1V3zm1.6 0h1v4.5h-1V3zm1.6 0h1v4.5h-1V3zm1.6 0h1v4.5h-1V3zM2.5 7.5h5.8v1.5c0 1.1-.8 2-1.9 2.2V21H5V11.2c-1.1-.2-1.9-1.1-1.9-2.2V7.5z" />
        
        {/* Spoon (Middle) - Smooth Oval Head & Handle */}
        <path d="M12 2.5c-1.7 0-3 1.7-3 3.8 0 1.6.9 2.9 2.2 3.4V21h1.6V9.7c1.3-.5 2.2-1.8 2.2-3.4 0-2.1-1.3-3.8-3-3.8z" />
        
        {/* Knife (Right) - Curved Blade & Handle */}
        <path d="M19 2.5c-1.8 0-3 1.5-3 3.5v5h1.5v10H19V2.5z" />
      </svg>
    </div>
  </div>

  <div className="flex flex-col tracking-wider">
    <span className="text-2xl font-black text-white uppercase font-serif leading-none group-hover:text-[#FFB74D] transition-colors">
      EAT <span className="text-[#E65100]">&</span> MEAT
    </span>
    <span className="text-[9px] font-bold text-[#FFB74D] tracking-[0.35em] uppercase mt-1">
      STEAKHOUSE & GRILL
    </span>
  </div>
</a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide text-gray-300">
            <a href="#home" className="hover:text-[#E65100] transition-colors">Home</a>
            <a href="#menu" className="hover:text-[#E65100] transition-colors">Menu</a>
            <a href="#reservation" className="hover:text-[#E65100] transition-colors">Book Table</a>
            <a href="#location" className="hover:text-[#E65100] transition-colors">Location</a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-5">
            {/* Admin Shield Icon */}
            <button 
              onClick={onOpenAdmin}
              className="p-2 text-gray-400 hover:text-[#E65100] transition-colors"
              title="Admin Portal"
            >
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </button>

            {/* Cart Icon Trigger */}
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-200 hover:text-[#E65100] transition-colors"
              title="View Cart"
            >
              <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E65100] text-white text-[10px] font-extrabold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Table Reservation CTA */}
            <a 
              href="#reservation"
              className="bg-[#E65100] hover:bg-[#C84300] text-white px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#E65100]/20"
            >
              Reserve Table
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="md:hidden flex items-center space-x-3">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-200"
            >
              <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E65100] text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-[#E65100]"
            >
              {isOpen ? (
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Options */}
      {isOpen && (
        <div className="md:hidden px-6 py-5 border-t border-[#2A2421] space-y-4 text-sm font-semibold bg-[#0B0F19]">
          <a href="#home" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-[#E65100]">Home</a>
          <a href="#menu" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-[#E65100]">Menu</a>
          <a href="#reservation" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-[#E65100]">Book Table</a>
          <a href="#location" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-[#E65100]">Location</a>
          
          <button 
            onClick={() => {
              setIsOpen(false);
              onOpenAdmin();
            }} 
            className="block text-[#E65100] font-bold w-full text-left"
          >
            🛡️ Admin Portal
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;