const express = require('express');
const router = express.Router();
const Lactating = require('../models/Lactating');
const Child = require('../models/Child');

router.get('/', async (req, res) => {
  try {
    const mothers = await Lactating.find()
      .populate('infant')
      .populate('registeredBy', 'name email role');
    res.json(mothers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, age, address, barangay, contactNumber, 
            weight, height, infantId, registeredBy } = req.body;

    const mother = await Lactating.create({
      name,
      age,
      address,
      barangay,
      contactNumber,
      weight,
      height,
      infant: infantId || null,
      registeredBy: registeredBy || null
    });

    const populated = await Lactating.findById(mother._id)
      .populate('infant')
      .populate('registeredBy', 'name email role');

    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const mother = await Lactating.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('infant')
     .populate('registeredBy', 'name email role');
    res.json(mother);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Lactating.findByIdAndDelete(req.params.id);
    res.json({ message: 'Lactating mother deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;