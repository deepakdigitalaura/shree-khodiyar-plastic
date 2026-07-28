// Plain Node script (no Vite/Bun build pipeline) — run with: node scripts/migrate.mjs
// Requires env vars: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
import mysql from "mysql2/promise";

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME) {
  console.error("Missing DB_HOST / DB_USER / DB_PASSWORD / DB_NAME env vars.");
  process.exit(1);
}

const connection = await mysql.createConnection({
  host: DB_HOST,
  port: Number(DB_PORT || 4000),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  multipleStatements: true,
});

const schema = `
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  id INT PRIMARY KEY DEFAULT 1,
  name VARCHAR(255) NOT NULL,
  phone_display VARCHAR(50) NOT NULL,
  phone_tel VARCHAR(50) NOT NULL,
  whatsapp_number VARCHAR(50) NOT NULL,
  address_line1 VARCHAR(255) NOT NULL,
  address_line2 VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  region VARCHAR(100) NOT NULL,
  country VARCHAR(10) NOT NULL,
  shipping_scope VARCHAR(255) NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone_display VARCHAR(50) NOT NULL,
  phone_tel VARCHAR(50) NOT NULL UNIQUE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS nav_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  href VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE KEY uniq_nav_link (label, href)
);

CREATE TABLE IF NOT EXISTS footer_shipping_lines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  text VARCHAR(255) NOT NULL UNIQUE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS header_footer_settings (
  id INT PRIMARY KEY DEFAULT 1,
  footer_tagline VARCHAR(500) NOT NULL
);

CREATE TABLE IF NOT EXISTS seo_defaults (
  id INT PRIMARY KEY DEFAULT 1,
  title_suffix VARCHAR(255) NOT NULL DEFAULT '',
  default_description TEXT,
  default_og_image VARCHAR(500),
  twitter_handle VARCHAR(100),
  default_robots VARCHAR(100) NOT NULL DEFAULT 'index, follow',
  google_site_verification VARCHAR(255),
  bing_site_verification VARCHAR(255),
  head_code TEXT,
  body_code TEXT
);

CREATE TABLE IF NOT EXISTS pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  path VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255),
  description TEXT,
  og_image VARCHAR(500),
  canonical_url VARCHAR(500),
  robots_meta VARCHAR(100),
  schema_json JSON,
  extra_head_tags TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS redirects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_path VARCHAR(255) NOT NULL UNIQUE,
  to_path VARCHAR(255) NOT NULL,
  status_code INT NOT NULL DEFAULT 301,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sitemap_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  path VARCHAR(255) NOT NULL UNIQUE,
  changefreq VARCHAR(20) NOT NULL DEFAULT 'weekly',
  priority DECIMAL(2,1) NOT NULL DEFAULT 0.5,
  is_included BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS robots_txt (
  id INT PRIMARY KEY DEFAULT 1,
  content TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS head_tags (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  tag_html TEXT NOT NULL,
  location ENUM('head_start','head_end') NOT NULL DEFAULT 'head_end',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  business VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  requirement VARCHAR(100) NOT NULL,
  message TEXT,
  status ENUM('new','contacted') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(255),
  quote TEXT NOT NULL,
  profile_url VARCHAR(500),
  rating TINYINT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_testimonial (name, profile_url)
);
`;

await connection.query(schema);
console.log("Schema created.");

