const db = require('../config/db.js')

const findGithubUser = async (githubId) =>{
    const sql = `SELECT * FROM user_acc WHERE github_id = ?`

    const [result] = await db.query(sql,[githubId])

    return result
}

module.exports = {
    findGithubUser,
}