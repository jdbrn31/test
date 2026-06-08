const { get_data_model } = require('../../models/auth/get.appointment.data.js')

const get_appointment_data_handler = async (req, res) => {
    try {
        console.log('req.user:', req.user)
        const user_id = req.user.id
        const appointments = await get_data_model(user_id)

        if (!appointments || appointments.length === 0) {
            return res.status(404).json({ message: 'No appointments found.' })
        }

        return res.status(200).json(appointments)

    } catch (error) {
        console.error('Error fetching appointments:', error)
        return res.status(500).json({ message: 'Internal server error.' })
    }
}

module.exports = { get_appointment_data_handler }