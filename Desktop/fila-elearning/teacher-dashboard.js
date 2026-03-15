// Check if user is teacher
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

if (!currentUser) {
    alert('⚠️ Please login first!');
    window.location.href = 'login.html';
} else if (currentUser.role !== 'teacher') {
    alert('⚠️ Access denied! This page is for teachers only.');
    if (currentUser.role === 'admin') {
        window.location.href = 'admin-dashboard.html';
    } else if (currentUser.role === 'student') {
        window.location.href = 'dashboard.html';
    }
}

// Display welcome message
const welcomeMessage = document.getElementById('welcomeMessage');
if (welcomeMessage) {
    welcomeMessage.textContent = `Welcome, ${currentUser.fullname}! 👨‍🏫`;
}

// Load teacher's courses
function loadMyCourses() {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const myCourses = courses.filter(c => c.teacher === currentUser.username);

    const coursesList = document.getElementById('myCoursesList');
    coursesList.innerHTML = '';

    if (myCourses.length === 0) {
        coursesList.innerHTML = '<p>No courses assigned yet. Contact admin to assign courses.</p>';
        populateCourseFilters([]);
        return;
    }

    const colors = ['green', 'gray', 'yellow', 'purple', 'blue', 'teal', 'orange', 'pink'];
    coursesList.style.display = 'grid';
    coursesList.style.gridTemplateColumns = 'repeat(auto-fill, minmax(260px, 1fr))';
    coursesList.style.gap = '1.5rem';

    myCourses.forEach((course, index) => {
        const enrolledCount = course.students ? course.students.length : 0;
        const card = document.createElement('div');
        card.className = `course-card ${colors[index % colors.length]}`;
        card.style.cursor = 'pointer';
        card.onclick = () => window.location.href = `course.html?code=${course.code}`;
        card.innerHTML = `
            <div class="course-header">
                <h3>${course.name}</h3>
                <p class="course-code">${course.code}</p>
            </div>
            <div class="course-body">
                <p class="course-description">${course.description || 'No description available'}</p>
                <p class="teacher">👥 ${enrolledCount} student${enrolledCount !== 1 ? 's' : ''} enrolled</p>
            </div>`;
        coursesList.appendChild(card);
    });

    populateCourseFilters(myCourses);
}

// Populate course filter dropdowns
function populateCourseFilters(courses) {
    const studentFilter = document.getElementById('courseFilterStudents');
    studentFilter.innerHTML = '<option value="">All Courses</option>';
    
    courses.forEach(course => {
        studentFilter.innerHTML += `<option value="${course.code}">${course.code} - ${course.name}</option>`;
    });
}

