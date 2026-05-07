# 📡 FoodHub — API Documentation

Base URL: `http://localhost:3000`

All responses are JSON. All request bodies must use `Content-Type: application/json`.

---

## 🔐 Users

### POST `/api/register`
Register a new user or update an existing one (upsert by email).

**Request Body:**
```json
{
  "name": "Akash Kumar",
  "email": "akash@example.com",
  "phone": "9876543210",
  "address": "123 Main Street"
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | ✅ | Full name of the user |
| `email` | string | ✅ | Email address (used as unique identifier) |
| `phone` | string | ❌ | Phone number |
| `address` | string | ❌ | Delivery address |

**Response `200 OK`:**
```json
{
  "success": true,
  "user": {
    "user_id": 1,
    "name": "Akash Kumar",
    "email": "akash@example.com",
    "phone": "9876543210",
    "address": "123 Main Street"
  }
}
```

**Error `400 Bad Request`:**
```json
{ "error": "Name and email are required" }
```

---

## 🏪 Restaurants

### GET `/api/restaurants`
Returns all restaurants sorted by rating (highest first).

**Response `200 OK`:**
```json
[
  {
    "restaurant_id": 5,
    "name": "South Bites",
    "location": "Jayanagar, Bangalore",
    "rating": 4.8
  },
  ...
]
```

---

## 🍽️ Menu

### GET `/api/menu/:restaurantId`
Returns all menu items for a specific restaurant.

**URL Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `restaurantId` | integer | ID of the restaurant |

**Response `200 OK`:**
```json
[
  {
    "item_id": 1,
    "restaurant_id": 1,
    "item_name": "Butter Chicken",
    "price": 280
  },
  ...
]
```

---

## 📦 Orders

### POST `/api/orders`
Place a new order. Creates an order, inserts order items, and records a payment.

**Request Body:**
```json
{
  "user_id": 1,
  "payment_method": "UPI",
  "items": [
    { "item_id": 1, "item_name": "Butter Chicken", "price": 280, "quantity": 2 },
    { "item_id": 4, "item_name": "Garlic Naan",    "price": 50,  "quantity": 3 }
  ]
}
```

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `user_id` | integer | ✅ | ID of the ordering user |
| `payment_method` | string | ❌ | `"Cash"` (default) or `"UPI"` |
| `items` | array | ✅ | At least one item required |
| `items[].item_id` | integer | ✅ | Menu item ID |
| `items[].price` | number | ✅ | Item price (used for total calculation) |
| `items[].quantity` | integer | ✅ | Quantity ordered |

**Response `200 OK`:**
```json
{
  "success": true,
  "order_id": 7,
  "total_amount": 710
}
```

**Error `400 Bad Request`:**
```json
{ "error": "user_id and items are required" }
```

---

### GET `/api/orders/:userId`
Returns order history for a user, including payment details.

**Response `200 OK`:**
```json
[
  {
    "order_id": 7,
    "user_id": 1,
    "order_date": "2026-05-07 10:30:00",
    "total_amount": 710,
    "status": "Pending",
    "payment_method": "UPI",
    "payment_status": "Completed"
  },
  ...
]
```

---

### PATCH `/api/orders/:orderId/status`
Update the status of an order.

**URL Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `orderId` | integer | ID of the order |

**Request Body:**
```json
{ "status": "Delivered" }
```

**Valid Statuses:** `Pending`, `Preparing`, `Out for Delivery`, `Delivered`, `Cancelled`

**Response `200 OK`:**
```json
{ "success": true }
```

---

## ⚠️ Error Handling

All error responses follow this format:
```json
{ "error": "Human-readable error message" }
```

| HTTP Status | Meaning |
|-------------|---------|
| `200` | Success |
| `400` | Bad request — missing or invalid input |
| `500` | Server error — unexpected failure |
