const express = require('express');
const productModel = require('../models/Product');
const authMiddleware = require('../middleware/auth');
const authorizeRoles = require('../middleware/roles');

const router = express.Router();

router.use(authMiddleware);

router.post('/', authorizeRoles('seller', 'admin'), (req, res) => {
  const { title, category, description, price } = req.body;
  if (!title || !category || !description || price === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const newProduct = productModel.create({ title, category, description, price });
  res.status(201).json(newProduct);
});

router.get('/', (req, res) => {
  res.json(productModel.findAll());
});

router.get('/:id', (req, res) => {
  const product = productModel.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

router.put('/:id', authorizeRoles('seller', 'admin'), (req, res) => {
  const { title, category, description, price } = req.body;
  const updated = productModel.updateById(req.params.id, { title, category, description, price });
  if (!updated) return res.status(404).json({ error: 'Product not found' });
  res.json(updated);
});

router.delete('/:id', authorizeRoles('admin'), (req, res) => {
  const deleted = productModel.deleteById(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Product not found' });
  res.status(204).send();
});

module.exports = router;