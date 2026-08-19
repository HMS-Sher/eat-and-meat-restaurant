import { useState } from 'react';

const ReservationSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2 Guests',
    date: '',
    time: '19:00'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation request submitted for ${formData.name} on ${formData.date} at ${formData.time}!`);
    
    // Form submit hone ke baad fields reset karne ke liye
    e.target.reset();
    setFormData({
      name: '',
      phone: '',
      guests: '2 Guests',
      date: '',
      time: '19:00'
    });
  };

  return (
    <section id="reservation" className="py-20 bg-[#181818] border-t border-[#2A2421] px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-[#1E1E1E] border border-[#2A2421] p-8 sm:p-12 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-[#C85A32] font-bold uppercase tracking-widest text-xs">Book Experience</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">RESERVE A TABLE</h2>
          <p className="text-[#A0A0A0] text-sm mt-2">Secure your spot for an authentic wood-fired dining experience.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-[#A0A0A0] mb-2 uppercase">Full Name</label>
            <input 
              type="text" 
              required
              placeholder="John Doe"
              value={formData.name}
              className="w-full bg-[#121212] border border-[#2A2421] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C85A32] transition-colors"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#A0A0A0] mb-2 uppercase">Phone Number</label>
            <input 
              type="tel" 
              required
              placeholder="+92 300 1234567"
              value={formData.phone}
              className="w-full bg-[#121212] border border-[#2A2421] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C85A32] transition-colors"
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#A0A0A0] mb-2 uppercase">Guests</label>
            <select 
              value={formData.guests}
              className="w-full bg-[#121212] border border-[#2A2421] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C85A32] transition-colors"
              onChange={(e) => setFormData({...formData, guests: e.target.value})}
            >
              <option value="1 Guest">1 Guest</option>
              <option value="2 Guests">2 Guests</option>
              <option value="4 Guests">4 Guests</option>
              <option value="6+ Guests">6+ Guests</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#A0A0A0] mb-2 uppercase">Date</label>
            <input 
              type="date" 
              required
              value={formData.date}
              className="w-full bg-[#121212] border border-[#2A2421] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#C85A32] transition-colors"
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
          </div>

          <div className="md:col-span-2">
            <button 
              type="submit"
              className="w-full bg-[#C85A32] hover:bg-[#A74522] text-white py-3.5 rounded-lg font-bold text-base transition-all shadow-lg active:scale-[0.99]"
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ReservationSection;