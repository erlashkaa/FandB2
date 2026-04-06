require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');
const { users, createUser } = require('./models/User');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Создание администратора при первом запуске
(async () => {
  if (users.length === 0) {
    const adminPassword = await bcrypt.hash('admin123', 10);
    createUser({
      email: 'admin@example.com',
      firstName: 'Admin',
      lastName: 'Adminov',
      passwordHash: adminPassword,
      role: 'admin'
    });
    console.log('Default admin created: admin@example.com / admin123');
  }
})();

app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});