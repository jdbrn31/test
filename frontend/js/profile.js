const personal_information = document.querySelector('#personal-information-form')
const adminBtn = document.querySelector('#admin-dashboard-btn')

if(localStorage.getItem('role') !== 'admin'){
    adminBtn.style.display = 'none'
}

if(personal_information){
    personal_information.addEventListener('submit', async (e) =>{
        e.preventDefault()
        const fullname = document.querySelector('#fullname').value
        const email = document.querySelector('#email').value
        const age = document.querySelector('#age').value
        const contact = document.querySelector('#contact').value
        const address = document.querySelector('#address').value

        //VALIDATION
        if(!fullname || !email || !age || !contact || !address){
            alert('All field are required!')
            return 
        }

        try {
            const BASEURL = `http://localhost:8080/api/profile`

            const response = await fetch(BASEURL,{
                method: 'PUT',
                headers: {'Content-type' : 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                        fullname: fullname,
                        email: email,
                        age: age,
                        contact: contact,
                        address: address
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
const fullname = document.querySelector('#fullname')
const email = document.querySelector('#email')
const age = document.querySelector('#age')
const contact = document.querySelector('#contact')
const address = document.querySelector('#address')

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
            fullname.value = user.cus_fullname
            email.value    = user.cus_email
            age.value      = user.cus_age
            contact.value  = user.cus_contact
            address.value  = user.cus_address

            sidebar_name.textContent = user.cus_fullname
            sidebar_email.textContent = user.cus_email
            sidebar_avatar.textContent = user.cus_fullname.charAt(0)
        }
    
            
    } catch (error) {
        console.error('Failed to load personal info:', error)
    }
}

loadPersonalInfo() // 3. Call it on page load

// 4. On edit click, just unlock the fields (don't clear them)
edit_personal_form.addEventListener('click', async (e) => {
    e.preventDefault()

    const fields = [fullname, email, age, contact, address]
    fields.forEach(field => {
        field.removeAttribute('readonly') // ✅ unlock for editing
    })
})