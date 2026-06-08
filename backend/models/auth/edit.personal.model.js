const db = require('../../config/db')

const edit_personal = async ({cus_id,fullname,email,age,contact,address}) =>{
    const sql = `UPDATE cus_info SET 
    cus_fullname = ?,
    cus_email = ?,
    cus_age = ?,
    cus_contact = ?,
    cus_address = ?
    WHERE cus_id = ?`

    const values = [
        fullname.trim(),
        email.trim(),
        age.trim(),
        contact.trim(),
        address.trim(),
        cus_id
    ]

    const [result] = await db.query(sql,values)

    return result
}

const get_personal_info = async (user_id) => {
    const sql = `SELECT * FROM cus_info WHERE user_id = ?`
    const [rows] = await db.query(sql, [user_id])
    return rows
}

module.exports = {
    edit_personal,
    get_personal_info
}