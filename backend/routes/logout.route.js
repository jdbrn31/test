const express = require('express')
const router = express.Router()

router.post('/api/logout', (req, res) => {
    res.clearCookie('token')
    req.session.destroy()
    return res.status(200).json({ success: true, message: 'Logged out successfully' })
})
module.exports = router