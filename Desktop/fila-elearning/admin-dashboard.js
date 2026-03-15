// Check if user is admin
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    alert('⚠️ Please login first!');
    window.location.href = 'login.html';
} else if (currentUser.role !== 'admin') {
    alert('⚠️ Access denied! This page is for admin only.');
    if (currentUser.role === 'teacher') {
        window.location.href = 'teacher-dashboard.html';
    } else if (currentUser.role === 'student') {
        window.location.href = 'dashboard.html';
    }
}

// Load users into table
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    users.forEach((user, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.username || 'N/A'}</td>
            <td>${user.fullname}</td>
            <td>${user.email}</td>
            <td><span class="badge badge-${user.role || 'student'}">${(user.role || 'student').toUpperCase()}</span></td>
            <td>
                <button class="btn-action btn-edit" onclick="editUser(${index})">Edit</button>
                <button class="btn-action btn-delete" onclick="deleteUser(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load courses into table
function loadCourses() {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const tbody = document.getElementById('coursesTableBody');
    tbody.innerHTML = '';
    
    courses.forEach((course, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${course.code}</td>
            <td>${course.name}</td>
            <td>${course.teacher}</td>
            <td>${course.students ? course.students.length : 0}</td>
            <td>
                <button class="btn-action btn-edit" onclick="editCourse(${index})">Edit</button>
                <button class="btn-action btn-delete" onclick="deleteCourse(${index})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Switch tabs - single definition
function switchTab(tab) {
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    // Match tab button by onclick attribute containing the tab name
    document.querySelectorAll('.admin-tab').forEach(t => {
        const onclick = t.getAttribute('onclick') || '';
        if (onclick.includes(`'${tab}'`)) t.classList.add('active');
    });

    const tabEl = document.getElementById(`${tab}-tab`);
    if (tabEl) tabEl.classList.add('active');

    if (tab === 'overview') loadOverview();
    if (tab === 'users') loadUsers();
    if (tab === 'courses') loadCourses();
    if (tab === 'colleges') loadColleges();
    if (tab === 'settings') { loadGallery(); loadSystemLog(); }
}

// ── Overview Tab ──────────────────────────────────────────────
function loadOverview() {
    const users   = JSON.parse(localStorage.getItem('users')   || '[]');
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const colleges= JSON.parse(localStorage.getItem('colleges')|| '[]');

    const students = users.filter(u => u.role === 'student');
    const teachers = users.filter(u => u.role === 'teacher');

    // Animate stat cards
    function anim(id, val) {
        const el = document.getElementById(id);
        if (!el) return;
        let c = 0, step = Math.max(1, Math.ceil(val / 20));
        const t = setInterval(() => { c = Math.min(c + step, val); el.textContent = c; if (c >= val) clearInterval(t); }, 40);
    }
    anim('ovUsers',    users.length);
    anim('ovStudents', students.length);
    anim('ovTeachers', teachers.length);
    anim('ovCourses',  courses.length);
    anim('ovColleges', colleges.length);
    anim('ovQuizzes',  quizzes.length);

    const subU = document.getElementById('ovUsersSub');
    if (subU) subU.textContent = `${students.length} students · ${teachers.length} teachers`;
    const subQ = document.getElementById('ovQuizzesSub');
    if (subQ) {
        const live = quizzes.filter(q => {
            const now = new Date();
            return q.startDate && q.endDate &&
                new Date(`${q.startDate}T${q.startTime||'00:00'}`) <= now &&
                new Date(`${q.endDate}T${q.endTime||'23:59'}`) >= now;
        }).length;
        subQ.textContent = live > 0 ? `${live} live now` : 'None live now';
    }

    // Recent users (last 5 registered)
    const recentEl = document.getElementById('ovRecentUsers');
    if (recentEl) {
        const avatarColors = ['#c2185b','#1a5276','#0e6655','#6c3483','#ca6f1e','#0f3460','#1e8449'];
        const recent = [...users].reverse().slice(0, 6);
        if (recent.length === 0) {
            recentEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No users yet.</p>';
        } else {
            recentEl.innerHTML = recent.map((u, i) => {
                const initials = (u.fullname || u.username).split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
                const roleBadge = u.role === 'admin'
                    ? '<span style="background:#fdecea;color:#e74c3c;padding:0.1rem 0.5rem;border-radius:20px;font-size:0.7rem;font-weight:700;">ADMIN</span>'
                    : u.role === 'teacher'
                    ? '<span style="background:#fef9e7;color:#f39c12;padding:0.1rem 0.5rem;border-radius:20px;font-size:0.7rem;font-weight:700;">TEACHER</span>'
                    : '<span style="background:#eaf4fb;color:#2980b9;padding:0.1rem 0.5rem;border-radius:20px;font-size:0.7rem;font-weight:700;">STUDENT</span>';
                return `<div class="ov-user-row">
                    <div class="ov-user-avatar" style="background:${avatarColors[i%avatarColors.length]}">${initials}</div>
                    <div style="flex:1;min-width:0;">
                        <div class="ov-user-name">${u.fullname || u.username}</div>
                        <div class="ov-user-meta">${u.username}</div>
                    </div>
                    ${roleBadge}
                </div>`;
            }).join('');
        }
    }

    // Courses per teacher bar chart
    const tcEl = document.getElementById('ovTeacherCourses');
    if (tcEl) {
        if (teachers.length === 0) {
            tcEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No teachers yet.</p>';
        } else {
            const barColors = ['#1a5276','#0e6655','#6c3483','#ca6f1e','#c2185b','#0f3460'];
            const maxCount = Math.max(1, ...teachers.map(t => courses.filter(c => c.teacher === t.username).length));
            tcEl.innerHTML = teachers.slice(0, 6).map((t, i) => {
                const count = courses.filter(c => c.teacher === t.username).length;
                const pct = Math.round(count / maxCount * 100);
                return `<div class="ov-bar-row">
                    <div class="ov-bar-label">
                        <span class="ov-bar-name">${t.fullname || t.username}</span>
                        <span class="ov-bar-count">${count} course${count!==1?'s':''}</span>
                    </div>
                    <div class="ov-bar-track">
                        <div class="ov-bar-fill" style="width:${pct}%;background:${barColors[i%barColors.length]};"></div>
                    </div>
                </div>`;
            }).join('');
        }
    }

    // Quiz activity
    const qaEl = document.getElementById('ovQuizActivity');
    if (qaEl) {
        if (quizzes.length === 0) {
            qaEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No quizzes yet.</p>';
        } else {
            const now = new Date();
            const sorted = [...quizzes].sort((a,b) => {
                const da = a.startDate ? new Date(`${a.startDate}T${a.startTime||'00:00'}`) : new Date(0);
                const db = b.startDate ? new Date(`${b.startDate}T${b.startTime||'00:00'}`) : new Date(0);
                return db - da;
            }).slice(0, 7);
            qaEl.innerHTML = sorted.map(q => {
                const start = q.startDate ? new Date(`${q.startDate}T${q.startTime||'00:00'}`) : null;
                const end   = q.endDate   ? new Date(`${q.endDate}T${q.endTime||'23:59'}`)     : null;
                let dotColor = '#95a5a6', badgeCls = 'ov-qb-ended', badgeTxt = 'Ended';
                if (start && end) {
                    if (now < start) { dotColor='#f39c12'; badgeCls='ov-qb-soon';  badgeTxt='Soon'; }
                    else if (now<=end){ dotColor='#27ae60'; badgeCls='ov-qb-live'; badgeTxt='Live'; }
                }
                const teacher = users.find(u => u.username === q.createdBy);
                return `<div class="ov-quiz-row">
                    <div class="ov-quiz-dot" style="background:${dotColor};"></div>
                    <div class="ov-quiz-title">${q.title}</div>
                    <div class="ov-quiz-meta">${q.courseCode}</div>
                    <span class="ov-quiz-badge ${badgeCls}">${badgeTxt}</span>
                </div>`;
            }).join('');
        }
    }

    // Top students by quiz score
    const tsEl = document.getElementById('ovTopStudents');
    if (tsEl) {
        const scoreMap = {};
        quizzes.forEach(q => {
            const total = q.totalMarks || (q.questions ? q.questions.length : 1);
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const prefix = `quizSubmitted_${q.courseCode}_${q.id}_`;
                if (key && key.startsWith(prefix) && localStorage.getItem(key) === 'true') {
                    const uname = key.slice(prefix.length);
                    const g = parseInt(localStorage.getItem(`quizGrade_${q.courseCode}_${q.id}_${uname}`) || '0');
                    if (!scoreMap[uname]) scoreMap[uname] = { total: 0, max: 0 };
                    scoreMap[uname].total += g;
                    scoreMap[uname].max   += total;
                }
            }
        });
        const entries = Object.entries(scoreMap)
            .map(([uname, d]) => {
                const u = users.find(x => x.username === uname);
                return { name: u ? u.fullname : uname, pct: d.max > 0 ? Math.round(d.total / d.max * 100) : 0 };
            })
            .sort((a,b) => b.pct - a.pct).slice(0, 5);
        if (entries.length === 0) {
            tsEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No quiz submissions yet.</p>';
        } else {
            const avatarColors = ['#c2185b','#1a5276','#0e6655','#6c3483','#ca6f1e'];
            const medals = ['🥇','🥈','🥉','4','5'];
            tsEl.innerHTML = entries.map((e, i) => {
                const color = e.pct >= 70 ? '#27ae60' : e.pct >= 50 ? '#f39c12' : '#e74c3c';
                const initials = e.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
                return `<div class="ov-user-row">
                    <div style="width:22px;text-align:center;font-size:0.85rem;">${medals[i]}</div>
                    <div class="ov-user-avatar" style="background:${avatarColors[i%avatarColors.length]}">${initials}</div>
                    <div class="ov-user-name">${e.name}</div>
                    <div style="font-size:0.82rem;font-weight:800;color:${color};">${e.pct}%</div>
                </div>`;
            }).join('');
        }
    }

    // Enrollment overview (courses with most students)
    const enEl = document.getElementById('ovEnrollment');
    if (enEl) {
        if (courses.length === 0) {
            enEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No courses yet.</p>';
        } else {
            const barColors = ['#1a5276','#0e6655','#6c3483','#ca6f1e','#c2185b','#0f3460'];
            const sorted = [...courses].sort((a,b) => (b.students||[]).length - (a.students||[]).length).slice(0, 6);
            const maxEnroll = Math.max(1, ...sorted.map(c => (c.students||[]).length));
            enEl.innerHTML = sorted.map((c, i) => {
                const count = (c.students||[]).length;
                const pct = Math.round(count / maxEnroll * 100);
                return `<div class="ov-bar-row">
                    <div class="ov-bar-label">
                        <span class="ov-bar-name">${c.name}</span>
                        <span class="ov-bar-count">${count} student${count!==1?'s':''}</span>
                    </div>
                    <div class="ov-bar-track">
                        <div class="ov-bar-fill" style="width:${pct}%;background:${barColors[i%barColors.length]};"></div>
                    </div>
                </div>`;
            }).join('');
        }
    }
}

// Modal functions
function openAddUserModal() {
    document.getElementById('addUserModal').style.display = 'block';
}

function openAddCourseModal() {
    // Populate teacher dropdown
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const teachers = users.filter(u => u.role === 'teacher');
    const select = document.getElementById('courseTeacher');
    select.innerHTML = '<option value="">Select Teacher</option>';
    teachers.forEach(t => {
        select.innerHTML += `<option value="${t.username}">${t.fullname} (${t.username})</option>`;
    });

    // Populate college dropdown
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const collegeSelect = document.getElementById('courseCollege');
    collegeSelect.innerHTML = '<option value="">-- No College --</option>';
    colleges.forEach(c => {
        collegeSelect.innerHTML += `<option value="${c.name}">${c.name}</option>`;
    });
    
    document.getElementById('addCourseModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Generate unique ID for students and teachers
function generateUniqueId(role) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let prefix = '';
    let existingIds = [];
    
    if (role === 'student') {
        prefix = 'fila';
        existingIds = users
            .filter(u => u.role === 'student' && u.username.startsWith('fila'))
            .map(u => parseInt(u.username.replace('fila', '')))
            .filter(n => !isNaN(n));
    } else if (role === 'teacher') {
        prefix = 'filatea';
        existingIds = users
            .filter(u => u.role === 'teacher' && u.username.startsWith('filatea'))
            .map(u => parseInt(u.username.replace('filatea', '')))
            .filter(n => !isNaN(n));
    }
    
    // Find next available number
    let nextNumber = 1;
    if (existingIds.length > 0) {
        nextNumber = Math.max(...existingIds) + 1;
    }
    
    // Format with leading zeros (6 digits)
    return prefix + String(nextNumber).padStart(6, '0');
}

// Add user form handler
document.getElementById('addUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const role = document.getElementById('newRole').value;
    const fullname = document.getElementById('newFullname').value.trim();
    const email = document.getElementById('newEmail').value.trim();
    const password = document.getElementById('newPassword').value;
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('Email already exists!');
        return;
    }
    
    // Generate unique ID based on role
    let username;
    if (role === 'student' || role === 'teacher') {
        username = generateUniqueId(role);
    } else {
        // For admin, use custom username
        username = document.getElementById('newUsername').value.trim();
        if (users.find(u => u.username === username)) {
            alert('Username already exists!');
            return;
        }
    }
    
    const newUser = {
        username: username,
        fullname: fullname,
        email: email,
        password: password,
        role: role,
        passwordChanged: role === 'admin', // Admin doesn't need to change password
        registeredBy: currentUser.username,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    closeModal('addUserModal');
    this.reset();
    loadUsers();
    
    // Show generated ID to admin
    if (role === 'student' || role === 'teacher') {
        writeLog('User Added', `${role} "${fullname}" (${username})`);
        alert(`User registered successfully!\n\n✅ Unique ID: ${username}\n🔑 Password: ${password}\n\n⚠️ Give this information to the ${role}.\nThey must change their password on first login.`);
    } else {
        writeLog('User Added', `admin "${fullname}" (${username})`);
        alert('Admin user added successfully!');
    }
});

// Add course form handler
document.getElementById('addCourseForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const newCourse = {
        code: document.getElementById('courseCode').value.trim(),
        name: document.getElementById('courseName').value.trim(),
        description: document.getElementById('courseDescription').value.trim(),
        teacher: document.getElementById('courseTeacher').value,
        college: document.getElementById('courseCollege').value,
        students: [],
        createdAt: new Date().toISOString()
    };
    
    if (courses.find(c => c.code === newCourse.code)) {
        alert('Course code already exists!');
        return;
    }
    
    courses.push(newCourse);
    localStorage.setItem('courses', JSON.stringify(courses));
    
    closeModal('addCourseModal');
    this.reset();
    loadCourses();
    if (document.getElementById('collegesTableBody')) loadColleges();
    writeLog('Course Added', `"${newCourse.name}" (${newCourse.code})`);
    alert('Course added successfully!');
});

// Delete user
function deleteUser(index) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const u = users[index];
    writeLog('User Deleted', `"${u ? (u.fullname || u.username) : index}"`);
    users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(users));
    loadUsers();
}

