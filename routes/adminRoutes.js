const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/authMiddleware')
const { signUpAdmin, loginAdmin, getProfile, getAdminDashboard } = require('../controllers/adminController')

router.post('/signup',signUpAdmin)
router.post('/login',loginAdmin)

router.get('/profile',getProfile)
router.get('/dashboard',getAdminDashboard)

module.exports = router;