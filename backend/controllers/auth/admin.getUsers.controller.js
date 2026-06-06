const {admin_getUsers_model} = require('../../models/auth/admin.getUsers.model.js')

const admin_getUsers_handler = async (req, res) =>{
    try {
        const result = await admin_getUsers_model()

        if(!result || result.length === 0){
            return res.status(404).json({
                success: false,
                message: 'No users found!'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Successfully fetch users table',
            data: result
            
        })
    } catch (error) {
            console.error(error)
            return res.status(500).json({
                success: false,
                message: 'Server Error while fetching all users from admin acces'
            })
    }
}

module.exports = {
    admin_getUsers_handler
}