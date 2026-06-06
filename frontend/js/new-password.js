const new_password_form = document.querySelector('#new-password-form')

if(new_password_form){

    const BASEURL = 'http://localhost:8080/api/confirm-password'
    new_password_form.addEventListener('submit', async (e)=>{
        e.preventDefault()
        
        const new_password = document.querySelector('#new-password').value
        const confirm_new_password = document.querySelector('#confirm-password').value

        if(!new_password || !confirm_new_password){
            alert('Please input new password!')
            return
        }
        if (new_password !== confirm_new_password) {
        alert("Passwords do not match!");
        return;
}
        try {
            const response = await fetch(BASEURL,{
                method: 'PATCH',
                headers: {
                    'Content-Type' : 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    password: new_password,
                })
            })
            const data = await response.json()
            console.log('Response data:', data)   // shows the server's exact error message

            if (!response.ok) {
                alert(data.message || 'Failed to update password. Please try again.')
                return
            }
            if(data.success){
            alert('Password changed successfully!')
            new_password_form.reset()
            document.querySelector('#new-password-overlay').style.display = 'none'
        }
        } catch (error) {
                console.error('Server error while fetching API', error)
        }
    })
}
