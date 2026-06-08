document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.cancel-button')
    

    if (!btn) return

    const appointmentId = btn.dataset.id
    const BASEURL = `/api/cancel-appointment/${appointmentId}`
            
    try {
        const response = await fetch(BASEURL,{
            method: 'DELETE',
            credentials: 'include'
        })

        
        const data = await response.json()
    } catch (error) {
        console.error('Server Error While deleting record', error)
    }
})