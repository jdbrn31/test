const express = require("express")

const {verifyToken }= require("../middlewares/auth.js")
const {save_customer } = require("../controllers/customer.info.controller")

const router = express.Router()

router.post("/customer/save-customer", verifyToken, save_customer)

module.exports = router