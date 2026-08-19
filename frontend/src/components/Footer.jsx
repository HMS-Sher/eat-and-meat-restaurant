const Footer = () => {
  return (
    <footer className="bg-[#0B0F19] text-gray-300 border-t-2 border-[#E65100]/40 relative overflow-hidden">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#E65100]/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          {/* Brand Info & Social Media Links */}
          <div className="space-y-4 md:col-span-1">
            <h2 className="text-3xl font-black text-white tracking-wider uppercase font-serif">
              EAT <span className="text-[#E65100]">&</span> MEAT
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed font-normal">
              Serving premium cuts, traditional handi karahi, artisan pizzas, and refreshing drinks in a 100% family-friendly atmosphere with dedicated kids play zones.
            </p>
            
            {/* Social Media Icons */}
            <div className="pt-2 flex items-center space-x-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/923274714430"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white hover:bg-emerald-600 hover:border-emerald-500 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white hover:bg-pink-600 hover:border-pink-500 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2 stroke-round stroke-linejoin-round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full text-gray-300 hover:text-white hover:bg-neutral-700 hover:border-neutral-500 transition-all duration-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-extrabold text-[#FFB74D] tracking-[0.25em] uppercase mb-5 border-b border-white/10 pb-2 inline-block">
              EXPLORE
            </h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><a href="#home" className="hover:text-[#E65100] transition-colors flex items-center gap-2"><span>›</span> Home</a></li>
              <li><a href="#menu" className="hover:text-[#E65100] transition-colors flex items-center gap-2"><span>›</span> Special Menu</a></li>
              <li><a href="#about" className="hover:text-[#E65100] transition-colors flex items-center gap-2"><span>›</span> About Us</a></li>
              <li><a href="#reservation" className="hover:text-[#E65100] transition-colors flex items-center gap-2"><span>›</span> Table Booking</a></li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-xs font-extrabold text-[#FFB74D] tracking-[0.25em] uppercase mb-5 border-b border-white/10 pb-2 inline-block">
              OPENING HOURS
            </h3>
            <ul className="space-y-3 text-sm text-gray-300 font-medium">
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Monday - Thursday</span>
                <span className="text-white font-semibold">01:00 PM - 11:30 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Friday - Sunday</span>
                <span className="text-[#FFB74D] font-semibold">01:00 PM - 01:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-extrabold text-[#FFB74D] tracking-[0.25em] uppercase mb-5 border-b border-white/10 pb-2 inline-block">
              LOCATION & CONTACT
            </h3>
            <div className="space-y-3 text-sm text-gray-300 font-medium">
              <p className="flex items-start gap-2">
                <span className="text-[#E65100]">📍</span> Main Boulevard, Family Dining Complex
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#E65100]">📞</span> +92 327 4714430
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#E65100]">✉️</span> eatandmeat@gmail.com
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 font-normal">
          <p>© {new Date().getFullYear()} <span className="text-white font-semibold">Eat & Meat Restaurant</span>. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-[#FFB74D] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFB74D] transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;