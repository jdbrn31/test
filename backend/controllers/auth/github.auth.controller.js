const {create_github_user} = require('../../services/githubAuthRegister.model.js')
const {findGithubUser} = require('../../services/githubAuthLogin.model.js')
const {github_get_personal_info} = require('../../models/auth/github.get.cusinfo.model.js')
const jwt = require('jsonwebtoken')


const authorizeURL = "https://github.com/login/oauth/authorize";
const tokenURL = "https://github.com/login/oauth/access_token";
const apiURL = "https://api.github.com/user";
require('dotenv').config()

const github_login_controller = async (req, res)=>{
    const wasLoggedOut = req.query.logout === 'true';

    console.log('github_login_controller hit')
    const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: `${process.env.BASE_URL}/api/auth/github/callback`,
    scope: "read:user user:email",
    });

    console.log(`${process.env.BASE_URL}/api/auth/github/callback`);

    if (wasLoggedOut) {
        params.append('prompt', 'login');
    }

    res.redirect(`${authorizeURL}?${params}`);
}


/* <---------Callback---------> */
const callback_handler = async (req, res) => {
    const code = req.query.code;
    if (!code) return res.redirect('/index.html');

    try {
        // 1. Exchange code for token
        const tokenRes = await fetch(tokenURL, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                'User-Agent': 'node.js'
            },
            body: JSON.stringify({
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code
            })
        });

        const { access_token } = await tokenRes.json();

        // 2. Get GitHub profile
        const profileRes = await fetch(apiURL, {
            headers: { Authorization: `Bearer ${access_token}` }
        });

        const data = await profileRes.json();

        // 3. Find or create user
        let user = await findGithubUser(data.id);

        if (user.length === 0) {
            await create_github_user(data);
            user = await findGithubUser(data.id);
        }

        // 4. Issue JWT
        const token = jwt.sign(
            { id: user[0].user_id, role: user[0].role },
            process.env.JWT_SECRET_KEY,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        // 5. NOW check personal info (AFTER user exists)
        const rows = await github_get_personal_info(user[0].user_id);
        console.log("USER ID:", user[0].user_id);
        if (rows.length > 0) {
            return res.redirect('/pages/main-page.html');
        }

    } catch (err) {
        console.error('OAuth error:', err);
        return res.status(500).send('OAuth error');
    }
    console.log("CLIENT ID:", process.env.GITHUB_CLIENT_ID)
    console.log("CALLBACK:", process.env.GITHUB_CALLBACK_URL)
};


/* <---------Check Auth (session check)---------> */
const check_auth = (req, res) => {
    console.log('Cookies received:', req.cookies)
    const token = req.cookies.token

    if (!token) {
        console.log('No token cookie found')
        return res.status(401).json({ success: false, message: 'No token provided' })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        console.log('Decoded:', decoded)
        return res.json({
            success: true,
            user: {
                id: decoded.id,
                email: decoded.email || null,
                role: decoded.role
            }
        })
    } catch (err) {
        console.log('JWT verify error:', err.message)
        return res.status(401).json({ success: false, message: 'Invalid or expired token' })
    }
}


module.exports = {
    github_login_controller,
    callback_handler,
    check_auth,
}