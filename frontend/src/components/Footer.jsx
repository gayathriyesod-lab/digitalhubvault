import React from 'react';
import { Scale, ShieldCheck, Truck, RefreshCw, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative pt-16 pb-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/40 flex items-center justify-center">
              <div className="w-5 h-5 rounded-sm bg-gradient-to-br from-orange-400 to-amber-500 rotate-45"></div>
            </div>
            <div className="text-left leading-none">
              <div className="font-black text-xl tracking-tight">
                <span className="text-white">GET</span> <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">DIGIADDA</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-orange-300/70 mt-1">DIGITAL VAULT</div>
            </div>
          </div>

          <nav className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
            {[
              { icon: Scale, label: 'Terms and Conditions' },
              { icon: ShieldCheck, label: 'Privacy Policy' },
              { icon: Truck, label: 'Shipping Policy' },
              { icon: RefreshCw, label: 'Cancellation & Refund Policy' },
              { icon: Mail, label: 'Contact Us' }
            ].map(({ icon: Icon, label }) => (
              <a key={label} href="#" className="flex items-center gap-2 text-white/70 hover:text-orange-400 transition-colors">
                <Icon className="w-4 h-4 text-orange-400" /> {label}
              </a>
            ))}
          </nav>

          <div className="text-white/40 text-xs text-center mt-4">
            © {new Date().getFullYear()} GetDigiAdda — All rights reserved. Ultimate Mega Bundle — 90% Off Launch Offer.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
