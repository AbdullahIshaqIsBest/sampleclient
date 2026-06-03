import React from "react";
import { Star } from "lucide-react";

export default function Testimonials() {
  const starsArray = Array(5).fill(null);

  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans border-b border-neutral-100">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Title */}
        <div className="text-center">
          <h2 className="text-2.5xl md:text-3xl font-extrabold text-[#1c1c1e] tracking-tight">
            What Our Customers Are Saying
          </h2>
          <div className="w-12 h-1 bg-[#f04e23] mx-auto mt-3 rounded-full"></div>
        </div>

        {/* High-Fidelity Dotted Testimonial Block */}
        <div className="relative border border-dashed border-neutral-350 p-6 md:p-10 rounded-lg bg-neutral-50/50 space-y-4">
          
          {/* Double Quote Graphical Accent */}
          <div className="absolute top-4 left-4 text-neutral-300 font-serif text-6xl select-none leading-none pointer-events-none">
            “
          </div>

          {/* Testimonial Quote */}
          <p className="text-xs sm:text-sm md:text-base text-neutral-700 font-sans italic text-center max-w-2xl mx-auto leading-relaxed pt-2">
            "Quatre Bistro has become an absolute cornerstone of my private celebrations and gourmet dinner hosting. The quality of their chef-driven menus, bespoke catering spreads, and sommelier reserve wine cellar is simply unmatched in flavor and presentation. Thank you, Quatre Bistro, for being our absolute partner in fine culinary experiences."
          </p>

          {/* Customer Signature Name */}
          <p className="text-xs sm:text-sm font-semibold text-neutral-800 text-center font-sans tracking-wide">
            -JenBob Designs
          </p>

          {/* Five Stars Ratings Scale matching bottom right of the container */}
          <div className="flex justify-end gap-1 text-[#f04e23] pr-2">
            {starsArray.map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
