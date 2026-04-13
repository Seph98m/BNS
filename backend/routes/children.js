const express = require('express');
const router = express.Router();
const Child = require('../models/Child');


router.get('/', async (req, res) => {
  try {
    const children = await Child.find();
    res.json(children);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const child = await Child.create(req.body);
    res.status(201).json(child);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id',  async (req, res) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.json({ message: 'Child deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const child = await Child.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(child);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
