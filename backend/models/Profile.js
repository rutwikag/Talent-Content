const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    contact: { type: String },
    gender: { type: String },
    city: { type: String },
    pincode: { type: String },
    profession: { type: String },
    education: { type: String },
    qualification: { type: String },
    specialization: { type: String },
    certification: { type: String },
    jobDescription: { type: String },
    previousExperience: { type: String }
});

module.exports = mongoose.model('Profile', ProfileSchema);
