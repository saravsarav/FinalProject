const mongoose = require('mongoose');

const VersionSchema = new mongoose.Schema({
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    parentVersion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Version',
        default: null
    },
    versionNumber: {
        type: Number,
        required: true
    },
    data: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    diff: {
        type: mongoose.Schema.Types.Mixed, // Stores the delta
        default: {}
    },
    summary: {
        type: String, // Human readable summary
        required: true
    },
    author: {
        type: String,
        default: 'Anonymous'
    }
}, {
    timestamps: true
});

// Compound index to ensure unique version numbers per project
VersionSchema.index({ project: 1, versionNumber: 1 }, { unique: true });

module.exports = mongoose.model('Version', VersionSchema);
