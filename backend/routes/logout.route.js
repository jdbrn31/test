const express = require('express')
const router = express.Router()
const logout = require('../controllers/auth/logout.controller')

router.post('/api/logout', logout)
module.exports = router