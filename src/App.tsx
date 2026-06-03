import React, { useState, useEffect } from "react";
import { WCProduct, WCLineItem, WPPost, WPReservation } from "./types.ts";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import FeaturedPromotions from "./components/FeaturedPromotions.tsx";
import Portfolio from "./components/Portfolio.tsx";
import ByTheNumbers from "./components/ByTheNumbers.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Footer from "./components/Footer.tsx";
import ReservationForm from "./components/ReservationForm.tsx";
import CartDrawer from "./components/CartDrawer.tsx";
import HeadlessConsole from "./components/HeadlessConsole.tsx";
import { ArrowRight, BadgeCheck, Check, Clock, Calendar, Heart, MessageSquare, AlertCircle, Sparkles, Database } from "lucide-react";

export default function App() {
  const [products, setProducts] = useState<WCProduct[]>([]);
  const [posts, setPosts] = useState<WPPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Shopping cart state
  const [cart, setCart] = useState<WCLineItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Table reservation state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  // Success states
  const [successReservation, setSuccessReservation] = useState<WPReservation | null>(null);
  const [successOrder, setSuccessOrder] = useState<{ id: number; key: string } | null>(null);

  const fetchCatalogAndPosts = async () => {
    try {
      const [prodRes, postRes] = await Promise.all([
        fetch("/api/wp-json/wc/v3/products"),
        fetch("/api/wp-json/wp/v2/posts")
      ]);
      if (prodRes.ok) setProducts(await prodRes.ok ? await prodRes.json() : []);
      if (postRes.ok) setPosts(await postRes.ok ? await postRes.json() : []);
    } catch (err) {
      console.error("Failed to load headless data:", err);
    }
  };

  useEffect(() => {
    fetchCatalogAndPosts();
  }, []);

  const handleAddToCart = (product: WCProduct) => {
    setCart((prevCart) => {
      const existing = prevCart.find((it) => it.product_id === product.id);
      if (existing) {
        return prevCart.map((it) =>
          it.product_id === product.id
            ? { ...it, quantity: it.quantity + 1, total: (it.quantity + 1) * it.price }
            : it
        );
      } else {
        return [
          ...prevCart,
          {
            product_id: product.id,
            name: product.name,
            quantity: 1,
            price: product.price,
            total: product.price
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (productId: number, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((it) => {
          if (it.product_id === productId) {
            const nextQty = it.quantity + delta;
            return { ...it, quantity: nextQty, total: nextQty * it.price };
          }
          return it;
        })
        .filter((it) => it.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prevCart) => prevCart.filter((it) => it.product_id !== productId));
  };

  const handleBookingSuccess = (savedRes: WPReservation) => {
    setSuccessReservation(savedRes);
    setIsBookingOpen(false);
  };

  const handleOrderSuccess = (orderId: number, orderKey: string) => {
    setSuccessOrder({ id: orderId, key: orderKey });
    setCart([]);
    setIsCartOpen(false);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col text-[#1c1c1e] selection:bg-[#f04e23] selection:text-white antialiased">
      
      {/* Prime Quatre Bistro Global Header */}
      <Header
        cart={cart}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        onSelectCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      {/* Hero Welcome Unit */}
      <Hero />

      {/* Succes Notification: Reservation Completed */}
      {successReservation && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 w-full">
          <div className="bg-emerald-900 text-white p-5 rounded-lg shadow-xl border border-emerald-850 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <BadgeCheck className="w-10 h-10 text-emerald-400 flex-shrink-0" />
              <div>
                <h4 className="text-base font-extrabold tracking-wide text-white uppercase">Table Booking Fully Documented in WordPress CRM!</h4>
                <p className="text-xs text-emerald-200 mt-0.5">
                  Reference: <span className="font-mono text-emerald-300 font-bold bg-[#14532d] px-1.5 py-0.5 rounded leading-none">WP_RES_{successReservation.id}</span>
                </p>
                <div className="grid grid-cols-2 mt-2 gap-x-6 gap-y-1 text-xs text-neutral-100 font-medium">
                  <p>● Name: <span className="text-white font-bold">{successReservation.guest_name}</span></p>
                  <p>● Seats reserved: <span className="text-[#f04e23] font-mono font-bold text-sm">{successReservation.party_size} Guests</span></p>
                  <p>● Location: <span className="text-white font-bold uppercase">{successReservation.table_location}</span></p>
                  <p>● Session schedule: <span className="text-emerald-300 font-bold font-mono">{successReservation.booking_date} at {successReservation.booking_time} (GMT)</span></p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setSuccessReservation(null)}
              className="bg-white/10 hover:bg-white/20 hover:text-white px-4 py-2 text-xs font-semibold rounded font-mono border border-emerald-800 tracking-wider w-full sm:w-auto text-center"
            >
              ACKNOWLEDGE [X]
            </button>
          </div>
        </div>
      )}

      {/* Success Notification: WooCommerce Order Checkouts */}
      {successOrder && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 w-full">
          <div className="bg-amber-950 text-white p-5 rounded-lg shadow-xl border border-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-10 h-10 text-amber-400 flex-shrink-0 animate-bounce" />
              <div>
                <h4 className="text-base font-extrabold tracking-wide text-white uppercase">WooCommerce Secure Headless Order Logged!</h4>
                <p className="text-xs text-amber-200 mt-0.5">
                  Database Reference: <span className="font-mono text-amber-300 font-bold bg-amber-900 px-1.5 py-0.5 rounded leading-none">WC_ORDER_{successOrder.id}</span>
                </p>
                <p className="text-xs text-neutral-200 mt-2 max-w-xl">
                  Your payment has authorized and the order payload has created static lines inside WooCommerce's REST database. View live transactions using the <span className="font-bold underline text-white">MySQL Console</span> panel on bottom right!
                </p>
              </div>
            </div>
            <button
              onClick={() => setSuccessOrder(null)}
              className="bg-white/10 hover:bg-white/20 hover:text-white px-4 py-2 text-xs font-semibold rounded font-mono border border-amber-800 tracking-wider w-full sm:w-auto text-center font-bold"
            >
              CLOSE NOTICE
            </button>
          </div>
        </div>
      )}

      {/* Top Promos Category bento */}
      <FeaturedPromotions />

      {/* Portfolio Grid Section & WooCommerce Catalog */}
      <Portfolio
        products={products}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onAddToCart={handleAddToCart}
      />

      {/* WordPress Editorial Blog Segment (Real WP Rest Integration proof) */}
      <section className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8 border-b border-neutral-100 font-sans">
        <div className="max-w-7xl mx-auto space-y-10">
          
          {/* Section Heading */}
          <div className="text-center">
            <h2 className="text-2.5xl md:text-3xl font-extrabold text-[#1c1c1e] tracking-tight">
              WordPress Culinary Journal
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed mt-2.5 font-medium">
              Live blog insights fetched asynchronously from WordPress `/wp-json/wp/v2/posts` endpoints.
            </p>
            <div className="w-12 h-1 bg-[#f04e23] mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.length === 0 ? (
              <div className="col-span-3 text-center py-10 font-mono text-neutral-400 text-xs">Cooking culinary insights...</div>
            ) : (
              posts.map((post) => (
                <article key={post.id} className="flex flex-col bg-[#fbfbfc] border border-neutral-200 rounded-xl overflow-hidden hover:shadow-md transition">
                  <div className="aspect-video w-full relative bg-neutral-150">
                    <img src={post.featured_media_url} alt={post.title.rendered} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-[#1c1c1e] text-white font-mono text-[9px] px-2 py-0.5 rounded uppercase font-bold">
                      WordPress Post
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-extrabold text-neutral-900 tracking-tight leading-snug hover:text-[#f04e23] cursor-pointer">
                        {post.title.rendered}
                      </h4>
                      <div className="text-[10px] text-neutral-450 font-mono">
                        By <span className="font-bold text-[#f04e23]">{post.author_name}</span> | {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-neutral-600 leading-relaxed font-sans line-clamp-3 pt-1" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
                    </div>
                    <div className="border-t border-neutral-200/50 pt-3 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-450 font-mono">ID: WP_POST_{post.id}</span>
                      <a href={`#post-${post.id}`} className="text-xs font-bold text-[#f04e23] hover:underline flex items-center gap-1 font-mono">
                        Read Story <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Quatre Bistro By the Numbers Statistics Circles */}
      <ByTheNumbers />

      {/* Custome Review Testimonials */}
      <Testimonials />

      {/* Standard Footers */}
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Slideout WooCommerce Cart drawer */}
      {isCartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onSuccessOrder={handleOrderSuccess}
        />
      )}

      {/* WordPress Table Reservaton Sheet overlay */}
      {isBookingOpen && (
        <ReservationForm
          onClose={() => setIsBookingOpen(false)}
          onSuccess={handleBookingSuccess}
        />
      )}

      {/* Floating WordPress Headless developer diagnostic station */}
      <HeadlessConsole />

    </div>
  );
}
