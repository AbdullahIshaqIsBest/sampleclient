import React, { useState } from "react";
import { WCProduct, WCLineItem } from "../types.js";
import { ShoppingBag, ChevronRight, Sparkles, AlertCircle, ShoppingCart } from "lucide-react";

interface PortfolioProps {
  products: WCProduct[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  onAddToCart: (product: WCProduct) => void;
}

export default function Portfolio({
  products,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}: PortfolioProps) {
  // Let's list the 8 iconic portfolio categories mapped from Quatre Bistro
  const portfolioCategories = [
    {
      title: "Marketing Essentials",
      bistroTitle: "Gourmet Starters",
      description: "Appetizers, truffled bites, and shareable small plates.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Large Format",
      bistroTitle: "Signature Mains",
      description: "Our signature, dry-aged cut beef steaks and seafood bakes.",
      image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Mail (EDDM)",
      bistroTitle: "Express Platters",
      description: "All-in-one multi-tiered gourmet sushi and Wagyu Bento lunch packages.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Packaging",
      bistroTitle: "Catering Boxes",
      description: "Gourmet charcuterie hampers and customized sharing platters.",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Premium Products",
      bistroTitle: "Chef's Tasting Menu",
      description: "Degustations featuring molecular gastronomy by Jean-Pierre.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Custom & Commercial",
      bistroTitle: "Bespoke Events",
      description: "Private sommelier table seating and kitchen takeovers.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Promotional Products",
      bistroTitle: "Gourmet Merchandise",
      description: "Pristine dual porcelain designer espresso mugs and house roasts.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Marketplace",
      bistroTitle: "Fine Wine Cellar",
      description: "Premier Cru Margaux bordeaux bottles stored in limestone vaults.",
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=500&q=80",
    }
  ];

  // Filter our products array based on the selectedCategory
  const filteredProducts = selectedCategory
    ? products.filter(p => p.categories.some(cat => cat.name.toLowerCase() === selectedCategory.toLowerCase()))
    : products;

  return (
    <section className="w-full bg-[#f3f4f6] py-14 px-4 sm:px-6 lg:px-8 font-sans border-b border-neutral-250">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Main Section Header */}
        <div className="text-center space-y-3.5 max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-[#1c1c1e] tracking-tight">
            Our Product Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium">
            Enjoy a full range of high-quality dining options—from everyday marketing essentials and bento platterboxes to custom celebratory tasting portfolios, premium wines, and more.
          </p>
          <div className="w-12 h-1 bg-[#f04e23] mx-auto rounded-full"></div>
        </div>

        {/* The Exact 8-Grid Section Matching Image Category Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {portfolioCategories.map((cat, idx) => {
            const isCurrent = selectedCategory === cat.bistroTitle;
            return (
              <div
                key={idx}
                onClick={() => onSelectCategory(isCurrent ? null : cat.bistroTitle)}
                className={`group cursor-pointer bg-white rounded-lg overflow-hidden border transition duration-300 transform hover:-translate-y-0.5 flex flex-col ${
                  isCurrent
                    ? "border-4 border-[#f04e23] shadow-md"
                    : "border-neutral-250 hover:border-[#f04e23]/60 shadow-sm"
                }`}
              >
                {/* Image panel */}
                <div className="aspect-square bg-neutral-150 relative w-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.bistroTitle}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover blur banner */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition duration-350">
                    <span className="text-[10px] text-white font-semibold uppercase tracking-wider font-mono">Explore Menu</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#f04e23]" />
                  </div>
                </div>

                {/* Info block */}
                <div className="p-3 text-center flex-1 flex flex-col justify-between space-y-1 bg-[#fafafa]">
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#1c1c1e] tracking-tight">
                      {cat.bistroTitle}
                    </h4>
                    <p className="text-[10px] text-neutral-450 leading-tight mt-0.5 font-sans font-medium line-clamp-1">
                      {cat.description}
                    </p>
                  </div>
                  <div className="text-[9px] uppercase font-bold text-gray-400 tracking-wider font-mono mt-1 pt-1 border-t border-neutral-100 uppercase">
                    {cat.title} Edition
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* WooCommerce Catalog View - Renders list filtered by selection */}
        <div className="bg-white rounded-xl shadow-md border border-neutral-200 overflow-hidden mt-10">
          <div className="p-4 bg-neutral-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-[#f04e23] rounded-full animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider font-mono">
                WooCommerce Live Catalog:{" "}
                <span className="text-[#f04e23] font-extrabold">
                  {selectedCategory || "All Specialties"}
                </span>
              </span>
            </div>
            
            {/* Quick Filter Status Indicator */}
            {selectedCategory && (
              <button
                onClick={() => onSelectCategory(null)}
                className="text-[10px] font-mono text-neutral-400 hover:text-white bg-neutral-800 hover:bg-[#f04e23] border border-neutral-700 hover:border-transparent px-2.5 py-1 rounded transition"
              >
                Clear Filters [X]
              </button>
            )}
          </div>

          <div className="p-6">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 text-neutral-500 space-y-2">
                <AlertCircle className="w-8 h-8 text-neutral-400 mx-auto" />
                <p className="text-xs font-mono">No dishes currently matched under this WooCommerce category tax.</p>
                <p className="text-[11px] text-neutral-450">You can add custom dishes to the WordPress MariaDB inside the MySQL Console!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row bg-white rounded-lg border border-neutral-200 overflow-hidden hover:border-neutral-350 shadow-sm hover:shadow transition-all duration-200"
                  >
                    {/* Dish visual thumbnail */}
                    <div className="relative w-full sm:w-44 h-44 sm:h-full bg-neutral-100 flex-shrink-0">
                      <img
                        src={product.images[0]?.src || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=40"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {product.price < product.regular_price && (
                        <span className="absolute top-2.5 left-2.5 bg-[#f04e23] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wide shadow-sm animate-pulse">
                          Sale
                        </span>
                      )}
                    </div>

                    {/* Gourmet context */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-sm font-extrabold text-[#1c1c1e] tracking-tight hover:text-[#f04e23] cursor-pointer">
                            {product.name}
                          </h4>
                          <span className="text-[#f04e23] font-mono font-extrabold text-sm flex-shrink-0">
                            ${product.price}
                          </span>
                        </div>
                        
                        <p className="text-[10px] text-neutral-450 font-mono tracking-wide leading-none uppercase">
                          SKU: {product.sku} | <span className="text-neutral-500 font-bold">{product.categories[0]?.name}</span>
                        </p>

                        <p className="text-xs text-neutral-500 leading-normal line-clamp-3 pt-1.5">
                          {product.description}
                        </p>
                      </div>

                      <div className="border-t border-neutral-100 mt-4 pt-3 flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-semibold ${product.stock_quantity > 0 ? "text-emerald-600" : "text-amber-653"}`}>
                          ● {product.stock_quantity > 0 ? `In Stock (Qty: ${product.stock_quantity})` : "Low stock warning"}
                        </span>

                        <button
                          onClick={() => onAddToCart(product)}
                          className="flex items-center gap-1.5 bg-[#1c1c1e] hover:bg-[#f04e23] text-white font-bold text-xs px-3.5 py-2 rounded transition cursor-pointer select-none tracking-wide"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          Add To Basket
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
