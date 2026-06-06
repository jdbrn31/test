const express = require('express')
const {verifyToken} = require('../middlewares/auth.js')
const {admin_get_cus_info_handler} = require('../controllers/auth/admin.getCusInfo.controller.js')
const router = express.Router()

router.get('/admin-get-all-customer-info',verifyToken ,admin_get_cus_info_handler)

module.exports = router