// Load quizzes created by teacher
function loadQuizzes() {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const myQuizzes = quizzes.filter(q => q.createdBy === currentUser.username);

    const quizzesList = document.getElementById('quizzesList');
    quizzesList.innerHTML = '';

    if (myQuizzes.length === 0) {
        quizzesList.innerHTML = '<p style="color:#7f8c8d;padding:1rem 0;">No quizzes yet. Click "+ Create New Quiz" to get started.</p>';
        return;
    }

    myQuizzes.forEach((quiz, index) => {
        const startDateTime = quiz.startDate && quiz.startTime ? `${quiz.startDate} ${quiz.startTime}` : null;
        const endDateTime   = quiz.endDate   && quiz.endTime   ? `${quiz.endDate} ${quiz.endTime}`     : null;

        const timeWarning = (startDateTime && endDateTime &&
            new Date(`${quiz.endDate}T${quiz.endTime}`) <= new Date(`${quiz.startDate}T${quiz.startTime}`))
            ? '<div class="quiz-warning">⚠️ End time is before start time!</div>' : '';

        const li = document.createElement('li');
        li.className = 'quiz-card';
        li.innerHTML = `
            <div class="quiz-card-banner">
                <div class="quiz-card-title">${quiz.title}</div>
                <div class="quiz-card-status" id="quizCountdown_${quiz.id}"></div>
            </div>
            <div class="quiz-card-body">
                <div class="quiz-card-meta">
                    <span class="quiz-chip">📚 ${quiz.courseCode}</span>
                    <span class="quiz-chip">❓ ${quiz.numQuestions} questions</span>
                    <span class="quiz-chip">⏱ ${quiz.timeLimit} min</span>
                </div>
                <div class="quiz-card-times">
                    <span class="time-open">🟢 Opens: ${startDateTime || 'Not set'}</span>
                    <span class="time-close">🔴 Closes: ${endDateTime || 'Not set'}</span>
                </div>
                ${timeWarning}
            </div>
            <div class="quiz-card-actions">
                <button class="qbtn qbtn-blue"   onclick="editQuiz(${index})">✏️ Edit</button>
                <button class="qbtn qbtn-teal"   onclick="copyQuiz('${quiz.id}')">📋 Copy</button>
                <button class="qbtn qbtn-purple" onclick="viewQuizResults('${quiz.id}')">📊 Results</button>
                <button class="qbtn ${quiz.allowReview ? 'qbtn-green' : 'qbtn-gray'}" onclick="toggleReview('${quiz.id}')" id="reviewBtn_${quiz.id}">
                    👁 Review: ${quiz.allowReview ? 'ON' : 'OFF'}
                </button>
                <button class="qbtn qbtn-orange" onclick="toggleSchedule('${quiz.id}')">🗓 Schedule</button>
                <button class="qbtn qbtn-red"    onclick="deleteQuizById('${quiz.id}')">🗑 Delete</button>
            </div>
            <div class="schedule-panel" id="schedulePanel_${quiz.id}" style="display:none;">
                <div class="schedule-grid">
                    <div>
                        <label>Start Date</label>
                        <input type="date" id="sd_${quiz.id}" value="${quiz.startDate || ''}">
                    </div>
                    <div>
                        <label>Start Time</label>
                        <input type="time" id="st_${quiz.id}" value="${quiz.startTime || ''}">
                    </div>
                    <div>
                        <label>End Date</label>
                        <input type="date" id="ed_${quiz.id}" value="${quiz.endDate || ''}">
                    </div>
                    <div>
                        <label>End Time</label>
                        <input type="time" id="et_${quiz.id}" value="${quiz.endTime || ''}">
                    </div>
                </div>
                <button class="qbtn qbtn-green" style="margin-top:0.6rem;" onclick="saveSchedule('${quiz.id}')">💾 Save Schedule</button>
            </div>`;
        quizzesList.appendChild(li);
    });

    // Populate quiz filter for grading (if element exists)
    const quizFilter = document.getElementById('quizFilterGrades');
    if (quizFilter) {
        quizFilter.innerHTML = '<option value="">Select a quiz</option>';
        myQuizzes.forEach((quiz, index) => {
            quizFilter.innerHTML += `<option value="${index}">${quiz.title} (${quiz.courseCode})</option>`;
        });
    }
}

// Load students from teacher's courses — renders beautiful cards
function loadStudentsByCourse() {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const users   = JSON.parse(localStorage.getItem('users') || '[]');
    const selectedCourse = document.getElementById('courseFilterStudents').value;

    let myCourses = courses.filter(c => c.teacher === currentUser.username);
    if (selectedCourse) myCourses = myCourses.filter(c => c.code === selectedCourse);

    const grid = document.getElementById('studentCardsGrid');
    const countBadge = document.getElementById('studentsCountBadge');
    grid.innerHTML = '';

    const allStudents = users.filter(u => u.role === 'student');
    const rows = [];

    myCourses.forEach(course => {
        const enrolledViaAdmin = course.students || [];
        const enrolledViaUser  = allStudents.filter(s => s.enrolledCourses && s.enrolledCourses.includes(course.code));
        const allEnrolled = new Set([...enrolledViaAdmin, ...enrolledViaUser.map(s => s.username)]);
        allEnrolled.forEach(username => {
            const student = users.find(u => u.username === username);
            if (student) rows.push({ student, courseCode: course.code, enrolled: true });
        });
    });

    // Fallback: show all students as not enrolled
    if (rows.length === 0) {
        if (allStudents.length === 0) {
            grid.innerHTML = `<div class="students-empty"><div class="empty-icon">👨‍🎓</div><p>No students registered in the system yet.</p></div>`;
            if (countBadge) countBadge.textContent = '0 students';
            return;
        }
        allStudents.forEach(s => rows.push({ student: s, courseCode: s.enrolledCourses ? s.enrolledCourses.join(', ') || 'None' : 'None', enrolled: false }));
    }

    if (countBadge) countBadge.textContent = `${rows.length} student${rows.length !== 1 ? 's' : ''}`;

    const cardTopColors = [
        'linear-gradient(135deg,#1a1a2e 0%,#0f3460 100%)',
        'linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)',
        'linear-gradient(135deg,#0d1b2a 0%,#1b4332 100%)',
        'linear-gradient(135deg,#1a1a2e 0%,#4a235a 100%)',
        'linear-gradient(135deg,#1a1a2e 0%,#1a3a5c 100%)',
        'linear-gradient(135deg,#0d1b2a 0%,#0e4d3a 100%)',
        'linear-gradient(135deg,#1a1a2e 0%,#5d2e0c 100%)',
        'linear-gradient(135deg,#1a1a2e 0%,#2c3e50 100%)',
    ];

    const avatarColors = [
        'linear-gradient(135deg,#e74c3c,#c0392b)',
        'linear-gradient(135deg,#3498db,#2980b9)',
        'linear-gradient(135deg,#27ae60,#1e8449)',
        'linear-gradient(135deg,#8e44ad,#6c3483)',
        'linear-gradient(135deg,#f39c12,#d68910)',
        'linear-gradient(135deg,#16a085,#0e6655)',
        'linear-gradient(135deg,#e67e22,#ca6f1e)',
        'linear-gradient(135deg,#2c3e50,#1a252f)',
        'linear-gradient(135deg,#e91e8c,#c2185b)',
        'linear-gradient(135deg,#1abc9c,#148f77)',
    ];

    rows.forEach(({ student, courseCode, enrolled }, idx) => {
        const initials = (student.fullname || student.username).split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const avatarBg = avatarColors[idx % avatarColors.length];
        const topBg    = cardTopColors[idx % cardTopColors.length];
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <div class="student-card-top" style="background:${topBg}">
                <div class="student-avatar" style="background:${avatarBg}">${initials}</div>
                <div>
                    <p class="student-card-name">${student.fullname || student.username}</p>
                    <p class="student-card-id">${student.username}</p>
                </div>
            </div>
            <div class="student-card-body">
                <div class="student-card-email">📧 ${student.email || 'No email'}</div>
                <div class="student-card-footer">
                    <span class="student-course-chip">📚 ${courseCode}</span>
                    ${enrolled
                        ? '<span class="badge-enrolled">✔ Enrolled</span>'
                        : '<span class="badge-not-enrolled">⚠ Not Enrolled</span>'}
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

// Switch tabs
function switchTab(tab) {
    document.querySelectorAll('.teacher-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    const clickedTab = Array.from(document.querySelectorAll('.teacher-tab')).find(t => 
        t.textContent.toLowerCase().includes(tab)
    );
    if (clickedTab) clickedTab.classList.add('active');
    
    document.getElementById(`${tab}-tab`).classList.add('active');
    
    if (tab === 'quizzes') loadQuizzes();
    if (tab === 'students') loadStudentsByCourse();
}

// Toggle inline create quiz panel
function toggleCreatePanel() {
    const panel = document.getElementById('createQuizPanel');
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';

    const errEl = document.getElementById('cq_error');
    if (errEl) errEl.style.display = 'none';

    if (!isOpen) {
        // Populate course dropdown
        const courses = JSON.parse(localStorage.getItem('courses') || '[]');
        const myCourses = courses.filter(c => c.teacher === currentUser.username);
        const sel = document.getElementById('cq_course');
        sel.innerHTML = myCourses.map(c => `<option value="${c.code}">${c.code} - ${c.name}</option>`).join('');
    }
}

// Quick create quiz then redirect to edit questions
function quickCreateQuiz() {
    const title    = (document.getElementById('cq_title').value || '').trim();
    const course   = document.getElementById('cq_course').value;
    const type     = document.getElementById('cq_type').value;
    const timeLimit= parseInt(document.getElementById('cq_time').value) || 60;
    const startDate= document.getElementById('cq_startDate').value;
    const startTime= document.getElementById('cq_startTime').value;
    const endDate  = document.getElementById('cq_endDate').value;
    const endTime  = document.getElementById('cq_endTime').value;
    const password = (document.getElementById('cq_password').value || '').trim();

    const errEl = document.getElementById('cq_error');
    function showErr(msg) {
        if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
    }

    if (!title)     { showErr('⚠ Quiz Title is required.'); return; }
    if (!course)    { showErr('⚠ Please select a course.'); return; }
    if (!startDate) { showErr('⚠ Start Date is required.'); return; }
    if (!startTime) { showErr('⚠ Start Time is required.'); return; }
    if (!endDate)   { showErr('⚠ End Date is required.'); return; }
    if (!endTime)   { showErr('⚠ End Time is required.'); return; }
    if (!password)  { showErr('⚠ Password is required.'); return; }
    if (errEl) errEl.style.display = 'none';

    const existing = JSON.parse(localStorage.getItem('quizzes') || '[]');
    if (existing.find(q => q.title === title && q.createdBy === currentUser.username)) {
        showErr('⚠ A quiz with this title already exists.'); return;
    }

    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const newQuiz = {
        id: Date.now(),
        title, courseCode: course, type,
        startDate, startTime, endDate, endTime,
        startDateTime: `${startDate} ${startTime}`,
        endDateTime:   `${endDate} ${endTime}`,
        timeLimit, numQuestions: 10,
        totalMarks: 10, passMark: 5,
        password, description: '',
        allowReview: false,
        createdBy: currentUser.username,
        createdAt: new Date().toISOString(),
        questions: []
    };
    quizzes.push(newQuiz);
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    window.location.href = `quiz-edit.html?id=${newQuiz.id}`;
}

// Open create quiz modal
function openCreateQuizModal() {
    const courses = JSON.parse(localStorage.getItem('courses') || '[]');
    const myCourses = courses.filter(c => c.teacher === currentUser.username);
    
    if (myCourses.length === 0) {
        alert('You need to have assigned courses before creating quizzes. Contact admin.');
        return;
    }
    
    window.location.href = 'quiz-edit.html?new=1';
}

// Close create quiz modal
function closeCreateQuizModal() {
    document.getElementById('createQuizModal').style.display = 'none';
    document.getElementById('createQuizForm').reset();
}

// Save new quiz
function saveQuiz(event) {
    event.preventDefault();
    
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    
    const startDate = document.getElementById('quizStartDate').value;
    const startTime = document.getElementById('quizStartTime').value;
    const endDate = document.getElementById('quizEndDate').value;
    const endTime = document.getElementById('quizEndTime').value;
    
    const newQuiz = {
        id: Date.now(),
        title: document.getElementById('quizTitle').value,
        courseCode: document.getElementById('quizCourse').value,
        type: document.getElementById('quizType').value,
        startDate: startDate,
        startTime: startTime,
        endDate: endDate,
        endTime: endTime,
        startDateTime: `${startDate} ${startTime}`,
        endDateTime: `${endDate} ${endTime}`,
        timeLimit: parseInt(document.getElementById('quizTimeLimit').value),
        numQuestions: parseInt(document.getElementById('quizQuestions').value),
        password: document.getElementById('quizPassword').value,
        description: document.getElementById('quizDescription').value,
        createdBy: currentUser.username,
        createdAt: new Date().toISOString(),
        questions: [] // Placeholder for actual questions
    };
    
    quizzes.push(newQuiz);
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    
    alert('✅ Quiz created successfully!');
    closeCreateQuizModal();
    loadQuizzes();
}

// Open edit quiz modal
function editQuiz(index) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const myQuizzes = quizzes.filter(q => q.createdBy === currentUser.username);
    const quiz = myQuizzes[index];
    if (!quiz) { alert('Quiz not found!'); return; }
    window.location.href = `quiz-edit.html?id=${quiz.id}`;
}

// Close edit quiz modal
function closeEditQuizModal() {
    document.getElementById('editQuizModal').style.display = 'none';
    document.getElementById('editQuizForm').reset();
}

// Update quiz
function updateQuiz(event) {
    event.preventDefault();
    
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const index = parseInt(document.getElementById('editQuizIndex').value);
    
    const startDate = document.getElementById('editQuizStartDate').value;
    const startTime = document.getElementById('editQuizStartTime').value;
    const endDate = document.getElementById('editQuizEndDate').value;
    const endTime = document.getElementById('editQuizEndTime').value;
    
    quizzes[index] = {
        ...quizzes[index],
        title: document.getElementById('editQuizTitle').value,
        courseCode: document.getElementById('editQuizCourse').value,
        type: document.getElementById('editQuizType').value,
        startDate: startDate,
        startTime: startTime,
        endDate: endDate,
        endTime: endTime,
        startDateTime: `${startDate} ${startTime}`,
        endDateTime: `${endDate} ${endTime}`,
        timeLimit: parseInt(document.getElementById('editQuizTimeLimit').value),
        numQuestions: parseInt(document.getElementById('editQuizQuestions').value),
        password: document.getElementById('editQuizPassword').value,
        description: document.getElementById('editQuizDescription').value,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    
    alert('✅ Quiz updated successfully!');
    closeEditQuizModal();
    loadQuizzes();
}

// Delete quiz
function deleteQuiz() {
    if (!confirm('Are you sure you want to delete this quiz? This action cannot be undone.')) {
        return;
    }
    
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const index = parseInt(document.getElementById('editQuizIndex').value);
    
    quizzes.splice(index, 1);
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    
    alert('✅ Quiz deleted successfully!');
    closeEditQuizModal();
    loadQuizzes();
}

// View quiz results — how many students took it and individual marks
function viewQuizResults(quizId) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const quiz = quizzes.find(q => String(q.id) === String(quizId));
    if (!quiz) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const students = users.filter(u => u.role === 'student');
    const totalMarks = quiz.totalMarks || (quiz.questions ? quiz.questions.length : 0);
    const submissions = [];
    const addedUsernames = new Set();

    // Method 1: new per-student keys
    students.forEach(student => {
        const key = `quizSubmitted_${quiz.courseCode}_${quiz.id}_${student.username}`;
        if (localStorage.getItem(key) === 'true') {
            const grade = localStorage.getItem(`quizGrade_${quiz.courseCode}_${quiz.id}_${student.username}`) || '0';
            const submitTime = localStorage.getItem(`quizSubmitTime_${quiz.courseCode}_${quiz.id}_${student.username}`) || '—';
            submissions.push({ student, grade, submitTime });
            addedUsernames.add(student.username);
        }
    });

    // Method 2: scan all keys for this quiz id (per-student keys only: key ends with _username)
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('quizSubmitted_')) continue;
        const expectedGenericKey = `quizSubmitted_${quiz.courseCode}_${quiz.id}`;
        if (key === expectedGenericKey) continue;
        // Per-student key must start with the generic key prefix + '_'
        if (!key.startsWith(expectedGenericKey + '_')) continue;
        const username = key.slice(expectedGenericKey.length + 1);
        if (addedUsernames.has(username)) continue;
        const student = users.find(u => u.username === username);
        if (student && localStorage.getItem(key) === 'true') {
            const grade = localStorage.getItem(`quizGrade_${quiz.courseCode}_${quiz.id}_${username}`)
                       || localStorage.getItem(`quizGrade_${quiz.courseCode}_${quiz.id}`) || '0';
            const submitTime = localStorage.getItem(`quizSubmitTime_${quiz.courseCode}_${quiz.id}_${username}`)
                            || localStorage.getItem(`quizSubmitTime_${quiz.courseCode}_${quiz.id}`) || '—';
            submissions.push({ student, grade, submitTime });
            addedUsernames.add(username);
        }
    }

    // Method 3: generic key fallback — value is now the username (or 'true' for very old data)
    const genericKey = `quizSubmitted_${quiz.courseCode}_${quiz.id}`;
    const genericVal = localStorage.getItem(genericKey);
    if (genericVal && submissions.length === 0) {
        const grade = localStorage.getItem(`quizGrade_${quiz.courseCode}_${quiz.id}`) || '0';
        const submitTime = localStorage.getItem(`quizSubmitTime_${quiz.courseCode}_${quiz.id}`) || '—';

        // Try to recover username from dedicated tracker key saved by quiz-attempt.js
        const trackerUsername = localStorage.getItem(`quizStudent_${quiz.courseCode}_${quiz.id}`);
        const resolvedUsername = (genericVal !== 'true') ? genericVal : (trackerUsername || null);

        if (resolvedUsername && !addedUsernames.has(resolvedUsername)) {
            const student = users.find(u => u.username === resolvedUsername);
            submissions.push({
                student: student || { username: resolvedUsername, fullname: resolvedUsername },
                grade, submitTime
            });
            addedUsernames.add(resolvedUsername);
        } else if (!resolvedUsername) {
            // Truly unidentifiable old submission
            submissions.push({
                student: { username: '—', fullname: 'Unknown (old data)' },
                grade, submitTime
            });
        }
    }

    const panel = document.getElementById('quizResultsPanel');
    const title = document.getElementById('quizResultsTitle');
    const content = document.getElementById('quizResultsContent');
    // Store current quizId on panel for clear function
    panel.dataset.quizId = quizId;

    title.textContent = `📊 ${quiz.title} — Results (${submissions.length} student${submissions.length !== 1 ? 's' : ''} attempted)`;

    if (submissions.length === 0) {
        content.innerHTML = '<p style="color:#7f8c8d;padding:1rem;">No students have attempted this quiz yet.</p>';
    } else {
        let html = `<table class="student-table">
            <thead><tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Marks</th>
                <th>Out of</th>
                <th>%</th>
                <th>Submitted At</th>
            </tr></thead><tbody>`;
        submissions.forEach(s => {
            const pct = totalMarks > 0 ? Math.round((parseInt(s.grade) / totalMarks) * 100) : 0;
            const color = pct >= 70 ? '#27ae60' : pct >= 50 ? '#f39c12' : '#e74c3c';
            html += `<tr>
                <td>${s.student.username}</td>
                <td>${s.student.fullname}</td>
                <td style="font-weight:700;color:${color};">${s.grade}</td>
                <td>${totalMarks}</td>
                <td style="color:${color};">${pct}%</td>
                <td>${s.submitTime}</td>
            </tr>`;
        });
        html += '</tbody></table>';
        html += `<button type="button" onclick="clearQuizResults('${quiz.id}')" style="margin-top:1rem;padding:0.5rem 1.2rem;background:#e74c3c;color:white;border:none;border-radius:4px;cursor:pointer;font-size:0.85rem;font-weight:600;">🗑 Clear All Results</button>`;
        content.innerHTML = html;
    }

    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth' });
}

// Clear all submission data for a quiz so students can retake
function clearQuizResults(quizId) {
    if (!confirm('Clear ALL submission data for this quiz? Students will be able to retake it.')) return;

    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const quiz = quizzes.find(q => String(q.id) === String(quizId));
    if (!quiz) return;

    const prefix = `${quiz.courseCode}_${quiz.id}`;
    const keysToRemove = [];

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        if (
            key.startsWith(`quizSubmitted_${prefix}`) ||
            key.startsWith(`quizGrade_${prefix}`) ||
            key.startsWith(`quizSubmitTime_${prefix}`) ||
            key.startsWith(`quizAnswers_${prefix}`) ||
            key.startsWith(`quizTotalMarks_${prefix}`) ||
            key.startsWith(`quizStudent_${prefix}`)
        ) {
            keysToRemove.push(key);
        }
    }

    keysToRemove.forEach(k => localStorage.removeItem(k));
    alert(`✅ Cleared ${keysToRemove.length} record(s). Students can now retake the quiz.`);
    viewQuizResults(quizId); // refresh panel
}

// Delete quiz directly from list
function deleteQuizById(quizId) {
    if (!confirm('Delete this quiz? This cannot be undone.')) return;
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const filtered = quizzes.filter(q => String(q.id) !== String(quizId));
    localStorage.setItem('quizzes', JSON.stringify(filtered));
    loadQuizzes();
}

// Copy a quiz
function copyQuiz(quizId) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const original = quizzes.find(q => String(q.id) === String(quizId));
    if (!original) return;
    const copy = JSON.parse(JSON.stringify(original)); // deep clone
    copy.id = Date.now();
    copy.title = original.title + ' (Copy)';
    copy.createdAt = new Date().toISOString();
    copy.updatedAt = new Date().toISOString();
    quizzes.push(copy);
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    loadQuizzes();
    alert(`✅ "${copy.title}" created. Click Edit to update its details.`);
}

// Toggle schedule panel
function toggleSchedule(quizId) {
    const panel = document.getElementById(`schedulePanel_${quizId}`);
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

// Save schedule from dashboard
function saveSchedule(quizId) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const idx = quizzes.findIndex(q => String(q.id) === String(quizId));
    if (idx === -1) return;

    const sd = document.getElementById(`sd_${quizId}`).value;
    const st = document.getElementById(`st_${quizId}`).value;
    const ed = document.getElementById(`ed_${quizId}`).value;
    const et = document.getElementById(`et_${quizId}`).value;

    if (!sd || !st || !ed || !et) { alert('Please fill in all date and time fields.'); return; }

    quizzes[idx].startDate = sd;
    quizzes[idx].startTime = st;
    quizzes[idx].endDate   = ed;
    quizzes[idx].endTime   = et;
    quizzes[idx].startDateTime = `${sd} ${st}`;
    quizzes[idx].endDateTime   = `${ed} ${et}`;

    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    loadQuizzes();
}

// Toggle allow review for a quiz
function toggleReview(quizId) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const idx = quizzes.findIndex(q => String(q.id) === String(quizId));
    if (idx === -1) return;
    quizzes[idx].allowReview = !quizzes[idx].allowReview;
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
    loadQuizzes(); // refresh list
}

// View course details
function viewCourseDetails(courseCode) {
    window.location.href = `course.html?code=${courseCode}`;
}

// View quiz
function viewQuiz(index) {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const myQuizzes = quizzes.filter(q => q.createdBy === currentUser.username);
    const quiz = myQuizzes[index];
    
    if (!quiz) {
        alert('Quiz not found!');
        return;
    }
    
    const startDateTime = quiz.startDate && quiz.startTime ? `${quiz.startDate} ${quiz.startTime}` : 'Not set';
    const endDateTime = quiz.endDate && quiz.endTime ? `${quiz.endDate} ${quiz.endTime}` : 'Not set';
    
    alert(`Quiz Details:\n\nTitle: ${quiz.title}\nCourse: ${quiz.courseCode}\nType: ${quiz.type}\n\nStart: ${startDateTime}\nEnd: ${endDateTime}\n\nTime Limit: ${quiz.timeLimit} minutes\nQuestions: ${quiz.numQuestions}\nPassword: ${quiz.password}\nDescription: ${quiz.description || 'N/A'}\n\nCreated: ${new Date(quiz.createdAt).toLocaleString()}`);
}

