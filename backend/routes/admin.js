const express = require('express');
const router = express.Router();
const {
  getUsers,
  verifyDoctor,
  deactivateUser,
  activateUser,
  getAnalytics,
  getPrescriptions,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/users', getUsers);
router.put('/doctors/:id/verify', verifyDoctor);
router.put('/users/:id/deactivate', deactivateUser);
router.put('/users/:id/activate', activateUser);
router.get('/analytics', getAnalytics);
router.get('/prescriptions', getPrescriptions);

module.exports = router;

