const { edit_personal, get_personal_info } = require('../../models/auth/edit.personal.model')

const get_personal_info_handler = async (req, res) => {
    const user_id = req.user.id
    try {
        const rows = await get_personal_info(user_id)
        if (rows.length > 0) {
            return res.status(200).json({ success: true, data: rows })
        } else {
            return res.status(404).json({ success: false, message: 'User not found' })
        }
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: 'Server error' })
    }
}

const update_personal_form = async (req, res) => {
    try {
        const user_id = req.user.id
        const { username, email } = req.body

        if (!user_id) {
            return res.status(400).json({
                success: false,
                message: 'Invalid ID'
            })
        }

        if (!username || !email) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required!'
            })
        }

        const result = await edit_personal({ user_id, username, email })

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: 'Information not found!'
            })
        } else if (result.changedRows === 0) {
            return res.status(200).json({
                success: true,
                message: 'No changes made'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Personal information updated successfully!'
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: 'Server error in update personal information'
        })
    }
}

module.exports = {
    get_personal_info_handler,
    update_personal_form
}