const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    window.location.replace('login.html');
} else if (currentUser.role === 'admin') {
    window.location.replace('admin-dashboard.html');
} else if (currentUser.role === 'teacher') {
    window.location.replace('teacher-dashboard.html');
}

// Banner color palette (Moodle-inspired)
const BANNERS = ['acb-teal','acb-purple','acb-gold','acb-blue','acb-green','acb-orange','acb-pink','acb-navy','acb-indigo','acb-red','acb-cyan','acb-lime'];
const ICONS   = ['📖','🔬','🧮','🌍','🎨','💻','🏛','🎵','⚗️','📐','🌱','🏥','⚖️','🖥️','📊'];
const AVATAR_COLORS = ['#00897b','#5e35b1','#1565c0','#e65100','#ad1457','#283593','#006064','#2e7d32'];

if (currentUser) {
    const userAvatar = document.getElementById('userAvatar');
    if (userAvatar && currentUser.fullname) {
        const names = currentUser.fullname.trim().split(' ');
        userAvatar.textContent = (names.length >= 2 ? names[0][0] + names[names.length-1][0] : names[0][0]).toUpperCase();
    }
    loadAllCourses();
}

function loadAllCourses() {
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const courses  = JSON.parse(localStorage.getItem('courses')  || '[]');

    // Hero stats
    const heroStats = document.getElementById('heroStats');
    if (heroStats) {
        const enrolled = courses.filter(c => c.students && c.students.includes(currentUser.username)).length;
        heroStats.innerHTML = [
            { n: courses.length,  l: 'Courses'  },
            { n: colleges.length, l: 'Colleges' },
            { n: enrolled,        l: 'Enrolled' },
        ].map(s => `<div class="hero-stat-pill"><div class="pn">${s.n}</div><div class="pl">${s.l}</div></div>`).join('');
    }

    // College filter dropdown
    const sel = document.getElementById('categorySelect');
    if (sel) {
        sel.innerHTML = '<option value="">All Colleges</option>';
        colleges.forEach(c => sel.innerHTML += `<option value="${c.name}">${c.name}</option>`);
    }

    renderColleges(colleges, courses);
}

function renderColleges(colleges, courses, filter = '') {
    const list = document.getElementById('categoriesList');
    if (!list) return;
    list.innerHTML = '';

    const allColleges = [...colleges];
    const uncategorized = courses.filter(c => !c.college || c.college === '');
    if (uncategorized.length > 0) allColleges.push({ name: 'Other' });

    if (allColleges.length === 0) {
        list.innerHTML = '<div class="no-courses-msg">No colleges yet. Admin needs to add colleges and courses.</div>';
        return;
    }

    let globalIdx = 0;
    allColleges.forEach(college => {
        if (filter && college.name !== filter) return;

        const collegeCourses = courses.filter(c =>
            college.name === 'Other' ? (!c.college || c.college === '') : c.college === college.name
        );

        const section = document.createElement('div');
        section.className = 'college-section';

        let cardsHTML = '';
        if (collegeCourses.length === 0) {
            cardsHTML = '<p class="no-courses-msg" style="padding:1rem 0;">No courses in this college yet.</p>';
        } else {
            collegeCourses.forEach((course, i) => {
                const idx = globalIdx++;
                const bannerCls = BANNERS[idx % BANNERS.length];
                const icon      = ICONS[idx % ICONS.length];
                const users     = JSON.parse(localStorage.getItem('users') || '[]');
                const teacher   = users.find(u => u.username === course.teacher);
                const isEnrolled = course.students && course.students.includes(currentUser.username);
                const tInitials = teacher ? teacher.fullname.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) : '?';
                const tColor    = AVATAR_COLORS[idx % AVATAR_COLORS.length];
                const enrollBadge = isEnrolled
                    ? '<span class="ac-enroll-badge ac-enrolled">✓ Enrolled</span>'
                    : '<span class="ac-enroll-badge ac-not-enrolled">View</span>';

                cardsHTML += `
                <div class="ac-course-card" style="animation-delay:${i*0.06}s" onclick="window.location.href='course.html?code=${course.code}'">
                    <div class="ac-card-banner ${bannerCls}">
                        <span class="ac-banner-icon">${icon}</span>
                        <span class="ac-banner-label">${college.name} · ${course.code}</span>
                    </div>
                    <div class="ac-card-body">
                        <div class="ac-card-title">${course.name}</div>
                        <div class="ac-card-code">${course.code}</div>
                        <div class="ac-card-desc">${course.description || 'No description available for this course.'}</div>
                        <div class="ac-card-footer">
                            <div class="ac-teacher-chip">
                                <div class="ac-teacher-avatar" style="background:${tColor}">${tInitials}</div>
                                <div>
                                    <div class="ac-teacher-name">${teacher ? teacher.fullname : 'Not assigned'}</div>
                                    <div class="ac-teacher-role">Teacher</div>
                                </div>
                            </div>
                            ${enrollBadge}
                        </div>
                    </div>
                </div>`;
            });
        }

        section.innerHTML = `
            <div class="college-header" onclick="toggleCollege(this)">
                <div class="college-header-left">
                    <span style="font-size:1.2rem;">🏛</span>
                    <h2>${college.name}</h2>
                    <span class="college-count">${collegeCourses.length} course${collegeCourses.length!==1?'s':''}</span>
                </div>
                <span class="college-toggle-icon">▶</span>
            </div>
            <div class="college-courses show">
                <div class="courses-grid-inner">${cardsHTML}</div>
            </div>`;

        // Mark toggle as open since we default to show
        section.querySelector('.college-toggle-icon').classList.add('open');
        list.appendChild(section);
    });
}

