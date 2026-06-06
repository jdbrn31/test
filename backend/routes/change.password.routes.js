const express = require("express")
const { use_old_password_handler } = require('../controllers/auth/change.password.controller.js')
const { verifyToken } = require("../middlewares/auth.js")

const router = express.Router()

router.post('/change-password', verifyToken, use_old_password_handler)

module.exports = router