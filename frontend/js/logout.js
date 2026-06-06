const logoutBtn = document.querySelector('#logout')

logoutBtn.addEventListener('click', async (e) => {
    e.preventDefault()

    try {
        const response = await fetch('http://localhost:8080/api/logout', {
            method: 'POST',
            credentials: 'include'
        })
        window.location.href = '/api/auth/github/login?logout=true';

        const data = await response.json()
        
        if (data.success) {
            window.location.href = '/'  // redirect to login/home
            localStorage.removeItem('role')
        }
    } catch (error) {
        console.error('Logout error:', error)
    }
})