// Delete course
function deleteCourse(index) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const c = courses[index];
    writeLog('Course Deleted', `"${c ? c.name : index}" (${c ? c.code : ''})`);
    courses.splice(index, 1);
    localStorage.setItem('courses', JSON.stringify(courses));
    loadCourses();
}

// Edit functions (placeholder)
function editUser(index) {
    alert('Edit user functionality - Coming soon!');
}

function editCourse(index) {
    alert('Edit course functionality - Coming soon!');
}

// Logout
function logout() {
    if (confirm('Do you want to log out?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Initialize
loadOverview();
// Hero stats
(function() {
    const users   = JSON.parse(localStorage.getItem('users') || '[]');
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    function animCount(id, val) {
        const el = document.getElementById(id);
        if (!el) return;
        let c = 0, step = Math.max(1, Math.ceil(val / 25));
        const t = setInterval(() => { c = Math.min(c + step, val); el.textContent = c; if (c >= val) clearInterval(t); }, 40);
    }
    animCount('statUsers',    users.length);
    animCount('statStudents', users.filter(u => u.role === 'student').length);
    animCount('statTeachers', users.filter(u => u.role === 'teacher').length);
    animCount('statCourses',  courses.length);
    const sub = document.getElementById('adminHeroSub');
    if (sub) {
        const cu = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const dateStr = new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
        sub.textContent = `Logged in as ${cu.fullname || cu.username || 'Admin'} · ${dateStr}`;
    }
    // Live clock
    function tickClock() {
        const h1 = document.querySelector('.admin-hero h1');
        if (!h1) return;
        let clock = document.getElementById('adminHeroClock');
        if (!clock) {
            clock = document.createElement('span');
            clock.id = 'adminHeroClock';
            clock.style.cssText = 'font-size:0.75rem;font-weight:400;color:rgba(255,255,255,0.45);margin-left:0.8rem;letter-spacing:0.04em;';
            h1.appendChild(clock);
        }
        clock.textContent = '🕐 ' + new Date().toLocaleTimeString();
    }
    tickClock();
    setInterval(tickClock, 1000);
})();

// Toggle username field based on role
function toggleUsernameField() {
    const role = document.getElementById('newRole').value;
    const usernameGroup = document.getElementById('usernameGroup');
    const usernameInput = document.getElementById('newUsername');
    
    if (role === 'admin') {
        usernameGroup.style.display = 'block';
        usernameInput.required = true;
    } else {
        usernameGroup.style.display = 'none';
        usernameInput.required = false;
        usernameInput.value = '';
    }
}

// Initialize username field visibility on modal open
function openAddUserModal() {
    document.getElementById('addUserModal').style.display = 'block';
    toggleUsernameField();
}

// Add student form handler (dedicated form)
document.getElementById('addStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const fullname = document.getElementById('studentFullname').value.trim();
    const email = document.getElementById('studentEmail').value.trim();
    const password = document.getElementById('studentPassword').value;
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('❌ Email already exists!');
        return;
    }
    
    // Generate unique student ID
    const username = generateUniqueId('student');
    
    const newStudent = {
        username: username,
        fullname: fullname,
        email: email,
        password: password,
        role: 'student',
        passwordChanged: false,
        registeredBy: currentUser.username,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newStudent);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message with generated ID
    writeLog('User Added', `student "${fullname}" (${username})`);
    alert(`✅ Student registered successfully!\n\n📋 Student Details:\n👤 Name: ${fullname}\n🆔 Unique ID: ${username}\n📧 Email: ${email}\n🔑 Password: ${password}\n\n⚠️ Give this information to the student.\nStudent must change password on first login.`);
    
    // Reset form
    this.reset();
    document.getElementById('studentPassword').value = 'fila1213';
    
    // Refresh user list and switch to User Management tab
    loadUsers();
    switchTab('users');
});

// Add teacher form handler (dedicated form)
document.getElementById('addTeacherForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const fullname = document.getElementById('teacherFullname').value.trim();
    const email = document.getElementById('teacherEmail').value.trim();
    const password = document.getElementById('teacherPassword').value;
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        alert('❌ Email already exists!');
        return;
    }
    
    // Generate unique teacher ID
    const username = generateUniqueId('teacher');
    
    const newTeacher = {
        username: username,
        fullname: fullname,
        email: email,
        password: password,
        role: 'teacher',
        passwordChanged: false,
        registeredBy: currentUser.username,
        registeredAt: new Date().toISOString()
    };
    
    users.push(newTeacher);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message with generated ID
    writeLog('User Added', `teacher "${fullname}" (${username})`);
    alert(`✅ Teacher registered successfully!\n\n📋 Teacher Details:\n👤 Name: ${fullname}\n🆔 Unique ID: ${username}\n📧 Email: ${email}\n🔑 Password: ${password}\n\n⚠️ Give this information to the teacher.\nTeacher must change password on first login.`);
    
    // Reset form
    this.reset();
    document.getElementById('teacherPassword').value = 'fila1213';
    
    // Refresh user list and switch to User Management tab
    loadUsers();
    switchTab('users');
});

