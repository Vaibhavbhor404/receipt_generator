require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');

const authRoutes = require('./routes/auth');
const receiptRoutes = require('./routes/receipts');

const app = express();

// ─── Connect to MongoDB ────────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// ─── View Engine ──────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', './views');

// ─── Middleware ───────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));  // parse form data
app.use(express.json());                           // parse JSON
app.use(express.static('public'));                 // serve static files

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// Flash messages (success/error notifications)
app.use(flash());

// Make flash messages and user available in ALL views automatically
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error   = req.flash('error');
  res.locals.user    = req.session.user || null;
  next();
});

// ─── Routes ───────────────────────────────────────────────────────────────
app.use('/', authRoutes);
app.use('/receipts', receiptRoutes);

// Home redirect
app.get('/', (req, res) => {
  if (req.session.user) return res.redirect('/receipts');
  res.redirect('/login');
});

// ─── Start Server ─────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
