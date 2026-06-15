const express = require('express')
const path = require('path')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const helmet = require('helmet')
require('dotenv').config()

const userRoutes = require('./backend/routes/user.routes.js')
//const customerRoutes = require('./backend/routes/customer.route.js')
const appointmentRoutes = require('./backend/routes/appointment.route.js')
const personalInfoRoutes = require('./backend/routes/update.personal.route.js')
const getAppointmentDataRoutes = require('./backend/routes/get.appointment.data.route.js')
const changePasswordRoutes = require('./backend/routes/change.password.routes.js')
const confirmPasswordRoutes = require('./backend/routes/new.password.route.js')
const logoutRoutes = require('./backend/routes/logout.route.js')
const cancelBookingRoutes = require('./backend/routes/cancel.booking.route.js')
const adminGetusersRoute = require('./backend/routes/admin.getUsers.route.js')
//const adminGetCusInfoRoute = require('./backend/routes/admin.getCusInfo.route.js')
const adminGetAppointmentRoute = require('./backend/routes/admin.get.appointment.route.js')
const githubOauthLoginRoute = require('./backend/routes/github.auth.route.js')


const app = express()
app.set('trust proxy', 1)

app.use(cors({
    origin: [
        'http://localhost:8080',
        'https://occupations-overcome-toilet-concerts.trycloudflare.com'
    ],
    credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(helmet())


app.use(
    session({
        secret: process.env.SESSION_SECRET_KEY,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        }
    })
)

console.log("SESSION_SECRET:", process.env.SESSION_SECRET_KEY)

app.use(userRoutes)
//app.use('/api', customerRoutes)
app.use('/api', appointmentRoutes)
app.use('/api', personalInfoRoutes)
app.use('/api', getAppointmentDataRoutes)
app.use('/api', changePasswordRoutes)
app.use('/api', confirmPasswordRoutes)
app.use(logoutRoutes)
app.use('/api', cancelBookingRoutes)
app.use('/api', adminGetusersRoute)
//app.use('/api', adminGetCusInfoRoute)
app.use('/api', adminGetAppointmentRoute)
app.use('/api/auth', githubOauthLoginRoute)







app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', '/pages/main-page.html'))
})

app.use(express.static(path.join(__dirname, 'frontend')))
const port = process.env.PORT || 8080
app.listen(port, () => {
    
    console.log(`Server running on port ${port}`)
})