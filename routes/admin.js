const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  const items = db.prepare('SELECT * FROM kit_items').all();
  const bookings = db.prepare(`
    SELECT bookings.*, users.username, kit_items.name AS kit_name
    FROM bookings
    JOIN users ON bookings.user_id = users.id
    JOIN kit_items ON bookings.kit_id = kit_items.id
  `).all();
  res.render('admin', { items, bookings });
});

router.post('/add-item', (req, res) => {
  const { name, description, quantity } = req.body;
  db.prepare('INSERT INTO kit_items (name, description, quantity) VALUES (?, ?, ?)')
    .run(name, description, quantity);
  req.flash('success', 'Kit item added!');
  res.redirect('/admin');
});

router.get('/delete/:id', (req, res) => {
  db.prepare('DELETE FROM kit_items WHERE id = ?').run(req.params.id);
  req.flash('success', 'Item deleted.');
  res.redirect('/admin');
});

router.get('/return/:id', (req, res) => {
  db.prepare('UPDATE bookings SET returned = 1 WHERE id = ?').run(req.params.id);
  req.flash('success', 'Booking marked as returned.');
  res.redirect('/admin');
});

module.exports = router;