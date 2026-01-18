import React from 'react';
import { Facebook, Twitter, Instagram, Scissors } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-2 mb-4 text-white">
                <Scissors size={24} />
                <span className="font-serif text-2xl font-bold">Aura Glow</span>
              </div>
            <p className="text-sm max-w-sm leading-relaxed">
              Elevating beauty standards in Pune since 2018. We believe in providing a luxurious, hygienic, and personalized experience for every client.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Hair Cutting & Styling</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Bridal Makeup</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Premium Facials</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Nail Artistry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Cancellation Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© {new Date().getFullYear()} Aura Glow Salon & Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors"><Twitter size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;