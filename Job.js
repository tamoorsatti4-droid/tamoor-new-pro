import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    organization: { type: String, required: true },
    location: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: ['FPSC Jobs', 'PPSC Jobs', 'Police Jobs', 'Army Jobs', 'Teaching Jobs', 'Private Jobs', 'Other']
    },
    details: { type: String, required: true },
    lastDate: { type: Date, required: true },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Job', jobSchema);
