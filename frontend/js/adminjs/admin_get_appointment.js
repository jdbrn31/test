const admin_get_appointment_table_form = document.querySelector('#admin-appointment-table-form')
const appointment_table = document.querySelector('#appointment-table')
if(admin_get_appointment_table_form){
    const loadAppointments = async () =>{
        appointment_table.innerHTML = `
            <tr class="empty-row">
                <td colspan="11">Loading users...</td>
            </tr>
        `;
        try {
            const BASEURL = 'http://localhost:8080/api/admin-get-appointment-table'

            const response = await fetch(BASEURL, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json'
                },
                credentials: 'include'
            })
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const resposne_body = await response.json()
            const appointments_data = resposne_body.data
            console.log('Full response:', resposne_body);
            console.log('Data field:', resposne_body.data);
            if (!appointments_data || appointments_data.length === 0) {
                appointment_table.innerHTML = `
                    <tr class="empty-row">
                        <td colspan="11">No appointments found.</td>
                    </tr>`;
                    return;
            }
            appointment_table.innerHTML = appointments_data.map(appointment => `
                <tr>
                    <td>${appointment.appointment_id ?? '-'}</td>
                    <td>${appointment.appointment_owner_name ?? '-'}</td>
                    <td>${appointment.appointment_phone ?? '-'}</td>
                    <td>${appointment.appointment_email ?? '-'}</td>
                    <td>${appointment.appointment_pet_name ?? '-'}</td>
                    <td>${appointment.appointment_pet_type ?? '-'}</td>
                    <td>${appointment.appointment_doctor ?? '-'}</td>
                    <td>${appointment.appointment_service ?? '-'}</td>
                    <td>${appointment.appointment_date ?? '-'}</td>
                    <td>${appointment.appointment_time ?? '-'}</td>
                    <td>${appointment.appointment_note ?? '-'}</td>
                    <td>${appointment.created_at
                            ? new Date(appointment.created_at).toLocaleDateString('en-US', {
                                month: '2-digit',
                                day: '2-digit',
                                year: '2-digit'
                                })
                    : '-'}</td>
                </tr>
            `).join('');

        } catch (error) {
            console.error('Error fetching appointments:', error)
            appointment_table.innerHTML = `
                <tr class="error-row">
                    <td colspan="11">Failed to load users. Please try again.</td>
                </tr>`;
        }
    }
        loadAppointments()

}