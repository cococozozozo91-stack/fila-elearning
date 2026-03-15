const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) { window.location.replace('login.html'); }
else if (currentUser.role === 'admin')   { window.location.replace('admin-dashboard.html'); }
else if (currentUser.role === 'teacher') { window.location.replace('teacher-dashboard.html'); }
else {
    const av = document.getElementById('userAvatar');
    if (av && currentUser.fullname) {
        const n = currentUser.fullname.trim().split(' ');
        av.textContent = (n.length >= 2 ? n[0][0]+n[n.length-1][0] : n[0][0]).toUpperCase();
    }
    loadMyCourses();
}

const BANNERS = ['teal','purple','gold','blue','green','orange','pink','navy','indigo','red','cyan','gray'];
const ICONS   = ['📖','🔬','🧮','🌍','🎨','💻','🏛','🎵','⚗️','📐','🌱','🏥'];

let _allEnrolled = [];

function loadMyCourses() {
    const courses  = JSON.parse(localStorage.getItem('courses')  || '[]');
    const users    = JSON.parse(localStorage.getItem('users')    || '[]');
    const quizzes  = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const fresh    = users.find(u => u.username === currentUser.username) || currentUser;
    _allEnrolled   = courses.filter(c =>
        (c.students && c.students.includes(fresh.username)) ||
        (fresh.enrolledCourses && fresh.enrolledCourses.includes(c.code))
    );

    // Hero stats
    const statsEl = document.getElementById('mcHeroStats');
    if (statsEl) {
        let done = 0;
        _allEnrolled.forEach(c => {
            quizzes.filter(q => q.courseCode === c.code).forEach(q => {
                if (localStorage.getItem(`quizSubmitted_${c.code}_${q.id}_${currentUser.username}`) === 'true') done++;
            });
        });
        const totalQ = quizzes.filter(q => _allEnrolled.some(c => c.courseCode === q.courseCode || c.code === q.courseCode)).length;
        statsEl.innerHTML = [
            { n: _allEnrolled.length, l: 'Courses'  },
            { n: done,                l: 'Submitted' },
        ].map(s => `<div class="mc-stat-pill"><div class="pn">${s.n}</div><div class="pl">${s.l}</div></div>`).join('');
    }
    const sub = document.getElementById('mcHeroSub');
    if (sub) sub.textContent = `Welcome back, ${currentUser.fullname || currentUser.username}`;

    renderCourses(_allEnrolled, users, quizzes);
}

function renderCourses(list, users, quizzes) {
    const grid = document.getElementById('myCoursesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    if (!users)   users   = JSON.parse(localStorage.getItem('users')   || '[]');
    if (!quizzes) quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');

    if (list.length === 0) {
        grid.innerHTML = `<div class="mc-empty">
            <div class="mc-empty-icon">📭</div>
            <p>You are not enrolled in any courses yet.<br>
            <a href="all-courses.html">Browse all courses →</a></p>
        </div>`;
        return;
    }

    list.forEach((course, i) => {
        const teacher = users.find(u => u.username === course.teacher);
        const cQuizzes = quizzes.filter(q => q.courseCode === course.code);
        const done = cQuizzes.filter(q =>
            localStorage.getItem(`quizSubmitted_${course.code}_${q.id}_${currentUser.username}`) === 'true'
        ).length;
        const card = document.createElement('div');
        card.className = 'my-course-card';
        card.style.animationDelay = (i * 0.07) + 's';
        card.onclick = () => window.location.href = `course.html?code=${course.code}`;
        card.innerHTML = `
            <div class="course-image ${BANNERS[i % BANNERS.length]}">
                <span class="course-bg-icon">${ICONS[i % ICONS.length]}</span>
                <div class="course-title-overlay">${course.name}</div>
            </div>
            <div class="course-info">
                <div class="course-subtitle">${course.name}</div>
                <div class="course-meta">
                    <span class="course-code-badge">${course.code}</span>
                    <span class="course-teacher-tag">👨‍🏫 ${teacher ? teacher.fullname : 'N/A'}</span>
                </div>
                <div class="course-quiz-count">📝 ${cQuizzes.length} quiz${cQuizzes.length!==1?'zes':''} &nbsp;·&nbsp; ✅ ${done} submitted</div>
            </div>`;
        grid.appendChild(card);
    });
}

function filterCourses(type, btn) {
    if (btn) {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    const q    = (document.getElementById('mcSearch')?.value || '').toLowerCase();
    const sort = document.getElementById('mcSort')?.value || 'name';
    let list   = [..._allEnrolled];
    if (q) list = list.filter(c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
    if (sort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
    else                 list.sort((a,b) => a.code.localeCompare(b.code));
    renderCourses(list);
}

function showNotifications() { alert('Notifications\n\n• New assignment posted\n• Quiz deadline reminder: 2 days left\n• Course material updated'); }
function toggleUserMenu() { const d=document.getElementById('userDropdown'); d.style.display=d.style.display==='none'?'block':'none'; }
function showProfile(e)      { e.preventDefault(); alert('Profile — Coming soon!');       toggleUserMenu(); }
function showGrades(e)       { e.preventDefault(); alert('Grades — Coming soon!');        toggleUserMenu(); }
function showCalendar(e)     { e.preventDefault(); alert('Calendar — Coming soon!');      toggleUserMenu(); }
function showPrivateFiles(e) { e.preventDefault(); alert('Private files — Coming soon!'); toggleUserMenu(); }
function showReports(e)      { e.preventDefault(); alert('Reports — Coming soon!');       toggleUserMenu(); }
function showPreferences(e)  { e.preventDefault(); alert('Preferences — Coming soon!');   toggleUserMenu(); }
function logout() { if(confirm('Log out?')){ localStorage.removeItem('currentUser'); window.location.href='login.html'; } }
document.addEventListener('click', function(e) {
    const d=document.getElementById('userDropdown'), m=document.querySelector('.user-menu');
    if(d&&m&&!m.contains(e.target)) d.style.display='none';
});
