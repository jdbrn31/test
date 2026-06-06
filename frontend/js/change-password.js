const overlay = document.querySelector('#change-password-overlay')
const openBtn = document.querySelector('a[href="#change-password"]')
const closeBtn = document.querySelector('#close-change-password')
const toggleBtn = document.querySelector('#toggle-old-password')
const oldPasswordInput = document.querySelector('#old-password')
const form = document.querySelector('#change-password-form')
const newOverlay = document.querySelector('#new-password-overlay')
const newCloseBtn = document.querySelector('#cancel-new-password')
const newPasswordInput = document.querySelector('#new-password')
const confirmPasswordInput = document.querySelector('#confirm-password')
const newForm = document.querySelector('#new-password-form')
const incorrect_warning = document.querySelector('#incorrect-warning')

// OPEN MODAL
if (openBtn) {
    openBtn.addEventListener('click', (e) => {
        e.preventDefault()
        overlay.classList.add('active')
        oldPasswordInput.value = ''
        oldPasswordInput.focus()
    })
}

// CLOSE MODAL
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active')
    })
}

// CLOSE ON OUTSIDE CLICK
overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) {
        overlay.classList.remove('active')
    }
})

// TOGGLE PASSWORD
toggleBtn?.addEventListener('click', () => {
    const isPassword = oldPasswordInput.type === 'password'
    oldPasswordInput.type = isPassword ? 'text' : 'password'
    toggleBtn.textContent = isPassword ? '🙈' : '👁'
})

newOverlay?.addEventListener('click', (e) => {
    if (e.target === newOverlay) {
        newOverlay.classList.remove('active')
    }
})

// FORM SUBMIT (MAIN FIX)
if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault()

        console.log('SUBMIT FIRED')

        const oldPassword = oldPasswordInput.value.trim()

        if (!oldPassword) {
            alert('Please enter your current password')
            return
        }

        try {
            const response = await fetch('/api/change-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    password: oldPassword
                })
            })

            const data = await response.json()

            console.log('STATUS:', response.status)
            console.log('RESPONSE:', data)

            if (!response.ok) {
                incorrect_warning.textContent = 'Invalid password!'
                return
            }

            alert(data.message)
            if (data.success) {
    overlay.classList.remove('active')

    // reset old password field
    oldPasswordInput.value = ''

    // OPEN NEW PASSWORD MODAL
    newOverlay.classList.add('active')

    // focus new password input
    newPasswordInput.focus()
}
            

        } catch (error) {
            console.error('Error:', error)
            alert('Server error')
        }
    })
}