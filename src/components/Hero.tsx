import React from "react";

export default function Hero() {
  return (
    <section className="relative w-full bg-[#f04e23] text-white py-14 px-6 md:py-20 flex flex-col items-center text-center justify-center font-sans">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Topic Banner */}
        <h2 className="text-xl md:text-2xl font-semibold tracking-wide uppercase font-sans">
          Welcome to Quatre Bistro
        </h2>

        {/* Big Bold Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Elevating Taste
        </h1>

        {/* Divider accent */}
        <div className="w-16 h-1.5 bg-white opacity-85 mx-auto rounded-full mt-4 mb-2"></div>

        {/* Mission Statement Paragraph */}
        <p className="text-sm md:text-lg font-medium text-white/95 leading-relaxed max-w-2xl mx-auto font-sans">
          Driving growth for foodies and gourmands with innovative culinary solutions crafted for every moment, with speed, quality, and taste you can trust.
        </p>
      </div>
    </section>
  );
}
