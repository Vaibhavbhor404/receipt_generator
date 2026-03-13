const mongoose = require('mongoose');

// Each item in the receipt (product name, qty, price)
const itemSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price:    { type: Number, required: true, min: 0 }
});

const receiptSchema = new mongoose.Schema({
  // Link each receipt to the user who created it
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiptNumber: {
    type: String,
    unique: true
  },
  customerName:  { type: String, required: true },
  customerEmail: { type: String, required: true },
  items: [itemSchema],
  totalAmount: {
    type: Number,
    required: true
  },
  notes: {
    type: String,
    default: ''
  }
}, { timestamps: true });

// Auto-generate a receipt number before saving (e.g. REC-1720000000000)
receiptSchema.pre('save', function (next) {
  if (!this.receiptNumber) {
    this.receiptNumber = 'REC-' + Date.now();
  }
  next();
});

module.exports = mongoose.model('Receipt', receiptSchema);
