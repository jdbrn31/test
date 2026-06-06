const express = require("express")
const {verifyToken }= require("../middlewares/auth.js")

const {get_personal_info_handler, update_personal_form} = require('../controllers/auth/edit.personal.controller.js')

const router = express.Router()

router.get('/profile', verifyToken, get_personal_info_handler)
router.put('/profile', verifyToken, update_personal_form)


module.exports = router