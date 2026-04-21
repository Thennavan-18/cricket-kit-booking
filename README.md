#  Cricket Kit Booking App

A secure web application for booking cricket kit equipment built with Node.js and Express.

**GitHub:** https://github.com/Thennavan-18/cricket-kit-booking

**Video Demo:** [Add your YouTube link here]

---

##  Project Overview

This application allows cricket players to browse and book cricket kit equipment online. It supports two types of users — Admin and Customer — with different levels of access and functionality.

---

##  User Roles

| Role | Access |
|------|--------|
| Admin | Add, delete kit items, view all bookings, mark returns |
| Customer | Browse kits, make bookings, view own bookings |

---

##  Security Improvements

### Fix 1: Password Hashing
- Passwords are hashed using bcrypt with 12 salt rounds
- Plain text passwords are never stored in the database
- bcrypt.compare() used for secure password verification
- See vulnerable version in vulnerable branch routes/auth.js

### Fix 2: Role Based Access Control
- Two roles: Admin and Customer
- Admin routes protected with isAdmin middleware
- Customer routes protected with isLoggedIn middleware
- Unauthorised users are redirected automatically
- See vulnerable version in vulnerable branch middleware/auth.js

### Fix 3: Input Validation and HTTP Security Headers
- All inputs validated using express-validator
- Password must be 8 or more characters, contain uppercase and number
- HTTP security headers added using Helmet
- Prevents XSS and other common attacks
- See vulnerable version in vulnerable branch routes/admin.js

---

##  Branch Structure

| Branch | Description |
|--------|-------------|
| main | Secure version with all security fixes applied |
| vulnerable | Vulnerable version with no security |

---

##  Tech Stack

- Node.js and Express
- SQLite with better-sqlite3
- EJS Templates
- bcryptjs for password hashing
- Helmet for HTTP security headers
- express-validator for input validation
- express-session for session management

---

##  Setup Instructions

Step 1 - Clone the repository:
git clone https://github.com/Thennavan-18/cricket-kit-booking.git

Step 2 - Go into the folder:
cd cricket-kit-booking

Step 3 - Install dependencies:
npm install

Step 4 - Run the app:
node app.js

Step 5 - Open browser and go to:
http://localhost:3000/auth/login

---

##  Login Details

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | Admin@1234 |
| Customer | Register a new account | Must be 8 or more chars, 1 uppercase, 1 number |

---

##  Project Structure

cricket-kit-booking/
├── app.js              - Main server file
├── database.js         - Database setup and seeding
├── middleware/
│   └── auth.js         - isLoggedIn and isAdmin middleware
├── routes/
│   ├── auth.js         - Login, register, logout routes
│   ├── admin.js        - Admin CRUD routes
│   └── customer.js     - Customer booking routes
├── views/
│   ├── layout.ejs      - Main layout template
│   ├── login.ejs       - Login page
│   ├── register.ejs    - Register page
│   ├── dashboard.ejs   - Customer dashboard
│   ├── admin.ejs       - Admin panel
│   └── my-bookings.ejs - Customer bookings page
├── public/
│   └── style.css       - Stylesheet
└── npm_audit_report.txt - SAST security report

---

##  Testing

### Functional Testing
- Tested login and registration with valid and invalid inputs
- Tested admin access with customer account - access denied
- Tested booking flow from dashboard
- Tested password validation with weak passwords

### SAST Testing
- Ran npm audit - found 0 vulnerabilities
- Results saved in npm_audit_report.txt

---

##  References

- Express.js Documentation: https://expressjs.com
- bcryptjs: https://www.npmjs.com/package/bcryptjs
- Helmet.js: https://helmetjs.github.io
- express-validator: https://express-validator.github.io
- OWASP Top 10: https://owasp.org/www-project-top-ten