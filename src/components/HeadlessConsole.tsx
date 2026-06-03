import React, { useState, useEffect } from "react";
import { APILog, WCProduct, WCOrder, WPPost, WPReservation } from "../types.ts";
import { Terminal, Database, RefreshCw, Send, CheckCircle2, ChevronRight, ShoppingBag, Eye, Trash, Edit, Star } from "lucide-react";

export default function HeadlessConsole() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"logs" | "products" | "orders" | "reservations">("logs");
  const [logs, setLogs] = useState<APILog[]>([]);
  const [products, setProducts] = useState<WCProduct[]>([]);
  const [orders, setOrders] = useState<WCOrder[]>([]);
  const [reservations, setReservations] = useState<WPReservation[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<WCProduct | null>(null);
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");

  // Product addition state
  const [newProdName, setNewProdName] = useState("");
  const [newProdSku, setNewProdSku] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Gourmet Starters");
  const [newProdImage, setNewProdImage] = useState("");

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const [logsRes, prodRes, orderRes, resRes] = await Promise.all([
        fetch("/api/logs"),
        fetch("/api/wp-json/wc/v3/products"),
        fetch("/api/wp-json/wc/v3/orders"),
        fetch("/api/wp-json/wp/v2/reservations")
      ]);

      if (logsRes.ok) setLogs(await logsRes.json());
      if (prodRes.ok) setProducts(await prodRes.json());
      if (orderRes.ok) setOrders(await orderRes.json());
      if (resRes.ok) setReservations(await resRes.json());
    } catch (e) {
      console.error("Failed to sync from WordPress backend simulation: ", e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Refresh database and logs every 10 seconds to maintain high fidelity
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleClearLogs = async () => {
    try {
      await fetch("/api/clear-logs", { method: "POST" });
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateProduct = async (id: number) => {
    if (!editPrice || !editStock) return;
    try {
      const res = await fetch(`/api/wp-json/wc/v3/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          price: editPrice,
          stock_quantity: editStock
        })
      });
      if (res.ok) {
        setEditingProduct(null);
        fetchData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdSku || !newProdPrice) return;
    try {
      const res = await fetch("/api/wp-json/wc/v3/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newProdName,
          sku: newProdSku,
          price: newProdPrice,
          description: newProdDesc,
          categoryName: newProdCategory,
          imageUrl: newProdImage
        })
      });

      if (res.ok) {
        setNewProdName("");
        setNewProdSku("");
        setNewProdPrice("");
        setNewProdDesc("");
        setNewProdImage("");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product from WordPress catalog?")) return;
    try {
      const res = await fetch(`/api/wp-json/wc/v3/products/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        fetchData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const updateReservationStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/wp-json/wp/v2/reservations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      {/* Floating System Developer Toggle Pill */}
      <button
        id="dev-console-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-neutral-900 border border-neutral-700 text-white hover:bg-neutral-800 transition shadow-2xl px-4 py-2.5 rounded-full text-xs font-mono font-medium tracking-wide"
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <Terminal className="w-3.5 h-3.5 text-[#f04e23]" />
        WP Headless MySQL Console
      </button>

      {/* Slide-out Control Deck Drawer */}
      {isOpen && (
        <div
          id="headless-console-drawer"
          className="fixed inset-y-0 right-0 w-full max-w-2xl bg-neutral-950 text-neutral-100 z-50 shadow-2xl flex flex-col font-sans border-l border-neutral-800"
        >
          {/* Deck Header */}
          <div className="p-4 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-[#f04e23]" />
              <div>
                <h3 className="text-sm font-semibold tracking-wide text-white uppercase">Headless WordPress & WooCommerce Core DB</h3>
                <p className="text-[10px] text-neutral-400 font-mono">Status: Connected to MariaDB via REST API</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={fetchData}
                disabled={isRefreshing}
                className="p-1 px-2.5 rounded hover:bg-neutral-800 text-xs font-mono text-neutral-350 flex items-center gap-1.5 transition border border-neutral-700"
              >
                <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin text-[#f04e23]" : ""}`} />
                REFRESH
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 px-2 hover:bg-neutral-800 text-xs font-mono text-neutral-400 hover:text-white rounded transition border border-neutral-700"
              >
                CLOSE [X]
              </button>
            </div>
          </div>

          {/* Database Stat Indicators */}
          <div className="grid grid-cols-4 border-b border-neutral-800 bg-neutral-900/50">
            <button
              onClick={() => setActiveTab("logs")}
              className={`p-3 text-center transition ${activeTab === "logs" ? "bg-neutral-950 border-b border-[#f04e23] text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-900"}`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider font-mono">REST API Logs</div>
              <div className="text-lg font-mono font-bold text-cyan-400">{logs.length}</div>
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`p-3 text-center transition ${activeTab === "products" ? "bg-neutral-950 border-b border-[#f04e23] text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-900"}`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider font-mono">Menu (WC Products)</div>
              <div className="text-lg font-mono font-bold text-[#f04e23]">{products.length}</div>
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`p-3 text-center transition ${activeTab === "orders" ? "bg-neutral-950 border-b border-[#f04e23] text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-900"}`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider font-mono">Orders (WooCommerce)</div>
              <div className="text-lg font-mono font-bold text-amber-500">{orders.length}</div>
            </button>
            <button
              onClick={() => setActiveTab("reservations")}
              className={`p-3 text-center transition ${activeTab === "reservations" ? "bg-neutral-950 border-b border-[#f04e23] text-white" : "text-neutral-400 hover:text-white hover:bg-neutral-900"}`}
            >
              <div className="text-xs font-semibold uppercase tracking-wider font-mono">Bookings (WP Custom)</div>
              <div className="text-lg font-mono font-bold text-purple-400">{reservations.length}</div>
            </button>
          </div>

          {/* Tab Workspaces */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            
            {/* 1. REST API LOGS */}
            {activeTab === "logs" && (
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-neutral-900/50 p-2.5 rounded border border-neutral-800">
                  <span className="text-[11px] font-mono text-neutral-400">All incoming front-end requests hit WP endpoints:</span>
                  <button
                    onClick={handleClearLogs}
                    className="text-[10px] bg-red-950/40 text-red-400 hover:bg-red-900/40 border border-red-900 px-2 py-0.5 rounded transition font-mono"
                  >
                    CLEAR RECORDS
                  </button>
                </div>

                <div className="space-y-2.5">
                  {logs.length === 0 ? (
                    <div className="text-center py-10 text-neutral-500 text-xs font-mono">No API ledger items found. Place an order or reservation to see SQL/JSON logs in real time.</div>
                  ) : (
                    logs.map((log) => (
                      <div key={log.id} className="p-3 bg-neutral-900 rounded border border-neutral-800 font-mono text-[11px] space-y-2 transition-all hover:bg-[#111]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 font-bold">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] ${log.method === "POST" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : log.method === "PUT" ? "bg-cyan-950 text-cyan-450 border border-cyan-800" : log.method === "DELETE" ? "bg-red-950 text-red-400 border border-red-800" : "bg-blue-950 text-blue-400 border border-blue-800"}`}>
                              {log.method}
                            </span>
                            <span className="text-[#f04e23]">{log.endpoint}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-neutral-500">
                              {new Date(log.timestamp).toLocaleTimeString()}
                            </span>
                            <span className={`px-1.5 rounded text-[10px] ${log.status >= 200 && log.status < 300 ? "bg-emerald-900/30 text-emerald-400" : "bg-red-900/30 text-red-400"}`}>
                              HTTP {log.status}
                            </span>
                          </div>
                        </div>

                        {log.payload && (
                          <div className="p-2 bg-neutral-950 rounded border border-neutral-900 text-neutral-400 text-[10px] max-h-32 overflow-y-auto whitespace-pre-wrap">
                            <div className="text-neutral-500 font-bold mb-0.5">// REQUEST PAYLOAD:</div>
                            {log.payload}
                          </div>
                        )}

                        <div className="flex items-start gap-1 text-emerald-300 bg-neutral-950/60 p-2 rounded">
                          <span className="text-[#f04e23] font-bold">MySQL Log:</span>
                          <span className="text-neutral-300">{log.response}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 2. MENU & WC PRODUCTS */}
            {activeTab === "products" && (
              <div className="space-y-4">
                {/* Product Editor Modal Fragment */}
                {editingProduct && (
                  <div className="p-4 bg-neutral-905 border-2 border-[#f04e23] rounded-lg space-y-3 bg-neutral-900">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between">
                      <span>Refactoring SKU: {editingProduct.sku}</span>
                      <button onClick={() => setEditingProduct(null)} className="text-neutral-400 hover:text-white">Cancel</button>
                    </h4>
                    <p className="text-[11px] text-neutral-300">{editingProduct.name}</p>
                    <div className="grid grid-cols-2 gap-3 font-mono">
                      <div>
                        <label className="block text-[10px] text-neutral-400 uppercase mb-1">Set Price ($)</label>
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-neutral-400 uppercase mb-1">Set Inventory Stock</label>
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-xs text-white"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => handleUpdateProduct(editingProduct.id)}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold p-2.5 rounded transition"
                    >
                      COMMIT UPDATE TO WORDPRESS MYSQL DB
                    </button>
                  </div>
                )}

                {/* Add New Product Form */}
                <form onSubmit={handleAddProduct} className="p-4 bg-neutral-900 rounded-lg border border-neutral-800 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Add New WooCommerce Menu Product</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Dish/Item Name *"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white placeholder-neutral-500 w-full"
                    />
                    <input
                      type="text"
                      placeholder="Unique SKU (e.g. STEAK-RIBEYE) *"
                      required
                      value={newProdSku}
                      onChange={(e) => setNewProdSku(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white placeholder-neutral-500 w-full font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="Price ($) *"
                      required
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white placeholder-neutral-500 w-full"
                    />
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white w-full"
                    >
                      <option value="Gourmet Starters">Gourmet Starters</option>
                      <option value="Signature Mains">Signature Mains</option>
                      <option value="Express Platters">Express Platters</option>
                      <option value="Catering Boxes">Catering Boxes</option>
                      <option value="Chef's Tasting Menu">Chef's Tasting Menu</option>
                      <option value="Bespoke Events">Bespoke Events</option>
                      <option value="Gourmet Merchandise">Gourmet Merchandise</option>
                      <option value="Fine Wine Cellar">Fine Wine Cellar</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Unsplash Image URL (Optional)"
                    value={newProdImage}
                    onChange={(e) => setNewProdImage(e.target.value)}
                    className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white placeholder-neutral-500 w-full"
                  />
                  <textarea
                    placeholder="Describe culinary properties of the dish/beverage..."
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="bg-neutral-950 border border-neutral-850 p-2 rounded text-xs text-white placeholder-neutral-500 w-full h-16"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#f04e23] hover:bg-[#e0451b] text-white font-bold p-2 text-xs rounded transition uppercase tracking-wide"
                  >
                    Save to WooCommerce Database
                  </button>
                </form>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Current Live Woo Database Items:</h4>
                  {products.map((item) => (
                    <div key={item.id} className="p-3 bg-neutral-900 rounded border border-neutral-800 flex items-center justify-between text-xs transition hover:bg-neutral-900/85">
                      <div className="flex items-center gap-3">
                        <img src={item.images[0]?.src} alt={item.name} className="w-10 h-10 object-cover rounded border border-neutral-700" />
                        <div>
                          <div className="font-bold text-white leading-tight">{item.name}</div>
                          <div className="text-[10px] text-neutral-400 font-mono mt-0.5">
                            SKU: {item.sku} | <span className="text-amber-500">{item.categories[0]?.name}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right font-mono">
                          <div className="text-white font-bold">${item.price}</div>
                          <div className={`text-[9px] ${item.stock_quantity > 5 ? "text-emerald-400" : "text-amber-405"}`}>Qty: {item.stock_quantity}</div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditingProduct(item);
                              setEditPrice(String(item.price));
                              setEditStock(String(item.stock_quantity));
                            }}
                            className="bg-cyan-950 border border-cyan-800 hover:bg-cyan-900 text-cyan-400 p-1 rounded transition"
                            title="Edit Product"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(item.id)}
                            className="bg-red-955 border border-red-900 hover:bg-red-900 text-red-400 p-1 rounded transition"
                            title="Delete Product"
                          >
                            <Trash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. WOOCOMMERCE ORDERS */}
            {activeTab === "orders" && (
              <div className="space-y-3">
                <div className="bg-neutral-900/50 p-2.5 rounded border border-neutral-800 text-[11px] font-mono text-neutral-400 text-center">
                  Payments completed dynamically via Headless Checkout hooks.
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 text-neutral-500 font-mono text-xs">No orders recorded yet. Submit meals via checkout to write WooCommerce order models.</div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="p-4 bg-neutral-900 rounded border border-neutral-850 space-y-3 transition-colors hover:border-neutral-700">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                        <div>
                          <span className="text-[#f04e23] font-bold text-xs uppercase font-mono">Order #{order.id}</span>
                          <p className="text-[10px] text-neutral-400 font-mono">{new Date(order.date_created).toLocaleString()}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-amber-950 text-amber-300 font-semibold border border-amber-800 uppercase tracking-wider font-mono">
                          {order.status}
                        </span>
                      </div>

                      <div className="text-xs space-y-1">
                        <div className="font-semibold text-neutral-220">Guest Billing Info:</div>
                        <p className="text-neutral-400">
                          {order.billing.first_name} {order.billing.last_name} ({order.billing.email})
                        </p>
                        <p className="text-neutral-550 font-mono">{order.billing.phone} | {order.billing.address_1}, {order.billing.city}</p>
                      </div>

                      <div className="border-t border-neutral-800 pt-2 space-y-1">
                        {order.line_items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-[11px] font-mono text-neutral-300">
                            <span>{it.quantity}x {it.name}</span>
                            <span>${it.total}</span>
                          </div>
                        ))}
                        <div className="flex justify-between font-mono font-bold text-white text-xs border-t border-neutral-800 mt-1 pt-1">
                          <span>TOTAL SECURED AMOUNT:</span>
                          <span className="text-emerald-450">${order.total}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 4. WORDPRESS RESERVATIONS */}
            {activeTab === "reservations" && (
              <div className="space-y-3">
                <div className="bg-neutral-900/50 p-2.5 rounded border border-neutral-800 text-[11px] font-mono text-neutral-400 text-center">
                  WordPress Custom Table Booking Content Types (POST).
                </div>

                {reservations.length === 0 ? (
                  <div className="text-center py-12 text-neutral-500 font-mono text-xs">No pending reservation sheets. Fill the form to create new records.</div>
                ) : (
                  reservations.map((res) => (
                    <div key={res.id} className="p-4 bg-neutral-900 rounded border border-neutral-850 space-y-3 transition-colors hover:border-neutral-700">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                        <div>
                          <span className="text-purple-405 font-bold font-mono text-xs">BOOKING ID: WP_RES_{res.id}</span>
                          <p className="text-[10px] text-neutral-400 font-mono">Submitted: {new Date(res.created_at).toLocaleString()}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold font-mono ${res.status === "confirmed" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-neutral-800 text-neutral-450 border border-neutral-700"}`}>
                          {res.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-neutral-500 font-medium uppercase text-[9px] tracking-wide">Guest Name</p>
                          <p className="text-white font-semibold">{res.guest_name}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 font-medium uppercase text-[9px] tracking-wide">Party Size</p>
                          <p className="text-white font-mono font-bold text-sm text-[#f04e23]">{res.party_size} Guests</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 font-medium uppercase text-[9px] tracking-wide">Contact Details</p>
                          <p className="text-neutral-405 font-mono">{res.guest_phone}</p>
                          <p className="text-neutral-405 text-[11px] font-mono">{res.guest_email}</p>
                        </div>
                        <div>
                          <p className="text-neutral-500 font-medium uppercase text-[9px] tracking-wide">Schedule Session</p>
                          <p className="text-emerald-400 font-bold font-mono">{res.booking_date}</p>
                          <p className="text-white font-mono">{res.booking_time} (GMT)</p>
                        </div>
                      </div>

                      <div className="p-2 bg-neutral-950 rounded text-[11px] text-neutral-400 border border-neutral-900">
                        <span className="font-bold text-neutral-500 block text-[9px] uppercase tracking-wider mb-0.5">Table Location Preferred:</span>
                        <span className="uppercase text-white font-mono font-bold text-[10px] px-1 bg-neutral-800 rounded mr-2 inline-block">
                          {res.table_location}
                        </span>
                        {res.special_requests || "No custom guest requests."}
                      </div>

                      {res.status === "pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateReservationStatus(res.id, "confirmed")}
                            className="flex-1 bg-emerald-605 hover:bg-emerald-500 text-white text-xs font-bold p-1 rounded font-mono transition"
                          >
                            CONFIRM SEAT
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
