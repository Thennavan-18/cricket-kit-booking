const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const db = require('../database');

// Show register page
router.get('/register', (req, res) => {
  res.render('register');
});

// Handle registration
router.post('/register', [
  body('username')
    .trim()
    .notEmpty()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be 3-30 characters.'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters.')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter.')
    .matches(/[0-9]/)
    .withMessage('Password must contain at least one number.')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array()[0].msg);
    return res.redirect('/auth/register');
  }

  const { username, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 12);
    db.prepare('INSERT INTO users (username, password) VALUES (?, ?)')
      .run(username, hashed);
    req.flash('success', 'Account created! Please log in.');
    res.redirect('/auth/login');
  } catch (_err) {
    req.flash('error', 'Username already taken. Try another.');
    res.redirect('/auth/register');
  }
});

// Show login page
router.get('/login', (req, res) => {
  res.render('login');
});

// Handle login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (user && await bcrypt.compare(password, user.password)) {
    req.session.user = {
      id: user.id,
      username: user.username,
      role: user.role
    };
    req.flash('success', `Welcome back, ${user.username}!`);
    if (user.role === 'admin') return res.redirect('/admin');
    return res.redirect('/dashboard');
  }

  req.flash('error', 'Invalid username or password.');
  res.redirect('/auth/login');
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/auth/login');
});

module.exports = router;