// Add admin form handler - form handled via addUserModal for admin role

// Global paste listener for logo
document.addEventListener('paste', function(e) {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (const item of items) {
        if (item.type.startsWith('image/')) {
            const blob = item.getAsFile();
            const reader = new FileReader();
            reader.onload = function(re) {
                showLogoPreview(re.target.result);
                selectedLogoFile = null;
                window._pastedLogoData = re.target.result;
                const drop = document.getElementById('pasteDrop');
                if (drop) {
                    drop.style.background = '#d5f5e3';
                    drop.style.borderColor = '#27ae60';
                    drop.style.color = '#27ae60';
                    drop.innerHTML = '✅ Image pasted! Click <strong>Save Logo</strong> to apply.';
                }
            };
            reader.readAsDataURL(blob);
            return;
        }
    }
});

// Logo upload functions
let selectedLogoFile = null;

function previewLogo(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            alert('❌ File too large! Maximum size is 2MB.');
            return;
        }
        selectedLogoFile = file;
        const reader = new FileReader();
        reader.onload = function(e) {
            showLogoPreview(e.target.result);
        };
        reader.readAsDataURL(file);
    }
}

function showLogoPreview(src) {
    document.getElementById('previewImage').src = src;
    document.getElementById('logoPreview').style.display = 'block';
}

