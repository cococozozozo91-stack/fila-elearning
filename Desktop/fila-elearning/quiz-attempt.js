const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) window.location.replace('login.html');

// Get quiz context from URL params or localStorage
const urlParams = new URLSearchParams(window.location.search);
const courseId = urlParams.get('course') || localStorage.getItem('currentQuizCourse') || '';
const quizId   = urlParams.get('quiz')   || localStorage.getItem('currentQuizId')   || '';

// Load quiz from localStorage
const allQuizzes = JSON.parse(localStorage.getItem('quizzes') || '[]');
const quiz = allQuizzes.find(q => String(q.id) === String(quizId) || q.title === quizId);

if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    document.getElementById('quizTitle').textContent = 'Quiz not found or has no questions.';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('prevBtn').style.display = 'none';
    const sideNum = document.getElementById('sideQuestionNum');
    if (sideNum) sideNum.textContent = '—';
    const sideStatus = document.getElementById('sideQuestionStatus');
    if (sideStatus) sideStatus.textContent = '—';
} else {
    const questions = quiz.questions;
    const totalQuestions = questions.length;
    let currentQuestion = 1;
    let timerInterval;
    const flaggedQuestions = new Set();
    const studentAnswers = {};

    // Restore saved answers if any
    const savedAnswersKey = `quizAnswers_draft_${courseId}_${quizId}_${currentUser.username}`;
    const savedAnswers = JSON.parse(localStorage.getItem(savedAnswersKey) || '{}');
    Object.assign(studentAnswers, savedAnswers);

    // Set title
    document.getElementById('quizTitle').textContent = quiz.title;
    document.title = quiz.title + ' - Fila eLearning';

    // Build questions
    const wrapper = document.getElementById('questionsWrapper');

    function buildAnswerHTML(q, num) {
        const type = q.type || 'mcq';
        if (type === 'mcq') {
            return ['A','B','C','D'].map(opt => `
                <label class="answer-option">
                    <input type="radio" name="q${num}" value="${opt}" onchange="markAnswered(${num}, '${opt}')">
                    <span>${opt}. ${q.options ? (q.options[opt] || '') : ''}</span>
                </label>`).join('');
        }
        if (type === 'truefalse') {
            return ['True','False'].map(val => `
                <label class="answer-option">
                    <input type="radio" name="q${num}" value="${val}" onchange="markAnswered(${num}, '${val}')">
                    <span>${val === 'True' ? '✅ True' : '❌ False'}</span>
                </label>`).join('');
        }
        if (type === 'fill') {
            return `<div style="padding:0.5rem 0;">
                <input type="text" id="fill_ans_${num}" class="fill-answer-input"
                    placeholder="Type your answer here..."
                    oninput="markAnswered(${num}, this.value.trim())"
                    style="width:100%;padding:0.7rem 1rem;border:2px solid #e0e4ff;border-radius:10px;font-size:0.95rem;box-sizing:border-box;background:#f8fafc;transition:border-color 0.2s;">
            </div>`;
        }
        if (type === 'short') {
            return `<div style="padding:0.5rem 0;">
                <textarea id="fill_ans_${num}" rows="4"
                    placeholder="Write your answer here..."
                    oninput="markAnswered(${num}, this.value.trim())"
                    style="width:100%;padding:0.7rem 1rem;border:2px solid #e0e4ff;border-radius:10px;font-size:0.95rem;box-sizing:border-box;background:#f8fafc;resize:vertical;transition:border-color 0.2s;"></textarea>
            </div>`;
        }
        return '';
    }
    questions.forEach((q, i) => {
        const num = i + 1;
        const div = document.createElement('div');
        div.className = 'question-container';
        div.id = `question${num}`;
        div.style.display = num === 1 ? 'block' : 'none';

        const imgHTML = q.image ? `<img src="${q.image}" style="max-width:100%;max-height:250px;border-radius:6px;margin:0.75rem 0;display:block;" alt="Question image">` : '';

        div.innerHTML = `
            <div class="question-header">
                <span class="question-number">Question ${num}</span>
                <span class="question-status" id="status${num}">Not yet answered</span>
                <span class="question-points">Marks: ${q.marks || 1}</span>
                <button type="button" class="flag-btn" onclick="toggleFlag(${num})" id="flag${num}">🚩 Flag</button>
            </div>
            <div class="question-text">
                <p>${q.text}</p>
                ${imgHTML}
            </div>
            <div class="answer-options">
                ${buildAnswerHTML(q, num)}
            </div>`;
        wrapper.appendChild(div);
    });

    // Build nav buttons
    const nav = document.getElementById('questionNav');
    for (let i = 1; i <= totalQuestions; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-question' + (i === 1 ? ' active' : '');
        btn.textContent = i;
        btn.onclick = () => goToQuestion(i);
        nav.appendChild(btn);
    }

    updateNavButtons();
    updateSidebarInfo();

    // Restore previously selected answers into the UI
    Object.keys(studentAnswers).forEach(key => {
        const num = parseInt(key.replace('q', ''));
        const val = studentAnswers[key];
        const q = questions[num - 1];
        const type = (q && q.type) || 'mcq';
        if (type === 'mcq' || type === 'truefalse') {
            const radio = document.querySelector(`input[name="q${num}"][value="${val}"]`);
            if (radio) radio.checked = true;
        } else if (type === 'fill' || type === 'short') {
            const input = document.getElementById(`fill_ans_${num}`);
            if (input) input.value = val;
        }
        // Mark nav button green
        const navBtn = document.querySelectorAll('.nav-question')[num - 1];
        if (navBtn) navBtn.classList.add('answered');
        const status = document.getElementById(`status${num}`);
        if (status) { status.textContent = 'Answered'; status.style.color = '#27ae60'; }
    });

    // Timer — persist across refreshes using localStorage
    const timerKey = `quizTimer_${courseId}_${quizId}_${currentUser.username}`;
    const timerStartKey = `quizTimerStart_${courseId}_${quizId}_${currentUser.username}`;
    const fullTime = (quiz.timeLimit || 60) * 60;

    // Calculate real remaining time based on wall clock
    let timeRemaining;
    const savedStart = parseInt(localStorage.getItem(timerStartKey) || '0');
    const savedRemaining = parseInt(localStorage.getItem(timerKey) || '0');

    if (savedStart && savedRemaining) {
        // How many seconds have passed since we last saved the start timestamp
        const elapsed = Math.floor((Date.now() - savedStart) / 1000);
        timeRemaining = Math.max(0, savedRemaining - elapsed);
    } else {
        // First time opening this quiz — start fresh
        timeRemaining = fullTime;
        localStorage.setItem(timerKey, timeRemaining);
        localStorage.setItem(timerStartKey, Date.now());
    }

    updateTimerDisplay();

    // If time already expired when page loads, submit immediately
    if (timeRemaining <= 0) {
        localStorage.removeItem(timerKey);
        localStorage.removeItem(timerStartKey);
        submitQuiz();
    }

    timerInterval = setInterval(() => {
        timeRemaining--;
        // Save current remaining + current timestamp every tick
        localStorage.setItem(timerKey, timeRemaining);
        localStorage.setItem(timerStartKey, Date.now());
        updateTimerDisplay();
        if (timeRemaining === 300) alert('⚠️ Warning: Only 5 minutes remaining!');
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            localStorage.removeItem(timerKey);
            localStorage.removeItem(timerStartKey);
            submitQuiz();
        }
        // Also auto-submit if quiz end time has passed
        if (quiz.endDate && quiz.endTime) {
            const closeTime = new Date(`${quiz.endDate}T${quiz.endTime}`);
            if (new Date() > closeTime) {
                clearInterval(timerInterval);
                localStorage.removeItem(timerKey);
                localStorage.removeItem(timerStartKey);
                submitQuiz();
            }
        }
    }, 1000);

    function updateTimerDisplay() {
        const m = Math.floor(timeRemaining / 60);
        const s = timeRemaining % 60;
        document.getElementById('timer').textContent = `${m}:${s.toString().padStart(2, '0')}`;
    }

    function goToQuestion(num) {
        document.getElementById(`question${currentQuestion}`).style.display = 'none';
        document.querySelectorAll('.nav-question')[currentQuestion - 1].classList.remove('active');
        currentQuestion = num;
        document.getElementById(`question${currentQuestion}`).style.display = 'block';
        document.querySelectorAll('.nav-question')[currentQuestion - 1].classList.add('active');
        updateNavButtons();
        updateSidebarInfo();
    }

    function updateNavButtons() {
        document.getElementById('prevBtn').disabled = currentQuestion === 1;
        document.getElementById('nextBtn').disabled = currentQuestion === totalQuestions;
    }

    window.goToQuestion = goToQuestion;
    window.nextQuestion = () => { if (currentQuestion < totalQuestions) goToQuestion(currentQuestion + 1); };
    window.previousQuestion = () => { if (currentQuestion > 1) goToQuestion(currentQuestion - 1); };

    window.markAnswered = function(num, val) {
        studentAnswers[`q${num}`] = val;
        // Persist draft answers so refresh doesn't lose them
        localStorage.setItem(savedAnswersKey, JSON.stringify(studentAnswers));
        const navBtn = document.querySelectorAll('.nav-question')[num - 1];
        navBtn.classList.add('answered');
        const status = document.getElementById(`status${num}`);
        if (status) { status.textContent = 'Answered'; status.style.color = '#27ae60'; }
        updateSidebarInfo();
    };

    function updateSidebarInfo() {
        const q = questions[currentQuestion - 1];
        const sideNum = document.getElementById('sideQuestionNum');
        const sideStatus = document.getElementById('sideQuestionStatus');
        const sideMarks = document.getElementById('sideQuestionMarks');
        const sideFlagBtn = document.getElementById('sideFlagBtn');
        if (sideNum) sideNum.textContent = `Question ${currentQuestion}`;
        if (sideMarks) sideMarks.textContent = `Marks: ${q ? (q.marks || 1) : 1}`;
        if (sideStatus) {
            const answered = studentAnswers[`q${currentQuestion}`];
            sideStatus.textContent = answered ? 'Answered' : 'Not yet answered';
            sideStatus.style.color = answered ? '#27ae60' : '#e74c3c';
        }
        if (sideFlagBtn) {
            const flagged = flaggedQuestions.has(currentQuestion);
            sideFlagBtn.textContent = flagged ? '🏴 Flagged' : '🚩 Flag';
            sideFlagBtn.style.background = flagged ? '#e74c3c' : '';
            sideFlagBtn.style.color = flagged ? 'white' : '';
        }
    }

    window.toggleFlag = function(num) {
        const btn = document.getElementById(`flag${num}`);
        const navBtn = document.querySelectorAll('.nav-question')[num - 1];
        if (flaggedQuestions.has(num)) {
            flaggedQuestions.delete(num);
            if (btn) { btn.textContent = '🚩 Flag'; btn.style.background = ''; btn.style.color = ''; }
            if (navBtn) navBtn.classList.remove('flagged');
        } else {
            flaggedQuestions.add(num);
            if (btn) { btn.textContent = '🏴 Flagged'; btn.style.background = '#e74c3c'; btn.style.color = 'white'; }
            if (navBtn) navBtn.classList.add('flagged');
        }
    };

    window.toggleFlagCurrent = function() {
        window.toggleFlag(currentQuestion);
        updateSidebarInfo();
    };

    window.finishAttempt = function() {
        const answered = Object.keys(studentAnswers).length;
        if (answered < totalQuestions) {
            if (!confirm(`You have answered ${answered} of ${totalQuestions} questions. Submit anyway?`)) return;
        } else {
            if (!confirm('Submit your exam? You cannot change answers after submission.')) return;
        }
        clearInterval(timerInterval);
        submitQuiz();
    };

    function submitQuiz() {
        // Calculate score — handle all question types
        let score = 0;
        let totalMarks = 0;
        questions.forEach((q, i) => {
            const qMarks = q.marks || 1;
            totalMarks += qMarks;
            const studentAns = (studentAnswers[`q${i + 1}`] || '').toString().trim();
            const type = q.type || 'mcq';

            if (type === 'mcq' || type === 'truefalse') {
                if (studentAns === q.correct) score += qMarks;
            } else if (type === 'fill') {
                // Case-insensitive exact match
                if (studentAns.toLowerCase() === (q.correct || '').toLowerCase()) score += qMarks;
            } else if (type === 'short') {
                // Short answer: give full marks if non-empty (teacher reviews manually)
                if (studentAns.length > 0) score += qMarks;
            }
        });

        const submitKey = `quizSubmitted_${courseId}_${quizId}`;
        const now = new Date().toLocaleString();
        const username = currentUser ? currentUser.username : 'unknown';

        // Save with username key (for teacher results per student)
        localStorage.setItem(`quizSubmitted_${courseId}_${quizId}_${username}`, 'true');
        localStorage.setItem(`quizGrade_${courseId}_${quizId}_${username}`, score);
        localStorage.setItem(`quizSubmitTime_${courseId}_${quizId}_${username}`, now);
        localStorage.setItem(`quizAnswers_${courseId}_${quizId}_${username}`, JSON.stringify(studentAnswers));

        // Generic key — store username as value so teacher can identify student
        localStorage.setItem(submitKey, username);
        // Also save a dedicated username tracker key
        localStorage.setItem(`quizStudent_${courseId}_${quizId}`, username);
        localStorage.setItem(`quizAnswers_${courseId}_${quizId}`, JSON.stringify(studentAnswers));
        localStorage.setItem(`quizSubmitTime_${courseId}_${quizId}`, now);
        localStorage.setItem(`quizGrade_${courseId}_${quizId}`, score);
        localStorage.setItem(`quizTotalMarks_${courseId}_${quizId}`, totalMarks);
        localStorage.setItem('currentQuizCourse', courseId);
        localStorage.setItem('currentQuizId', quizId);

        // Clean up timer keys and draft answers
        localStorage.removeItem(`quizTimer_${courseId}_${quizId}_${currentUser.username}`);
        localStorage.removeItem(`quizTimerStart_${courseId}_${quizId}_${currentUser.username}`);
        localStorage.removeItem(savedAnswersKey);

        window.location.href = `quiz-submit.html?course=${encodeURIComponent(courseId)}&quiz=${encodeURIComponent(quizId)}`;
    }

    window.showSummary = function() {
        const answered = Object.keys(studentAnswers).length;
        alert(`Question Summary\n\nTotal: ${totalQuestions}\nAnswered: ${answered}\nUnanswered: ${totalQuestions - answered}\nFlagged: ${flaggedQuestions.size}`);
    };
}

// Zoom
let zoomLevel = 100;
window.applyZoom = function(val) {
    zoomLevel = parseInt(val);
    const el = document.getElementById('zoomLevel');
    if (el) el.textContent = zoomLevel + '%';
    const slider = document.getElementById('zoomSlider');
    if (slider) slider.value = zoomLevel;
    document.body.style.zoom = zoomLevel + '%';
};
window.zoomIn  = () => {};
window.zoomOut = () => {};
window.toggleMenu = () => document.getElementById('sideMenu').classList.toggle('open');
