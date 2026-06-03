import React, { useState } from "react";
import { Phone, Search, Users, LogIn, ShoppingCart, Menu, X, HelpCircle, Package2 } from "lucide-react";
import { WCLineItem } from "../types.js";

interface HeaderProps {
  cart: WCLineItem[];
  cartTotal: number;
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onSelectCategory: (category: string | null) => void;
  selectedCategory: string | null;
}

export default function Header({
  cart,
  cartTotal,
  onOpenCart,
  onOpenBooking,
  onSelectCategory,
  selectedCategory
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigationItems = [
    { label: "Gourmet Specials", value: null },
    { label: "Starters", value: "Gourmet Starters" },
    { label: "Signature Mains", value: "Signature Mains" },
    { label: "Express Platters", value: "Express Platters" },
    { label: "Catering Boxes", value: "Catering Boxes" },
    { label: "Chef's Tasting", value: "Chef's Tasting Menu" },
    { label: "Cocktails & Drinks", value: "Bespoke Events" },
    { label: "Gourmet Merch", value: "Gourmet Merchandise" },
    { label: "Fine Wines", value: "Fine Wine Cellar" },
  ];

  return (
    <header className="w-full bg-white border-b border-neutral-200">
      {/* Quatre Top System Notification Strip */}
      <div className="w-full bg-[#1c1c1e] text-white text-[11px] py-2 px-4 text-center tracking-wide font-sans leading-snug">
        Celebrate Michelin Week with us from July 12th, 2026! To learn more about our upcoming exclusive tasting events,{" "}
        <a href="#events" className="underline hover:text-[#f04e23] font-semibold transition inline-block">
          view our event calendar
        </a>{" "}
        or reserve your premium table online now to lock in your seats!
      </div>

      {/* Main Branding & Search Platform */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        
        {/* Core Logo Branding */}
        <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => onSelectCategory(null)}>
          <span className="text-3xl font-extrabold tracking-tight select-none flex items-baseline">
            <span className="text-[#f04e23] font-[900] italic leading-none">q</span>
            <span className="text-[#1c1c1e] font-bold tracking-tight lowercase font-sans">uatre</span>
          </span>
          <div className="border-l border-neutral-300 pl-2 h-7 flex flex-col justify-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#f04e23] leading-none">Bistro</span>
            <span className="text-[8px] uppercase tracking-wider text-neutral-500 font-mono mt-0.5">Restaurant</span>
          </div>
        </div>

        {/* Responsive Utility & Interactive Tools */}
        <div className="flex-1 max-w-md mx-4 min-w-[200px] order-3 md:order-2">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search dishes, drinks, catering boxes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-neutral-300 rounded text-xs py-1.5 pl-3 pr-10 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] placeholder-neutral-400 font-sans shadow-inner"
            />
            <Search className="absolute right-3 top-2 w-3.5 h-3.5 text-neutral-400" />
          </div>
        </div>

        {/* Administrative Status Accessories */}
        <div className="flex items-center gap-5 sm:gap-7 order-2 md:order-3">
          
          {/* Phone Hot-line from 4over design */}
          <a
            href="tel:1-844-944-6837"
            className="hidden sm:flex items-center gap-1.5 text-xs text-neutral-800 hover:text-[#f04e23] transition font-sans font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#f04e23]" />
            <span className="font-bold">1-844-944-6837</span>
          </a>

          {/* Resources help guide */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer font-sans select-none">
            <HelpCircle className="w-4 h-4 text-[#f04e23]" />
            <span>Resources</span>
          </div>

          {/* Cart Icon & Tally */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-1.5 text-xs text-neutral-800 hover:text-[#f04e23] transition cursor-pointer relative py-1"
          >
            <ShoppingCart className="w-4.5 h-4.5 text-[#1c1c1e]" />
            <span className="font-medium hidden sm:inline">My Basket</span>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#f04e23] text-white rounded-full text-[9px] w-4 h-4 flex items-center justify-center font-bold font-mono">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* Orange Table booking CTA (Create a Reseller Account style) */}
          <button
            onClick={onOpenBooking}
            className="bg-[#f04e23] hover:bg-[#e0451b] text-white text-xs font-bold px-4 py-2 rounded shadow transition font-sans select-none tracking-wide"
          >
            Reserve Table
          </button>

          {/* Mobile Navigation Sandwich */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-neutral-850 p-1"
          >
            {mobileMenuOpen ? <X className="w-5 g-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Structured Category Navigation Strip (Majestic Products, Business Cards, etc.) */}
      <div className="hidden md:block w-full border-t border-neutral-100 bg-[#fbfbfc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between py-2 overflow-x-auto whitespace-nowrap">
            {navigationItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => onSelectCategory(item.value)}
                className={`text-[11px] font-bold tracking-wide transition uppercase cursor-pointer hover:text-[#f04e23] border-b-2 py-1 px-1.5 ${
                  selectedCategory === item.value && item.value !== null
                    ? "border-[#f04e23] text-[#f04e23]"
                    : selectedCategory === null && item.value === null
                    ? "border-[#f04e23] text-[#f04e23]"
                    : "border-transparent text-neutral-600 hover:border-neutral-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-3 space-y-2.5">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider font-mono">Filter Culinary Portfolios:</span>
            {navigationItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onSelectCategory(item.value);
                  setMobileMenuOpen(false);
                }}
                className={`text-left text-xs font-semibold py-2 px-3 rounded transition ${
                  selectedCategory === item.value
                    ? "bg-[#f04e23]/10 text-[#f04e23]"
                    : "text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
