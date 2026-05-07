# 🔧 FoodHub — Troubleshooting Guide

---

## ❌ `Error: Cannot find module 'express'`

**Cause:** Dependencies not installed.

**Fix:**
```bash
npm install
```

---

## ❌ `EADDRINUSE: address already in use :::3000`

**Cause:** Port 3000 is already occupied by another process.

**Fix (Windows):**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

**Fix (macOS/Linux):**
```bash
lsof -i :3000
kill -9 <PID>
```

Or change the port in `.env`:
```
PORT=3001
```

---

## ❌ `Failed to initialize database`

**Cause:** File system permission issue or corrupted DB file.

**Fix:** Delete the database and let it regenerate:
```bash
del food_order.db    # Windows
rm food_order.db     # macOS/Linux
npm start
```

---

## ❌ `❌ Server error. Is the server running?` (in browser)

**Cause:** The Node.js server is not running when you open `index.html` directly.

**Fix:** Always access the app through the server URL, **not** by opening `index.html` directly.

✅ Correct: `http://localhost:3000`  
❌ Wrong: `file:///C:/path/to/public/index.html`

---

## ❌ `Cannot GET /` (blank page or 404)

**Cause:** The `public/` folder or `index.html` is missing.

**Fix:** Ensure `public/index.html` exists. The server serves static files from the `public/` directory.

---

## ❌ Restaurants not loading / API returning empty array

**Cause:** Database wasn't seeded (only happens if the DB file existed but was empty).

**Fix:** Delete `food_order.db` and restart:
```bash
del food_order.db
npm start
```

---

## ❌ `node` command not found

**Cause:** Node.js is not installed or not on your PATH.

**Fix:** Download from [nodejs.org](https://nodejs.org/) and restart your terminal after installation.

---

## ⚠️ Page loads but styles look broken

**Cause:** Google Fonts CDN may be blocked (e.g., in some corporate networks / China).

**Fix:** The app will fall back to system sans-serif fonts — functionality is unaffected.

---

## 🆘 Still stuck?

Open an issue at: https://github.com/YOUR_USERNAME/foodhub/issues

Include:
- Your OS and Node.js version
- The exact error message
- What you were doing when it happened
