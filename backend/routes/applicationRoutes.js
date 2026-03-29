const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
  createApplication, 
  getApplications,
  updateApplication,
  submitApplication,
  getApplicationById
} = require('../controllers/applicationController');

router.post('/', auth, createApplication);
router.get('/', auth, getApplications);
router.get('/:id', auth, getApplicationById);
router.put('/:id', auth, updateApplication);
router.post('/:id/submit', auth, submitApplication);

module.exports = router;
