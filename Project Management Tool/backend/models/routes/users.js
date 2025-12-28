const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const u = new User(req.body);
    res.status(201).json(await u.save());
  } catch (err) { next(err); }
});

module.exports = router;