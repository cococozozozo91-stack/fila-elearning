const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) { window.location.href = 'login.html'; }

// Set avatar initials
const initials = currentUser ? (currentUser.fullname || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : 'U';
const avatarEl = document.getElementById('userAvatar');
if (avatarEl) avatarEl.textContent = initials;
const dropdownName = document.getElementById('dropdownName');
if (dropdownName) dropdownName.textContent = currentUser ? (currentUser.fullname || 'Profile') : 'Profile';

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

// Get quiz context from URL or localStorage
const urlParams = new URLSearchParams(window.location.search);
const courseId = urlParams.get('course') || localStorage.getItem('currentQuizCourse') || '';
const quizId   = urlParams.get('quiz')   || localStorage.getItem('currentQuizId')   || '';

const submitKey = `quizSubmitted_${courseId}_${quizId}`;
const username = currentUser ? currentUser.username : '';

if (!courseId || (!localStorage.getItem(`quizSubmitted_${courseId}_${quizId}_${username}`) && !localStorage.getItem(submitKey))) {
    alert('No quiz submission found.');
    window.location.href = 'home.html';
}

// Load quiz data
const allQuizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
const quiz = allQuizzes.find(q => String(q.id) === String(quizId) || q.title === quizId);

const score      = parseInt(localStorage.getItem(`quizGrade_${courseId}_${quizId}_${username}`) || localStorage.getItem(`quizGrade_${courseId}_${quizId}`)) || 0;
const totalMarks = parseInt(localStorage.getItem(`quizTotalMarks_${courseId}_${quizId}`)) || (quiz ? quiz.totalMarks || quiz.questions.length : 10);
const submitTime = localStorage.getItem(`quizSubmitTime_${courseId}_${quizId}_${username}`) || localStorage.getItem(`quizSubmitTime_${courseId}_${quizId}`) || new Date().toLocaleString();
const answers    = JSON.parse(localStorage.getItem(`quizAnswers_${courseId}_${quizId}_${username}`) || localStorage.getItem(`quizAnswers_${courseId}_${quizId}`) || '{}');

const totalQuestions = quiz ? quiz.questions.length : 0;
const answeredCount  = Object.keys(answers).length;
const gradePercent   = totalMarks > 0 ? Math.round((score / totalMarks) * 100) : 0;

// Set quiz title
const titleEl = document.getElementById('courseName');
if (titleEl && quiz) titleEl.textContent = quiz.title;

// Set values
const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
setEl('submitTime', submitTime);
setEl('timeTaken', quiz ? `${quiz.timeLimit} mins` : '—');
setEl('quizOpened', quiz && quiz.startDate ? `${quiz.startDate} ${quiz.startTime || ''}`.trim() : '—');
setEl('quizClosed', quiz && quiz.endDate   ? `${quiz.endDate} ${quiz.endTime || ''}`.trim()   : '—');
setEl('gradeScore', gradePercent + '%');
setEl('gradePoints', `${score} / ${totalMarks}`);
setEl('questionsAnswered', `${answeredCount} of ${totalQuestions}`);
setEl('correctAnswers', `${score} marks`);

// Grade circle color
const gradeCircle = document.querySelector('.grade-circle');
if (gradeCircle) {
    if (gradePercent >= 90)      gradeCircle.style.background = 'linear-gradient(135deg, #27ae60, #229954)';
    else if (gradePercent >= 75) gradeCircle.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
    else if (gradePercent >= 60) gradeCircle.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
    else                         gradeCircle.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
}

// Pass/fail message
const passMark = quiz ? (quiz.passMark || 50) : 50;
const passed = gradePercent >= passMark;
const msgEl = document.getElementById('resultMessage');
if (msgEl) {
    msgEl.textContent = passed ? '✅ Congratulations! You passed.' : '❌ You did not pass. Better luck next time.';
    msgEl.style.color = passed ? '#27ae60' : '#e74c3c';
}

// Set review link with correct params
const reviewLink = document.getElementById('reviewLink');
if (reviewLink && courseId && quizId) {
    reviewLink.href = `quiz-review.html?course=${encodeURIComponent(courseId)}&quiz=${encodeURIComponent(quizId)}`;
    if (quiz && quiz.allowReview) reviewLink.style.display = 'inline-flex';
}

function goBackToCourse() {
    window.location.href = `course.html?code=${encodeURIComponent(courseId)}`;
}