function saveLogo() {
    const src = window._pastedLogoData || null;
    if (!selectedLogoFile && !src) {
        alert('❌ Please select or paste a logo first!');
        return;
    }
    if (src) {
        localStorage.setItem('systemLogo', src);
        document.getElementById('currentLogo').src = src;
        window._pastedLogoData = null;
        const drop = document.getElementById('pasteDrop');
        if (drop) {
            drop.style.background = '#f0f8ff';
            drop.style.borderColor = '#3498db';
            drop.style.color = '#3498db';
            drop.innerHTML = '📋 Just press <strong>Ctrl+V</strong> anywhere on this page to paste an image';
        }
        document.getElementById('logoPreview').style.display = 'none';
        writeLog('Logo Saved', 'Logo updated via clipboard paste');
        alert('✅ Logo saved successfully!');
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        localStorage.setItem('systemLogo', e.target.result);
        document.getElementById('currentLogo').src = e.target.result;
        writeLog('Logo Saved', `Logo updated via file upload`);
        alert('✅ Logo saved successfully!');
        selectedLogoFile = null;
        document.getElementById('logoPreview').style.display = 'none';
        document.getElementById('logoUpload').value = '';
    };
    reader.readAsDataURL(selectedLogoFile);
}

function removeLogo() {
    if (confirm('Are you sure you want to remove the logo?')) {
        localStorage.removeItem('systemLogo');
        document.getElementById('currentLogo').src = 'logo.png';
        writeLog('Logo Removed', 'System logo removed');
        alert('✅ Logo removed!');
    }
}

