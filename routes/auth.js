const express = require('express');
const router  = express.Router();
const User    = require('../models/User');

// ─── Register ─────────────────────────────────────────────────────────────

// Show register form
router.get('/register', (req, res) => {
  res.render('register');
});

// Handle register form submission
router.post('/register', async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  // Basic validation
  if (password !== confirmPassword) {
    req.flash('error', 'Passwords do not match.');
    return res.redirect('/register');
  }

  try {
    // Check if email already exists
    const existing = await User.findOne({ email });
    if (existing) {
      req.flash('error', 'Email already registered. Please log in.');
      return res.redirect('/register');
    }

    // Create and save new user (password is hashed in the model)
    const user = new User({ name, email, password });
    await user.save();

    req.flash('success', 'Account created! Please log in.');
    res.redirect('/login');

  } catch (err) {
    console.error(err);
    req.flash('error', 'Something went wrong. Please try again.');
    res.redirect('/register');
  }
});

// ─── Login ────────────────────────────────────────────────────────────────

// Show login form
router.get('/login', (req, res) => {
  res.render('login');
});

// Handle login form submission
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      req.flash('error', 'No account found with that email.');
      return res.redirect('/login');
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      req.flash('error', 'Incorrect password.');
      return res.redirect('/login');
    }

    // Save user info in session
    req.session.user = { _id: user._id, name: user.name, email: user.email };
    req.flash('success', `Welcome back, ${user.name}!`);
    res.redirect('/receipts');

  } catch (err) {
    console.error(err);
    req.flash('error', 'Login failed. Please try again.');
    res.redirect('/login');
  }
});

// ─── Logout ───────────────────────────────────────────────────────────────

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;
