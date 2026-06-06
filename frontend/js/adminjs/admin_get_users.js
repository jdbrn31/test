const admin_users_table_form = document.querySelector('#admin-users-table');
const users_table = document.querySelector('#users_table');

if (admin_users_table_form) {
    const loadUsers = async () => {
        const BASEURL = 'http://localhost:8080/api/get-all-users';
        users_table.innerHTML = `
            <tr class="empty-row">
                <td colspan="11">Loading users...</td>
            </tr>
        `;

        try {
            const response = await fetch(BASEURL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const response_body = await response.json();
            const users_data = response_body.data; // ✅ extract the array
            console.log('Full response:', response_body);       // check the whole object
            console.log('Data field:', response_body.data);
            if (!users_data || users_data.length === 0) {
                users_table.innerHTML = `
                    <tr class="empty-row">
                        <td colspan="11">No users found.</td>
                    </tr>`;
                    return;
            }

                users_table.innerHTML = users_data.map(user => `
                    <tr>
                    <td>${user.user_id ?? '-'}</td>
                    <td>${user.role ?? '-'}</td>
                    <td>${user.email ?? '-'}</td>
                    <td>${user.github_id ?? '-'}</td>
                    <td>${user.username ?? '-'}</td>
                    </tr>
                    `).join('');

        } catch (error) {
            console.error('Failed to load users:', error);
            users_table.innerHTML = `
                <tr class="error-row">
                    <td colspan="11">Failed to load users. Please try again.</td>
                </tr>`;
        }
    };

    loadUsers();
}