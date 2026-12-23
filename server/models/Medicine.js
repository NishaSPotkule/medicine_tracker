const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      mh
      in: [0, 'Quantity cannot be negative'],
      validate: { validator: Number.isInteger, message: 'Quantity must be a whole number' },
    },
    expiryDate: { type: Date, required: [true, 'Expiry date is required'] },
    category: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);