const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

// Verify logged-in user
const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.token;

        console.log('cookies:', req.cookies);

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'No token provided'
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET_KEY);
        
        console.log('decoded:', decoded);
     

        req.user = decoded;

        next();

    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired!'
            });
        }

        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
};
// Verify admin role
const verifyAdmin = (req, res, next) => {

    // Check admin role
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied'
        });
    
    }
    next();
};

module.exports = {
    verifyToken,
    verifyAdmin
}