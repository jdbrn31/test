const rateLimit = require('express-rate-limit')

const login_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many request!'
})
const register_limiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 100, // For testing purposes
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many registration attempts. Try again later.'
})

const api_limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100, //for testing purposes
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many api request!'
})
module.exports = {
    login_limiter,
    register_limiter,
    api_limiter
}