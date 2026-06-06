const appointments_form = document.querySelector('#appointments-form');

if (appointments_form) {
  const BASEURL = 'http://localhost:8080/api/get-appointment-data';
  const tbody = appointments_form.querySelector('tbody');

  // ✅ Event listener registered ONCE, outside loadAppointments
  tbody.addEventListener('click', async (e) => {
    const btn = e.target.closest('.cancel-button');
    if (!btn) return;

    const appointmentId = btn.dataset.id;
    const confirmed = confirm(`Cancel appointment #${appointmentId}?`);
    if (!confirmed) return;

    btn.disabled = true;
    btn.textContent = 'Cancelling…';

    try {
      const response = await fetch(
        `http://localhost:8080/api/cancel-appointment/${appointmentId}`,
        {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
        }
      );

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      // ✅ Remove the row visually after successful cancellation
      btn.closest('tr').remove();

    } catch (error) {
      console.error('Failed to cancel appointment:', error);
      btn.disabled = false;
      btn.textContent = 'Cancel';
      alert('Failed to cancel. Please try again.');
    }
  });

  const loadAppointments = async () => {
    // Show loading state
    tbody.innerHTML = `
      <tr class="loading-row">
        <td colspan="11">Loading appointments…</td>
      </tr>`;

    try {
      const response = await fetch(BASEURL, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const appointments = await response.json();

      console.log('STATUS:', response.status);
      console.log('DATA:', appointments);

      if (!appointments || appointments.length === 0) {
        tbody.innerHTML = `
          <tr class="empty-row">
            <td colspan="11">No appointments found.</td>
          </tr>`;
        return;
      }

      tbody.innerHTML = appointments.map(appt => {
        const appointmentDate = new Date(appt.appointment_date);
        const today = new Date();

        // Remove time part for fair comparison
        today.setHours(0, 0, 0, 0);
        appointmentDate.setHours(0, 0, 0, 0);

        const isPast = appointmentDate < today;

        return `
          <tr>
            <td data-label="Appointment ID">${appt.appointment_id ?? '—'}</td>
            <td data-label="Fur parent">${appt.appointment_owner_name ?? '—'}</td>
            <td data-label="Phone">${appt.appointment_phone ?? '—'}</td>
            <td data-label="Fur baby's name">${appt.appointment_pet_name ?? '—'}</td>
            <td data-label="Fur type">${appt.appointment_pet_type ?? '—'}</td>
            <td data-label="Doctor">${appt.appointment_doctor ?? '—'}</td>
            <td data-label="Service">${appt.appointment_service ?? '—'}</td>
            <td data-label="Date">${appt.appointment_date
              ? new Date(appt.appointment_date).toLocaleDateString('en-US', {
                  month: '2-digit',
                  day: '2-digit',
                  year: '2-digit',
                })
              : '—'}</td>
            <td data-label="Time">${appt.appointment_time ?? '—'}</td>
            <td data-label="Notes">${appt.appointment_note ?? '—'}</td>
            <td data-label="Cancel">
              <button
                class="cancel-button"
                data-id="${appt.appointment_id}"
                type="button"
                ${isPast ? 'disabled' : ''}
              >Cancel</button>
            </td>
          </tr>
        `;
      }).join('');

    } catch (error) {
      console.error('Failed to load appointments:', error);
      tbody.innerHTML = `
        <tr class="error-row">
          <td colspan="11">Failed to load appointments. Please try again.</td>
        </tr>`;
    }
  };

  loadAppointments();
}