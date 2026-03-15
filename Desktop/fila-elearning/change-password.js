// Check if user is in password change flow
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    window.location.href = 'login.html';
}

// Handle password change form
document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Remove previous messages
    const existingMsg = document.querySelector('.error-message, .success-message');
    if (existingMsg) existingMsg.remove();
    
    // Always validate current password
    if (currentPassword !== currentUser.password) {
        showMessage('Current password is incorrect!', 'error');
        return;
    }

    // Validate new passwords match
    if (newPassword !== confirmPassword) {
        showMessage('New passwords do not match!', 'error');
        return;
    }
    
    // Validate new password is different
    if (newPassword === currentPassword) {
        showMessage('New password must be different from current password!', 'error');
        return;
    }
    
    // Update password in users array
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    
    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        users[userIndex].passwordChanged = true;
        users[userIndex].passwordChangedAt = new Date().toISOString();
        
        localStorage.setItem('users', JSON.stringify(users));
        
        // Update current user
        currentUser.password = newPassword;
        currentUser.passwordChanged = true;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showMessage('Password changed successfully! Redirecting...', 'success');
        
        setTimeout(() => {
            if (currentUser.role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else if (currentUser.role === 'teacher') {
                window.location.href = 'teacher-dashboard.html';
            } else {
                window.location.href = 'home.html';
            }
        }, 1500);
    } else {
        showMessage('Error updating password. Please try again.', 'error');
    }
});

function showMessage(message, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = type === 'error' ? 'error-message' : 'success-message';
    msgDiv.textContent = message;
    msgDiv.style.padding = '1rem';
    msgDiv.style.marginBottom = '1rem';
    msgDiv.style.borderRadius = '4px';
    msgDiv.style.textAlign = 'center';
    
    if (type === 'error') {
        msgDiv.style.background = '#fee';
        msgDiv.style.color = '#c33';
        msgDiv.style.border = '1px solid #c33';
    } else {
        msgDiv.style.background = '#efe';
        msgDiv.style.color = '#3c3';
        msgDiv.style.border = '1px solid #3c3';
    }
    
    const form = document.querySelector('form');
    form.parentNode.insertBefore(msgDiv, form);
}
