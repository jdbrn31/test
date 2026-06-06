const express = require('express')
const {verifyToken} = require('../middlewares/auth.js')
const {admin_get_appointment_handler} = require('../controllers/auth/admin.get.appointment.controller.js')

const router = express.Router()

router.get('/admin-get-appointment-table', verifyToken ,admin_get_appointment_handler)
router.get('/admin-get-appointment-table', (req, res) => {
    console.log("ROUTE HIT ❗")
    res.send("OK")
})

module.exports = router