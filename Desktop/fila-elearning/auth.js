// Login form handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        
        // Remove previous messages
        const existingMsg = document.querySelector('.error-message, .success-message');
        if (existingMsg) existingMsg.remove();
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Debug: Log what we're checking
        console.log('Attempting login with:', username);
        console.log('Registered users:', users);
        
        // Find user by username, email, or fullname
        const user = users.find(u => 
            (u.username === username || u.email === username || u.fullname === username) && 
            u.password === password
        );
        
        if (user) {
            // Re-read fresh user data from users array to get latest passwordChanged status
            const freshUser = users.find(u => u.username === user.username) || user;
            // Store logged in user
            localStorage.setItem('currentUser', JSON.stringify(freshUser));
            showMessage('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                // Check if first login (password not changed yet)
                if (!freshUser.passwordChanged && freshUser.role !== 'admin') {
                    window.location.href = 'change-password.html';
                } else if (freshUser.role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else if (freshUser.role === 'teacher') {
                    window.location.href = 'teacher-dashboard.html';
                } else {
                    window.location.href = 'home.html';
                }
            }, 1000);
        } else {
            showMessage('Invalid username or password!', 'error');
            console.log('Login failed. Check console for registered users.');
        }
    });
}

function showMessage(message, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = type === 'error' ? 'error-message' : 'success-message';
    msgDiv.textContent = message;
    
    const form = document.querySelector('form');
    form.parentNode.insertBefore(msgDiv, form);
}

// Check if user is logged in on home page
if (window.location.pathname.endsWith('home.html')) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) {
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = currentUser.fullname;
            loginBtn.href = '#';
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('Do you want to log out?')) {
                    localStorage.removeItem('currentUser');
                    window.location.reload();
                }
            });
        }
    }
}
