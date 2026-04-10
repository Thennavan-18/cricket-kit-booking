const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const helmet = require('helmet');
const path = require('path');

const app = express();

// Security: HTTP headers
app.use(helmet({ contentSecurityPolicy: false }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: 'cricket-super-secret-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true }
}));

app.use(flash());

// Make user and messages available in every page
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));
app.use('/', require('./routes/customer'));

app.listen(3000, () => {
  console.log('✅ Server running — open http://localhost:3000');
});