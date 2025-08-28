const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// ✅ Get Profile by Email
router.get('/:email', async (req, res) => {
    try {
        const profile = await Profile.findOne({ email: req.params.email });

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.json({
            fullName: profile.fullName || "",
            email: profile.email,
            gender: profile.gender || "",
            profession: profile.profession || "",
            contact: profile.contact || "",
            city: profile.city || "",
            pincode: profile.pincode || "",
            qualification: profile.qualification || "",
            specialization: profile.specialization || "",
            certification: profile.certification || "",
            jobDescription: profile.jobDescription || "",
            previousExperience: profile.previousExperience || ""
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});


// ✅ Create or Update Profile
router.put('/update', async (req, res) => {
    try {
        const { email, ...updateData } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        let profile = await Profile.findOne({ email });

        if (profile) {
            // ✅ If profile exists, update it
            profile = await Profile.findOneAndUpdate(
                { email },
                { $set: updateData },
                { new: true, runValidators: true }
            );
            return res.json({ message: "Profile updated successfully", profile });
        } else {
            // ✅ If profile doesn't exist, create a new one
            const newProfile = new Profile({ email, ...updateData });
            await newProfile.save();
            return res.status(201).json({ message: "Profile created successfully", profile: newProfile });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

module.exports = router;
