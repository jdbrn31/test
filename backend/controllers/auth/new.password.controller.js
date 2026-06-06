const { new_password_model } = require('../../models/auth/new.password.model.js')
const bcrypt = require('bcrypt')

const new_password_handler = async (req, res) => {
    console.log('Body:', req.body)       // check if password exists
    console.log('User:', req.user)       
    const user_id = req.user.id
    const { password } = req.body

    if (!password) {
        return res.status(400).json({
            success: false,
            message: 'Input valid password!'
        })
    }

    // Password validation (min 8 chars, at least one number and special character)
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            success: false,
            message: 'Password must be at least 8 characters and include a number and special character.'
        })
    }

    try {
        const hashedNewPassword = await bcrypt.hash(password, 10)
        const [result] = await new_password_model(user_id, hashedNewPassword)

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found!'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Successfully changed password!'
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: 'Server error in the new password controller'
        })
    }
}

module.exports = { new_password_handler }