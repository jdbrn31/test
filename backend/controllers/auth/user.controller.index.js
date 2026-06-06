const login = require('./user.login.controller')
const register = require('./user.register.controller')
const getProtectedData = require('./user.protected.controller')
const { update_personal_form, get_personal_info_handler } = require('./edit.personal.controller.js')
const {get_appointment_data_handler} = require('./get.appointment.data.controller.js')
const {use_old_password_handler} = require('./change.password.controller.js')
const {new_password_handler} = require('./new.password.controller.js')
const {cancel_booking_handler} = require('./cancel.booking.controller.js')
const {admin_getUsers_handler} = require('./admin.getUsers.controller.js')
const {admin_get_cus_info_handler} = require('./admin.getCusInfo.controller.js')
const {admin_get_appointment_handler} = require('./admin.get.appointment.controller.js')

module.exports = { 
    login, register, 
    getProtectedData, 
    get_personal_info_handler, 
    update_personal_form, 
    get_appointment_data_handler,
    use_old_password_handler,
    new_password_handler,
    cancel_booking_handler,
    admin_getUsers_handler,
    admin_get_cus_info_handler,
    admin_get_appointment_handler
}