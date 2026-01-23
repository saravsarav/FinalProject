const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const versionController = require('../controllers/versionController');

// Project Routes
router.post('/projects', projectController.createProject);
router.get('/projects', projectController.listProjects);
router.get('/projects/:id', projectController.getProject);

// Version Routes
router.post('/projects/:projectId/versions', versionController.createVersion);
router.get('/projects/:projectId/history', versionController.getVersionHistory);
router.get('/versions/:id', versionController.getVersionDetails);

module.exports = router;
