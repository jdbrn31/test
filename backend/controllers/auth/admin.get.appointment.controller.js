const {admin_get_appointment_model} = require('../../models/auth/admin.get.appointment.model.js')

const admin_get_appointment_handler = async (req, res) =>{
    try {
        
        const result = await admin_get_appointment_model()
        console.log("APPOINTMENTS FROM DB:", result)
        if(!result || result.length === 0){
            return res.status(404).json({
                success: false,
                message: 'No appointments found!'
            })
        }
        return res.status(200).json({
            success: true,
            message: 'Successfully fetch appointments table',
            data: result
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json(({
            success: false,
            message: 'Server error while fetching appointments table'
        }))
    }
}

module.exports = {
    admin_get_appointment_handler
}