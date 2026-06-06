const db = require('../../config/db.js')

const cancel_booking_model = async (id)=>{
    const sql = `DELETE FROM appointment WHERE appointment_id = ?`

    const [rows] = await db.query(sql,[id])

    return rows
}

module.exports = {
    cancel_booking_model
}