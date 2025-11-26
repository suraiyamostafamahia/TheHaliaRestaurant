# New Features Added: Shopping Cart & Login System

## ✅ Features Implemented

### 1. **User Authentication System**
   - **Registration**: Users can create accounts with name, email, password, and optional phone
   - **Login**: Secure login with JWT token authentication
   - **Logout**: Users can log out from their account
   - **Protected Routes**: API endpoints protected with JWT authentication
   - **Password Security**: Passwords are hashed using bcrypt

### 2. **Shopping Cart System**
   - **Add to Cart**: Users can add menu items to their cart
   - **View Cart**: Shopping cart modal showing all items
   - **Update Quantity**: Increase/decrease item quantities
   - **Remove Items**: Remove items from cart
   - **Cart Counter**: Badge showing total items in cart
   - **Total Calculation**: Automatic price calculation

### 3. **Order System**
   - **Checkout Process**: Complete checkout with shipping information
   - **Order Creation**: Orders are saved to database
   - **Order History**: Users can view their past orders
   - **Order Details**: View detailed information about each order

## 📁 New Files Created

### Backend
- Updated `backend/server.js` with:
  - User authentication endpoints
  - Cart management endpoints
  - Order processing endpoints
  - Database tables for users, cart, orders, and order_items

### Frontend Components
- `frontend/src/context/AuthContext.js` - Authentication state management
- `frontend/src/context/CartContext.js` - Shopping cart state management
- `frontend/src/components/Login.js` - Login modal component
- `frontend/src/components/Register.js` - Registration modal component
- `frontend/src/components/ShoppingCart.js` - Shopping cart modal
- `frontend/src/components/Checkout.js` - Checkout process component

### Updated Files
- `frontend/src/App.js` - Added AuthProvider and CartProvider
- `frontend/src/components/Navigation.js` - Added cart icon, login/logout buttons
- `frontend/src/components/Menu.js` - Added "Add to Cart" buttons
- `backend/package.json` - Added jsonwebtoken and bcryptjs dependencies

## 🗄️ Database Tables

The following tables are automatically created when the backend starts:

1. **users** - Stores user account information
2. **cart** - Stores items in user's shopping cart
3. **orders** - Stores order information
4. **order_items** - Stores individual items in each order

## 🚀 How to Use

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Start the Backend
```bash
npm run dev
```

### 3. Start the Frontend
```bash
cd frontend
npm start
```

### 4. User Registration
- Click "Login" button in navigation
- Click "Register here" link
- Fill in the registration form
- Account will be created and you'll be automatically logged in

### 5. Adding Items to Cart
- Browse the menu
- Click "Add to Cart" button on any menu item
- Cart icon in navigation will show item count
- Click cart icon to view cart

### 6. Placing an Order
- Open shopping cart
- Review items and quantities
- Click "Proceed to Checkout"
- Enter shipping address and phone
- Click "Place Order"
- Order will be saved and cart will be cleared

## 🔐 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `GET /api/user` - Get current user (protected)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:id` - Update cart item quantity (protected)
- `DELETE /api/cart/:id` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order details (protected)

## 🎨 User Interface Features

- **Cart Badge**: Shows total number of items in cart
- **Login Modal**: Beautiful modal for user authentication
- **Cart Modal**: Side panel showing cart items with quantity controls
- **Checkout Modal**: Complete checkout process with order summary
- **Success Messages**: Visual feedback for actions
- **Responsive Design**: Works on all screen sizes

## 🔒 Security Features

- Passwords are hashed using bcrypt
- JWT tokens for secure authentication
- Protected API routes require valid tokens
- User data is isolated (users can only see their own cart/orders)

## 📝 Notes

- Users must be logged in to add items to cart
- Cart persists in database (not just localStorage)
- Orders are saved with full details
- Cart is automatically cleared after successful order
- All API calls include authentication headers when user is logged in

## 🐛 Troubleshooting

If you encounter issues:

1. **Backend not connecting**: Make sure MySQL is running and database is created
2. **Authentication errors**: Check that JWT_SECRET is set in backend/.env
3. **Cart not updating**: Verify user is logged in and backend is running
4. **CORS errors**: Ensure backend CORS is configured correctly

## 🎯 Next Steps (Optional Enhancements)

- Add order status tracking
- Email notifications for orders
- Payment integration
- Order cancellation
- Product reviews and ratings
- Wishlist functionality
- Admin dashboard for order management

