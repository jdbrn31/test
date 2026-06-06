const db = require('../../config/db.js')

const github_get_personal_info = async (user_id) => {
    const sql = `SELECT * FROM cus_info WHERE user_id = ?`
    const [rows] = await db.query(sql, [user_id])
    return rows
}

module.exports = {
    github_get_personal_info
}