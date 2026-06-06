const db = require('../../config/db.js')

const use_old_password_model = async (userId) =>{
    const sql = `SELECT * FROM user_acc WHERE user_id = ?`

    const [result] = await db.query(sql,[userId])

    return result
}

module.exports = {
    use_old_password_model
}