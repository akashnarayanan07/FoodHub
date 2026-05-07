# 🔒 Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅ Yes    |

## Reporting a Vulnerability

If you discover a security vulnerability in FoodHub, please **do NOT open a public GitHub issue**.

Instead, report it privately by emailing: **your-email@example.com**

Please include:
- A description of the vulnerability
- Steps to reproduce the issue
- Potential impact assessment
- Any suggested fixes (optional)

You can expect a response within **48 hours**. We take all security reports seriously and will work with you to resolve confirmed issues promptly.

## Security Considerations

FoodHub is a **DBMS mini project / educational demo**. Notable points:

- 🚫 **No real authentication** — the login system uses email-based upsert; it is NOT production-secure
- 🚫 **No HTTPS** — run behind a reverse proxy (e.g., Nginx) in any real deployment
- ✅ **Parameterized queries** — all SQL queries use `?` placeholders to prevent SQL injection
- ✅ **Foreign key enforcement** — `PRAGMA foreign_keys = ON` is set on startup

> ⚠️ **Do not deploy this app in production without implementing proper authentication and HTTPS.**
