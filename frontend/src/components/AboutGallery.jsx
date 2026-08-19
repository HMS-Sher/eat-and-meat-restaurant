const galleryImages = [
  {
    title: "Wood-Fired Grill Station",
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Artisan Dry-Aging Vault",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Private Dining Atmosphere",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Chef's Signature Plating",
    url: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=800"
  }
];

const AboutGallery = () => {
  return (
    <section className="py-20 bg-[#0f0f0f] border-t border-[#2a2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <span className="text-[#c85a32] font-bold tracking-widest uppercase text-xs">Our Heritage</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              THE ART OF WOOD, SMOKE & CRAFT
            </h2>
            <p className="text-[#a0a0a0] leading-relaxed">
              At EAT & MEAT, we honor ancient culinary traditions. Every steak is hand-selected, dry-aged for up to 45 days, and charred over open oak wood embers to lock in intense flavor and tenderness.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-[#2a2421] h-80 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000" 
              alt="Restaurant Atmosphere" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-xl border border-[#2a2421] h-64">
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-4">
                <span className="text-white font-bold text-sm tracking-wide">{img.title}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutGallery;