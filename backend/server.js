const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'coffeeshop',
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL database');
  initializeDatabase();
});

// Initialize Database Tables
function initializeDatabase() {
  // Menu
  db.query(
    `CREATE TABLE IF NOT EXISTS menu (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      category VARCHAR(50),
      image VARCHAR(500),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) console.error('Error creating menu table:', err);
      else insertSampleMenuItems();
    }
  );

  // Testimonials
  db.query(
    `CREATE TABLE IF NOT EXISTS testimonials (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      rating INT NOT NULL,
      comment TEXT NOT NULL,
      image VARCHAR(500),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) console.error('Error creating testimonials table:', err);
      else insertSampleTestimonials();
    }
  );

  // Contact messages
  db.query(
    `CREATE TABLE IF NOT EXISTS contact_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) console.error('Error creating contact_messages table:', err);
    }
  );

  // Users
  db.query(
    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      phone VARCHAR(20),
      address TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) console.error('Error creating users table:', err);
    }
  );

  // Cart
  db.query(
    `CREATE TABLE IF NOT EXISTS cart (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      menu_id INT NOT NULL,
      quantity INT NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (menu_id) REFERENCES menu(id) ON DELETE CASCADE,
      UNIQUE KEY unique_cart_item (user_id, menu_id)
    )`,
    (err) => {
      if (err) console.error('Error creating cart table:', err);
    }
  );

  // Orders
  db.query(
    `CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      total_amount DECIMAL(10,2) NOT NULL,
      status VARCHAR(50) DEFAULT 'pending',
      shipping_address TEXT,
      phone VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )`,
    (err) => {
      if (err) console.error('Error creating orders table:', err);
    }
  );

  // Order items
  db.query(
    `CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      menu_id INT NOT NULL,
      quantity INT NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY (menu_id) REFERENCES menu(id)
    )`,
    (err) => {
      if (err) console.error('Error creating order_items table:', err);
    }
  );
}

function insertSampleMenuItems() {
  db.query('SELECT COUNT(*) AS count FROM menu', (err, results) => {
    if (err) return;
    if (results[0].count === 0) {
      const menuItems = [
        ['Espresso', 'Strong and bold Italian coffee', 3.5, 'Hot', 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500'],
        ['Cappuccino', 'Espresso with steamed milk and foam', 4.5, 'Hot', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500'],
        ['Latte', 'Smooth espresso with steamed milk', 4.75, 'Hot', 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500'],
        ['Americano', 'Espresso with hot water', 3.75, 'Hot', 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500'],
        ['Iced Coffee', 'Chilled coffee with ice', 4.25, 'Cold', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'],
        ['Mocha', 'Espresso with chocolate and steamed milk', 5.0, 'Hot', 'https://images.unsplash.com/photo-1571927614531-47e01c0a0a4a?w=500'],
      ];
      db.query('INSERT INTO menu (name, description, price, category, image) VALUES ?', [menuItems], (error) => {
        if (error) console.error('Error inserting menu items:', error);
        else console.log('Sample menu items inserted');
      });
    }
  });
}

function insertSampleTestimonials() {
  db.query('SELECT COUNT(*) AS count FROM testimonials', (err, results) => {
    if (err) return;
    if (results[0].count === 0) {
      const testimonials = [
        ["Sarah Johnson", 5, "The best coffee I've ever had! The atmosphere is cozy and the staff is friendly.", 'https://i.pravatar.cc/150?img=1'],
        ['Michael Chen', 5, 'Amazing coffee and excellent service. I come here every morning before work.', 'https://i.pravatar.cc/150?img=12'],
        ['Emily Davis', 5, 'Love the variety of coffee options. The cappuccino is absolutely perfect!', 'https://i.pravatar.cc/150?img=47'],
        ['David Wilson', 5, 'Great place to work and enjoy quality coffee. Highly recommended!', 'https://i.pravatar.cc/150?img=33'],
      ];
      db.query('INSERT INTO testimonials (name, rating, comment, image) VALUES ?', [testimonials], (error) => {
        if (error) console.error('Error inserting testimonials:', error);
        else console.log('Sample testimonials inserted');
      });
    }
  });
}

// Utility
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Menu Routes
app.get('/api/menu', (req, res) => {
  db.query('SELECT * FROM menu ORDER BY id', (err, results) => {
    if (err) {
      console.error('Error fetching menu:', err);
      return res.status(500).json({ error: 'Error fetching menu items' });
    }
    res.json(results);
  });
});

// Testimonials
app.get('/api/testimonials', (req, res) => {
  db.query('SELECT * FROM testimonials ORDER BY id', (err, results) => {
    if (err) {
      console.error('Error fetching testimonials:', err);
      return res.status(500).json({ error: 'Error fetching testimonials' });
    }
    res.json(results);
  });
});

// Contact
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.query(
    'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
    (err) => {
      if (err) {
        console.error('Error inserting contact message:', err);
        return res.status(500).json({ error: 'Error submitting message' });
      }
      res.json({ success: true, message: 'Message submitted successfully' });
    }
  );
});

// Auth routes
app.post('/api/register', async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  try {
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('Error checking user:', err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (results.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      db.query(
        'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, phone || null],
        (insertErr, insertResults) => {
          if (insertErr) {
            console.error('Error creating user:', insertErr);
            return res.status(500).json({ error: 'Error creating user' });
          }

          const token = jwt.sign({ id: insertResults.insertId, email }, JWT_SECRET, {
            expiresIn: '7d',
          });

          res.json({
            success: true,
            token,
            user: { id: insertResults.insertId, name, email, phone },
          });
        }
      );
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.query('SELECT * FROM users WHERE email = ?', [email], async (err, results) => {
    if (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = results[0];
    try {
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: '7d',
      });

      res.json({
        success: true,
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  });
});

app.get('/api/user', authenticateToken, (req, res) => {
  db.query(
    'SELECT id, name, email, phone, address FROM users WHERE id = ?',
    [req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error fetching user:', err);
        return res.status(500).json({ error: 'Database error' });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(results[0]);
    }
  );
});

// Cart routes
app.get('/api/cart', authenticateToken, (req, res) => {
  db.query(
    `SELECT c.*, m.name, m.description, m.price, m.image, m.category
     FROM cart c
     JOIN menu m ON c.menu_id = m.id
     WHERE c.user_id = ?`,
    [req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error fetching cart:', err);
        return res.status(500).json({ error: 'Error fetching cart' });
      }
      res.json(results);
    }
  );
});

app.post('/api/cart', authenticateToken, (req, res) => {
  const { menu_id, quantity } = req.body;

  if (!menu_id || !quantity) {
    return res.status(400).json({ error: 'Menu ID and quantity are required' });
  }

  db.query(
    'SELECT * FROM cart WHERE user_id = ? AND menu_id = ?',
    [req.user.id, menu_id],
    (err, results) => {
      if (err) {
        console.error('Error checking cart:', err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (results.length > 0) {
        const newQuantity = results[0].quantity + quantity;
        db.query(
          'UPDATE cart SET quantity = ? WHERE user_id = ? AND menu_id = ?',
          [newQuantity, req.user.id, menu_id],
          (updateErr) => {
            if (updateErr) {
              console.error('Error updating cart:', updateErr);
              return res.status(500).json({ error: 'Error updating cart' });
            }
            res.json({ success: true, message: 'Cart updated' });
          }
        );
      } else {
        db.query(
          'INSERT INTO cart (user_id, menu_id, quantity) VALUES (?, ?, ?)',
          [req.user.id, menu_id, quantity],
          (insertErr) => {
            if (insertErr) {
              console.error('Error adding to cart:', insertErr);
              return res.status(500).json({ error: 'Error adding to cart' });
            }
            res.json({ success: true, message: 'Item added to cart' });
          }
        );
      }
    }
  );
});

app.put('/api/cart/:id', authenticateToken, (req, res) => {
  const { quantity } = req.body;
  const cartId = req.params.id;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Valid quantity is required' });
  }

  db.query(
    'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
    [quantity, cartId, req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error updating cart:', err);
        return res.status(500).json({ error: 'Error updating cart' });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Cart item not found' });
      }
      res.json({ success: true, message: 'Cart updated' });
    }
  );
});

app.delete('/api/cart/:id', authenticateToken, (req, res) => {
  const cartId = req.params.id;

  db.query(
    'DELETE FROM cart WHERE id = ? AND user_id = ?',
    [cartId, req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error removing from cart:', err);
        return res.status(500).json({ error: 'Error removing from cart' });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Cart item not found' });
      }
      res.json({ success: true, message: 'Item removed from cart' });
    }
  );
});

app.delete('/api/cart', authenticateToken, (req, res) => {
  db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id], (err) => {
    if (err) {
      console.error('Error clearing cart:', err);
      return res.status(500).json({ error: 'Error clearing cart' });
    }
    res.json({ success: true, message: 'Cart cleared' });
  });
});

// Orders
app.post('/api/orders', authenticateToken, (req, res) => {
  const { shipping_address, phone } = req.body;

  db.query(
    `SELECT c.*, m.price 
     FROM cart c 
     JOIN menu m ON c.menu_id = m.id 
     WHERE c.user_id = ?`,
    [req.user.id],
    (err, cartItems) => {
      if (err) {
        console.error('Error fetching cart:', err);
        return res.status(500).json({ error: 'Error fetching cart' });
      }

      if (cartItems.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
      }

      const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      db.query(
        'INSERT INTO orders (user_id, total_amount, shipping_address, phone) VALUES (?, ?, ?, ?)',
        [req.user.id, totalAmount, shipping_address || null, phone || null],
        (orderErr, orderResult) => {
          if (orderErr) {
            console.error('Error creating order:', orderErr);
            return res.status(500).json({ error: 'Error creating order' });
          }

          const orderId = orderResult.insertId;
          const orderItems = cartItems.map((item) => [orderId, item.menu_id, item.quantity, item.price]);

          db.query(
            'INSERT INTO order_items (order_id, menu_id, quantity, price) VALUES ?',
            [orderItems],
            (itemsErr) => {
              if (itemsErr) {
                console.error('Error creating order items:', itemsErr);
                return res.status(500).json({ error: 'Error creating order items' });
              }

              db.query('DELETE FROM cart WHERE user_id = ?', [req.user.id], (clearErr) => {
                if (clearErr) {
                  console.error('Error clearing cart:', clearErr);
                }

                res.json({
                  success: true,
                  message: 'Order created successfully',
                  orderId,
                  totalAmount,
                });
              });
            }
          );
        }
      );
    }
  );
});

app.get('/api/orders', authenticateToken, (req, res) => {
  db.query(
    `SELECT o.*, 
      GROUP_CONCAT(CONCAT(m.name, ' (x', oi.quantity, ')') SEPARATOR ', ') as items
     FROM orders o
     LEFT JOIN order_items oi ON o.id = oi.order_id
     LEFT JOIN menu m ON oi.menu_id = m.id
     WHERE o.user_id = ?
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    [req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error fetching orders:', err);
        return res.status(500).json({ error: 'Error fetching orders' });
      }
      res.json(results);
    }
  );
});

app.get('/api/orders/:id', authenticateToken, (req, res) => {
  const orderId = req.params.id;

  db.query(
    `SELECT o.*, oi.*, m.name, m.image
     FROM orders o
     JOIN order_items oi ON o.id = oi.order_id
     JOIN menu m ON oi.menu_id = m.id
     WHERE o.id = ? AND o.user_id = ?`,
    [orderId, req.user.id],
    (err, results) => {
      if (err) {
        console.error('Error fetching order:', err);
        return res.status(500).json({ error: 'Error fetching order' });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(results);
    }
  );
});

// Root route - show info page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Coffee Shop API</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background: #f5f5f5;
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
          color: #8B4513;
          margin-bottom: 20px;
        }
        .link {
          display: inline-block;
          margin: 10px 10px 10px 0;
          padding: 12px 24px;
          background: #8B4513;
          color: white;
          text-decoration: none;
          border-radius: 5px;
          font-weight: 600;
        }
        .link:hover {
          background: #654321;
        }
        .api-link {
          background: #28a745;
        }
        .api-link:hover {
          background: #218838;
        }
        code {
          background: #f4f4f4;
          padding: 2px 6px;
          border-radius: 3px;
          font-family: monospace;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>☕ Coffee Shop Backend API</h1>
        <p>Welcome to the Coffee Shop API server!</p>
        <p>This is the backend API for the Coffee Shop website. The frontend runs on <code>http://localhost:3000</code></p>
        <h2>Quick Links:</h2>
        <a href="/admin" class="link">Admin Dashboard</a>
        <a href="/api/health" class="link api-link">API Health Check</a>
        <a href="/api/menu" class="link api-link">Menu API</a>
        <h2>Available Endpoints:</h2>
        <ul>
          <li><code>GET /api/health</code> - Health check</li>
          <li><code>GET /api/menu</code> - Get menu items</li>
          <li><code>GET /api/testimonials</code> - Get testimonials</li>
          <li><code>POST /api/register</code> - Register user</li>
          <li><code>POST /api/login</code> - Login user</li>
          <li><code>GET /admin</code> - Admin dashboard</li>
        </ul>
      </div>
    </body>
    </html>
  `);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Admin Middleware - Check if user is admin (simple check: email contains 'admin' or specific admin email)
const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  
  // Simple admin check - you can modify this logic
  // For now, any authenticated user can access admin (you can add isAdmin field to users table)
  db.query('SELECT email FROM users WHERE id = ?', [req.user.id], (err, results) => {
    if (err || results.length === 0) {
      return res.status(403).json({ error: 'Admin access denied' });
    }
    // For demo: allow if email contains 'admin' or is specific admin email
    const userEmail = results[0].email.toLowerCase();
    if (userEmail.includes('admin') || userEmail === 'admin@coffeeshop.com') {
      next();
    } else {
      res.status(403).json({ error: 'Admin access denied' });
    }
  });
};

// Admin API Routes

// Get all orders (admin)
app.get('/api/admin/orders', authenticateToken, isAdmin, (req, res) => {
  db.query(
    `SELECT o.*, u.name as user_name, u.email as user_email
     FROM orders o
     JOIN users u ON o.user_id = u.id
     ORDER BY o.created_at DESC`,
    (err, results) => {
      if (err) {
        console.error('Error fetching orders:', err);
        return res.status(500).json({ error: 'Error fetching orders' });
      }
      res.json(results);
    }
  );
});

// Get order details (admin)
app.get('/api/admin/orders/:id', authenticateToken, isAdmin, (req, res) => {
  const orderId = req.params.id;
  db.query(
    `SELECT o.*, oi.*, m.name, m.image, u.name as user_name, u.email as user_email
     FROM orders o
     JOIN order_items oi ON o.id = oi.order_id
     JOIN menu m ON oi.menu_id = m.id
     JOIN users u ON o.user_id = u.id
     WHERE o.id = ?`,
    [orderId],
    (err, results) => {
      if (err) {
        console.error('Error fetching order:', err);
        return res.status(500).json({ error: 'Error fetching order' });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(results);
    }
  );
});

// Update order status (admin)
app.put('/api/admin/orders/:id/status', authenticateToken, isAdmin, (req, res) => {
  const orderId = req.params.id;
  const { status } = req.body;
  
  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }
  
  db.query(
    'UPDATE orders SET status = ? WHERE id = ?',
    [status, orderId],
    (err, results) => {
      if (err) {
        console.error('Error updating order:', err);
        return res.status(500).json({ error: 'Error updating order' });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json({ success: true, message: 'Order status updated' });
    }
  );
});

// Get all menu items (admin)
app.get('/api/admin/menu', authenticateToken, isAdmin, (req, res) => {
  db.query('SELECT * FROM menu ORDER BY id', (err, results) => {
    if (err) {
      console.error('Error fetching menu:', err);
      return res.status(500).json({ error: 'Error fetching menu' });
    }
    res.json(results);
  });
});

// Add menu item (admin)
app.post('/api/admin/menu', authenticateToken, isAdmin, (req, res) => {
  const { name, description, price, category, image } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }
  
  db.query(
    'INSERT INTO menu (name, description, price, category, image) VALUES (?, ?, ?, ?, ?)',
    [name, description || null, price, category || null, image || null],
    (err, results) => {
      if (err) {
        console.error('Error adding menu item:', err);
        return res.status(500).json({ error: 'Error adding menu item' });
      }
      res.json({ success: true, id: results.insertId });
    }
  );
});

// Update menu item (admin)
app.put('/api/admin/menu/:id', authenticateToken, isAdmin, (req, res) => {
  const menuId = req.params.id;
  const { name, description, price, category, image } = req.body;
  
  db.query(
    'UPDATE menu SET name = ?, description = ?, price = ?, category = ?, image = ? WHERE id = ?',
    [name, description, price, category, image, menuId],
    (err, results) => {
      if (err) {
        console.error('Error updating menu item:', err);
        return res.status(500).json({ error: 'Error updating menu item' });
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Menu item not found' });
      }
      res.json({ success: true, message: 'Menu item updated' });
    }
  );
});

// Delete menu item (admin)
app.delete('/api/admin/menu/:id', authenticateToken, isAdmin, (req, res) => {
  const menuId = req.params.id;
  
  db.query('DELETE FROM menu WHERE id = ?', [menuId], (err, results) => {
    if (err) {
      console.error('Error deleting menu item:', err);
      return res.status(500).json({ error: 'Error deleting menu item' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json({ success: true, message: 'Menu item deleted' });
  });
});

// Get all contact messages (admin)
app.get('/api/admin/contacts', authenticateToken, isAdmin, (req, res) => {
  db.query('SELECT * FROM contact_messages ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('Error fetching contacts:', err);
      return res.status(500).json({ error: 'Error fetching contacts' });
    }
    res.json(results);
  });
});

// Get all testimonials (admin)
app.get('/api/admin/testimonials', authenticateToken, isAdmin, (req, res) => {
  db.query('SELECT * FROM testimonials ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('Error fetching testimonials:', err);
      return res.status(500).json({ error: 'Error fetching testimonials' });
    }
    res.json(results);
  });
});

// Add testimonial (admin)
app.post('/api/admin/testimonials', authenticateToken, isAdmin, (req, res) => {
  const { name, rating, comment, image } = req.body;
  
  if (!name || !rating || !comment) {
    return res.status(400).json({ error: 'Name, rating, and comment are required' });
  }
  
  db.query(
    'INSERT INTO testimonials (name, rating, comment, image) VALUES (?, ?, ?, ?)',
    [name, rating, comment, image || null],
    (err, results) => {
      if (err) {
        console.error('Error adding testimonial:', err);
        return res.status(500).json({ error: 'Error adding testimonial' });
      }
      res.json({ success: true, id: results.insertId });
    }
  );
});

// Delete testimonial (admin)
app.delete('/api/admin/testimonials/:id', authenticateToken, isAdmin, (req, res) => {
  const testimonialId = req.params.id;
  
  db.query('DELETE FROM testimonials WHERE id = ?', [testimonialId], (err, results) => {
    if (err) {
      console.error('Error deleting testimonial:', err);
      return res.status(500).json({ error: 'Error deleting testimonial' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json({ success: true, message: 'Testimonial deleted' });
  });
});

// Get all users (admin)
app.get('/api/admin/users', authenticateToken, isAdmin, (req, res) => {
  db.query(
    'SELECT id, name, email, phone, address, created_at FROM users ORDER BY created_at DESC',
    (err, results) => {
      if (err) {
        console.error('Error fetching users:', err);
        return res.status(500).json({ error: 'Error fetching users' });
      }
      res.json(results);
    }
  );
});

// Get dashboard stats (admin)
app.get('/api/admin/stats', authenticateToken, isAdmin, (req, res) => {
  const stats = {};
  
  // Get total orders
  db.query('SELECT COUNT(*) as count FROM orders', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error fetching stats' });
    stats.totalOrders = results[0].count;
    
    // Get total revenue
    db.query('SELECT SUM(total_amount) as total FROM orders', (err, results) => {
      if (err) return res.status(500).json({ error: 'Error fetching stats' });
      stats.totalRevenue = parseFloat(results[0].total || 0);
      
      // Get total users
      db.query('SELECT COUNT(*) as count FROM users', (err, results) => {
        if (err) return res.status(500).json({ error: 'Error fetching stats' });
        stats.totalUsers = results[0].count;
        
        // Get pending orders
        db.query("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'", (err, results) => {
          if (err) return res.status(500).json({ error: 'Error fetching stats' });
          stats.pendingOrders = results[0].count;
          
          res.json(stats);
        });
      });
    });
  });
});

// Serve admin dashboard
app.get('/admin', (req, res) => {
  res.sendFile(__dirname + '/admin/index.html');
});

// Serve admin static files
app.use('/admin', express.static(__dirname + '/admin'));

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

