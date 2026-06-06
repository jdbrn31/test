const {cancel_booking_model} = require('../../models/auth/cancel.booking.model.js')

const cancel_booking_handler = async (req, res) =>{
    console.log('Deleting appointment ID:', req.params.id)
    const appointment_id = req.params.id


    try {
        const result = await cancel_booking_model(appointment_id)


            if(result.affectedRows === 0){
                return res.status(200).json({
                    success: false,
                    message: 'User not found!'
                })
            }
                return res.status(200).json({
                    success: true,
                    message: 'User deleted succesfully!'
                })
        
    } catch (error) {
                console.error(error)

                return res.status(500).json({
                    success: false,
                    message: 'Server error while deleteting!'
                })
    }

    
}

module.exports = {
    cancel_booking_handler
}