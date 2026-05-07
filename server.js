const express = require('express');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'food_order.db');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let db;

async function initDatabase() {
  const SQL = await initSqlJs();

  // Load existing DB or create new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  // Create tables
  db.run(`
    CREATE TABLE IF NOT EXISTS Users (
      user_id    INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      phone      TEXT,
      address    TEXT
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS Restaurants (
      restaurant_id INTEGER PRIMARY KEY AUTOINCREMENT,
      name          TEXT NOT NULL,
      location      TEXT,
      rating        REAL DEFAULT 0
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS Menu (
      item_id       INTEGER PRIMARY KEY AUTOINCREMENT,
      restaurant_id INTEGER NOT NULL,
      item_name     TEXT NOT NULL,
      price         REAL NOT NULL,
      FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id)
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS Orders (
      order_id     INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id      INTEGER NOT NULL,
      order_date   DATETIME DEFAULT CURRENT_TIMESTAMP,
      total_amount REAL DEFAULT 0,
      status       TEXT DEFAULT 'Pending',
      FOREIGN KEY (user_id) REFERENCES Users(user_id)
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS Order_Items (
      order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id      INTEGER NOT NULL,
      item_id       INTEGER NOT NULL,
      quantity      INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (order_id) REFERENCES Orders(order_id),
      FOREIGN KEY (item_id)  REFERENCES Menu(item_id)
    )
  `);
  db.run(`
    CREATE TABLE IF NOT EXISTS Payments (
      payment_id     INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id       INTEGER NOT NULL,
      payment_method TEXT NOT NULL,
      payment_status TEXT DEFAULT 'Completed',
      FOREIGN KEY (order_id) REFERENCES Orders(order_id)
    )
  `);

  // ─── Seed Dummy Data ─────────────────────────────────────────────────────
  const countResult = db.exec('SELECT COUNT(*) AS cnt FROM Restaurants');
  const restaurantCount = countResult[0] ? countResult[0].values[0][0] : 0;

  if (restaurantCount === 0) {
    console.log('🌱 Seeding dummy data...');

    // Restaurants
    const restaurants = [
      ['Spice Garden', 'MG Road, Bangalore', 4.5],
      ['Pizza Palace', 'Koramangala, Bangalore', 4.2],
      ['Dragon Wok', 'Indiranagar, Bangalore', 4.7],
      ['Burger Barn', 'HSR Layout, Bangalore', 4.0],
      ['South Bites', 'Jayanagar, Bangalore', 4.8],
    ];
    for (const r of restaurants) {
      db.run('INSERT INTO Restaurants (name, location, rating) VALUES (?, ?, ?)', r);
    }

    // Menu items
    const menuItems = [
      [1, 'Butter Chicken', 280],
      [1, 'Paneer Tikka', 220],
      [1, 'Biryani', 250],
      [1, 'Garlic Naan', 50],
      [1, 'Gulab Jamun', 80],
      [2, 'Margherita Pizza', 350],
      [2, 'Pepperoni Pizza', 420],
      [2, 'Garlic Bread', 150],
      [2, 'Pasta Alfredo', 280],
      [2, 'Chocolate Lava Cake', 180],
      [3, 'Kung Pao Chicken', 320],
      [3, 'Fried Rice', 200],
      [3, 'Spring Rolls', 150],
      [3, 'Manchurian', 220],
      [3, 'Hot & Sour Soup', 120],
      [4, 'Classic Burger', 180],
      [4, 'Cheese Burger', 220],
      [4, 'Chicken Wings', 250],
      [4, 'Loaded Fries', 150],
      [4, 'Milkshake', 120],
      [5, 'Masala Dosa', 120],
      [5, 'Idli Sambar', 80],
      [5, 'Vada', 60],
      [5, 'Filter Coffee', 40],
      [5, 'Mysore Pak', 90],
    ];
    for (const m of menuItems) {
      db.run('INSERT INTO Menu (restaurant_id, item_name, price) VALUES (?, ?, ?)', m);
    }

    // Sample user
    db.run('INSERT INTO Users (name, email, phone, address) VALUES (?, ?, ?, ?)',
      ['Akash Kumar', 'akash@example.com', '9876543210', '123 Main Street']);

    saveDb();
    console.log('✅ Dummy data inserted successfully!');
  }
}

function saveDb() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

// Helper: run a SELECT and return rows as array of objects
function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

// ─── API Routes ────────────────────────────────────────────────────────────────

// Register / Login (upsert by email)
app.post('/api/register', (req, res) => {
  const { name, email, phone, address } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  let user = queryOne('SELECT * FROM Users WHERE email = ?', [email]);
  if (user) {
    db.run('UPDATE Users SET name = ?, phone = ?, address = ? WHERE email = ?',
      [name, phone || '', address || '', email]);
    user = queryOne('SELECT * FROM Users WHERE email = ?', [email]);
    saveDb();
  } else {
    db.run('INSERT INTO Users (name, email, phone, address) VALUES (?, ?, ?, ?)',
      [name, email, phone || '', address || '']);
    user = queryOne('SELECT * FROM Users WHERE email = ?', [email]);
    saveDb();
  }
  res.json({ success: true, user });
});

// Get all restaurants
app.get('/api/restaurants', (req, res) => {
  const restaurants = queryAll('SELECT * FROM Restaurants ORDER BY rating DESC');
  res.json(restaurants);
});

// Get menu for a restaurant
app.get('/api/menu/:restaurantId', (req, res) => {
  const items = queryAll('SELECT * FROM Menu WHERE restaurant_id = ?', [Number(req.params.restaurantId)]);
  res.json(items);
});

// Place order
app.post('/api/orders', (req, res) => {
  const { user_id, items, payment_method } = req.body;

  if (!user_id || !items || items.length === 0) {
    return res.status(400).json({ error: 'user_id and items are required' });
  }

  try {
    const total_amount = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);

    // Create order
    db.run('INSERT INTO Orders (user_id, total_amount, status) VALUES (?, ?, ?)',
      [user_id, total_amount, 'Pending']);
    const orderRow = queryOne('SELECT last_insert_rowid() as id');
    const order_id = orderRow.id;

    // Insert order items
    for (const item of items) {
      db.run('INSERT INTO Order_Items (order_id, item_id, quantity) VALUES (?, ?, ?)',
        [order_id, item.item_id, item.quantity]);
    }

    // Create payment record
    db.run('INSERT INTO Payments (order_id, payment_method, payment_status) VALUES (?, ?, ?)',
      [order_id, payment_method || 'Cash', 'Completed']);

    saveDb();
    res.json({ success: true, order_id, total_amount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get orders for a user
app.get('/api/orders/:userId', (req, res) => {
  const orders = queryAll(`
    SELECT o.*, p.payment_method, p.payment_status
    FROM Orders o
    LEFT JOIN Payments p ON o.order_id = p.order_id
    WHERE o.user_id = ?
    ORDER BY o.order_date DESC
  `, [Number(req.params.userId)]);
  res.json(orders);
});

// Update order status
app.patch('/api/orders/:orderId/status', (req, res) => {
  const { status } = req.body;
  db.run('UPDATE Orders SET status = ? WHERE order_id = ?', [status, Number(req.params.orderId)]);
  saveDb();
  res.json({ success: true });
});

// ─── Start Server ──────────────────────────────────────────────────────────────
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Online Food Order System running at http://localhost:${PORT}\n`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});
