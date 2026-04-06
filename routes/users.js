const express = require('express');
const { getAllUsers, findUserById, updateUser, deleteUser } = require('../models/User');
const authMiddleware = require('../middleware/auth');
const authorizeRoles = require('../middleware/roles');

const router = express.Router();

router.use(authMiddleware);
router.use(authorizeRoles('admin'));

router.get('/', (req, res) => {
  res.json(getAllUsers());
});

router.get('/:id', (req, res) => {
  const user = findUserById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { passwordHash, ...userWithoutHash } = user;
  res.json(userWithoutHash);
});

router.put('/:id', (req, res) => {
  const { firstName, lastName, email, role } = req.body;
  const updated = updateUser(req.params.id, { firstName, lastName, email, role });
  if (!updated) return res.status(404).json({ error: 'User not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const deleted = deleteUser(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'User not found' });
  res.status(204).send();
});

module.exports = router;