const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (!currentUser) { window.location.replace('login.html'); }
else if (currentUser.role === 'admin')   { window.location.replace('admin-dashboard.html'); }
else if (currentUser.role === 'teacher') { window.location.replace('teacher-dashboard.html'); }
else { initDashboard(); }

const BANNERS = ['purple','blue','teal','green','orange','pink','gold','navy'];
const ICONS   = ['📖','🔬','🧮','🌍','🎨','💻','🏛','🎵'];

function initDashboard() {
    // Avatar
    const av = document.getElementById('userAvatar');
    if (av && currentUser.fullname) {
        const n = currentUser.fullname.trim().split(' ');
        av.textContent = (n.length>=2 ? n[0][0]+n[n.length-1][0] : n[0][0]).toUpperCase();
    }

    // Hero
    const wm = document.getElementById('welcomeMessage');
    if (wm) wm.textContent = `Welcome back, ${currentUser.fullname || currentUser.username}! 👋`;
    const dd = document.getElementById('dashDate');
    if (dd) dd.textContent = new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    function tick() { const el=document.getElementById('dashClock'); if(el) el.textContent='🕐 '+new Date().toLocaleTimeString(); }
    tick(); setInterval(tick,1000);

    const courses  = JSON.parse(localStorage.getItem('courses')  || '[]');
    const users    = JSON.parse(localStorage.getItem('users')    || '[]');
    const quizzes  = JSON.parse(localStorage.getItem('quizzes') || '[]');
    const fresh    = users.find(u => u.username === currentUser.username) || currentUser;
    const enrolled = courses.filter(c =>
        (c.students && c.students.includes(fresh.username)) ||
        (fresh.enrolledCourses && fresh.enrolledCourses.includes(c.code))
    );
    const myCodes   = enrolled.map(c => c.code);
    const myQuizzes = quizzes.filter(q => myCodes.includes(q.courseCode));

    let done = 0, totalPct = 0;
    myQuizzes.forEach(q => {
        if (localStorage.getItem(`quizSubmitted_${q.courseCode}_${q.id}_${currentUser.username}`) === 'true') {
            done++;
            const g = parseInt(localStorage.getItem(`quizGrade_${q.courseCode}_${q.id}_${currentUser.username}`) || '0');
            const t = q.totalMarks || (q.questions ? q.questions.length : 1);
            totalPct += t > 0 ? g/t*100 : 0;
        }
    });
    const avg = done > 0 ? Math.round(totalPct/done) : null;

    // Hero stats
    const hs = document.getElementById('dashHeroStats');
    if (hs) hs.innerHTML = [
        { n: enrolled.length,  l: 'Courses'  },
        { n: myQuizzes.length, l: 'Quizzes'  },
        { n: done,             l: 'Submitted'},
        { n: avg !== null ? avg+'%' : '—', l: 'Avg Score'},
    ].map(s => `<div class="dh-stat"><div class="sn">${s.n}</div><div class="sl">${s.l}</div></div>`).join('');

    // Recent courses
    const rc = document.getElementById('recentCourses');
    if (rc) {
        if (enrolled.length === 0) {
            rc.innerHTML = '<p style="color:#7f8c8d;font-size:0.9rem;">No courses enrolled yet. <a href="all-courses.html" style="color:#2980b9;">Browse courses →</a></p>';
        } else {
            enrolled.forEach((c, i) => {
                const card = document.createElement('div');
                card.className = 'recent-course-card';
                card.style.animationDelay = (i*0.07)+'s';
                card.onclick = () => window.location.href = `course.html?code=${c.code}`;
                card.innerHTML = `
                    <div class="course-badge ${BANNERS[i%BANNERS.length]}">
                        <span class="course-badge-icon">${ICONS[i%ICONS.length]}</span>
                        <span>${c.name}</span>
                    </div>
                    <div class="course-code">${c.code}</div>`;
                rc.appendChild(card);
            });
        }
    }

    // Timeline
    window._myQuizzes = myQuizzes;
    buildTimeline(myQuizzes);

    // Sidebar grades
    const gEl = document.getElementById('dashGrades');
    if (gEl) {
        const grades = myQuizzes.map(q => {
            if (localStorage.getItem(`quizSubmitted_${q.courseCode}_${q.id}_${currentUser.username}`) !== 'true') return null;
            const g = parseInt(localStorage.getItem(`quizGrade_${q.courseCode}_${q.id}_${currentUser.username}`) || '0');
            const t = q.totalMarks || (q.questions ? q.questions.length : 1);
            return { title: q.title, pct: t>0 ? Math.round(g/t*100) : 0 };
        }).filter(Boolean);
        if (grades.length === 0) { gEl.innerHTML = '<p style="color:#bdc3c7;font-size:0.83rem;">No grades yet.</p>'; }
        else gEl.innerHTML = grades.map(g => {
            const color = g.pct>=70?'#27ae60':g.pct>=50?'#f39c12':'#e74c3c';
            return `<div class="grade-row">
                <div class="grade-dot" style="background:${color};"></div>
                <div class="grade-name">${g.title}</div>
                <div class="grade-pct" style="color:${color};">${g.pct}%</div>
            </div>`;
        }).join('');
    }

    // Sidebar upcoming
    const upEl = document.getElementById('dashUpcoming');
    if (upEl) {
        const now = new Date();
        const sorted = [...myQuizzes].sort((a,b) => {
            const da = a.startDate ? new Date(`${a.startDate}T${a.startTime||'00:00'}`) : new Date(0);
            const db = b.startDate ? new Date(`${b.startDate}T${b.startTime||'00:00'}`) : new Date(0);
            return da-db;
        }).slice(0,5);
        if (sorted.length===0) { upEl.innerHTML='<p style="color:#bdc3c7;font-size:0.83rem;">No quizzes yet.</p>'; }
        else upEl.innerHTML = sorted.map(q => {
            const start = q.startDate ? new Date(`${q.startDate}T${q.startTime||'00:00'}`) : null;
            const end   = q.endDate   ? new Date(`${q.endDate}T${q.endTime||'23:59'}`)     : null;
            let dotColor='#95a5a6', badgeCls='up-badge-ended', badgeTxt='Ended';
            if (start&&end) {
                if (now<start) { dotColor='#f39c12'; badgeCls='up-badge-soon'; badgeTxt='Soon'; }
                else if (now<=end) { dotColor='#27ae60'; badgeCls='up-badge-live'; badgeTxt='Live'; }
            }
            const dateStr = start ? start.toLocaleDateString('en-US',{month:'short',day:'numeric'}) : 'TBD';
            return `<div class="up-item">
                <div class="up-dot" style="background:${dotColor};"></div>
                <div style="flex:1;min-width:0;">
                    <div class="up-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${q.title}</div>
                    <div class="up-meta">${q.courseCode} · ${dateStr}</div>
                </div>
                <span class="up-badge ${badgeCls}">${badgeTxt}</span>
            </div>`;
        }).join('');
    }
}

