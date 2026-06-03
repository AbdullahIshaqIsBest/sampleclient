export interface WPPost {
  id: number;
  date: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  featured_media_url: string;
  author_name: string;
}

export interface WPPage {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  slug: string;
}

export interface WCProduct {
  id: number;
  name: string;
  sku: string;
  price: number;
  regular_price: number;
  description: string;
  short_description: string;
  categories: { id: number; name: string; slug: string }[];
  images: { src: string; alt: string }[];
  stock_status: "instock" | "outofstock";
  stock_quantity: number;
  featured: boolean;
  menu_order: number;
}

export interface WCLineItem {
  product_id: number;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface WCOrder {
  id: number;
  order_key: string;
  status: "pending" | "processing" | "completed" | "cancelled";
  date_created: string;
  billing: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address_1: string;
    city: string;
    zip: string;
  };
  line_items: WCLineItem[];
  total: number;
}

export interface WPReservation {
  id: number;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  booking_date: string;
  booking_time: string;
  party_size: number;
  table_location: "indoor" | "terrace" | "bar" | "booth";
  special_requests?: string;
  status: "confirmed" | "pending" | "cancelled";
  created_at: string;
}

export interface APILog {
  id: string;
  timestamp: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  endpoint: string;
  status: number;
  payload?: string;
  response?: string;
}
