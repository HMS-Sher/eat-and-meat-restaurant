import { useState, useEffect } from 'react';

const slides = [
  {
    // 1st: Luxury & Elegant Restaurant Sitting Area
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920',
    title: 'LUXURY SEATING AREA',
    subtitle: 'ELEGANT & COZY AMBIENCE FOR FAMILIES',
    description: 'Enjoy exceptional dining in an upscale, warm, and comfortable atmosphere with top-notch service.',
  },
  {
    // 2nd: Authentic Special Mutton Recipe / Karahi / Handi
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&q=80&w=1920',
    title: 'SPECIAL MUTTON DELIGHTS',
    subtitle: 'TRADITIONAL & SLOW-COOKED FLAVORS',
    description: 'Tender mutton cooked to perfection in rich, aromatic spices and traditional clay pots.',
  },
  {
    // 3rd: Properly Framed Refreshing Cold Drink / Mocktail
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=1920',
    title: 'REFRESHING ARTISAN DRINKS',
    subtitle: 'CHILLED MOCKTAILS & MINT LEMONADES',
    description: 'Handcrafted refreshing drinks and cooler blends made with fresh ingredients and crushed ice.',
  },
  {
    // 4th: Artisan Wood-Fired Pizza
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1920',
    title: 'ARTISAN WOOD-FIRED PIZZA',
    subtitle: 'AUTHENTIC NEAPOLITAN CRUST & CHEESE',
    description: 'Freshly baked pizza with premium mozzarella, hand-picked herbs, and rich tomato sauce.',
  },
  {
    // 5th: Kids Outdoor Swing & Slide Play Structure
    image: 'https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&q=80&w=1920',
    title: 'KIDS PLAY ZONE & SWINGS',
    subtitle: '100% SAFE & FUN-FILLED ENVIRONMENT',
    description: 'Featuring a dedicated playing area with secure swings and slides, keeping your kids entertained while you enjoy your meal.',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <section id="home" className="relative h-[85vh] sm:h-screen w-full overflow-hidden bg-[#0A0A0A]">
      
      {/* Background Image Carousel */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          } transition-transform duration-[6000ms]`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/60 to-black/30" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
        
        <span className="inline-block text-[#D4AF37] text-xs sm:text-sm font-bold tracking-[0.3em] uppercase bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-5 py-2 rounded-full mb-4 backdrop-blur-md">
          {slides[currentSlide].subtitle}
        </span>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-tight max-w-4xl drop-shadow-lg">
          {slides[currentSlide].title}
        </h1>

        <p className="mt-4 text-sm sm:text-lg text-[#E0E0E0] max-w-2xl font-light leading-relaxed drop-shadow">
          {slides[currentSlide].description}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6 sm:px-0">
          <a
            href="#menu"
            className="bg-[#C83E2B] hover:bg-[#A6301F] text-white px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#C83E2B]/30 hover:shadow-[#C83E2B]/50 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            🛒 EXPLORE MENU
          </a>
          
          <a
            href="#reservation"
            className="bg-transparent hover:bg-[#D4AF37]/10 text-white border-2 border-[#D4AF37]/60 hover:border-[#D4AF37] px-8 py-4 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            📅 BOOK A TABLE
          </a>
        </div>

      </div>

      {/* Navigation Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 border border-[#D4AF37]/30 text-white hover:bg-[#C83E2B] hover:border-[#C83E2B] transition-all hidden sm:flex items-center justify-center backdrop-blur-md"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 border border-[#D4AF37]/30 text-white hover:bg-[#C83E2B] hover:border-[#C83E2B] transition-all hidden sm:flex items-center justify-center backdrop-blur-md"
      >
        ❯
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-white/40'
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default Hero;