// Seed singleton rows + current hardcoded content so the cutover doesn't regress anything live.
await connection.query(
  `INSERT IGNORE INTO site_settings
    (id, name, phone_display, phone_tel, whatsapp_number, address_line1, address_line2, city, region, country, shipping_scope)
   VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  [
    "Shree Khodiyar Plastic",
    "+91 98798 32254",
    "+919879832254",
    "919879832254",
    "Warehouse, Kathwada GIDC",
    "Ahmedabad, Gujarat 382415",
    "Ahmedabad",
    "Gujarat",
    "IN",
    "Pan-India dispatch",
  ]
);

await connection.query(
  `INSERT IGNORE INTO site_contacts (name, phone_display, phone_tel, sort_order) VALUES
    ('Rahul Patel', '+91 85113 81540', '+918511381540', 1),
    ('Virendra Patel', '+91 98245 56983', '+919824556983', 2)`
);

await connection.query(
  `INSERT IGNORE INTO nav_links (label, href, sort_order) VALUES
    ('Why Us', '#why-us', 1),
    ('Products', '#products', 2),
    ('Delivery', '#delivery', 3),
    ('Reviews', '#reviews', 4),
    ('FAQ', '#faq', 5)`
);

await connection.query(
  `INSERT IGNORE INTO footer_shipping_lines (text, sort_order) VALUES
    ('Ahmedabad — same-day dispatch', 1),
    ('Pan-India — tracked logistics partners', 2),
    ('Bulk & container-load enquiries welcome', 3)`
);

await connection.query(
  `INSERT IGNORE INTO header_footer_settings (id, footer_tagline) VALUES
    (1, 'Wholesale acrylic sheet supplier — 100% virgin PMMA, every thickness from 1mm to 50mm.')`
);

await connection.query(
  `INSERT IGNORE INTO seo_defaults
    (id, title_suffix, default_description, default_og_image, twitter_handle, default_robots)
   VALUES (1, ' — Shree Khodiyar Plastic', ?, '/og-image.jpg', '', 'index, follow')`,
  [
    "Buy acrylic sheets wholesale at 15–20% below market rates. All thickness 1mm–50mm, 100% virgin material guarantee, dispatched pan-India from our Ahmedabad warehouse. Get a quote.",
  ]
);

await connection.query(
  `INSERT IGNORE INTO pages (path, title, description, robots_meta) VALUES
    ('/', 'Acrylic Sheet Wholesale Supplier | Lowest Prices, Pan-India Dispatch — Shree Khodiyar Plastic', ?, 'index, follow'),
    ('/thank-you', 'Thank you — Shree Khodiyar Plastic', 'We\\'ve received your enquiry and will be in touch shortly.', 'noindex'),
    ('/wholesale', NULL, NULL, 'noindex'),
    ('/ahmedabad', NULL, NULL, 'noindex'),
    ('/laser-cutting', NULL, NULL, 'noindex')`,
  [
    "Buy acrylic sheets wholesale at 15–20% below market rates. All thickness 1mm–50mm, 100% virgin material guarantee, dispatched pan-India from our Ahmedabad warehouse. Get a quote.",
  ]
);

await connection.query(
  `INSERT IGNORE INTO redirects (from_path, to_path, status_code, is_active) VALUES
    ('/wholesale', '/', 301, TRUE),
    ('/ahmedabad', '/', 301, TRUE),
    ('/laser-cutting', '/', 301, TRUE)`
);

await connection.query(
  `INSERT IGNORE INTO sitemap_entries (path, changefreq, priority, is_included, sort_order) VALUES
    ('/', 'weekly', 1.0, TRUE, 1)`
);

await connection.query(
  `INSERT IGNORE INTO robots_txt (id, content) VALUES
    (1, 'User-agent: *\\nAllow: /\\n\\nSitemap: https://shreekhodiyarplastics.in/sitemap.xml\\n')`
);

await connection.query(
  `INSERT IGNORE INTO testimonials (name, role, quote, profile_url, is_published, sort_order) VALUES
    (?, 'Verified Google Review', ?, ?, TRUE, 1),
    (?, 'Verified Google Review', ?, ?, TRUE, 2),
    (?, 'Verified Google Review', ?, ?, TRUE, 3)`,
  [
    "Viral Patel",
    "It was nice experience. Good and quick service by Shree Khodiyar plastic on plastic and acrylic sheets and products manufacturing service.",
    "https://www.google.com/maps/contrib/113474300085674599214/reviews?hl=en-IN",
    "Nitin Amin",
    "Shree Khodiyar Plastic .. Have a High-Quality of Acrylic sheet Material. All Products have good Finishing and New Designs available. Service after purchase product is also good. Mr. Rahul Patel & Mr. Viren Patel is always connected to their customers and provide best quality of services.",
    "https://www.google.com/maps/contrib/107707352746435320257/reviews?hl=en-IN",
    "Manishkumar Bhavsar",
    "Amazing quality of acrylic sheets and very reasonable price and excellent service.",
    "https://www.google.com/maps/contrib/106017943516536780961/reviews?hl=en-IN",
  ]
);

console.log("Seed data inserted.");
await connection.end();
