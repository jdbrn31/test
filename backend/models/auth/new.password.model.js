const db = require('../../config/db.js')


const new_password_model = async (user_id, password) =>{
    const sql = `UPDATE user_acc SET password = ? WHERE user_id = ?`
    const result = await db.query(sql,[password, user_id])
    return result

}

module.exports ={
    new_password_model
}