// Load submissions for grading
function loadSubmissions() {
    const quizIndex = document.getElementById('quizFilterGrades').value;
    const submissionsList = document.getElementById('submissionsList');

    if (quizIndex === '') {
        submissionsList.innerHTML = '<p>Please select a quiz to view submissions.</p>';
        return;
    }

    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const myQuizzes = quizzes.filter(q => q.createdBy === currentUser.username);
    const quiz = myQuizzes[parseInt(quizIndex)];

    if (!quiz) {
        submissionsList.innerHTML = '<p>Quiz not found.</p>';
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const students = users.filter(u => u.role === 'student');

    // Find students who submitted this quiz
    const submissions = [];
    students.forEach(student => {
        const key = `quizSubmitted_${quiz.courseCode}_${quiz.id}`;
        const submitted = localStorage.getItem(`quizSubmitted_${quiz.courseCode}_${quiz.id}_${student.username}`);
        const grade = localStorage.getItem(`quizGrade_${quiz.courseCode}_${quiz.id}_${student.username}`);
        const submitTime = localStorage.getItem(`quizSubmitTime_${quiz.courseCode}_${quiz.id}_${student.username}`);

        if (submitted === 'true') {
            submissions.push({ student, grade: grade || 'N/A', submitTime: submitTime || 'N/A' });
        }
    });

    if (submissions.length === 0) {
        submissionsList.innerHTML = '<p style="color:#7f8c8d;padding:1rem;">No submissions yet for this quiz.</p>';
        return;
    }

    let html = `<table class="student-table" style="margin-top:1rem;">
        <thead><tr>
            <th>Student ID</th><th>Name</th><th>Submitted At</th><th>Grade</th>
        </tr></thead><tbody>`;
    submissions.forEach(s => {
        html += `<tr>
            <td>${s.student.username}</td>
            <td>${s.student.fullname}</td>
            <td>${s.submitTime}</td>
            <td>${s.grade}</td>
        </tr>`;
    });
    html += '</tbody></table>';
    submissionsList.innerHTML = html;
}

// Logout
function logout() {
    if (confirm('Do you want to log out?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
}

// Initialize
loadQuizzes();

// Live clock — synced to real internet time
let timeOffset = 0;

async function syncRealTime() {
    const apis = [
        () => fetch('https://worldtimeapi.org/api/timezone/Asia/Riyadh').then(r => r.json()).then(d => new Date(d.datetime)),
        () => fetch('https://timeapi.io/api/Time/current/zone?timeZone=Asia/Riyadh').then(r => r.json()).then(d => new Date(d.dateTime)),
    ];
    for (const api of apis) {
        try {
            const realTime = await api();
            if (!isNaN(realTime)) { timeOffset = realTime - new Date(); return; }
        } catch (e) {}
    }
    timeOffset = 0; // fallback to device time
}

function updateDeviceClock() {
    const el = document.getElementById('deviceTimeLive');
    if (!el) return;
    const now = new Date(new Date().getTime() + timeOffset);
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yy = String(now.getFullYear()).slice(-2);
    const day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][now.getDay()];
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `${dd}/${mm}/${yy} ${day} ${hh}:${min}:${ss}`;
}

// Start clock immediately with device time, then correct once API responds
updateDeviceClock();
setInterval(updateDeviceClock, 1000);
syncRealTime();
setInterval(syncRealTime, 5 * 60 * 1000);

// Live quiz countdowns
function updateQuizCountdowns() {
    const quizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const now = new Date(new Date().getTime() + timeOffset);

    quizzes.forEach(quiz => {
        const el = document.getElementById(`quizCountdown_${quiz.id}`);
        if (!el) return;

        if (!quiz.startDate || !quiz.startTime || !quiz.endDate || !quiz.endTime) {
            el.textContent = '';
            return;
        }

        const start = new Date(`${quiz.startDate}T${quiz.startTime}`);
        const end   = new Date(`${quiz.endDate}T${quiz.endTime}`);

        function fmt(ms) {
            const totalSec = Math.floor(ms / 1000);
            const d = Math.floor(totalSec / 86400);
            const h = Math.floor((totalSec % 86400) / 3600);
            const m = Math.floor((totalSec % 3600) / 60);
            const s = totalSec % 60;
            if (d > 0) return `${d}d ${h}h ${m}m`;
            if (h > 0) return `${h}h ${m}m ${s}s`;
            return `${m}m ${s}s`;
        }

        if (now < start) {
            el.innerHTML = `<span class="status-soon">⏳ Starts in ${fmt(start - now)}</span>`;
        } else if (now >= start && now < end) {
            el.innerHTML = `<span class="status-live">🟢 Live — Ends in ${fmt(end - now)}</span>`;
        } else {
            el.innerHTML = `<span class="status-ended">✅ Finished</span>`;
        }
    });
}

setInterval(updateQuizCountdowns, 1000);
