const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    window.location.replace('login.html');
} else if (currentUser.role === 'admin') {
    window.location.replace('admin-dashboard.html');
} else {
    // Set nav for teacher
    if (currentUser.role === 'teacher') {
        const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');
        if (navLinks) navLinks.innerHTML = `
            <a href="home.html">Home</a>
            <a href="teacher-dashboard.html">My Dashboard</a>`;
    }

    // Set avatar initials
    const initials = (currentUser.fullname || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const avatarEl = document.getElementById('userAvatar');
    if (avatarEl) avatarEl.textContent = initials;
    const dropdownName = document.getElementById('dropdownName');
    if (dropdownName) dropdownName.textContent = currentUser.fullname || 'Profile';

    // Get course code from URL
    const params = new URLSearchParams(window.location.search);
    const courseCode = params.get('code');

    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const course = courses.find(c => c.code === courseCode);

    if (!course) {
        document.getElementById('courseTitle').textContent = 'Course not found';
        document.getElementById('courseContent').innerHTML = '<p style="color:#e74c3c;padding:2rem;">This course does not exist.</p>';
    } else {
        // Set page title and heading
        document.title = course.name + ' - Fila eLearning';
        const titleEl = document.getElementById('courseTitle');
        if (titleEl) titleEl.textContent = course.name + ' => ' + course.code;

        // Load quizzes for this course
        const allQuizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
        const courseQuizzes = allQuizzes.filter(q => q.courseCode === courseCode || q.course === courseCode);

        const content = document.getElementById('courseContent');

        if (courseQuizzes.length === 0) {
            content.innerHTML = `
                <div class="section-header">
                    <button type="button" class="section-toggle expanded" onclick="toggleSection(this)">▼</button>
                    <h2 class="section-title">General</h2>
                    <button type="button" class="collapse-all-btn" onclick="collapseAll()">Collapse all</button>
                </div>
                <div class="section-content show">
                    <p style="color:#7f8c8d;padding:1rem;">No quizzes available for this course yet.</p>
                </div>`;
        } else {
            let activitiesHTML = '';
            courseQuizzes.forEach(quiz => {
                const quizId = quiz.id || quiz.title;
                activitiesHTML += `
                    <div class="activity-item">
                        <div class="activity-icon">☑</div>
                        <div class="activity-info">
                            <a href="quiz-info.html?course=${encodeURIComponent(courseCode)}&quiz=${encodeURIComponent(quizId)}" class="activity-link">${quiz.title}</a>
                            <div class="activity-meta">${quiz.timeLimit ? quiz.timeLimit + ' mins' : 'No time limit'}</div>
                        </div>
                    </div>`;
            });

            content.innerHTML = `
                <div class="section-header">
                    <button type="button" class="section-toggle expanded" onclick="toggleSection(this)">▼</button>
                    <h2 class="section-title">General</h2>
                    <button type="button" class="collapse-all-btn" onclick="collapseAll()">Collapse all</button>
                </div>
                <div class="section-content show">
                    ${activitiesHTML}
                </div>`;
        }
    }
}

function toggleSection(button) {
    const content = button.parentElement.nextElementSibling;
    button.classList.toggle('expanded');
    content.classList.toggle('show');
}

function collapseAll() {
    document.querySelectorAll('.section-toggle').forEach(t => t.classList.remove('expanded'));
    document.querySelectorAll('.section-content').forEach(c => c.classList.remove('show'));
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
