    const {edit_personal, get_personal_info} = require('../../models/auth/edit.personal.model')


    const get_personal_info_handler = async (req, res) =>{
    const cus_id = req.user.id
    try {
        const rows = await get_personal_info(cus_id)
        if (rows.length > 0) {
            return res.status(200).json({ success: true, data: rows })
        } else {
            return res.status(404).json({ success: false, message: 'User not found' })
        }
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: 'Server error' })
    }

}
    const update_personal_form = async (req, res) =>{
        try {
            //    Extract customer ID from URL parameters
    //    const cus_id = req.params.id
            const user_id = req.user.id 
        
    // 3. Extract required fields from request body
    //    const { fullname, email, age, contact, address } = req.body
            const {
                fullname,
                email,
                age,
                contact,
                address
        } = req.body

    // 4. Validate customer ID
    //    IF cus_id is missing or invalid
    //        RETURN response 400 (Bad Request)
            if(!user_id){
                return res.status(400).json({
                    success: false,
                    message: 'Invalid ID'
                })
            }

    // 5. Validate all input fields
    //    IF any of the following fields are empty or missing:
    //        fullname, email, age, contact, address
    //        RETURN response 400 (Bad Request)
            if(!fullname || !email || age===undefined || !contact || !address){
                return res.status(400).json({
                    success: false,
                    message: 'All fields are required!'
                })
            }

    // 6. Call model function to update database
    //    Pass cus_id + all fields to edit_personal()
    //    result = await edit_personal(cus_id, fullname, email, age, contact, address)
            const result = await edit_personal({
                user_id,
                fullname,
                email,
                age,
                contact,
                address
            })

    // 7. Check database result
    //    IF result.affectedRows == 0
    //        RETURN response 404
            if(result.affectedRows == 0){
                return res.status(404).json({
                    success: false,
                    message: 'Information not found!'
                })
            }

    //    ELSE IF result.changedRows == 0
    //        RETURN response 200
            else if(result.changedRows === 0){
                return res.status(200).json({
                    success: true,
                    message: 'No changes made'
                })
            }

    // 8. If update is successful
    //    RETURN response 200
                res.status(200).json({
                    success: true,
                    message: 'Personal information updated succesfully!',
                })


        } catch (error) {
    // 9. Handle errors
            console.error(error);
    //    IF any exception occurs
            return res.status(500).json({
                success: false,
                message: 'Server error in update personal information' , error
            })

        }
    }

    module.exports = {
        get_personal_info_handler, 
        update_personal_form
    }