const db = require('../../config/db.js')

const get_data_model = async (user_id) => {
    const sql = `
        SELECT a.*
        FROM appointment a
        JOIN cus_info c
            ON a.cus_id = c.cus_id
        WHERE c.user_id = ?
        ORDER BY a.appointment_date DESC
    `

    const [rows] = await db.query(sql, [user_id])
    return rows
}

module.exports = { get_data_model }