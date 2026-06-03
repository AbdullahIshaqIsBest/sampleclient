import React from "react";

export default function FeaturedPromotions() {
  const promos = [
    {
      title: "ReadyBento",
      subtitle: "Professional Plates Made Simple",
      description: "Quick, chef-curated premium box meals for executive luncheons and active days. Seamless, delicious, and consistent.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Seasonal Creations",
      subtitle: "Strengthen Your Palate Strategy",
      description: "Explore our dynamic quarterly gastronomics, complete with organic ingredient swaps and master sommelier wine flights.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Bistro App",
      subtitle: "Manage Your Bookings From Anywhere",
      description: "Download our app to reserve live fireside booths, view WooCommerce order logs, and track chef secrets in real-time.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Price Match",
      subtitle: "Lock In Your Dining & Save",
      description: "We guarantee exceptional quality at uncompromised value. Ask about our private group catering price packages today.",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    }
  ];

  return (
    <section className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans border-b border-neutral-100">
      <div className="max-w-7xl mx-auto space-y-9">
        {/* Core Main Heading */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1c1c1e] tracking-tight">
            Featured Promotions & Services
          </h2>
          <div className="w-12 h-1 bg-[#f04e23] mx-auto mt-3 rounded-full"></div>
        </div>

        {/* 4-Column Promotions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promos.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-[#fdfdfd] border border-neutral-200/60 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300 transform hover:-translate-y-0.5"
            >
              {/* Image box with relative ratio to maintain alignment */}
              <div className="relative aspect-video w-full bg-neutral-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text metadata */}
              <div className="p-4 flex-1 flex flex-col justify-between text-center min-h-[160px]">
                <div className="space-y-1">
                  <h3 className="text-[#1c1c1e] text-base font-extrabold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs font-bold text-[#f04e23] tracking-wide">
                    {item.subtitle}
                  </p>
                  <p className="text-[11px] text-neutral-500 leading-relaxed font-normal mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
