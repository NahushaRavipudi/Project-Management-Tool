const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Simple CRUD for projects
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find().populate('members', 'name email');
    res.json(projects);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const p = new Project(req.body);
    res.status(201).json(await p.save());
  } catch (err) { next(err); }
});

module.exports = router;