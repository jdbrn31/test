const admin_customers_table_form = document.querySelector('#admin-customers-table')
const customers_table = document.querySelector('#customers-table')
if(admin_customers_table_form){
    const loadCustomers = async () =>{
        const BASEURL = 'http://localhost:8080/api/admin-get-all-customer-info'

        customers_table.innerHTML = `
            <tr class="empty-row">
                <td colspan="11">Loading customers information...</td>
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
const customer_data = response_body.data;

console.log(customer_data);

if (!customer_data || customer_data.length === 0) {
    customers_table.innerHTML = `
        <tr class="empty-row">
            <td colspan="11">No users found.</td>
        </tr>`;
    return;
}

customers_table.innerHTML = customer_data.map(customer => `
    <tr>
        <td>${customer.cus_id ?? '-'}</td>
        <td>${customer.cus_fullname ?? '-'}</td>
        <td>${customer.cus_email ?? '-'}</td>
        <td>${customer.cus_age ?? '-'}</td>
        <td>${customer.cus_address ?? '-'}</td>
        <td>${customer.cus_contact ?? '-'}</td>
    </tr>
`).join('');
            
            console.log(customer_data)
        } catch (error) {
            console.error('Failed to load users:', error);
            customers_table.innerHTML = `
                <tr class="error-row">
                    <td colspan="11">Failed to load users. Please try again.</td>
                </tr>`;
        }
    }
    loadCustomers()
}