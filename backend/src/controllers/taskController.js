import mongoose from 'mongoose';
import Task from '../models/Task.js';

const allowed = ['title', 'description', 'status', 'priority', 'dueDate'];
const pick = (body) => Object.fromEntries(allowed.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));

export async function getTasks(req, res) {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ tasks });
}

export async function createTask(req, res) {
  const payload = pick(req.body);
  if (!payload.title?.trim()) return res.status(400).json({ message: 'Task title is required' });
  const task = await Task.create({ ...payload, title: payload.title.trim(), user: req.user._id });
  res.status(201).json({ task });
}

async function findOwnedTask(id, userId) {
  if (!mongoose.isValidObjectId(id)) return { invalid: true };
  const task = await Task.findById(id);
  if (!task) return { missing: true };
  if (String(task.user) !== String(userId)) return { forbidden: true };
  return { task };
}

export async function updateTask(req, res) {
  const result = await findOwnedTask(req.params.id, req.user._id);
  if (result.invalid) return res.status(400).json({ message: 'Invalid task id' });
  if (result.missing) return res.status(404).json({ message: 'Task not found' });
  if (result.forbidden) return res.status(403).json({ message: 'You do not own this task' });
  const payload = pick(req.body);
  if (payload.title !== undefined && !payload.title.trim()) return res.status(400).json({ message: 'Task title cannot be empty' });
  Object.assign(result.task, payload);
  await result.task.save();
  res.json({ task: result.task });
}

export async function deleteTask(req, res) {
  const result = await findOwnedTask(req.params.id, req.user._id);
  if (result.invalid) return res.status(400).json({ message: 'Invalid task id' });
  if (result.missing) return res.status(404).json({ message: 'Task not found' });
  if (result.forbidden) return res.status(403).json({ message: 'You do not own this task' });
  await result.task.deleteOne();
  res.json({ message: 'Task deleted successfully' });
}
