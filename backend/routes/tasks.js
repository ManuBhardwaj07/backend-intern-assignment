const express = require('express');
const Joi = require('joi');
const Task = require('../models/Task');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

// Validation
const taskSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow('')
});

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get tasks (role-based)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get('/', auth, async (req, res) => {
  try {
    const match = req.user.role === 'admin' ? {} : { user: req.user.id };
    const tasks = await Task.find(match).populate('user', 'username');
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   GET api/v1/tasks/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOne({ 
      _id: req.params.id, 
      ...(req.user.role !== 'admin' ? { user: req.user.id } : {}) 
    }).populate('user', 'username');
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   POST api/v1/tasks
router.post('/', auth, async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ msg: error.details[0].message });

  try {
    const task = new Task({ ...req.body, user: req.user.id });
    await task.save();
    await task.populate('user', 'username');
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   PUT api/v1/tasks/:id
router.put('/:id', auth, async (req, res) => {
  const { error } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ msg: error.details[0].message });

  try {
    const task = await Task.findOneAndUpdate(
      { 
        _id: req.params.id, 
        ...(req.user.role !== 'admin' ? { user: req.user.id } : {}) 
      },
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'username');

    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   DELETE api/v1/tasks/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ 
      _id: req.params.id, 
      ...(req.user.role !== 'admin' ? { user: req.user.id } : {}) 
    });
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

