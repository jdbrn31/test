const express = require("express")
const { new_password_handler } = require('../controllers/auth/new.password.controller.js')
const { verifyToken } = require("../middlewares/auth.js")

const router = express.Router()

router.patch('/confirm-password', verifyToken, new_password_handler)

module.exports = router