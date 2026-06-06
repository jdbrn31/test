const db = require('../config/db.js')

const create_github_user = async (githubUser) => {
    const sql = `INSERT INTO user_acc (github_id, username, avatar_url) VALUES (?, ?, ?)`

        const [result] = await db.query(sql, [
            githubUser.id,
            githubUser.login,
            githubUser.avatar_url
        ])

    return result
}

module.exports = {
    create_github_user,
}
