const mongoose = require('mongoose');

const ModelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    bio: {
        type: String,
        required: true
    },
    category: {
        type: String,
        default: 'Fashion'
    },
    stats: {
        followers: { type: String, default: '0' },
        engagement: { type: String, default: '0%' }
    },
    imageUrl: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Model', ModelSchema);
