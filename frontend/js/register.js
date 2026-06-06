const user_register = document.querySelector('#user_register')

if (user_register) {
    user_register.addEventListener('submit', async (e) => {
        e.preventDefault()
        try {
            const email = document.querySelector('#register_email').value
            const password = document.querySelector('#register_password').value

            if (!email || !password) {
                alert('All fields are required!')
                return
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.')
                return
            }

            // Password validation
            const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/
            if (!passwordRegex.test(password)) {
                alert('Password must be at least 8 characters and include a number and special character.')
                return
            }

            const response = await fetch('http://localhost:8080/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })

            // ✅ Read server message before checking status
            const data = await response.json()

            if (!response.ok) {
                alert(data.message || 'Registration failed.')
                return
            }

            console.log('Registered:', data)
            alert('Registered successfully!')
            window.location.href = '/'  // redirect to login after success

        } catch (error) {
            console.error('Register failed:', error)
            alert('A network error occurred. Please try again.')
        }
    })
}