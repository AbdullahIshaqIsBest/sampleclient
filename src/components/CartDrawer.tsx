import React, { useState } from "react";
import { X, ArrowRight, Trash2, Plus, Minus, ShoppingCart, Loader2, CheckCircle2, Ticket } from "lucide-react";
import { WCLineItem, WCProduct } from "../types.ts";

interface CartDrawerProps {
  cart: WCLineItem[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onSuccessOrder: (orderId: number, ordKey: string) => void;
}

export default function CartDrawer({
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onSuccessOrder
}: CartDrawerProps) {
  const [isCheckout, setIsCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Billing fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const grandTotal = Math.round((subtotal + tax) * 100) / 100;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !phone || !address || !city || !zip) {
      setErrorMsg("Please complete all billing fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    const orderPayload = {
      billing: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        address_1: address,
        city: city,
        zip: zip
      },
      line_items: cart.map((it) => ({
        product_id: it.product_id,
        name: it.name,
        quantity: it.quantity,
        price: it.price,
        total: it.total
      })),
      total: grandTotal
    };

    try {
      const response = await fetch("/api/wp-json/wc/v3/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });

      if (response.ok) {
        const orderData = await response.json();
        onSuccessOrder(orderData.id, orderData.order_key);
      } else {
        const err = await response.json();
        setErrorMsg(err.message || "An error occurred writing orders to WooCommerce.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to connect to WooCommerce endpoint. Ensure NodeJS dev server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-end backdrop-blur-sm">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-neutral-200">
        
        {/* Cart Drawer Header */}
        <div className="p-4 bg-[#1c1c1e] text-white flex items-center justify-between border-b border-neutral-850">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#f04e23]" />
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">My WooCommerce Basket</h3>
              <p className="text-[10px] text-neutral-400 font-mono">Decoupled REST API Cart</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white transition p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart/Checkout content */}
        {!isCheckout ? (
          // 1. BASKET VIEWER
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-24 text-neutral-500 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-neutral-300 mx-auto" />
                  <p className="text-sm font-sans font-medium">Your basket is currently empty.</p>
                  <p className="text-xs text-neutral-400 max-w-[200px] mx-auto leading-relaxed">
                    Explore categories under the Product Portfolio and tap "Add to Basket" to select meals.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product_id} className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 flex items-center justify-between gap-3 text-xs">
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-neutral-800 leading-tight truncate">{item.name}</div>
                      <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Price: ${item.price} each</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-neutral-300 rounded overflow-hidden">
                        <button
                          onClick={() => onUpdateQty(item.product_id, -1)}
                          className="px-1.5 py-1 bg-white hover:bg-neutral-100 text-neutral-600 border-r border-neutral-300 transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-1 bg-white text-xs font-bold text-neutral-800 font-mono">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.product_id, 1)}
                          className="px-1.5 py-1 bg-white hover:bg-neutral-100 text-neutral-600 border-l border-neutral-300 transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right font-mono pr-1 min-w-[50px]">
                        <span className="font-bold text-neutral-800">${item.total}</span>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product_id)}
                        className="text-neutral-400 hover:text-red-500 p-1 rounded transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Calculations & Order Button */}
            {cart.length > 0 && (
              <div className="p-4 bg-neutral-50 border-t border-neutral-200 space-y-3 font-sans">
                <div className="space-y-1.5 text-xs text-neutral-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-mono font-medium">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8% WooCommerce Standard Rate):</span>
                    <span className="font-mono font-medium">${tax}</span>
                  </div>
                  <div className="flex justify-between text-neutral-800 font-bold border-t border-neutral-200 pt-1.5">
                    <span>Grand Total:</span>
                    <span className="font-mono text-base text-[#f04e23]">${grandTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsCheckout(true)}
                  className="w-full bg-[#1c1c1e] hover:bg-[#f04e23] text-white font-bold text-xs py-3 rounded uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer mt-4 select-none"
                >
                  <span>Proceed to Headless Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          // 2. CHECKOUT FORM
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-widest border-b border-neutral-200 pb-2">
                WooCommerce Billing Information
              </h4>

              {errorMsg && (
                <div className="p-2.5 bg-red-55 text-red-650 rounded text-[11px] border border-red-200 font-mono">
                  Error: {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-neutral-600 uppercase">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-neutral-600 uppercase">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-neutral-600 uppercase">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-neutral-600 uppercase">Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +1 (555) 018-293"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-neutral-600 uppercase">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Appartement, Suite, unit, etc."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-neutral-600 uppercase">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-neutral-600 uppercase">Zip/Post Code *</label>
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full border border-neutral-300 rounded text-xs py-1.5 px-2.5 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                  />
                </div>
              </div>

              {/* Order summary review */}
              <div className="bg-neutral-50 p-3 rounded-lg border border-neutral-200 space-y-2 mt-4 text-[11px]">
                <span className="font-extrabold uppercase text-neutral-700 tracking-wider">Checkout Order Summary:</span>
                <div className="space-y-1 max-h-24 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product_id} className="flex justify-between font-mono text-neutral-500">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${item.total}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-neutral-800 text-xs border-t border-neutral-200 pt-1.5 font-mono">
                  <span>Grand Total (incl 8% tax):</span>
                  <span className="text-[#f04e23]">${grandTotal}</span>
                </div>
              </div>

            </div>

            <div className="p-4 bg-neutral-50 border-t border-neutral-200">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckout(false)}
                  className="flex-shrink-0 border border-neutral-350 hover:bg-neutral-100 text-neutral-700 font-bold text-[10px] px-3 rounded uppercase tracking-wider transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-grow bg-[#f04e23] hover:bg-[#e0451b] text-white font-bold text-xs py-3 rounded uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer select-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Writing Order Object...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Authorize WC Payment</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
