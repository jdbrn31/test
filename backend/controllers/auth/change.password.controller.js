const { use_old_password_model } = require('../../models/auth/change.password.model')
const bcrypt = require('bcrypt')

const use_old_password_handler = async (req, res) => {

    console.log('🔥 CONTROLLER HIT')
    console.log('req.user:', req.user)

    const { password } = req.body
    const user_id = req.user.id

    if (!password) {
        return res.status(400).json({
            success: false,
            message: 'Please input valid old password'
        })
    }

    try {
        const result = await use_old_password_model(user_id)

        if (!result || result.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        const user = result[0]

        const isMatch = await bcrypt.compare(password, user.password)

        console.log('PASSWORD MATCH:', isMatch)

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'incorrect password'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Password verified successfully'
        })

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }
}

module.exports = {
    use_old_password_handler
}