const {admin_get_cus_info_model} = require('../../models/auth/admin.getCusInfo.model')

const admin_get_cus_info_handler = async (req, res) =>{
    try {
        const result = await admin_get_cus_info_model()

        if(!result || result.length === 0){
            return res.status(404).json({
                success: false,
                message: 'No customers found!'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Successfully fetch customers information',
            data: result
        })
    } catch (error) {
            console.error(error)
            return res.status(500).json({
                success: false,
                message: 'Server Error while fetching all customers information from admin access'
                
            })
    
    }
}


module.exports = {
    admin_get_cus_info_handler
}