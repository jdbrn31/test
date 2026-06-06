const express = require('express')

const { verifyToken } = require("../middlewares/auth.js")

const {cancel_booking_handler} = require('../controllers/auth/cancel.booking.controller.js')

const router = express.Router()

router.delete('/cancel-appointment/:id', verifyToken, cancel_booking_handler)

module.exports = router