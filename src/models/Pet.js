const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    hunger: { type: Number, default: 50 },
    happiness: { type: Number, default: 50 },
    energy: { type: Number, default: 50 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pet', petSchema);