// Gallery functions
let selectedGalleryFiles = [];

function previewGalleryImages(event) {
    selectedGalleryFiles = Array.from(event.target.files);
    if (selectedGalleryFiles.length > 0) {
        alert(`${selectedGalleryFiles.length} image(s) selected. Click "Upload to Gallery" to save.`);
    }
}

function saveGalleryImages() {
    if (selectedGalleryFiles.length === 0) {
        alert('❌ Please select images first!');
        return;
    }
    
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
    let processed = 0;
    
    selectedGalleryFiles.forEach(file => {
        if (file.size > 2 * 1024 * 1024) {
            alert(`❌ ${file.name} is too large! Maximum size is 2MB.`);
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            gallery.push({
                name: file.name,
                data: e.target.result,
                uploadedAt: new Date().toISOString(),
                uploadedBy: currentUser.username
            });
            
            processed++;
            if (processed === selectedGalleryFiles.length) {
                localStorage.setItem('gallery', JSON.stringify(gallery));
                writeLog('Gallery Upload', `${processed} image(s) uploaded`);
                alert(`✅ ${processed} image(s) uploaded successfully!`);
                loadGallery();
                selectedGalleryFiles = [];
                document.getElementById('galleryUpload').value = '';
            }
        };
        reader.readAsDataURL(file);
    });
}

