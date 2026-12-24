import express from 'express';
import mongoose from 'mongoose';
import Application, { statuses } from '../models/Application.js';

const router = express.Router();
const fields = ['companyName', 'jobRole', 'location', 'applicationDate', 'jobType', 'status'];

function applicationData(body) {
  return Object.fromEntries(fields.filter(field => body[field] !== undefined)
    .map(field => [field, body[field]]));
}

function validId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid application ID.' });
  }
  next();
}

function handleError(res, error) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  return res.status(500).json({ message: 'Something went wrong. Please try again.' });
}

router.get('/stats', async (req, res) => {
  try {
    const counts = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const byStatus = Object.fromEntries(statuses.map(status => [status, 0]));
    for (const item of counts) byStatus[item._id] = item.count;
    res.json({ total: counts.reduce((sum, item) => sum + item.count, 0), byStatus });
  } catch (error) { handleError(res, error); }
});

router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (typeof req.query.search === 'string' && req.query.search.trim()) {
      const escaped = req.query.search.trim().slice(0, 120).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ companyName: new RegExp(escaped, 'i') }, { jobRole: new RegExp(escaped, 'i') }];
    }
    if (req.query.status) {
      if (!statuses.includes(req.query.status)) return res.status(400).json({ message: 'Invalid status.' });
      filter.status = req.query.status;
    }
    res.json(await Application.find(filter).sort({ applicationDate: -1, createdAt: -1 }));
  } catch (error) { handleError(res, error); }
});

router.post('/', async (req, res) => {
  try {
    const application = await Application.create(applicationData(req.body));
    res.status(201).json(application);
  } catch (error) { handleError(res, error); }
});

router.get('/:id', validId, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } catch (error) { handleError(res, error); }
});

router.put('/:id', validId, async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(req.params.id, applicationData(req.body), {
      new: true, runValidators: true
    });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } catch (error) { handleError(res, error); }
});

router.delete('/:id', validId, async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted.' });
  } catch (error) { handleError(res, error); }
});

export default router;
