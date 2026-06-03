import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { WCProduct, WCOrder, WPPost, WPPage, WPReservation, APILog } from "./src/types.ts";

// Basic global state configuration (In-Memory database)
let posts: WPPost[] = [
  {
    id: 101,
    date: "2026-06-01T12:00:00Z",
    title: { rendered: "The Secret Science Behind 45-Day Dry-Aged Steak" },
    content: {
      rendered: "<p>At Quatre Bistro, aging steak is not just preparation; it's a precision craft. Our head culinary team monitors humidity and temperature with meticulous care. By storing our USDA Prime Tomahawk Cuts in proprietary dry-aging chambers for exactly forty-five days, enzymes naturally tenderize the meat, concentrating rich, deep umami flavors. Experience this culinary masterpiece tonight paired with a robust Cabernet Sauvignon.</p>"
    },
    excerpt: { rendered: "Discover the craftsmanship and scientific precision behind our signature dry-aged cuts." },
    featured_media_url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    author_name: "Executive Chef Jean-Pierre"
  },
  {
    id: 102,
    date: "2026-05-24T14:30:00Z",
    title: { rendered: "Why Headless WooCommerce is the Future of Modern Dining" },
    content: {
      rendered: "<p>Welcome to architectural honesty in the restaurant business. By decoupling our front-end presentation from our back-end WordPress engine (headless architecture), we achieve light-speed loads, instant reservation confirmation, and a flawless ordering flow. The very design of our app, inspired by high-quality precision print layouts, runs smoothly on React, pulling live inventory, seat availabilities, and menu modifications in millisecond batches via securely proxied WordPress REST API endpoints.</p>"
    },
    excerpt: { rendered: "A look inside the digital engine powering speed and reliability for our online food ordering." },
    featured_media_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    author_name: "Asha Patel (CTO)"
  },
  {
    id: 103,
    date: "2026-05-18T09:15:00Z",
    title: { rendered: "A Sommelier's Private Tour of the Historic Quatre Cellar" },
    content: {
      rendered: "<p>Great food deserves liquid poetry. Our temperature-regulated cellar stores over eighty rare vintages, specializing in Grand Cru Classés from Saint-Émilion and Pomerol. Every week, our certified master sommelier uncorks select bottles to accompany our seven-course tasting menu, ensuring perfect pairings that balance rich tannins with sophisticated, seasonal palette profiles.</p>"
    },
    excerpt: { rendered: "Explore rare Grand Cru vintages and elegant wine-pairing philosophies curated daily." },
    featured_media_url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    author_name: "Marcus Sterling (Sommelier)"
  }
];

let pages: WPPage[] = [
  {
    id: 201,
    title: { rendered: "About Quatre Bistro" },
    content: {
      rendered: "Quatre Bistro is founded on a single core promise: delivering exquisite visual presentation matched by deep, sophisticated culinary craft. Reconstituted within a former high-concept art and print studio, our restaurant maintains a visual identity inspired by bold typography, generous negative spaces, and premium orange-gray accents. We serve chef-driven premium cuts, hand-crafted daily specials, and exceptional vintage wines with unwavering consistency and quality."
    },
    slug: "about"
  },
  {
    id: 202,
    title: { rendered: "Elevated Catering & Private Soirées" },
    content: {
      rendered: "Enjoy our full spectrum of gourmet solutions for your corporate events, celebrations, and intimate dinners. Our custom packaging options include temperature-shielded ready picnic chests and customized family sharing boxes. Let our administrative staff coordinate your bespoke menus, tableware, and sommelier services to create an unforgettable catering experience."
    },
    slug: "catering"
  }
];

