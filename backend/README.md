# Sagar Backend

Backend for Sagar Fashion E-commerce project.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up PostgreSQL database:
   - Create a database named `sagar`
   - Run the following SQL to create tables:

   ```sql
   CREATE TABLE users (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255) UNIQUE NOT NULL,
     password VARCHAR(255) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE TABLE products (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     price DECIMAL(10, 2) NOT NULL,
     category VARCHAR(255) NOT NULL,
     image VARCHAR(255),
     description TEXT,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE TABLE cart_items (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
     quantity INTEGER NOT NULL DEFAULT 1,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     UNIQUE (user_id, product_id)
   );

   CREATE TABLE orders (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     total DECIMAL(10, 2) NOT NULL,
     status VARCHAR(50) NOT NULL DEFAULT 'Pending',
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

   CREATE TABLE order_items (
     id SERIAL PRIMARY KEY,
     order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
     product_id INTEGER NOT NULL,
     quantity INTEGER NOT NULL,
     price DECIMAL(10, 2) NOT NULL,
     name VARCHAR(255) NOT NULL,
     category VARCHAR(255),
     image VARCHAR(255)
   );

   CREATE TABLE wishlist_items (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     UNIQUE (user_id, product_id)
   );
   ```

3. Update `.env` with your database credentials and JWT secret.

4. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login

### Products
- GET /api/products
- GET /api/products/:id

### Wishlist
- GET /api/wishlist
- POST /api/wishlist
- DELETE /api/wishlist/:productId
- DELETE /api/wishlist
- POST /api/products (Protected)

### Cart
- GET /api/cart (Protected)
- POST /api/cart (Protected)
- DELETE /api/cart/:productId (Protected)
- DELETE /api/cart (Protected)

### Orders
- GET /api/orders (Protected)
- POST /api/orders (Protected)

## Frontend Integration Examples

### Register User
```javascript
const register = async (userData) => {
  const response = await axios.post('http://localhost:5000/api/auth/register', userData);
  localStorage.setItem('token', response.data.token);
};
```

### Login User
```javascript
const login = async (userData) => {
  const response = await axios.post('http://localhost:5000/api/auth/login', userData);
  localStorage.setItem('token', response.data.token);
};
```

### Fetch Products
```javascript
useEffect(() => {
  const fetchProducts = async () => {
    const response = await axios.get('http://localhost:5000/api/products');
    setProducts(response.data);
  };
  fetchProducts();
}, []);
```

### Protected API Call
```javascript
const config = {
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
};
const response = await axios.post('http://localhost:5000/api/products', productData, config);
```