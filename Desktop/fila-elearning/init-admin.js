// Initialize default admin account
function initializeAdmin() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if admin already exists
    const adminExists = users.find(u => u.role === 'admin');
    
    if (!adminExists) {
        // Create default admin account
        users.push({
            username: 'admin',
            fullname: 'Administrator',
            email: 'admin@fila.edu',
            password: 'admin123',
            role: 'admin',
            passwordChanged: true // Admin doesn't need to change password
        });
        
        localStorage.setItem('users', JSON.stringify(users));
        console.log('✅ Default admin account created:');
        console.log('Username: admin');
        console.log('Password: admin123');
        alert('✅ Admin account created!\n\nUsername: admin\nPassword: admin123');
    } else {
        console.log('✅ Admin account already exists');
    }
}

// Run immediately
initializeAdmin();
