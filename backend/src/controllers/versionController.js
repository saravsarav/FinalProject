const Version = require('../models/Version');
const diffService = require('../services/diffService');
const summaryService = require('../services/summaryService');

exports.createVersion = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { data, author } = req.body;

        // Find latest version to verify parent reference or assume it's the latest
        // For simplicity, we compare against the most recent version of this project.
        const latestVersion = await Version.findOne({ project: projectId })
            .sort({ versionNumber: -1 });

        let diff = {};
        let summary = "Initial version";
        let versionNumber = 1;
        let parentVersionId = null;

        if (latestVersion) {
            if (req.body.parentVersionId && req.body.parentVersionId !== latestVersion._id.toString()) {
                // Advanced: branching logic could go here, but for now we warn or just proceed
                // We'll simplisticly compare against the PARENT specified or LATEST if not specified
            }

            versionNumber = latestVersion.versionNumber + 1;
            parentVersionId = latestVersion._id;

            diff = diffService.compare(latestVersion.data, data);
            summary = summaryService.generate(diff);
        }

        // Allow overriding summary manually
        if (req.body.summary) {
            summary = req.body.summary;
        }

        const version = new Version({
            project: projectId,
            parentVersion: parentVersionId,
            versionNumber,
            data,
            diff,
            summary,
            author: author || 'Anonymous'
        });

        await version.save();
        res.status(201).json(version);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getVersionHistory = async (req, res) => {
    try {
        const { projectId } = req.params;
        const versions = await Version.find({ project: projectId })
            .sort({ versionNumber: -1 })
            .select('-data -diff'); // Exclude heavy data for list view
        res.json(versions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getVersionDetails = async (req, res) => {
    try {
        const version = await Version.findById(req.params.id);
        if (!version) return res.status(404).json({ error: 'Version not found' });
        res.json(version);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
