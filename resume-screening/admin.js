// Demo admin dashboard logic for Smart Hiring
// In a real app, this would fetch from a backend

document.addEventListener('DOMContentLoaded', function() {
    // Demo: get users from localStorage (as in register page)
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    let totalScreened = parseInt(localStorage.getItem('totalScreened') || '0');
    let totalShortlisted = parseInt(localStorage.getItem('totalShortlisted') || '0');

    function updateStats() {
        document.getElementById('totalUsers').textContent = users.length;
        document.getElementById('totalScreened').textContent = totalScreened;
        document.getElementById('totalShortlisted').textContent = totalShortlisted;
    }

    function renderUsers() {
        const tbody = document.querySelector('#usersTable tbody');
        tbody.innerHTML = '';
        users.forEach((user, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${user.name}</td><td>${user.email}</td><td>${user.role}</td><td>${user.company}</td><td><button class="admin-delete-btn" data-idx="${idx}">Delete</button></td>`;
            tbody.appendChild(tr);
        });
    }

    // Initial render
    updateStats();
    renderUsers();

    // Delete user
    document.getElementById('usersTable').addEventListener('click', function(e) {
        if (e.target.classList.contains('admin-delete-btn')) {
            const idx = parseInt(e.target.getAttribute('data-idx'));
            if (confirm('Are you sure you want to delete this user?')) {
                users.splice(idx, 1);
                localStorage.setItem('users', JSON.stringify(users));
                updateStats();
                renderUsers();
            }
        }
    });

    // Reset all stats
    document.getElementById('resetStatsBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to reset all stats and users?')) {
            users = [];
            totalScreened = 0;
            totalShortlisted = 0;
            localStorage.setItem('users', '[]');
            localStorage.setItem('totalScreened', '0');
            localStorage.setItem('totalShortlisted', '0');
            updateStats();
            renderUsers();
        }
    });
});
