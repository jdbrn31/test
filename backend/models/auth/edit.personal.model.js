const db = require('../../config/db')

const edit_personal = async ({ user_id, username, email }) => {
    const sql = `UPDATE user_acc SET 
    username = ?,
    email = ?
    WHERE user_id = ?`

    const values = [
        username.trim(),
        email.trim(),
        user_id
    ]

    const [result] = await db.query(sql, values)

    return result
}

const get_personal_info = async (user_id) => {
    const sql = `SELECT user_id, email, username, avatar_url, role FROM user_acc WHERE user_id = ?`
    const [rows] = await db.query(sql, [user_id])
    return rows
}

module.exports = {
    edit_personal,
    get_personal_info
}