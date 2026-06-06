const db = require('../../config/db.js')

const admin_get_appointment_model = async ()=>{
    const sql = `SELECT * FROM appointment`
    const [result] = await db.query(sql)

    return result
}

module.exports = {
    admin_get_appointment_model
}