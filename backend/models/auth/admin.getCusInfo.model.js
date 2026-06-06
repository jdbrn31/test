const db = require('../../config/db.js')

const admin_get_cus_info_model = async () =>{
    const sql = `SELECT * FROM cus_info`
    const [result] = await db.query(sql)
    return result
}

module.exports = {
    admin_get_cus_info_model
}