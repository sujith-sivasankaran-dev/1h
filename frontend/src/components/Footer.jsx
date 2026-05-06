import React from "react";
import { Instagram, Youtube, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-16" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="font-display leading-[0.8] text-white uppercase text-[18vw] md:text-[14vw] lg:text-[13vw] overflow-hidden border-b border-white/10 pb-6 mb-12">
          1H FITNESS<span className="text-[#e50914]">.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-4">Visit</div>
            <div className="flex items-start gap-3 text-white/80 text-sm">
              <MapPin size={16} className="text-[#e50914] mt-0.5 shrink-0" />
              <div>
                The One H Fitness Studio
                <br />
                Kilpauk, Chennai — 600010
              </div>
            </div>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-4">Hours</div>
            <ul className="text-white/80 text-sm space-y-1">
              <li>Mon — Sat · 5:30 PM – 11:00 PM</li>
              <li>Sunday · 7:00 AM – 2:00 PM</li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-4">Contact</div>
            <ul className="text-white/80 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-[#e50914]" /> hello@1hfitness.in
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#e50914]" /> +91 44 000 — 0001
              </li>
            </ul>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.3em] uppercase text-white/50 mb-4">Follow</div>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white/70 hover:text-[#e50914] transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="text-white/70 hover:text-[#e50914] transition-colors"
                data-testid="footer-youtube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-white/70 hover:text-[#e50914] transition-colors"
                data-testid="footer-twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 text-[11px] tracking-[0.25em] uppercase text-white/40">
          <div>© {new Date().getFullYear()} The One H Fitness Studio — Kilpauk, Chennai</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Code of the Floor</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
