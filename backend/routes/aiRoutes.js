const router = require('express').Router();
const { body } = require('express-validator');
const { protect, authorize } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const controller = require('../controllers/aiController');
router.use(protect, authorize('employee'));
router.post('/ask', [body('question').trim().notEmpty().isLength({ max: 2000 })], validate, controller.ask);
router.get('/history', controller.history);
module.exports = router;
