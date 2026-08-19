

const ContactSection = () => {
  return (
    <section id="location" className="py-20 bg-[#141414] border-t border-[#2a2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-[#c85a32] font-bold tracking-widest uppercase text-xs">Find Us</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mt-1">LOCATION & HOURS</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          <div className="bg-[#181818] border border-[#2a2421] p-8 rounded-2xl flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-[#c85a32]/10 text-[#c85a32] rounded-full">📍</div>
            <h3 className="text-xl font-bold text-white">Visit Our Dining Room</h3>
            <p className="text-[#a0a0a0] text-sm">Kasur Bypass Road, Near Major Landmark, Kasur, Punjab, Pakistan</p>
          </div>

          <div className="bg-[#181818] border border-[#2a2421] p-8 rounded-2xl flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-[#c85a32]/10 text-[#c85a32] rounded-full">📞</div>
            <h3 className="text-xl font-bold text-white">Direct Inquiries</h3>
            <p className="text-[#a0a0a0] text-sm">
              <a href="tel:+923025117486" className="hover:text-white transition-colors">+92 302 5117486</a>
            </p>
            <p className="text-[#a0a0a0] text-sm">
              <a href="mailto:reservations@eatandmeat.com" className="hover:text-white transition-colors">
                reservations@eatandmeat.com
              </a>
            </p>
          </div>

          <div className="bg-[#181818] border border-[#2a2421] p-8 rounded-2xl flex flex-col items-center text-center space-y-4">
            <div className="p-4 bg-[#c85a32]/10 text-[#c85a32] rounded-full">⏰</div>
            <h3 className="text-xl font-bold text-white">Operating Hours</h3>
            <p className="text-[#a0a0a0] text-sm">Mon - Thu: 4:00 PM - 11:00 PM</p>
            <p className="text-[#a0a0a0] text-sm">Fri - Sun: 12:00 PM - 12:00 AM</p>
          </div>

        </div>

        {/* Embedded Google Map */}
        <div className="w-full h-96 bg-[#181818] border border-[#2a2421] rounded-2xl overflow-hidden shadow-2xl">
          <iframe
            title="Restaurant Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54641.53676834169!2d74.4184323!3d31.1186595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919c62c2f42a0b1%3A0xb3b4b8c78c8a1e0!2sKasur%20Bypass%2C%20Kasur%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) opacity(0.9)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;