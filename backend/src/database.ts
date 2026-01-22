import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.join(__dirname, '../pump-crm.sqlite'));

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
export function initDatabase() {
  // Customers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      address TEXT,
      city TEXT,
      state TEXT,
      zip_code TEXT,
      industry TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Projects table
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      project_name TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'lead',
      priority TEXT DEFAULT 'medium',
      estimated_value REAL,
      close_date DATE,
      pump_type TEXT,
      flow_rate TEXT,
      head_pressure TEXT,
      power_requirements TEXT,
      application TEXT,
      technical_notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
    )
  `);

  // Quotes table
  db.exec(`
    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      quote_number TEXT UNIQUE NOT NULL,
      total_amount REAL NOT NULL,
      status TEXT DEFAULT 'draft',
      valid_until DATE,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    )
  `);

  // Quote items table
  db.exec(`
    CREATE TABLE IF NOT EXISTS quote_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote_id INTEGER NOT NULL,
      product_id INTEGER,
      description TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      total_price REAL NOT NULL,
      FOREIGN KEY (quote_id) REFERENCES quotes(id) ON DELETE CASCADE,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

  // Products/Pump catalog table
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      pump_type TEXT,
      max_flow_rate TEXT,
      max_head TEXT,
      power_rating TEXT,
      material TEXT,
      price REAL,
      description TEXT,
      specifications TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Activities/Notes table
  db.exec(`
    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER,
      project_id INTEGER,
      activity_type TEXT NOT NULL,
      subject TEXT NOT NULL,
      description TEXT,
      due_date DATE,
      completed BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    )
  `);

  // Insert sample products
  const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
  if (productCount.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (product_code, name, category, pump_type, max_flow_rate, max_head, power_rating, material, price, description, specifications)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const products = [
      ['CP-100', 'Centrifugal Pump CP-100', 'Centrifugal', 'Single Stage', '100 GPM', '50 ft', '5 HP', 'Cast Iron', 2500, 'Single stage centrifugal pump for general applications', 'Temperature: -20°C to 120°C, Pressure: 150 PSI'],
      ['CP-250', 'Centrifugal Pump CP-250', 'Centrifugal', 'Multi Stage', '250 GPM', '120 ft', '15 HP', 'Stainless Steel', 5800, 'Multi-stage centrifugal pump for high pressure applications', 'Temperature: -40°C to 150°C, Pressure: 300 PSI'],
      ['SP-50', 'Submersible Pump SP-50', 'Submersible', 'Deep Well', '50 GPM', '200 ft', '3 HP', 'Stainless Steel', 3200, 'Deep well submersible pump', 'Depth: up to 300 ft, 4" diameter'],
      ['PP-75', 'Positive Displacement Pump PP-75', 'Positive Displacement', 'Rotary Lobe', '75 GPM', '100 ft', '7.5 HP', 'Stainless Steel', 6500, 'Rotary lobe pump for viscous fluids', 'Viscosity: up to 50,000 cP'],
      ['DP-150', 'Diaphragm Pump DP-150', 'Diaphragm', 'Air Operated', '150 GPM', '80 ft', 'Pneumatic', 'Polypropylene', 1800, 'Air-operated double diaphragm pump', 'Air pressure: 30-100 PSI'],
      ['BP-200', 'Booster Pump BP-200', 'Booster', 'Horizontal', '200 GPM', '150 ft', '20 HP', 'Bronze', 4200, 'High-efficiency booster pump system', 'Efficiency: up to 85%']
    ];

    for (const product of products) {
      insertProduct.run(...product);
    }
  }

  console.log('Database initialized successfully');
}

export default db;
