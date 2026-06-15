
const logout = (req, res) => {
    res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
    });
    req.session.destroy()

    return res.status(200).json({ success: true, message: 'Logged out' });
};

module.exports = logout;