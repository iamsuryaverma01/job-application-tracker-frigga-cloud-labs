import mongoose from 'mongoose';

export const statuses = ['Applied', 'Interview', 'Selected', 'Rejected'];
export const jobTypes = ['Full-time', 'Part-time', 'Internship', 'Contract'];

const applicationSchema = new mongoose.Schema({
  companyName: { type: String, required: true, trim: true, maxlength: 120 },
  jobRole: { type: String, required: true, trim: true, maxlength: 120 },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  applicationDate: { type: Date, required: true },
  jobType: { type: String, required: true, enum: jobTypes },
  status: { type: String, required: true, enum: statuses, default: 'Applied' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
