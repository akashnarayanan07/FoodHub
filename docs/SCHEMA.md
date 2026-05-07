# 🗄️ FoodHub — Database Schema

## Overview

FoodHub uses a **normalized relational SQLite schema** with 6 tables and foreign key constraints. The database file (`food_order.db`) is auto-created on first run and persisted to disk.

---

## Entity-Relationship Overview

```
Restaurants ─────── Menu ─────── Order_Items ─────── Orders ─────── Users
    (1)              (N)              (N)                (1)            (1)
                                       │                  │
                                       └──── item_id      └──── user_id
                                                                    │
                                                                Payments
                                                                 (order_id)
```

---

## Table Definitions

### 1. `Users`
Stores registered users.

```sql
CREATE TABLE IF NOT EXISTS Users (
  user_id  INTEGER PRIMARY KEY AUTOINCREMENT,
  name     TEXT NOT NULL,
  email    TEXT NOT NULL UNIQUE,
  phone    TEXT,
  address  TEXT
);
```

| Column | Type | Constraints |
|--------|------|-------------|
| `user_id` | INTEGER | PK, AUTOINCREMENT |
| `name` | TEXT | NOT NULL |
| `email` | TEXT | NOT NULL, UNIQUE |
| `phone` | TEXT | — |
| `address` | TEXT | — |

---

### 2. `Restaurants`
Stores restaurant profiles.

```sql
CREATE TABLE IF NOT EXISTS Restaurants (
  restaurant_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  location      TEXT,
  rating        REAL DEFAULT 0
);
```

---

### 3. `Menu`
Stores menu items linked to restaurants.

```sql
CREATE TABLE IF NOT EXISTS Menu (
  item_id       INTEGER PRIMARY KEY AUTOINCREMENT,
  restaurant_id INTEGER NOT NULL,
  item_name     TEXT NOT NULL,
  price         REAL NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES Restaurants(restaurant_id)
);
```

---

### 4. `Orders`
Stores customer orders.

```sql
CREATE TABLE IF NOT EXISTS Orders (
  order_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER NOT NULL,
  order_date   DATETIME DEFAULT CURRENT_TIMESTAMP,
  total_amount REAL DEFAULT 0,
  status       TEXT DEFAULT 'Pending',
  FOREIGN KEY (user_id) REFERENCES Users(user_id)
);
```

**Valid status values:** `Pending`, `Preparing`, `Out for Delivery`, `Delivered`, `Cancelled`

---

### 5. `Order_Items`
Junction table linking orders to menu items (many-to-many).

```sql
CREATE TABLE IF NOT EXISTS Order_Items (
  order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id      INTEGER NOT NULL,
  item_id       INTEGER NOT NULL,
  quantity      INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (order_id) REFERENCES Orders(order_id),
  FOREIGN KEY (item_id)  REFERENCES Menu(item_id)
);
```

---

### 6. `Payments`
Stores payment records for each order.

```sql
CREATE TABLE IF NOT EXISTS Payments (
  payment_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id       INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  payment_status TEXT DEFAULT 'Completed',
  FOREIGN KEY (order_id) REFERENCES Orders(order_id)
);
```

**Valid payment methods:** `Cash`, `UPI`

---

## Seed Data

On first launch (when the `Restaurants` table is empty), the following seed data is inserted automatically:

**Restaurants (5):**
| ID | Name | Location | Rating |
|----|------|----------|--------|
| 1 | Spice Garden | MG Road, Bangalore | 4.5 |
| 2 | Pizza Palace | Koramangala, Bangalore | 4.2 |
| 3 | Dragon Wok | Indiranagar, Bangalore | 4.7 |
| 4 | Burger Barn | HSR Layout, Bangalore | 4.0 |
| 5 | South Bites | Jayanagar, Bangalore | 4.8 |

**Menu Items:** 25 items total (5 per restaurant)

**Sample User:** Akash Kumar / akash@example.com

---

## PRAGMA Settings

```sql
PRAGMA foreign_keys = ON;  -- Enforces FK constraints on every connection
```
