const personal_information = document.querySelector('#personal-information-form')
const adminBtn = document.querySelector('#admin-dashboard-btn')

if(localStorage.getItem('role') !== 'admin'){
    adminBtn.style.display = 'none'
}

if(personal_information){
    personal_information.addEventListener('submit', async (e) =>{
        e.preventDefault()
        const username = document.querySelector('#username').value
        const email = document.querySelector('#email').value

        //VALIDATION
        if(!username || !email){
            alert('All field are required!')
            return 
        }

        try {
            const BASEURL = `/api/profile`

            const response = await fetch(BASEURL,{
                method: 'PUT',
                headers: {'Content-type' : 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                        username: username,
                        email: email
                })
            })

            const data = await response.json()
            console.log('Profile.js',data)
        } catch (error) {
            console.error('Server error in edit profile', error)
        }
    })
}

// 1. DOM elements at the top
const edit_personal_form = document.querySelector('#edit-personal-form')
const username = document.querySelector('#username')
const email = document.querySelector('#email')

// 2. Fetch and populate fields from DB
const loadPersonalInfo = async () => {
    try {
        const sidebar_name = document.querySelector('#sidebar-name')
        const sidebar_email = document.querySelector('#sidebar-email')
        const sidebar_avatar = document.querySelector('#sidebar-avatar')
        const response = await fetch('/api/profile', {
            method: 'GET',
            credentials: 'include'
        })

        console.log('Status:', response.status) 
        const result = await response.json()
        console.log('Result:', result)     

        if (result.success) {
            const user = result.data[0]

            console.log('user object:', user)
            username.value = user.username
            email.value    = user.email

            sidebar_name.textContent = user.username || user.email
            sidebar_email.textContent = user.email
            sidebar_avatar.textContent = user.username.charAt(0).toUpperCase()
        }

    } catch (error) {
        console.error('Failed to load personal info:', error)
    }
}

loadPersonalInfo() // 3. Call it on page load

// 4. On edit click, just unlock the fields (don't clear them)
edit_personal_form.addEventListener('click', async (e) => {
    e.preventDefault()

    const fields = [username, email]
    fields.forEach(field => {
        field.removeAttribute('readonly') // unlock for editing
    })
})