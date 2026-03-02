import express from 'express';
import Job from '../models/Job.js';
import { protect, adminProtect } from '../middleware/auth.js';

const router = express.Router();

// Get all jobs with optional category or search
router.get('/', async (req, res) => {
    const { category, search } = req.query;
    const filter = {};

    if (category && category !== 'All') {
        filter.category = category;
    }

    if (search) {
        filter.title = { $regex: search, $options: 'i' };
    }

    try {
        const jobs = await Job.find(filter).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get single job
router.get('/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (job) {
            res.json(job);
        } else {
            res.status(404).json({ message: 'Job not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Create Job (Admin Only)
router.post('/', protect, adminProtect, async (req, res) => {
    try {
        const job = new Job({ ...req.body, postedBy: req.user._id });
        const createdJob = await job.save();
        res.status(201).json(createdJob);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// Update Job (Admin Only)
router.put('/:id', protect, adminProtect, async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (job) {
            res.json(job);
        } else {
            res.status(404).json({ message: 'Job not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Delete Job (Admin Only)
router.delete('/:id', protect, adminProtect, async (req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);
        if (job) {
            res.json({ message: 'Job deleted' });
        } else {
            res.status(404).json({ message: 'Job not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