function toggleCollege(header) {
    const content = header.nextElementSibling;
    const icon    = header.querySelector('.college-toggle-icon');
    content.classList.toggle('show');
    icon.classList.toggle('open');
}

function expandAll() {
    const btn = document.getElementById('expandBtn');
    const allContents = document.querySelectorAll('.college-courses');
    const allIcons    = document.querySelectorAll('.college-toggle-icon');
    const isExpanded  = allContents[0] && allContents[0].classList.contains('show');

    allContents.forEach(c => isExpanded ? c.classList.remove('show') : c.classList.add('show'));
    allIcons.forEach(i => isExpanded ? i.classList.remove('open') : i.classList.add('open'));
    if (btn) btn.textContent = isExpanded ? '▼ Expand All' : '▲ Collapse All';
}

function filterByCollege() {
    const val      = document.getElementById('categorySelect').value;
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const courses  = JSON.parse(localStorage.getItem('courses')  || '[]');
    renderColleges(colleges, courses, val);
}

function searchCourses() {
    const q        = document.getElementById('searchInput').value.toLowerCase().trim();
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const courses  = JSON.parse(localStorage.getItem('courses')  || '[]');
    if (!q) { renderColleges(colleges, courses); return; }
    const filtered = courses.filter(c =>
        c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) ||
        (c.description || '').toLowerCase().includes(q)
    );
    renderColleges(colleges, filtered);
}

function showNotifications() {
    alert('Notifications\n\n• New assignment posted\n• Quiz deadline reminder: 2 days left\n• Course material updated');
}
function toggleUserMenu() {
    const d = document.getElementById('userDropdown');
    d.style.display = d.style.display === 'none' ? 'block' : 'none';
}
function showProfile(e)      { e.preventDefault(); alert('Profile — Coming soon!');       toggleUserMenu(); }
function showGrades(e)       { e.preventDefault(); alert('Grades — Coming soon!');        toggleUserMenu(); }
function showCalendar(e)     { e.preventDefault(); alert('Calendar — Coming soon!');      toggleUserMenu(); }
function showPrivateFiles(e) { e.preventDefault(); alert('Private files — Coming soon!'); toggleUserMenu(); }
function showReports(e)      { e.preventDefault(); alert('Reports — Coming soon!');       toggleUserMenu(); }
function showPreferences(e)  { e.preventDefault(); alert('Preferences — Coming soon!');   toggleUserMenu(); }
function logout() {
    if (confirm('Do you want to log out?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
}
document.addEventListener('click', function(e) {
    const d = document.getElementById('userDropdown');
    const m = document.querySelector('.user-menu');
    if (d && m && !m.contains(e.target)) d.style.display = 'none';
});
