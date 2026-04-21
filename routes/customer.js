const express = require('express');
const router = express.Router();
const { isLoggedIn } = require('../middleware/auth');
const db = require('../database');

// Dashboard — browse kits
router.get('/dashboard', isLoggedIn, (req, res) => {
  const items = db.prepare('SELECT * FROM kit_items WHERE available = 1').all();
  res.render('dashboard', { items });
});

// Book a kit item
router.get('/book/:id', isLoggedIn, (req, res) => {
  const date = new Date().toISOString().split('T')[0];
  db.prepare('INSERT INTO bookings (user_id, kit_id, booking_date) VALUES (?, ?, ?)')
    .run(req.session.user.id, req.params.id, date);
  req.flash('success', 'Kit booked successfully!');
  res.redirect('/dashboard');
});

// My bookings
router.get('/my-bookings', isLoggedIn, (req, res) => {
  const bookings = db.prepare(`
    SELECT bookings.*, kit_items.name AS kit_name
    FROM bookings
    JOIN kit_items ON bookings.kit_id = kit_items.id
    WHERE bookings.user_id = ?
  `).all(req.session.user.id);
  res.render('my-bookings', { bookings });
});

module.exports = router;