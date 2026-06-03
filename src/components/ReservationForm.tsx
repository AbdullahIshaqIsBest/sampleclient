import React, { useState } from "react";
import { X, Calendar, Clock, Users, MapPin, CheckCircle2, Loader2, Database } from "lucide-react";
import { WPReservation } from "../types.ts";

interface ReservationFormProps {
  onClose: () => void;
  onSuccess: (res: WPReservation) => void;
}

export default function ReservationForm({ onClose, onSuccess }: ReservationFormProps) {
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("2026-06-04");
  const [bookingTime, setBookingTime] = useState("19:00");
  const [partySize, setPartySize] = useState("2");
  const [tableLocation, setTableLocation] = useState<"indoor" | "terrace" | "bar" | "booth">("indoor");
  const [specialRequests, setSpecialRequests] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const timeSlots = [
    "11:30", "12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail || !guestPhone || !bookingDate || !bookingTime) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/wp-json/wp/v2/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: guestName,
          guest_email: guestEmail,
          guest_phone: guestPhone,
          booking_date: bookingDate,
          booking_time: bookingTime,
          party_size: partySize,
          table_location: tableLocation,
          special_requests: specialRequests
        })
      });

      if (res.ok) {
        const savedData: WPReservation = await res.json();
        onSuccess(savedData);
      } else {
        const err = await res.json();
        setErrorMessage(err.message || "An error occurred writing to WordPress reservations.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Network error: Failed to connect to secure headless WordPress server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-neutral-200">
        
        {/* Reservation Header */}
        <div className="p-5 bg-neutral-900 text-white rounded-t-xl flex justify-between items-center border-b border-neutral-850">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-[#f04e23]" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Online Table Reservation</h3>
              <p className="text-[10px] text-neutral-400 font-mono">Headless API Endpoint /wp-json/wp/v2/reservations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white transition p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded text-xs font-mono">
              Error: {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Guest Name */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Guest Name *
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] placeholder-neutral-400 font-sans"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="e.g. guest@domain.com"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] placeholder-neutral-400 font-sans"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Phone Number *
              </label>
              <input
                type="text"
                placeholder="e.g. +1 (555) 944-6837"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] placeholder-neutral-400 font-sans"
              />
            </div>

            {/* Date Picker */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Booking Date *
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans"
                />
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Party Size Selector */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Party Size *
              </label>
              <select
                value={partySize}
                onChange={(e) => setPartySize(e.target.value)}
                className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans bg-white"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="8">8 Guests (Large Table)</option>
                <option value="10">10 Guests (Feast Table)</option>
              </select>
            </div>

            {/* Preferred Seating Area */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
                Table Seating Preference
              </label>
              <select
                value={tableLocation}
                onChange={(e) => setTableLocation(e.target.value as any)}
                className="w-full border border-neutral-300 rounded text-xs py-2 px-3 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] font-sans bg-white"
              >
                <option value="indoor">Indoor Dining Room</option>
                <option value="terrace">Open-Air Terrace</option>
                <option value="bar">Sommelier Wine Cellar Bar</option>
                <option value="booth">Fireside Leather Booth</option>
              </select>
            </div>

          </div>

          {/* Time Picker */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
              Select Session Time *
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setBookingTime(time)}
                  className={`py-1.5 px-1 rounded text-xs font-mono font-medium border transition ${
                    bookingTime === time
                      ? "bg-[#f04e23] border-[#f04e23] text-white font-bold"
                      : "border-neutral-250 text-neutral-700 hover:bg-neutral-50"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Special notes */}
          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide">
              Special Catering or Accommodation Requests
            </label>
            <textarea
              placeholder="e.g. celebrating anniversary, gluten allergies, high chairs for toddler..."
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              className="w-full border border-neutral-300 rounded text-xs py-2 px-3 h-20 focus:outline-none focus:ring-1 focus:ring-[#f04e23] focus:border-[#f04e23] placeholder-neutral-400 font-sans"
            />
          </div>

          {/* Submission button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#f04e23] hover:bg-[#e0451b] disabled:bg-neutral-400 text-white font-bold text-xs py-3 rounded uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer mt-4 select-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Synchronizing WordPress Database...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Headless Reservation Booking</span>
              </>
            )}
          </button>

          <p className="text-[10px] text-center text-neutral-500 font-sans mt-2">
            By clicking book, dynamic JSON payloads are transmitted securely to the WordPress REST API to save records.
          </p>

        </form>
      </div>
    </div>
  );
}
