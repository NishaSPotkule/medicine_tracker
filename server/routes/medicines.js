const express = require('express');
const Medicine = require('../models/medicine');
const router = express.Router();

function getStatus(m) {
  const today = new Date(new Date().toISOString().slice(0, 10));
  const days = (m.expiryDate - today) / (1000 * 60 * 60 * 24);
  if (days < 0) return 'Expired';
  if (days <= 30) return 'Expiring soon';
  if (m.quantity <= 5) return 'Low stock';
  return 'OK';
}
const withStatus = (m) => ({ ...m.toObject(), status: getStatus(m) });
const notFound = (res) => res.status(404).json({ message: 'Medicine not found' });

// View all
router.get('/', async (req, res) => {
  const list = await Medicine.find().sort({ expiryDate: 1 });
  res.json(list.map(withStatus));
});

// Add
router.post('/', async (req, res) => {
  const medicine = await Medicine.create(req.body);
  res.status(201).json(withStatus(medicine));
});

// Edit
router.put('/:id', async (req, res) => {
  const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!medicine) return notFound(res);
  res.json(withStatus(medicine));
});

// Use one
router.patch('/:id/use', async (req, res) => {
  const medicine = await Medicine.findOneAndUpdate(
    { _id: req.params.id, quantity: { $gt: 0 } },
    { $inc: { quantity: -1 } },
    { returnDocument: 'after' }
  );
  if (!medicine) return res.status(400).json({ message: 'Out of stock or not found' });
  res.json(withStatus(medicine));
});

// Delete
router.delete('/:id', async (req, res) => {
  const medicine = await Medicine.findByIdAndDelete(req.params.id);
  if (!medicine) return notFound(res);
  res.json({ message: 'Deleted' });
});

module.exports = router;