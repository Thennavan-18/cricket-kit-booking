const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/register', (req, res) => {
  res.render('register');
});

router.post('/register', (req, res) => {
  const { username, password } = req.body;
  try {
    db.prepare('INSERT INTO users (username, password) VALUES (?, ?)')
      .run(username, password);
    req.flash('success', 'Account created! Please log in.');
    res.redirect('/auth/login');
  } catch (err) {
    req.flash('error', 'Username already taken. Try another.');
    res.redirect('/auth/register');
  }
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (user && user.password === password) {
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

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/auth/login');
});

module.exports = router;