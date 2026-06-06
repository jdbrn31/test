const db = require('../../config/db.js')

const admin_getUsers_model = async () =>{
        const sql = `SELECT * FROM user_acc`
        const [result] = await db.query(sql)

        return result
}

module.exports = {
    admin_getUsers_model
}