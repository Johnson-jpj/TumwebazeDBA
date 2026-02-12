const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');

const auth = require('./middleware/auth');
const role = require('./middleware/role');
const department = require('./middleware/department');

const router = express.Router();


router.post('/register', async (req, res) => {
  const { username, password, role, department } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (username, password, role, department)
    VALUES (?, ?, ?, ?)
  `;

  db.execute(sql, [username, hashedPassword, role, department], (err) => {
    if (err) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    res.json({ message: 'User registered successfully' });
  });
});


router.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.execute(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, results) => {
      if (results.length === 0) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const user = results[0];
      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
          department: user.department
        },
        'secretkey',
        { expiresIn: '1h' }
      );

      res.json({ token });
    }
  );
});


router.get('/admin', auth, role('admin'), (req, res) => {
  res.json({ message: 'Welcome Admin' });
});


router.get('/finance', auth, department('Finance'), (req, res) => {
  res.json({ message: 'Finance department access granted' });
});


router.get('/profile', auth, (req, res) => {
  res.json({ message: 'Authenticated user', user: req.user });
});

module.exports = router;
