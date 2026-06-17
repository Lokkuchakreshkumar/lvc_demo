import React from 'react';
import { ArrowRight } from 'lucide-react';
import lvcLogo from '../assets/images/lvc_logo.png'; // Assuming this exists based on App.tsx
import MagicBento from './MagicBento';


export function Footer() {
  return (
    <div className="w-full bg-[#000311] md:bg-[#01020E] text-white pt-10">
      {/* Services We Offer - Magic Bento */}
      <div className="max-w-7xl mx-auto px-6 mb-24 relative z-10 pt-4">
        <h2 className="text-4xl md:text-5xl font-display font-semibold mb-12 text-center text-white">
          Services we offer
        </h2>
        <MagicBento 
          textAutoHide={true}
          enableStars={false}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={300}
          particleCount={12}
          glowColor="209, 180, 140"
        />
      </div>

      {/* 2. Main Footer with Dot Grid */}
      <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
        {/* Dot pattern background */}
        <div 
          className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }}
        ></div>
        
        {/* Fading mask for the dots at the top */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#000311] md:from-[#01020E] to-transparent z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          


          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-16 md:mb-20">
            {/* Logo Column */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <img src={lvcLogo} alt="LVC Logo" className="h-10 w-auto" />
                <span className="font-display font-bold text-2xl text-white">LVC Solutions</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                SAM.gov Registered<br/>
                CAGE Code Verified<br/>
                U.S. State & Federal Vendor
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-span-1">
              <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-gold transition-colors">About</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">LVC Spotlight Media</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">LVC Fair Job Portal</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Privacy</a></li>
              </ul>
            </div>

            {/* Social Media (Moved to be side-by-side with Quick Links on mobile) */}
            <div className="col-span-1">
              <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Social</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-gold transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">X</a></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="leading-relaxed">
                  5015 Addison Circle,<br/>
                  Addison, TX 75001, USA
                </li>
                <li className="leading-relaxed">
                  228 Hamilton Ave, 3rd Floor,<br/>
                  Palo Alto, CA 94301, USA
                </li>
                <li><a href="mailto:info@lvc-solutions.com" className="hover:text-gold transition-colors text-gold">info@lvc-solutions.com</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 gap-4">
            <p>LVC Solutions. All rights reserved.</p>
            <a href="mailto:info@lvc-solutions.com" className="hover:text-gold transition-colors">info@lvc-solutions.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
