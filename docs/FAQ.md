# ❓ FoodHub — Frequently Asked Questions

---

**Q: Do I need to install a separate database (MySQL, PostgreSQL, etc.)?**

No! FoodHub uses `sql.js` — SQLite compiled to WebAssembly. The database is a single `.db` file that's automatically created in the project folder. No external database server required.

---

**Q: Where is the data stored?**

In `food_order.db` in the project root. The server reads it into memory on startup and writes back to disk after every mutation.

---

**Q: What happens if I delete `food_order.db`?**

The server will create a fresh database and re-seed it with 5 restaurants, 25 menu items, and a sample user on next startup.

---

**Q: Can I run this on a live server / deploy it?**

Yes, with some caveats:
- Use a reverse proxy (Nginx/Caddy) to add HTTPS
- Add proper authentication (JWT, sessions) for production use
- Consider swapping `sql.js` for `better-sqlite3` or a proper DB server for persistent multi-user production deployments

---

**Q: Why does my cart reset when I refresh the page?**

The cart is stored in JavaScript memory (not `localStorage` or a server session). This is by design for the DBMS mini project scope. Placed orders are permanently stored in the database.

---

**Q: Can multiple users use the app simultaneously?**

Since `sql.js` loads the entire database into memory per Node.js process, concurrent writes from multiple users in a high-traffic scenario can cause race conditions. This is expected for a single-process demo app. For production multi-user support, use `better-sqlite3` with proper locking.

---

**Q: How do I add more restaurants or menu items?**

Edit the seed data in `server.js` (around line 95–135) and reset the database:
```bash
del food_order.db
npm start
```

---

**Q: What is this project built for?**

This is a **DBMS Mini Project** (Database Management Systems course project). It demonstrates a normalized relational schema, foreign key constraints, REST API design, and a complete full-stack web application — all in a single, zero-external-dependency setup.

---

**Q: Can I use this project as a template for my own project?**

Absolutely! It's MIT licensed. Star the repo and give credit if you find it useful. 🙏
