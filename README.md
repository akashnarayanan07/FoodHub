<div align="center">

# 🍔 FoodHub

### *A Full-Stack Online Food Ordering System — Built with Node.js & SQLite*

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-sql.js-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://sql-js.github.io/sql.js/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)

**FoodHub** is a mini DBMS project demonstrating a complete, production-style food ordering platform — featuring user registration, restaurant browsing, menu navigation, cart management, order placement, payment simulation, and order history — all backed by a **normalized relational SQLite database**.

[🚀 Getting Started](#-quick-start) · [📖 API Docs](#-api-reference) · [🗄️ Database Schema](#️-database-schema) · [🤝 Contribute](CONTRIBUTING.md) · [📋 Changelog](CHANGELOG.md)

---

![FoodHub Banner](https://via.placeholder.com/900x300/0f0f17/e94560?text=🍔+FoodHub+%E2%80%94+Online+Food+Ordering+System)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **User Auth** | Register / Login by email with profile upsert |
| 🏪 **Restaurants** | Browse restaurants sorted by rating |
| 🍽️ **Menus** | Per-restaurant menu with item prices |
| 🛒 **Cart** | Add, remove, and adjust item quantities |
| 💳 **Payments** | Cash on Delivery and UPI payment simulation |
| 📦 **Order History** | View all past orders with status tracking |
| 🗄️ **SQLite Backend** | Fully normalized 6-table relational schema |
| 🌱 **Auto Seed** | Pre-loaded with 5 restaurants & 25 menu items |
| 📱 **Responsive UI** | Dark glassmorphism design, mobile-friendly |
| ⚡ **Zero Config** | No external database needed — runs out of the box |

---

## 🖼️ Screenshots

> *To add screenshots: run the app, take screenshots, save them in `docs/screenshots/`, and update the paths below.*

| Login Screen | Restaurant List | Menu & Cart |
|:---:|:---:|:---:|
| ![Login](docs/screenshots/login.png) | ![Restaurants](docs/screenshots/restaurants.png) | ![Menu](docs/screenshots/menu.png) |

| Cart & Payment | Order Confirmation | Order History |
|:---:|:---:|:---:|
| ![Cart](docs/screenshots/cart.png) | ![Confirmation](docs/screenshots/confirmation.png) | ![Orders](docs/screenshots/orders.png) |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js 18+ |
| **Web Framework** | Express.js 4.x |
| **Database** | SQLite via [sql.js](https://sql-js.github.io/sql.js/) (in-memory + file persistence) |
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6+) |
| **Fonts** | Google Fonts — Inter |
| **Design** | Glassmorphism dark theme with CSS animations |

---

## 📁 Project Structure

```
foodhub/
├── 📄 server.js              # Express server + all API routes + DB initialization
├── 📄 package.json           # Node.js project metadata & dependencies
├── 📄 package-lock.json      # Locked dependency versions
├── 🗄️ food_order.db          # SQLite database file (auto-created on first run)
├── 📁 public/
│   └── 📄 index.html         # Complete single-page frontend app
├── 📁 docs/
│   ├── 📄 API.md             # Full REST API documentation
│   ├── 📄 SCHEMA.md          # Database schema & ER diagram
│   ├── 📄 SETUP.md           # Detailed setup guide
│   ├── 📄 TROUBLESHOOTING.md # Common issues & fixes
│   ├── 📄 FAQ.md             # Frequently asked questions
│   └── 📁 screenshots/       # App screenshots
├── 📁 .github/
│   ├── 📁 ISSUE_TEMPLATE/    # Bug report & feature request templates
│   └── 📄 PULL_REQUEST_TEMPLATE.md
├── 📄 .gitignore             # Git ignore rules
├── 📄 .env.example           # Environment variable template
├── 📄 LICENSE                # MIT License
├── 📄 CONTRIBUTING.md        # Contribution guidelines
├── 📄 CODE_OF_CONDUCT.md     # Community standards
├── 📄 SECURITY.md            # Security policy
└── 📄 CHANGELOG.md           # Version history
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18 or higher → [Download](https://nodejs.org/)
- **npm** v8 or higher (comes with Node.js)
- A terminal / command prompt

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/foodhub.git
cd foodhub

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

**That's it!** 🎉 Open your browser and visit:

```
http://localhost:3000
```

The database is automatically created and seeded with sample restaurants and menu items on the first run.

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Port the server listens on |
| `DB_PATH` | `./food_order.db` | Path to the SQLite database file |
| `NODE_ENV` | `development` | Environment mode |

> **Note:** The app works perfectly with all defaults — no environment variables are required to run.

---

## 🗄️ Database Schema

FoodHub uses a **normalized, 6-table relational schema** with foreign key constraints:

```
Users ──────────────────────────┐
  user_id (PK)                  │
  name, email (UNIQUE)          │
  phone, address                │
                                ▼
                           Orders
                             order_id (PK)
                             user_id (FK → Users)
                             order_date, total_amount, status
                                │
                    ┌───────────┤
                    ▼           ▼
             Order_Items    Payments
               order_item_id  payment_id (PK)
               order_id (FK)  order_id (FK → Orders)
               item_id (FK)   payment_method
               quantity       payment_status
                    │
                    ▼
                  Menu
                    item_id (PK)
                    restaurant_id (FK → Restaurants)
                    item_name, price
                    │
                    ▼
              Restaurants
                restaurant_id (PK)
                name, location, rating
```

See [📄 docs/SCHEMA.md](docs/SCHEMA.md) for the full schema with SQL DDL statements.

---

## 📡 API Reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/register` | Register or login a user |
| `GET` | `/api/restaurants` | List all restaurants (sorted by rating) |
| `GET` | `/api/menu/:restaurantId` | Get menu items for a restaurant |
| `POST` | `/api/orders` | Place a new order |
| `GET` | `/api/orders/:userId` | Get order history for a user |
| `PATCH` | `/api/orders/:orderId/status` | Update order status |

### Example: Place an Order

```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "payment_method": "UPI",
    "items": [
      { "item_id": 1, "item_name": "Butter Chicken", "price": 280, "quantity": 2 },
      { "item_id": 4, "item_name": "Garlic Naan", "price": 50, "quantity": 3 }
    ]
  }'
```

See [📄 docs/API.md](docs/API.md) for the full API documentation with request/response schemas.

---

## 🎯 Usage Guide

1. **Login / Register** — Enter your name, email, phone, and delivery address
2. **Browse Restaurants** — View all restaurants sorted by star rating
3. **Explore Menus** — Click any restaurant to see its full menu
4. **Add to Cart** — Hit `+ Add` on any item; adjust quantities in the cart
5. **Choose Payment** — Select Cash on Delivery or UPI
6. **Place Order** — Confirm and get a real-time order confirmation
7. **Track Orders** — View order history with status in the Orders tab

---

## 🗺️ Roadmap

- [x] User registration & login
- [x] Restaurant & menu browsing
- [x] Cart management with quantity controls
- [x] Order placement with payment selection
- [x] Order history view
- [ ] 🔐 JWT-based authentication
- [ ] 🔍 Search & filter restaurants
- [ ] 📸 Restaurant & food item images
- [ ] 🛵 Real-time order tracking with WebSockets
- [ ] ⭐ User reviews & ratings
- [ ] 🔔 Push notifications
- [ ] 🐳 Docker containerization
- [ ] 🧪 Unit & integration tests
- [ ] 📊 Admin dashboard

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
# Open a Pull Request 🎉
```

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Akash Kumar**

[![GitHub](https://img.shields.io/badge/GitHub-@YOUR__USERNAME-181717?style=flat&logo=github)](https://github.com/YOUR_USERNAME)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&logo=linkedin)](https://linkedin.com/in/YOUR_PROFILE)

---

## 🙏 Credits

- [Express.js](https://expressjs.com/) — Web framework
- [sql.js](https://sql-js.github.io/sql.js/) — SQLite compiled to WebAssembly
- [Google Fonts](https://fonts.google.com/) — Inter typeface
- DBMS Mini Project — VTU / College Curriculum

---

<div align="center">

⭐ **Star this repo if you found it helpful!** ⭐

*Made with ❤️ and lots of ☕*

</div>
