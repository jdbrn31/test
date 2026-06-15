const express = require('express')
const router = express.Router()
const {github_login_controller, callback_handler, check_auth} = require('../controllers/auth/github.auth.controller.js')


router.get('/github/login', github_login_controller)
router.get('/github/callback', callback_handler)
router.get('/me', check_auth)


module.exports = router