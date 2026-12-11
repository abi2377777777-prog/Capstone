const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
router.post('/register', [body('name').trim().notEmpty().isLength({ max: 100 }), body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 8 })], validate, auth.register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, auth.login);
router.get('/me', protect, auth.me);
module.exports = router;