function loadGallery() {
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryEmpty = document.getElementById('galleryEmpty');
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    if (gallery.length === 0) {
        if (galleryEmpty) galleryEmpty.style.display = 'block';
        return;
    }
    if (galleryEmpty) galleryEmpty.style.display = 'none';

    gallery.forEach((image, index) => {
        const card = document.createElement('div');
        card.className = 'gallery-item';
        card.innerHTML = `
            <img src="${image.data}" onclick="viewImage(${index})" alt="${image.name}">
            <div class="gallery-item-footer">
                <div class="gallery-item-name">${image.name}</div>
                <div class="gallery-item-btns">
                    <button type="button" onclick="copyImageData(${index})" style="background:#3498db;color:white;">📋</button>
                    <button type="button" onclick="deleteGalleryImage(${index})" style="background:#e74c3c;color:white;">🗑</button>
                </div>
            </div>`;
        galleryGrid.appendChild(card);
    });
}

function deleteGalleryImage(index) {
    if (confirm('Delete this image?')) {
        const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
        gallery.splice(index, 1);
        localStorage.setItem('gallery', JSON.stringify(gallery));
        loadGallery();
    }
}

// Load gallery when settings tab is opened - handled in switchTab above

// Copy image data to clipboard
function copyImageData(index) {
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
    const image = gallery[index];
    
    if (image) {
        // Copy image data URL to clipboard
        navigator.clipboard.writeText(image.data).then(() => {
            alert(`✅ Image data copied to clipboard!\n\nYou can paste this in:\n- Course descriptions\n- Announcements\n- HTML img tags\n\nExample:\n<img src="[paste here]">`);
        }).catch(() => {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = image.data;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            alert('✅ Image data copied to clipboard!');
        });
    }
}

