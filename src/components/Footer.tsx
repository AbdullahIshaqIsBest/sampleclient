import React from "react";
import { Facebook, Youtube, CreditCard } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="w-full bg-[#1c1c1e] text-[#a1a1aa] font-sans text-xs">
      
      {/* 1. Ready to Start Your Next Project Section */}
      <div className="w-full bg-[#f3f4f6] text-neutral-800 text-center py-12 px-4 sm:px-6 lg:px-8 border-t border-neutral-200">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="text-xl md:text-2xl font-black text-[#1c1c1e] tracking-tight">
            Ready to Plan Your Next Gourmet Feast?
          </h3>
          <p className="text-[11px] sm:text-xs text-neutral-600 font-medium leading-relaxed">
            Whether you want to book a private terrace table, arrange premium menu catering for an elite corporate gathering, or request a custom quote from our chef team, we're here to elevate your dining events.
          </p>
          <button
            onClick={onOpenBooking}
            className="inline-block bg-[#f04e23] hover:bg-[#e0451b] text-white text-xs font-bold px-6 py-3 rounded-md uppercase tracking-wider transition shadow-md select-none mt-2 cursor-pointer btn-action"
          >
            Book Your Table Now
          </button>
        </div>
      </div>

      {/* 2. Brand Link Columns and Headquarters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-5 gap-8 border-b border-neutral-800">
        
        {/* Column 1: Headquarters */}
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
            Quatre Bistro Headquarters
          </h4>
          <div className="space-y-2 text-[11px] text-neutral-400">
            <p>1225 Los Angeles Street</p>
            <p>Glendale, CA 91204</p>
            <p className="pt-1.5">Mon - Sun: 11am - 11pm PT</p>
            <p className="pt-2">
              Phone:{" "}
              <a href="tel:1-844-944-6837" className="text-white hover:text-[#f04e23] transition font-bold">
                1-844-944-6837
              </a>
            </p>
          </div>

          {/* Socials row matching the bottom of headquarters */}
          <div className="flex gap-4 pt-1 text-white">
            <a href="https://facebook.com" className="hover:text-[#f04e23] transition">
              <Facebook className="w-5 h-5 fill-current" />
            </a>
            <a href="https://twitter.com" className="hover:text-[#f04e23] transition flex items-center font-bold text-base leading-none pr-1">
              {/* Retro stylized "X" */}
              𝕏
            </a>
            <a href="https://youtube.com" className="hover:text-[#f04e23] transition font-sans">
              <Youtube className="w-5 h-5 fill-current" />
            </a>
          </div>
        </div>

        {/* Column 2: Culinary Portfolios / Shop */}
        <div className="space-y-3">
          <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
            Our Menu
          </h4>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#link" className="hover:text-white transition">Gourmet Starters</a></li>
            <li><a href="#link" className="hover:text-white transition">Signature Mains</a></li>
            <li><a href="#link" className="hover:text-white transition">Express Platters</a></li>
            <li><a href="#link" className="hover:text-white transition">Gourmet Catering Boxes</a></li>
            <li><a href="#link" className="hover:text-white transition">Chef's Tasting Plates</a></li>
            <li><a href="#link" className="hover:text-white transition">Cocktails & Infusions</a></li>
            <li><a href="#link" className="hover:text-white transition">Sommelier Wine Cellar</a></li>
            <li><a href="#link" className="hover:text-white transition">Artisan Table Merch</a></li>
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div className="space-y-3">
          <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
            Resources
          </h4>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#link" className="hover:text-white transition">Mobile Booking App</a></li>
            <li><a href="#link" className="hover:text-white transition">Pre-Booking Templates</a></li>
            <li><a href="#link" className="hover:text-white transition">Corporate Lunch Plans</a></li>
            <li><a href="#link" className="hover:text-white transition">Dietary & Allergen FAQs</a></li>
            <li><a href="#link" className="hover:text-white transition">Wholesale Beverage Program</a></li>
          </ul>
        </div>

        {/* Column 4: Reservations & Care */}
        <div className="space-y-3">
          <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
            Guest Assistance
          </h4>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#link" className="hover:text-white transition">Contact Chef Team</a></li>
            <li><a href="#link" className="hover:text-white transition">Request Callback Service</a></li>
            <li><a href="#link" className="hover:text-white transition">Cancellation Policy</a></li>
            <li><a href="#link" className="hover:text-white transition">Catering Delivery Policy</a></li>
            <li><a href="#link" className="hover:text-white transition">Loyalty Tier Benefits</a></li>
            <li><a href="#link" className="hover:text-white transition">Table Rotation Schedules</a></li>
            <li><a href="#link" className="hover:text-white transition">Private Dining Closures</a></li>
          </ul>
        </div>

        {/* Column 5: About Quatre Bistro */}
        <div className="space-y-3">
          <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
            About Quatre Bistro
          </h4>
          <ul className="space-y-2 text-[11px]">
            <li><a href="#link" className="hover:text-white transition">Our Kitchen Mission</a></li>
            <li><a href="#link" className="hover:text-white transition">Careers behind the Grill</a></li>
            <li><a href="#link" className="hover:text-white transition">Bistro Newsletter</a></li>
            <li><a href="#link" className="hover:text-white transition">Culinary Journal</a></li>
            <li><a href="#link" className="hover:text-white transition">Elite Dining Club</a></li>
            <li><a href="#link" className="hover:text-white transition">Press Releases</a></li>
          </ul>
        </div>

      </div>

      {/* 3. Sub-footer with Copyrights and Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-[10px] text-neutral-500">
        
        {/* Left Side: Copyright and Terms Links */}
        <div>
          © 2026 Quatre Bistro, LLC.{" "}
          <a href="#terms" className="hover:text-white ml-2">Terms & Conditions</a> |{" "}
          <a href="#privacy" className="hover:text-white ml-2">Privacy Statement</a> |{" "}
          <a href="#supply" className="hover:text-white ml-2">Sustainably Sourced Sourcing Statement</a>
        </div>

        {/* Right Side: High Fidelity Payment Card Logos */}
        <div className="flex gap-2 items-center">
          <span className="font-bold border border-neutral-700 bg-[#2d2d30] text-neutral-300 rounded px-1.5 py-0.5 uppercase tracking-wider text-[9px]">
            Visa
          </span>
          <span className="font-bold border border-neutral-700 bg-[#2d2d30] text-neutral-300 rounded px-1.5 py-0.5 uppercase tracking-wider text-[9px]">
            MC
          </span>
          <span className="font-bold border border-neutral-700 bg-[#2d2d30] text-neutral-300 rounded px-1.5 py-0.5 uppercase tracking-wider text-[9px]">
            Amex
          </span>
          <span className="font-bold border border-neutral-700 bg-[#2d2d30] text-neutral-300 rounded px-1.5 py-0.5 uppercase tracking-wider text-[9px]">
            Discover
          </span>
        </div>

      </div>

    </footer>
  );
}