function buildTimeline(quizzes) {
    const el = document.getElementById('timelineContent');
    if (!el) return;
    const now = new Date();
    const filterVal = document.getElementById('tlFilter')?.value || '7';
    const searchQ   = (document.getElementById('tlSearch')?.value || '').toLowerCase();

    let list = [...quizzes];
    if (filterVal !== 'all') {
        const days = parseInt(filterVal);
        const cutoff = new Date(now.getTime() + days*24*60*60*1000);
        list = list.filter(q => {
            const start = q.startDate ? new Date(`${q.startDate}T${q.startTime||'00:00'}`) : null;
            return start && start <= cutoff;
        });
    }
    if (searchQ) list = list.filter(q => q.title.toLowerCase().includes(searchQ) || q.courseCode.toLowerCase().includes(searchQ));
    list.sort((a,b) => {
        const da = a.startDate ? new Date(`${a.startDate}T${a.startTime||'00:00'}`) : new Date(0);
        const db = b.startDate ? new Date(`${b.startDate}T${b.startTime||'00:00'}`) : new Date(0);
        return da-db;
    });

    if (list.length === 0) {
        el.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div><p>No quizzes in this range</p></div>';
        return;
    }
    el.style.display = 'block';
    el.style.padding = '1rem 1.5rem';
    el.innerHTML = list.map(q => {
        const start = q.startDate ? new Date(`${q.startDate}T${q.startTime||'00:00'}`) : null;
        const end   = q.endDate   ? new Date(`${q.endDate}T${q.endTime||'23:59'}`)     : null;
        let dotCls='tl-dot-ended', badgeCls='tl-badge-ended', badgeTxt='Ended';
        if (start&&end) {
            if (now<start) { dotCls='tl-dot-soon'; badgeCls='tl-badge-soon'; badgeTxt='Soon'; }
            else if (now<=end) { dotCls='tl-dot-live'; badgeCls='tl-badge-live'; badgeTxt='Live'; }
        }
        const dateStr = start ? start.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) + ' ' + (q.startTime||'') : 'Not set';
        const submitted = localStorage.getItem(`quizSubmitted_${q.courseCode}_${q.id}_${currentUser.username}`) === 'true';
        return `<div class="tl-item">
            <div class="tl-dot ${dotCls}"></div>
            <div style="flex:1;min-width:0;">
                <div class="tl-title">${q.title}</div>
                <div class="tl-meta">${q.courseCode} · ${dateStr} · ⏱ ${q.timeLimit||60} min${submitted?' · ✅ Submitted':''}</div>
            </div>
            <span class="tl-badge ${badgeCls}">${badgeTxt}</span>
        </div>`;
    }).join('');
}

function filterTimeline() { buildTimeline(window._myQuizzes || []); }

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
