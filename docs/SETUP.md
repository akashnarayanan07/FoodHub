# 🛠️ FoodHub — Setup Guide

## System Requirements

| Requirement | Minimum Version | How to Check |
|-------------|----------------|--------------|
| Node.js | v18.0.0 | `node --version` |
| npm | v8.0.0 | `npm --version` |
| Git | v2.0.0 | `git --version` |

---

## Installation (Step-by-Step)

### Step 1 — Install Node.js

Download and install from [nodejs.org](https://nodejs.org/). Choose the **LTS** version.

Verify installation:
```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show v8.x.x or higher
```

### Step 2 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/foodhub.git
cd foodhub
```

Or download the ZIP from GitHub → **Code → Download ZIP**, then extract it.

### Step 3 — Install Dependencies

```bash
npm install
```

This installs:
- `express` — HTTP web framework
- `sql.js` — SQLite compiled to WebAssembly (no native binary needed!)

### Step 4 — (Optional) Configure Environment

```bash
cp .env.example .env
# Edit .env if you want to change the PORT or DB_PATH
```

### Step 5 — Start the Server

```bash
npm start
```

You should see:
```
🌱 Seeding dummy data...
✅ Dummy data inserted successfully!

🚀 Online Food Order System running at http://localhost:3000
```

### Step 6 — Open in Browser

Visit: **http://localhost:3000**

---

## Running in Development Mode

The `dev` script is equivalent to `start` for this project:

```bash
npm run dev
```

For auto-restart on file changes, install `nodemon` globally:

```bash
npm install -g nodemon
nodemon server.js
```

---

## Resetting the Database

To start fresh with clean seed data:

```bash
# Delete the database file
del food_order.db        # Windows
rm food_order.db         # macOS/Linux

# Restart the server — it will re-create and re-seed automatically
npm start
```

---

## Verifying the API

Once the server is running, test the API:

```bash
# List restaurants
curl http://localhost:3000/api/restaurants

# Get menu for restaurant #1
curl http://localhost:3000/api/menu/1
```

---

## Stopping the Server

Press `Ctrl + C` in the terminal where the server is running.
