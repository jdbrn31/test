const db = require('../../config/db.js')

const get_data_model = async (user_id) => {
    const sql = `
        SELECT *
        FROM appointment
        WHERE cus_id = ?
        ORDER BY appointment_date DESC
    `
    const [rows] = await db.query(sql, [user_id])
    return rows
}

module.exports = { get_data_model }