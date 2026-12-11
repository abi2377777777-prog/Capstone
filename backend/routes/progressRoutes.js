const router = require('express').Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const controller = require('../controllers/progressController');
router.use(protect);
router.get('/me', controller.mine);
router.get('/:employeeId', authorize('admin'), controller.employee);
module.exports = router;
