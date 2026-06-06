const express = require("express")
const {get_appointment_data_handler} = require("../controllers/auth/get.appointment.data.controller.js")
const {verifyToken }= require("../middlewares/auth.js")

const router = express.Router()

router.get('/get-appointment-data', verifyToken, get_appointment_data_handler)
console.log("✅ getAppointmentDataRoutes LOADED");
console.log("🔥 getAppointmentDataRoutes FILE LOADED")

module.exports = router