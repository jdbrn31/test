const user_register = require('../../models/auth/user.register.model')

const register = async (req, res) => {
    try {
        console.log('Body:', req.body)  
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required' })
        }
         // Password validation (min 8 chars, at least one number and special character)
        const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters and include a number and special character.'
            })
        }

        const result = await user_register({ email, password })

        if (!result.success) {
            return res.status(409).json({ success: false, message: result.message })
        }

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            insertId: result.insertId
        })
    } catch (error) {
        console.error('[register]', error)
        return res.status(500).json({ success: false, message: 'Server error' })
    }
}

module.exports = register