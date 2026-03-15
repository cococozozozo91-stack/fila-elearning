// Check if user is logged in
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    window.location.href = 'login.html';
} else {
    const initials = (currentUser.fullname || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const avatarEl = document.getElementById('userAvatar');
    if (avatarEl) avatarEl.textContent = initials;
    const dropdownName = document.getElementById('dropdownName');
    if (dropdownName) dropdownName.textContent = currentUser.fullname || 'Profile';
}

function toggleUserMenu() {
    const d = document.getElementById('userDropdown');
    if (d) d.style.display = d.style.display === 'none' ? 'block' : 'none';
}
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}
document.addEventListener('click', function(e) {
    const btn = document.getElementById('userMenuButton');
    const dd = document.getElementById('userDropdown');
    if (dd && btn && !btn.contains(e.target)) dd.style.display = 'none';
});

// Handle code submission
document.getElementById('codeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const code = document.getElementById('quizCode').value.trim();
    const errorMessage = document.getElementById('errorMessage');
    
    // Simple validation - accept any code for demo (you can add specific code checking)
    if (code.length >= 10) {
        // Store code and redirect to exam
        localStorage.setItem('quizCode', code);
        window.location.href = 'quiz-attempt.html';
    } else {
        errorMessage.style.display = 'block';
    }
});