let products: WCProduct[] = [
  {
    id: 301,
    name: "Pan-Seared Foie Gras de Canard",
    sku: "STARTER-FOIE-GRAS",
    price: 28,
    regular_price: 32,
    description: "Exceptional grade duck foie gras, pan-seared to precision. Served atop toasted house brioche with caramelized pear halves, winter berries, and an elegant Grand Marnier citrus reduction.",
    short_description: "Premium pan-seared duck foie gras served with caramelized pear & brioche.",
    categories: [{ id: 1, name: "Gourmet Starters", slug: "starters" }],
    images: [{ src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80", alt: "Foie Gras" }],
    stock_status: "instock",
    stock_quantity: 12,
    featured: true,
    menu_order: 1
  },
  {
    id: 302,
    name: "45-Day Dry-Aged Tomahawk",
    sku: "MAIN-TOMAHAWK",
    price: 145,
    regular_price: 145,
    description: "Our crown jewel. A 40oz hand-cut cowboy steak of bone-in USDA Prime ribeye, dry-aged for forty-five days in our microclimate vault. Wood-fired and basted in rosemary-infused bone marrow oil, accompanied by roasted garlic bulbs and French fleur de sel.",
    short_description: "40oz bone-in USDA Prime dry-aged steak with garlic bone marrow butter.",
    categories: [{ id: 2, name: "Signature Mains", slug: "mains" }],
    images: [{ src: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80", alt: "Tomahawk" }],
    stock_status: "instock",
    stock_quantity: 8,
    featured: true,
    menu_order: 2
  },
  {
    id: 303,
    name: "Wagyu & Miso Executive Platter",
    sku: "PLATTER-EXEC",
    price: 48,
    regular_price: 54,
    description: "Designed for discerning working lunches. Contains flash-seared A5 Wagyu beef slices with yuzu-shoyu dressing, oven-perfect black cod marinated in sweet white miso for three days, sesame seaweed salad, and bluefin tuna sashimi.",
    short_description: "A gorgeous single-serving bento box of A5 Wagyu slices & sweet miso black cod.",
    categories: [{ id: 3, name: "Express Platters", slug: "platters" }],
    images: [{ src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80", alt: "Executive Platter" }],
    stock_status: "instock",
    stock_quantity: 20,
    featured: false,
    menu_order: 3
  },
  {
    id: 304,
    name: "Grand Charcuterie & Cheese Picnic Chest",
    sku: "BOX-PICNIC",
    price: 85,
    regular_price: 85,
    description: "An elegant, ready-to-transport culinary box. Features curated artisan cheeses (Aged Gouda, Roquefort, Triple Cream Brie), house-cured duck prosciutto, Italian spiced salami, fresh honeycombs, organic figs, and a fresh rosemary-garlic sourdough loaf.",
    short_description: "Premium wooden picnic chest loaded with raw cheeses, cured meats, and sides.",
    categories: [{ id: 4, name: "Catering Boxes", slug: "catering-boxes" }],
    images: [{ src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80", alt: "Charcuterie Box" }],
    stock_status: "instock",
    stock_quantity: 15,
    featured: true,
    menu_order: 4
  },
  {
    id: 305,
    name: "Chef's 7-Course Gastronomy Degustation",
    sku: "TASTING-7",
    price: 185,
    regular_price: 185,
    description: "The ultimate culinary adventure. A progressive seven-course tasting journey curated specifically by Chef Jean-Pierre based on today's freshest arrivals. Includes matching palette-cleansing sorbets, truffle infuses, and custom hand-sculpted appetizers.",
    short_description: "Our signature 7-course chef-led seasonal dinner tasting experience.",
    categories: [{ id: 5, name: "Chef's Tasting Menu", slug: "tasting-menu" }],
    images: [{ src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80", alt: "Chef tasting Menu" }],
    stock_status: "instock",
    stock_quantity: 30,
    featured: true,
    menu_order: 5
  },
  {
    id: 306,
    name: "Cellar Table Private Sommelier Tasting",
    sku: "EVENT-SOMM",
    price: 320,
    regular_price: 350,
    description: "A private interactive experience for groups (up to 6 guests). Enjoy a private seated workshop inside our high-tech historic wine lounge, tasting five exceptional vintage growth wines, accompanied by caviar-topped amuse bouches.",
    short_description: "Private guided wine workshop inside our historic temperature-regulated cellar.",
    categories: [{ id: 6, name: "Bespoke Events", slug: "events" }],
    images: [{ src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", alt: "Private Sommelier Wine Tasting" }],
    stock_status: "instock",
    stock_quantity: 4,
    featured: false,
    menu_order: 6
  },
  {
    id: 307,
    name: "Quatre Bistro Custom Porcelain Mug Duo",
    sku: "MERCH-CUP",
    price: 65,
    regular_price: 65,
    description: "Bring the iconic Quatre style home. A presentation box containing two premium double-walled porcelain espresso demitasses, hand-painted in high-gloss orange and charcoal grey. Includes a 1lb linen pouch of our single-origin house coffee beans.",
    short_description: "Two premium custom-painted coffee mugs + 1lb house-blend whole bean coffee.",
    categories: [{ id: 7, name: "Gourmet Merchandise", slug: "merch" }],
    images: [{ src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80", alt: "Porcelain Coffee Cups" }],
    stock_status: "instock",
    stock_quantity: 50,
    featured: false,
    menu_order: 7
  },
  {
    id: 308,
    name: "Chateau Margaux Premier Grand Cru 2018",
    sku: "WINE-MARGAUX",
    price: 290,
    regular_price: 320,
    description: "An incredibly elegant 375ml vintage from the Margaux appellation. Highly rated, showcasing intense aromas of dark cassis, black cherries, roses, violet petals, and complex graphite. Silky tannins lead to an endlessly rich finish.",
    short_description: "Exceptional 375ml Bordeaux Red of high elegance, roses, and cassis notes.",
    categories: [{ id: 8, name: "Fine Wine Cellar", slug: "wine-cellar" }],
    images: [{ src: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80", alt: "Chateau Margaux" }],
    stock_status: "instock",
    stock_quantity: 10,
    featured: true,
    menu_order: 8
  }
];

let orders: WCOrder[] = [
  {
    id: 4001,
    order_key: "wc_order_abc123",
    status: "processing",
    date_created: "2026-06-03T16:20:00Z",
    billing: {
      first_name: "Sarah",
      last_name: "Connor",
      email: "sarah.c@sky.net",
      phone: "1-555-888-9999",
      address_1: "742 Evergreen Terrace",
      city: "Los Angeles",
      zip: "90001"
    },
    line_items: [
      {
        product_id: 301,
        name: "Pan-Seared Foie Gras de Canard",
        quantity: 2,
        price: 28,
        total: 56
      },
      {
        product_id: 308,
        name: "Chateau Margaux Premier Grand Cru 2018",
        quantity: 1,
        price: 290,
        total: 290
      }
    ],
    total: 346
  }
];

let reservations: WPReservation[] = [
  {
    id: 5001,
    guest_name: "David Sterling",
    guest_email: "david@sterling-ventures.com",
    guest_phone: "1-212-555-0182",
    booking_date: "2026-06-04",
    booking_time: "19:30",
    party_size: 4,
    table_location: "booth",
    special_requests: "Celebrating our 10th anniversary. A quiet table with vintage recommendations is highly appreciated.",
    status: "confirmed",
    created_at: "2026-06-03T14:45:00Z"
  }
];

let apiLogs: APILog[] = [
  {
    id: "log_initial_1",
    timestamp: "2026-06-03T17:55:00Z",
    method: "GET",
    endpoint: "/wp-json/wc/v3/products",
    status: 200,
    response: `Loaded ${products.length} products successfully from WordPress MariaDB.`
  }
];

// Helper to push APILogs
function addApiLog(method: "GET" | "POST" | "PUT" | "DELETE", endpoint: string, status: number, payload?: any, responseMsg?: string) {
  const log: APILog = {
    id: "log_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    timestamp: new Date().toISOString(),
    method,
    endpoint,
    status,
    payload: payload ? JSON.stringify(payload, null, 2) : undefined,
    response: responseMsg
  };
  apiLogs.unshift(log);
  // Cap logs to 80 items
  if (apiLogs.length > 80) {
    apiLogs.pop();
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser middleware
  app.use(express.json());

  // === MOCK WORDPRESS & WOOCOMMERCE REST API ENDPOINTS ===

  // 1. Get WordPress custom blog posts
  app.get("/api/wp-json/wp/v2/posts", (req, res) => {
    addApiLog("GET", "/wp-json/wp/v2/posts", 200, req.query, `Returned ${posts.length} WordPress post records.`);
    res.json(posts);
  });

  // Create a WordPress post
  app.post("/api/wp-json/wp/v2/posts", (req, res) => {
    const { title, content, excerpt, featured_media_url, author_name } = req.body;
    if (!title || !content) {
      addApiLog("POST", "/wp-json/wp/v2/posts", 400, req.body, "Validation Error: Title and Content required");
      return res.status(400).json({ code: "rest_invalid_param", message: "Title and Content are required." });
    }
    const newPost: WPPost = {
      id: posts.length + 101,
      date: new Date().toISOString(),
      title: { rendered: title },
      content: { rendered: content },
      excerpt: { rendered: excerpt || "" },
      featured_media_url: featured_media_url || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
      author_name: author_name || "Guest Administrator"
    };
    posts.unshift(newPost);
    addApiLog("POST", "/wp-json/wp/v2/posts", 201, req.body, `Successfully created WP Post id ${newPost.id} ("${title}")`);
    res.status(201).json(newPost);
  });

  // 2. Get WordPress structured pages
  app.get("/api/wp-json/wp/v2/pages", (req, res) => {
    addApiLog("GET", "/wp-json/wp/v2/pages", 200, req.query, `Returned ${pages.length} WordPress page records.`);
    res.json(pages);
  });

  // 3. WooCommerce Products API
  app.get("/api/wp-json/wc/v3/products", (req, res) => {
    addApiLog("GET", "/wp-json/wc/v3/products", 200, req.query, `Delivered ${products.length} query-matched WooCommerce food products.`);
    res.json(products);
  });

  // Create WooCommerce Product
  app.post("/api/wp-json/wc/v3/products", (req, res) => {
    const { name, sku, price, description, categoryName, imageUrl } = req.body;
    if (!name || !sku || !price) {
      addApiLog("POST", "/wp-json/wc/v3/products", 400, req.body, "Validation Error: Name, SKU, and Price required.");
      return res.status(400).json({ code: "woocommerce_rest_invalid_param", message: "Name, SKU, and Price are required parameters." });
    }

    const priceNum = parseFloat(price);
    const newProduct: WCProduct = {
      id: products.length + 301,
      name,
      sku,
      price: priceNum,
      regular_price: priceNum,
      description: description || "No detailed description provided yet.",
      short_description: description ? description.substring(0, 100) + "..." : "Delicious menu addition.",
      categories: [{ id: Math.floor(Math.random() * 100), name: categoryName || "Uncategorized Specials", slug: "specials" }],
      images: [{ src: imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80", alt: name }],
      stock_status: "instock",
      stock_quantity: 40,
      featured: false,
      menu_order: products.length + 1
    };

    products.push(newProduct);
    addApiLog("POST", "/wp-json/wc/v3/products", 201, req.body, `Created WooCommerce Product: SKU ${sku}, Price $${priceNum}`);
    res.status(201).json(newProduct);
  });

  // Edit WooCommerce Product
  app.put("/api/wp-json/wc/v3/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { price, stock_quantity } = req.body;
    const prod = products.find(p => p.id === id);

    if (!prod) {
      addApiLog("PUT", `/wp-json/wc/v3/products/${id}`, 404, req.body, "Error: Product id not found.");
      return res.status(404).json({ code: "woocommerce_rest_not_found", message: "Product record not found." });
    }

    if (price !== undefined) {
      prod.price = parseFloat(price);
      prod.regular_price = parseFloat(price);
    }
    if (stock_quantity !== undefined) {
      prod.stock_quantity = parseInt(stock_quantity);
    }

    addApiLog("PUT", `/wp-json/wc/v3/products/${id}`, 200, req.body, `Updated product SKU ${prod.sku}. Stock level to ${prod.stock_quantity}, price to $${prod.price}.`);
    res.json(prod);
  });

  // Delete product
  app.delete("/api/wp-json/wc/v3/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) {
      addApiLog("DELETE", `/wp-json/wc/v3/products/${id}`, 404, null, "Error: Product id not found.");
      return res.status(404).json({ code: "woocommerce_rest_not_found", message: "Product not found." });
    }
    const deleted = products[index];
    products.splice(index, 1);
    addApiLog("DELETE", `/wp-json/wc/v3/products/${id}`, 200, null, `Deleted WooCommerce SKU: ${deleted.sku}`);
    res.json(deleted);
  });

  // 4. WooCommerce Orders API
  app.get("/api/wp-json/wc/v3/orders", (req, res) => {
    addApiLog("GET", "/wp-json/wc/v3/orders", 200, req.query, `Returned list of ${orders.length} WooCommerce orders.`);
    res.json(orders);
  });

  app.post("/api/wp-json/wc/v3/orders", (req, res) => {
    const { billing, line_items, total } = req.body;
    if (!billing || !line_items || line_items.length === 0) {
      addApiLog("POST", "/wp-json/wc/v3/orders", 400, req.body, "Checkout Error: Missing billing details or empty shopping cart.");
      return res.status(400).json({ code: "woocommerce_rest_invalid_order", message: "Billing information and items are required to place order." });
    }

    const newOrder: WCOrder = {
      id: orders.length + 4001,
      order_key: "wc_order_" + Math.random().toString(36).substr(2, 9),
      status: "processing",
      date_created: new Date().toISOString(),
      billing,
      line_items,
      total: parseFloat(total)
    };

    orders.unshift(newOrder);
    addApiLog("POST", "/wp-json/wc/v3/orders", 201, req.body, `WooCommerce Checkout Complete: Order #${newOrder.id} generated for ${billing.first_name} ${billing.last_name}. Total: $${total}`);
    res.status(201).json(newOrder);
  });

  // 5. Custom Table Reservations Custom REST API Endpoint
  app.get("/api/wp-json/wp/v2/reservations", (req, res) => {
    addApiLog("GET", "/wp-json/wp/v2/reservations", 200, req.query, `Listed ${reservations.length} custom table reservation reservations.`);
    res.json(reservations);
  });

  app.post("/api/wp-json/wp/v2/reservations", (req, res) => {
    const { guest_name, guest_email, guest_phone, booking_date, booking_time, party_size, table_location, special_requests } = req.body;
    if (!guest_name || !guest_email || !guest_phone || !booking_date || !booking_time || !party_size) {
      addApiLog("POST", "/wp-json/wp/v2/reservations", 400, req.body, "Booking Error: Incomplete contact or schedule details.");
      return res.status(400).json({ code: "wp_rest_reservation_invalid", message: "Guest details, date, time and party size are required." });
    }

    const newRes: WPReservation = {
      id: reservations.length + 5001,
      guest_name,
      guest_email,
      guest_phone,
      booking_date,
      booking_time,
      party_size: parseInt(party_size),
      table_location: table_location || "indoor",
      special_requests: special_requests || "",
      status: "confirmed",
      created_at: new Date().toISOString()
    };

    reservations.unshift(newRes);
    addApiLog("POST", "/wp-json/wp/v2/reservations", 210, req.body, `WordPress Table Reservation Created: Guest "${guest_name}" for ${booking_date} at ${booking_time} (Party size: ${party_size})`);
    res.status(201).json(newRes);
  });

  // Update reservation status
  app.put("/api/wp-json/wp/v2/reservations/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const r = reservations.find(item => item.id === id);

    if (!r) {
      addApiLog("PUT", `/wp-json/wp/v2/reservations/${id}`, 404, req.body, "Reservation not found.");
      return res.status(404).json({ message: "Reservation not found." });
    }

    if (status) {
      r.status = status;
    }
    addApiLog("PUT", `/wp-json/wp/v2/reservations/${id}`, 200, req.body, `Reservation #${id} status changed to ${status}.`);
    res.json(r);
  });

  // 6. Access Logs and API Diagnostics
  app.get("/api/logs", (req, res) => {
    res.json(apiLogs);
  });

  app.post("/api/clear-logs", (req, res) => {
    apiLogs = [{
      id: "log_clear_" + Date.now(),
      timestamp: new Date().toISOString(),
      method: "POST",
      endpoint: "/api/clear-logs",
      status: 200,
      response: "Headless WordPress diagnostic API transaction records flushed cleanly."
    }];
    res.json({ message: "Logs cleared cleanly." });
  });

  // Vite middleware for development or serving index.html in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Quatre Bistro Headless WordPress Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
