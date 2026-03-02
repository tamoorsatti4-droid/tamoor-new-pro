import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretjwtkey12345', { expiresIn: '30d' });
};

// Register USer
router.post('/register', async (req, res) => {
    const { name, cnic, email, password, phone, address, education } = req.body;

    try {
        const userExists = await User.findOne({ $or: [{ email }, { cnic }] });
        if (userExists) {
            return res.status(400).json({ message: 'User with email or CNIC already exists' });
        }

        const user = await User.create({ name, cnic, email, password, phone, address, education });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { cnic, password } = req.body;

    try {
        const user = await User.findOne({ cnic });
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid CNIC or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Get User Profile
router.get('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// Update User Profile
router.put('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.phone = req.body.phone || user.phone;
        user.address = req.body.address || user.address;
        user.education = req.body.education || user.education;
        user.cvUrl = req.body.cvUrl || user.cvUrl;

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            token: generateToken(updatedUser._id)
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

export default router;
