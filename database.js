const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const db = new Database('cricket.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'customer'
  );

  CREATE TABLE IF NOT EXISTS kit_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    quantity INTEGER DEFAULT 1,
    available INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    kit_id INTEGER,
    booking_date TEXT,
    returned INTEGER DEFAULT 0,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(kit_id) REFERENCES kit_items(id)
  );
`);

// Create admin user with hashed password
const admin = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');
if (!admin) {
  const hashed = bcrypt.hashSync('Admin@1234', 12);
  db.prepare('INSERT INTO users (username, password, role) VALUES (?, ?, ?)')
    .run('admin', hashed, 'admin');
  console.log('✅ Admin user created — username: admin / password: Admin@1234');
}

// Add sample kit items
const items = db.prepare('SELECT * FROM kit_items').all();
if (items.length === 0) {
  const insert = db.prepare(
    'INSERT INTO kit_items (name, description, quantity) VALUES (?, ?, ?)'
  );
  insert.run('Cricket Bat', 'Standard cricket bat', 5);
  insert.run('Helmet', 'Protective batting helmet', 4);
  insert.run('Leg Pads', 'Batting leg pads', 6);
  insert.run('Gloves', 'Batting gloves', 8);
  insert.run('Cricket Ball', 'Red leather ball', 10);
  console.log('✅ Sample kit items added');
}

module.exports = db;