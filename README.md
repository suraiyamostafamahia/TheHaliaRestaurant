# ☕ Coffee Shop Website

A modern, responsive coffee shop website built with React, Tailwind CSS, Node.js, and MySQL.

## Features

✅ **Modern Layout** - Clean and professional design for a coffee shop  
✅ **Responsive Design** - Adapts to all devices and screen sizes  
✅ **Navigation Bar** - Fixed, easy-to-navigate header menu  
✅ **Hero Section** - Engaging background image with text overlay  
✅ **About Section** - Info about the coffee shop with images and text  
✅ **Menu Section** - Organized grid display of coffee products  
✅ **Testimonials Section** - Interactive card slider for customer reviews  
✅ **Gallery Section** - Beautiful image gallery  
✅ **Contact Form** - Functional form for user inquiries  
✅ **Footer** - Social media links and additional navigation  
✅ **Clean Code** - Well-structured and commented code

## Tech Stack

### Frontend
- React 18
- Tailwind CSS 3
- Axios (for API calls)
- React Icons

### Backend
- Node.js
- Express.js
- MySQL2
- CORS
- Body Parser

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MySQL (v5.7 or higher)

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd coffeeshop
```

### 2. Install dependencies

Install all dependencies (root, frontend, and backend):
```bash
npm run install-all
```

Or install them separately:
```bash
# Root dependencies
npm install

# Frontend dependencies
cd frontend
npm install

# Backend dependencies
cd ../backend
npm install
```

### 3. Set up MySQL Database

1. Create a MySQL database:
```sql
CREATE DATABASE coffeeshop;
```

2. Configure database connection:
   - Copy `backend/env.example` to `backend/.env`
   - Update the database credentials in `backend/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=coffeeshop
JWT_SECRET=your_super_secret_key
```

### 4. Run the application

#### Option 1: Run both frontend and backend together
```bash
npm run dev
```

#### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
-Admin :  http://localhost:5000/admin
## Database Schema

The application automatically creates the following tables:

### `menu`
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `name` (VARCHAR(255))
- `description` (TEXT)
- `price` (DECIMAL(10, 2))
- `category` (VARCHAR(50))
- `image` (VARCHAR(500))
- `created_at` (TIMESTAMP)

### `testimonials`
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `name` (VARCHAR(255))
- `rating` (INT)
- `comment` (TEXT)
- `image` (VARCHAR(500))
- `created_at` (TIMESTAMP)

### `contact_messages`
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `name` (VARCHAR(255))
- `email` (VARCHAR(255))
- `message` (TEXT)
- `created_at` (TIMESTAMP)

### `users`
- `id`, `name`, `email`, `password`, `phone`, `address`, `created_at`

### `cart`
- `id`, `user_id`, `menu_id`, `quantity`

### `orders`
- `id`, `user_id`, `total_amount`, `status`, `shipping_address`, `phone`

### `order_items`
- `id`, `order_id`, `menu_id`, `quantity`, `price`

## API Endpoints

- `GET /api/menu` - Get all menu items
- `GET /api/testimonials` - Get all testimonials
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

## Project Structure

```
coffeeshop/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Menu.js
│   │   │   ├── Testimonials.js
│   │   │   ├── Gallery.js
│   │   │   ├── Contact.js
│   │   │   └── Footer.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── tailwind.config.js
├── backend/
│   ├── server.js
│   ├── package.json
│   └── env.example
├── package.json
└── README.md
```

## Customization

### Colors
Edit `frontend/tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  coffee: {
    light: '#D4A574',
    DEFAULT: '#8B4513',
    dark: '#654321',
  }
}
```

### Content
- Update text content in each component file
- Replace images with your own (update URLs in component files)
- Modify menu items, testimonials, and other data

## Troubleshooting

### Database Connection Issues
- Ensure MySQL service is running
- Verify credentials in `backend/.env`
- Confirm the `coffeeshop` database exists

### Port Already in Use
- Change the port in `backend/.env` (PORT=5000)
- Or kill the process using the port

### CORS Errors
- Ensure backend is running before frontend
- Check that backend CORS is configured correctly

## Contributing

This is a beginner-friendly project. Feel free to:
- Add new features
- Improve styling
- Fix bugs
- Enhance functionality

## License

This project is open source and available for educational purposes.

## Support

For questions or issues, please open an issue on the repository.

---

**Enjoy your coffee! ☕**

