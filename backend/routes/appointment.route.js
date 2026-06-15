const express = require("express")
const appointment = require("../controllers/auth/appointment.controller.js")
const {verifyToken }= require("../middlewares/auth.js")

const router = express.Router()

router.get('/check', verifyToken, (req, res) => {
    res.json({ success: true, user: req.user });
});
router.post('/appointment-submit', verifyToken, appointment)


module.exports = router