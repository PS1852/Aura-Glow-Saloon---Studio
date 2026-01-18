import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div>
            <span className="text-rose-400 font-medium tracking-widest uppercase text-sm">Get In Touch</span>
            <h2 className="font-serif text-3xl md:text-5xl mt-2 mb-8">Visit Aura Glow</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-full text-rose-300 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Our Location</h3>
                  <p className="text-stone-300 leading-relaxed max-w-xs">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-full text-rose-300 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Phone & WhatsApp</h3>
                  <p className="text-stone-300">{CONTACT_INFO.phone}</p>
                  <a 
                    href={`https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '')}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm text-green-400 hover:text-green-300 underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-full text-rose-300 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                  <p className="text-stone-300">{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-800 p-3 rounded-full text-rose-300 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Opening Hours</h3>
                  <div className="grid grid-cols-2 gap-x-8 text-stone-300">
                    <span>Mon - Fri:</span>
                    <span>{CONTACT_INFO.hours.weekdays}</span>
                    <span>Sat - Sun:</span>
                    <span>{CONTACT_INFO.hours.weekends}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map & Quick Form */}
          <div className="space-y-8">
            {/* Embedded Map Placeholder - using an iframe for a generic location in Pune */}
            <div className="w-full h-64 bg-stone-800 rounded-lg overflow-hidden border border-stone-700">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.1!2d73.85!3d18.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEyLjAiTiA3M8KwNTEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                title="Salon Location"
                className="opacity-80 hover:opacity-100 transition-opacity"
              ></iframe>
            </div>

            <div className="bg-stone-800 p-8 rounded-lg">
              <h3 className="text-xl font-serif mb-4">Quick Appointment Request</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" className="bg-stone-700 border-none rounded p-3 text-white placeholder-stone-400 focus:ring-2 focus:ring-rose-400 outline-none" />
                  <input type="tel" placeholder="Phone" className="bg-stone-700 border-none rounded p-3 text-white placeholder-stone-400 focus:ring-2 focus:ring-rose-400 outline-none" />
                </div>
                <select className="w-full bg-stone-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-rose-400 outline-none">
                  <option value="" disabled selected>Select Service</option>
                  <option value="hair">Haircut & Styling</option>
                  <option value="facial">Facial & Skin</option>
                  <option value="makeup">Makeup</option>
                  <option value="other">Other</option>
                </select>
                <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded transition-colors flex items-center justify-center gap-2">
                  Send Request <Send size={18} />
                </button>
                <p className="text-xs text-stone-400 text-center mt-2">*This is a demo form. No data is sent.</p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;