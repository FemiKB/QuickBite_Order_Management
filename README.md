# QuickBite Order Management

React project for a food ordering and order-tracking workflow.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- API Client: Axios
- Testing: Vitest, Supertest, React Testing Library
- Storage: File-backed JSON store for orders (`server/data/orders.json`)

## Core Features

- Browse menu items with image, description, and price
- Add items to cart and update quantity
- Checkout with customer details
- Create order through REST API
- Track order status by order ID
- View previous orders page
- Simulated status transitions:
  - `Order Received`
  - `Preparing`
  - `Out for Delivery`
  - `Delivered`

## Project Structure

```text
QuickBite_Order_Management/
  client/
    src/
      components/
        SideMenu.jsx
      context/
        CartContext.jsx
      pages/
        MenuPage.jsx
        CartPage.jsx
        CheckoutPage.jsx
        OrdersPage.jsx
        OrderStatusPage.jsx
      services/
        api.js
      test/
        CartContext.test.jsx
        setup.js
      App.jsx
      main.jsx
      styles.css
  server/
    data/
      menuData.js
      orderStore.js
      orders.json
    routes/
      menuRoutes.js
      orderRoutes.js
    tests/
      orderApi.test.js
    server.js
    index.js
```

## Local Setup

### Prerequisites

- Node.js 18+
- npm 9+

### 1) Run Backend

```bash
cd server
npm install
npm run dev
```

Backend URL: `http://localhost:5000`

### 2) Run Frontend

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Scripts

### Server

- `npm run dev` — run backend in watch mode
- `npm start` — run backend
- `npm test` — run backend tests

### Client

- `npm run dev` — run frontend
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm test` — run frontend tests

## API Endpoints

Base URL: `http://localhost:5000/api`

- `GET /menu` — fetch all menu items
- `POST /orders` — create order
- `GET /orders` — list all orders
- `GET /orders/:id` — get single order by ID
- `PUT /orders/:id` — update order items/customer
- `PATCH /orders/:id/status` — update status manually
- `DELETE /orders/:id` — delete order

### Example: Create Order

```json
{
  "customer": {
    "name": "John Doe",
    "address": "123 Main St",
    "phone": "08012345678"
  },
  "items": [
    { "id": 1, "quantity": 2 },
    { "id": 3, "quantity": 1 }
  ]
}
```

## Testing

### Backend

```bash
cd server
npm test
```

### Frontend

```bash
cd client
npm test
```

## Readability & Maintainability Notes

- Route handlers are separated by domain (`menuRoutes`, `orderRoutes`)
- Frontend is organized by responsibility (`pages`, `context`, `services`, `components`)
- Shared API client lives in one file (`client/src/services/api.js`)
- Tests cover API behavior and key client state logic
