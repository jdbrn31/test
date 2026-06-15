const express = require('express')
const {verifyToken} = require('../middlewares/auth.js')
const {admin_getUsers_handler} = require('../controllers/auth/admin.getUsers.controller.js')
const router = express.Router()

router.get('/get-all-users',verifyToken ,admin_getUsers_handler)
console.log("ROUTE HIT")

module.exports = router