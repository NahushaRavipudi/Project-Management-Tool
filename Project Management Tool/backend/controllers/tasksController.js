const Task = require('../models/Task');

exports.listTasks = async (req, res, next) => {
  try {
    const query = {};
    if (req.query.project) query.project = req.query.project;
    if (req.query.status) query.status = req.query.status;
    const tasks = await Task.find(query).populate('assignee', 'name email avatarUrl').populate('comments');
    res.json(tasks);
  } catch (err) { next(err); }
};

exports.createTask = async (req, res, next) => {
  try {
    const t = new Task(req.body);
    const saved = await t.save();
    res.status(201).json(saved);
  } catch (err) { next(err); }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignee').populate('comments');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) { next(err); }
};

exports.moveTask = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: 'status required' });
    const updated = await Task.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
};