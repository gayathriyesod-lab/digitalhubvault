import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, Truck, RefreshCw, Mail } from 'lucide-react';

const Footer = () => {
  const links = [
    { icon: Scale, label: 'Terms and Conditions', to: '/terms' },
    { icon: ShieldCheck, label: 'Privacy Policy', to: '/privacy' },
    { icon: Truck, label: 'Shipping Policy', to: '/shipping' },
    { icon: RefreshCw, label: 'Cancellation & Refund Policy', to: '/refund' },
    { icon: Mail, label: 'Contact Us', to: '/contact' },
  ];

  return (
    <footer className="relative pt-16 pb-32 border-t border-orange-100/70">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-400 flex items-center justify-center">
              <div className="w-5 h-5 rounded-sm bg-gradient-to-br from-orange-400 to-amber-500 rotate-45"></div>
            </div>
            <div className="text-left leading-none">
              <div className="font-black text-xl tracking-tight">
                <span className="text-slate-900">DIGITAL</span><span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">HUB</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-orange-700 mt-1">DIGITAL VAULT</div>
            </div>
          </Link>

          <nav className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
            {links.map(({ icon: Icon, label, to }) => (
              <Link key={label} to={to} className="flex items-center gap-2 text-slate-600 hover:text-orange-600 transition-colors">
                <Icon className="w-4 h-4 text-orange-600" /> {label}
              </Link>
            ))}
          </nav>

          <div className="text-slate-400 text-xs text-center mt-4">
            © {new Date().getFullYear()} DigitalHub — All rights reserved. Ultimate Mega Bundle — 90% Off Launch Offer.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
