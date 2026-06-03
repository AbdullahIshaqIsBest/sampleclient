import React from "react";

export default function ByTheNumbers() {
  const stats = [
    {
      label: "Trusted by 55k premium diners & foodies",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=300&q=80"
    },
    {
      label: "Over 400k artisan culinary plates served",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80"
    },
    {
      label: "90+ secret family recipes & 9 garden regions",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80"
    },
    {
      label: "Offer 80+ rare reserve wines & bespoke pairings",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <section className="w-full bg-[#202023] text-white py-14 px-4 sm:px-6 lg:px-8 font-sans border-b border-stone-800">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Core Header Text from Quatre Bistro */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="text-2.5xl md:text-3xl font-extrabold text-white tracking-tight">
            Quatre Bistro By the Numbers
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 font-medium leading-relaxed">
            Unmatched culinary quality, immaculate garden dining atmosphere, and master-crafted recipes—everything you need to spark your palate and forge lasting memories.
          </p>
          <div className="w-12 h-1 bg-[#f04e23] mx-auto rounded-full"></div>
        </div>

        {/* 4 Round Image Circles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-4">
              
              {/* Rounded Circular border and frame */}
              <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-neutral-700/60 shadow-xl transition duration-300 transform hover:scale-103 cursor-pointer">
                <img
                  src={stat.image}
                  alt="Statistic representation"
                  className="w-full h-full object-cover transition duration-500 hover:brightness-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Stat metadata description underneath */}
              <p className="text-xs md:text-sm font-bold tracking-wide text-neutral-200 max-w-[200px] leading-snug">
                {stat.label}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