// View image in full size
function viewImage(index) {
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
    const image = gallery[index];
    
    if (image) {
        const modal = document.createElement('div');
        modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 2000; display: flex; align-items: center; justify-content: center;';
        modal.onclick = function() {
            document.body.removeChild(modal);
        };
        
        modal.innerHTML = `
            <div style="max-width: 90%; max-height: 90%; text-align: center;">
                <img src="${image.data}" style="max-width: 100%; max-height: 80vh; border-radius: 8px;">
                <p style="color: white; margin-top: 1rem; font-size: 1.2rem;">${image.name}</p>
                <p style="color: #ccc; font-size: 0.9rem;">Click anywhere to close</p>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
}

// Load logo on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedLogo = localStorage.getItem('systemLogo');
    if (savedLogo) {
        const currentLogo = document.getElementById('currentLogo');
        if (currentLogo) {
            currentLogo.src = savedLogo;
        }
    }
});

// Copy functions
function copyAllUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let text = 'ALL USERS:\n\n';
    
    users.forEach(user => {
        text += `Username: ${user.username}\n`;
        text += `Name: ${user.fullname}\n`;
        text += `Email: ${user.email}\n`;
        text += `Role: ${user.role}\n`;
        text += `Password Changed: ${user.passwordChanged ? 'Yes' : 'No'}\n`;
        text += '---\n';
    });
    
    copyToClipboard(text, `${users.length} users copied!`);
}

function copyStudentsOnly() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const students = users.filter(u => u.role === 'student');
    let text = 'STUDENTS:\n\n';
    
    students.forEach(student => {
        text += `ID: ${student.username}\n`;
        text += `Name: ${student.fullname}\n`;
        text += `Email: ${student.email}\n`;
        text += '---\n';
    });
    
    copyToClipboard(text, `${students.length} students copied!`);
}

function copyTeachersOnly() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const teachers = users.filter(u => u.role === 'teacher');
    let text = 'TEACHERS:\n\n';
    
    teachers.forEach(teacher => {
        text += `ID: ${teacher.username}\n`;
        text += `Name: ${teacher.fullname}\n`;
        text += `Email: ${teacher.email}\n`;
        text += '---\n';
    });
    
    copyToClipboard(text, `${teachers.length} teachers copied!`);
}

function copyAllCourses() {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    let text = 'ALL COURSES:\n\n';
    
    courses.forEach(course => {
        const teacher = users.find(u => u.username === course.teacher);
        text += `Code: ${course.code}\n`;
        text += `Name: ${course.name}\n`;
        text += `Teacher: ${teacher ? teacher.fullname : 'Not assigned'} (${course.teacher})\n`;
        text += `Students: ${course.students ? course.students.length : 0}\n`;
        text += `Description: ${course.description || 'N/A'}\n`;
        text += '---\n';
    });
    
    copyToClipboard(text, `${courses.length} courses copied!`);
}

function copyToClipboard(text, successMsg) {
    navigator.clipboard.writeText(text).then(() => {
        alert(`✅ ${successMsg}\n\nData copied to clipboard. You can paste it in Excel, Word, or any text editor.`);
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert(`✅ ${successMsg}`);
    });
}

// Export all data
function exportAllData() {
    const data = {
        users: JSON.parse(localStorage.getItem('users') || '[]'),
        courses: JSON.parse(localStorage.getItem('courses') || '[]'),
        gallery: JSON.parse(localStorage.getItem('gallery') || '[]'),
        exportedAt: new Date().toISOString(),
        exportedBy: currentUser.username
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fila-elearning-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Data exported successfully! File downloaded.');
}

// Import data
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!confirm('⚠️ WARNING: This will replace ALL current data!\n\nAre you sure you want to continue?')) {
        event.target.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.users) localStorage.setItem('users', JSON.stringify(data.users));
            if (data.courses) localStorage.setItem('courses', JSON.stringify(data.courses));
            if (data.gallery) localStorage.setItem('gallery', JSON.stringify(data.gallery));
            
            alert('✅ Data imported successfully! Refreshing page...');
            location.reload();
        } catch (error) {
            alert('❌ Error importing data! Invalid file format.');
        }
    };
    reader.readAsText(file);
}

// ── System Log ──────────────────────────────────────────────────
function writeLog(action, detail) {
    const logs = JSON.parse(localStorage.getItem('systemLog') || '[]');
    logs.unshift({
        action,
        detail,
        by: currentUser ? (currentUser.fullname || currentUser.username) : 'System',
        at: new Date().toISOString()
    });
    // Keep last 200 entries
    if (logs.length > 200) logs.length = 200;
    localStorage.setItem('systemLog', JSON.stringify(logs));
}

function loadSystemLog() {
    const logs = JSON.parse(localStorage.getItem('systemLog') || '[]');
    const el = document.getElementById('systemLogList');
    if (!el) return;
    if (logs.length === 0) {
        el.innerHTML = '<div style="text-align:center;padding:2rem;color:#bdc3c7;font-size:0.88rem;"><div style="font-size:2rem;margin-bottom:0.5rem;">📋</div>No log entries yet</div>';
        return;
    }
    const icons = { 'User Added':'👤', 'User Deleted':'🗑', 'Course Added':'📚', 'Course Deleted':'🗑', 'Logo Saved':'🖼', 'Logo Removed':'🗑', 'Gallery Upload':'🗂', 'Login':'🔑', 'College Added':'🏛', 'College Deleted':'🗑' };
    const colors = { 'User Added':'#27ae60', 'User Deleted':'#e74c3c', 'Course Added':'#2980b9', 'Course Deleted':'#e74c3c', 'Logo Saved':'#8e44ad', 'Logo Removed':'#e74c3c', 'Gallery Upload':'#16a085', 'Login':'#f39c12', 'College Added':'#1a6fc4', 'College Deleted':'#e74c3c' };
    el.innerHTML = logs.map(log => {
        const icon  = icons[log.action]  || '📌';
        const color = colors[log.action] || '#95a5a6';
        const date  = new Date(log.at).toLocaleString();
        return `<div style="display:flex;align-items:flex-start;gap:0.8rem;padding:0.75rem 1.2rem;border-bottom:1px solid #f4f6fb;">
            <div style="width:30px;height:30px;border-radius:50%;background:${color};display:flex;align-items:center;justify-content:center;font-size:0.85rem;flex-shrink:0;">${icon}</div>
            <div style="flex:1;min-width:0;">
                <div style="font-size:0.85rem;font-weight:700;color:#2c3e50;">${log.action}</div>
                <div style="font-size:0.78rem;color:#7f8c8d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${log.detail}</div>
            </div>
            <div style="font-size:0.72rem;color:#bdc3c7;white-space:nowrap;flex-shrink:0;">${date}<br><span style="color:#95a5a6;">${log.by}</span></div>
        </div>`;
    }).join('');
}

// ── College Management ──────────────────────────────────────────

function loadColleges() {
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const tbody = document.getElementById('collegesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (colleges.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;color:#7f8c8d;padding:2rem;">No colleges yet. Click "+ Add New College" to create one.</td></tr>';
        return;
    }

    colleges.forEach((college, index) => {
        const count = courses.filter(c => c.college === college.name).length;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${college.name}</td>
            <td>${count} course(s)</td>
            <td>
                <button type="button" class="btn-action btn-edit" onclick="openAddCourseForCollege('${college.name.replace(/'/g, "\\'")}')">+ Add Course</button>
                <button type="button" class="btn-action btn-delete" onclick="deleteCollege(${index})">Delete</button>
            </td>`;
        tbody.appendChild(row);
    });
}

