const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const User = require('../models/User');

router.get('/', async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('createdBy', 'name email role');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const report = await Report.create({
      title: req.body.title,
      description: req.body.description,
      
    });
    const populated = await report.populate('createdBy', 'name email role');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Report.findByIdAndDelete(req.params.id);
    res.json({ message: 'Report deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;