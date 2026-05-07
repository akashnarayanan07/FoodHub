# 🤝 Contributing to FoodHub

Thank you for your interest in contributing to **FoodHub**! We love open-source contributions, from fixing typos to adding new features.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Commit Message Convention](#commit-message-convention)

---

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it before contributing.

---

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating a bug report, please check if one already exists in [Issues](https://github.com/YOUR_USERNAME/foodhub/issues).

When reporting a bug, include:
- **Clear title** describing the issue
- **Steps to reproduce** the behavior
- **Expected behavior** vs what actually happened
- **Screenshots** if applicable
- **Environment details** (OS, Node.js version, browser)

Use the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md).

### 💡 Suggesting Features

We welcome feature suggestions! Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md) and describe:
- The problem you're trying to solve
- Your proposed solution
- Why it would benefit other users

### 🔧 Code Contributions

Look for issues labeled:
- `good first issue` — great for beginners
- `help wanted` — issues we'd love community help on
- `enhancement` — new features being considered

---

## Development Setup

```bash
# 1. Fork the repository on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/foodhub.git
cd foodhub

# 3. Add upstream remote
git remote add upstream https://github.com/ORIGINAL_USERNAME/foodhub.git

# 4. Install dependencies
npm install

# 5. Start development server
npm start

# 6. Visit http://localhost:3000 and test your changes
```

---

## Pull Request Process

1. **Create a branch** from `main` with a descriptive name:
   ```bash
   git checkout -b feature/add-search-filter
   # or
   git checkout -b fix/cart-quantity-bug
   ```

2. **Make your changes** — keep commits focused and atomic

3. **Test thoroughly** — make sure nothing is broken

4. **Push your branch**:
   ```bash
   git push origin feature/add-search-filter
   ```

5. **Open a Pull Request** on GitHub:
   - Fill in the PR template completely
   - Link any related issues with `Closes #123`
   - Add screenshots for UI changes

6. **Respond to feedback** — maintainers may request changes

7. **Merge** — once approved, your PR will be merged 🎉

---

## Style Guide

### JavaScript
- Use `const` and `let` (never `var`)
- Use `async/await` for async operations
- Add comments for non-obvious logic
- Keep functions small and focused

### HTML/CSS
- Use semantic HTML5 elements
- Follow the existing CSS variable naming convention
- Keep styles in existing CSS sections (don't add inline styles unnecessarily)

### API Routes
- Follow RESTful conventions
- Always return JSON responses
- Include proper HTTP status codes
- Validate input before processing

---

## Commit Message Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>: <short description>

[optional body]

[optional footer]
```

**Types:**
| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Formatting, missing semicolons, etc. |
| `refactor` | Code restructuring |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks |

**Examples:**
```
feat: add search filter for restaurants
fix: cart badge not updating on item removal
docs: add API endpoint for order status update
```

---

## ❓ Questions?

Feel free to open a [Discussion](https://github.com/YOUR_USERNAME/foodhub/discussions) or reach out via email.

Thank you for making FoodHub better! 🙏
