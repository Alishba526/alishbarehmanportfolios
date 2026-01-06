import { Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.3),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Brand & Tagline */}
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Alishba Rehman
          </h2>
          <p className="text-slate-400 italic text-lg">
            "Designing Dreams into Digital Reality"
          </p>
        </div>

        {/* Heart Line */}
        <div className="flex items-center justify-center gap-2 text-lg mb-6">
          <span>Made with</span>
          <Heart className="w-5 h-5 fill-red-500 text-red-500 animate-pulse" />
          <span>by</span>
          <span className="font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Alishba Rehman
          </span>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-slate-800 my-6"></div>

        {/* Copyright */}
        <p className="text-center text-slate-500 text-sm">
          &copy; {currentYear} Alishba Rehman Qureshi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
