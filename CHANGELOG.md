# 📋 Changelog

All notable changes to FoodHub will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] — 2026-05-07

### 🎉 Initial Release

#### Added
- User registration and login system (email-based upsert)
- Restaurant listing sorted by rating
- Per-restaurant menu browsing
- Shopping cart with quantity adjustment controls
- Order placement with total amount calculation
- Payment method selection (Cash on Delivery / UPI)
- Order history with status display
- Normalized 6-table SQLite schema (Users, Restaurants, Menu, Orders, Order_Items, Payments)
- Auto-seeding with 5 restaurants and 25 menu items on first launch
- Persistent SQLite database storage via `sql.js`
- Responsive dark glassmorphism UI with CSS animations
- Toast notification system
- Cart badge with item count

---

## [Unreleased]

### Planned
- JWT-based authentication
- Search and filter for restaurants
- Restaurant and food images
- Real-time order tracking via WebSockets
- User reviews and ratings
- Admin dashboard
- Docker support
- Unit and integration tests
