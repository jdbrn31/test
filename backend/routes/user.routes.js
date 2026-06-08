const express = require('express')
const { login, register, getProtectedData } = require('../controllers/auth/user.controller.index')
const { verifyToken, verifyAdmin } = require('../middlewares/auth.js')
const {login_limiter, register_limiter} = require('../middlewares/rateLimiter.js')
const router = express.Router()


router.post('/api/login', login_limiter, login)
    
router.post('/api/register', register_limiter, register)
router.get('/api/protected', verifyToken, verifyAdmin, getProtectedData)

module.exports = router