function openAddCollegeModal() {
    document.getElementById('addCollegeModal').style.display = 'block';
}

function openAddCourseForCollege(collegeName) {
    // Populate teacher dropdown
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const teachers = users.filter(u => u.role === 'teacher');
    const select = document.getElementById('courseTeacher');
    select.innerHTML = '<option value="">Select Teacher</option>';
    teachers.forEach(t => {
        select.innerHTML += `<option value="${t.username}">${t.fullname} (${t.username})</option>`;
    });

    // Populate college dropdown and pre-select this college
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    const collegeSelect = document.getElementById('courseCollege');
    collegeSelect.innerHTML = '<option value="">-- No College --</option>';
    colleges.forEach(c => {
        const selected = c.name === collegeName ? 'selected' : '';
        collegeSelect.innerHTML += `<option value="${c.name}" ${selected}>${c.name}</option>`;
    });

    document.getElementById('addCourseModal').style.display = 'block';
}

document.getElementById('addCollegeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('collegeName').value.trim();
    if (!name) return;

    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    if (colleges.find(c => c.name === name)) {
        alert('College already exists!');
        return;
    }

    colleges.push({ name, createdAt: new Date().toISOString() });
    localStorage.setItem('colleges', JSON.stringify(colleges));

    closeModal('addCollegeModal');
    this.reset();
    loadColleges();
    alert(`✅ College "${name}" added successfully!`);
});

function deleteCollege(index) {
    if (!confirm('Delete this college? Courses assigned to it will become unassigned.')) return;
    const colleges = JSON.parse(localStorage.getItem('colleges') || '[]');
    colleges.splice(index, 1);
    localStorage.setItem('colleges', JSON.stringify(colleges));
    loadColleges();
}
