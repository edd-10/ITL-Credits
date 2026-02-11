const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    controlNumber: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    points: { type: Number, default: 0 },
    role: { type: String, enum: ['student', 'admin'], default: 'student' }
});

module.exports = mongoose.model('User', UserSchema);