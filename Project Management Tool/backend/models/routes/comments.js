const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Task = require('../models/Task');

router.post('/', async (req, res, next) => {
  try {
    const c = new Comment(req.body);
    const saved = await c.save();
    // push comment id to task
    await Task.findByIdAndUpdate(req.body.task, { $push: { comments: saved._id } });
    res.status(201).json(saved);
  } catch (err) { next(err); }
});

module.exports = router;