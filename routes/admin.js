const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { isAdmin } = require('../middleware/auth');
const db = require('../database');

// Admin dashboard
router.get('/', isAdmin, (req, res) => {
  const items = db.prepare('SELECT * FROM kit_items').all();
  const bookings = db.prepare(`
    SELECT bookings.*, users.username, kit_items.name AS kit_name
    FROM bookings
    JOIN users ON bookings.user_id = users.id
    JOIN kit_items ON bookings.kit_id = kit_items.id
  `).all();
  res.render('admin', { items, bookings });
});

// Add kit item
router.post('/add-item', isAdmin, [
  body('name').trim().notEmpty().isLength({ max: 100 })
    .withMessage('Name is required and max 100 characters.'),
  body('quantity').isInt({ min: 1, max: 100 })
    .withMessage('Quantity must be a number between 1 and 100.'),
  body('description').trim().isLength({ max: 300 })
    .withMessage('Description max 300 characters.')
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    req.flash('error', errors.array()[0].msg);
    return res.redirect('/admin');
  }
  const { name, description, quantity } = req.body;
  db.prepare('INSERT INTO kit_items (name, description, quantity) VALUES (?, ?, ?)')
    .run(name, description, quantity);
  req.flash('success', 'Kit item added!');
  res.redirect('/admin');
});

// Delete kit item
router.get('/delete/:id', isAdmin, (req, res) => {
  db.prepare('DELETE FROM kit_items WHERE id = ?').run(req.params.id);
  req.flash('success', 'Item deleted.');
  res.redirect('/admin');
});

// Mark booking as returned
router.get('/return/:id', isAdmin, (req, res) => {
  db.prepare('UPDATE bookings SET returned = 1 WHERE id = ?').run(req.params.id);
  req.flash('success', 'Booking marked as returned.');
  res.redirect('/admin');
});

module.exports = router;