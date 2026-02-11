const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    pointsValue: { type: Number, default: 1 },
    imageUrl: { type: String } 
}, { timestamps: true });

module.exports = mongoose.model('Activity', ActivitySchema); 