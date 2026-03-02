import express from 'express';
import Application from '../models/Application.js';
import { protect, adminProtect } from '../middleware/auth.js';

const router = express.Router();

// Apply for a job
router.post('/', protect, async (req, res) => {
    const { jobId } = req.body;

    try {
        // Check if already applied
        const existingApp = await Application.findOne({ user: req.user._id, job: jobId });
        if (existingApp) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const application = await Application.create({ user: req.user._id, job: jobId });
        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get User's Applications
router.get('/myapplications', protect, async (req, res) => {
    try {
        const applications = await Application.find({ user: req.user._id }).populate('job').sort({ createdAt: -1 });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get All Applications (Admin Only)
router.get('/', protect, adminProtect, async (req, res) => {
    try {
        const applications = await Application.find().populate('user', 'name cnic email phone').populate('job', 'title organization');
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
