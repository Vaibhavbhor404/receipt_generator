const express            = require('express');
const router             = express.Router();
const Receipt            = require('../models/Receipt');
const { isLoggedIn }     = require('../middleware/auth');
const { sendReceiptEmail } = require('../middleware/mailer');

// All receipt routes require login
router.use(isLoggedIn);

// ─── List all receipts for logged-in user ─────────────────────────────────
router.get('/', async (req, res) => {
  const receipts = await Receipt.find({ user: req.session.user._id })
                                .sort({ createdAt: -1 }); // newest first
  res.render('receipts/index', { receipts });
});

// ─── Show form to create a new receipt ───────────────────────────────────
router.get('/new', (req, res) => {
  res.render('receipts/new');
});

// ─── Handle new receipt form submission ──────────────────────────────────
router.post('/', async (req, res) => {
  const { customerName, customerEmail, notes, itemName, itemQty, itemPrice } = req.body;

  // itemName, itemQty, itemPrice come as arrays from the form
  // Build items array from them
  const items = [];
  const names  = Array.isArray(itemName)  ? itemName  : [itemName];
  const qtys   = Array.isArray(itemQty)   ? itemQty   : [itemQty];
  const prices = Array.isArray(itemPrice) ? itemPrice : [itemPrice];

  for (let i = 0; i < names.length; i++) {
    if (names[i] && qtys[i] && prices[i]) {
      items.push({
        name:     names[i],
        quantity: parseInt(qtys[i]),
        price:    parseFloat(prices[i])
      });
    }
  }

  if (items.length === 0) {
    req.flash('error', 'Please add at least one item.');
    return res.redirect('/receipts/new');
  }

  // Calculate total
  const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  try {
    const receipt = new Receipt({
      user: req.session.user._id,
      customerName,
      customerEmail,
      items,
      totalAmount,
      notes
    });

    await receipt.save();

    // Send email to customer
    try {
      await sendReceiptEmail(receipt);
      req.flash('success', `Receipt saved & emailed to ${customerEmail}!`);
    } catch (emailErr) {
      console.error('Email error:', emailErr.message);
      req.flash('success', 'Receipt saved! (Email sending failed — check your .env settings.)');
    }

    res.redirect('/receipts');

  } catch (err) {
    console.error(err);
    req.flash('error', 'Could not save receipt. Please try again.');
    res.redirect('/receipts/new');
  }
});

// ─── View a single receipt ───────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  const receipt = await Receipt.findOne({ _id: req.params.id, user: req.session.user._id });

  if (!receipt) {
    req.flash('error', 'Receipt not found.');
    return res.redirect('/receipts');
  }

  res.render('receipts/show', { receipt });
});

// ─── Resend receipt email ─────────────────────────────────────────────────
router.post('/:id/resend', async (req, res) => {
  const receipt = await Receipt.findOne({ _id: req.params.id, user: req.session.user._id });

  if (!receipt) {
    req.flash('error', 'Receipt not found.');
    return res.redirect('/receipts');
  }

  try {
    await sendReceiptEmail(receipt);
    req.flash('success', `Receipt resent to ${receipt.customerEmail}!`);
  } catch (err) {
    console.error(err.message);
    req.flash('error', 'Failed to send email. Check your .env email settings.');
  }

  res.redirect(`/receipts/${receipt._id}`);
});

// ─── Delete a receipt ─────────────────────────────────────────────────────
router.post('/:id/delete', async (req, res) => {
  await Receipt.findOneAndDelete({ _id: req.params.id, user: req.session.user._id });
  req.flash('success', 'Receipt deleted.');
  res.redirect('/receipts');
});

module.exports = router;
