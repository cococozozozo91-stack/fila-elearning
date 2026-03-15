# Fila eLearning Platform

A complete web-based learning management system (LMS) built with HTML, CSS, and JavaScript. Features role-based access for admins, teachers, and students with quiz management, grading, and course tracking.

## 🎯 Features

### Admin Dashboard
- Register students and teachers (auto-generates unique IDs)
- Manage all users (view, delete, recover)
- Manage course subjects
- Upload platform logo
- View system statistics

### Teacher Dashboard
- Create and manage quizzes
- Set quiz schedules (open/close dates and times)
- View student submissions and grades
- Review individual student answers
- Manage courses and students

### Student Dashboard
- View enrolled courses
- Take quizzes within scheduled windows
- View quiz results and grades
- Review submitted answers
- Track quiz attempts

### Quiz System
- Multiple choice questions with 4 options
- Password-protected quizzes
- Time-limited attempts
- Real-time timer
- Zoom controls for accessibility
- Flag questions for review
- Automatic grading
- One attempt per student per quiz

## 🚀 Quick Start

### 1. Upload Files
Upload all files to your web server or local directory.

### 2. First Time Setup
1. Open `login.html` in browser
2. Login as admin:
   - Username: `admin`
   - Password: `fila123`
3. Change admin credentials on first login
4. Register students and teachers from admin dashboard

### 3. User Roles

**Admin (Default)**
- Username: `admin`
- Password: `fila123` (change on first login)
- Access: `admin-dashboard.html`

**Students**
- Generated ID: `fila00001`, `fila00002`, etc.
- Default password: `fila123` (must change on first login)
- Access: `dashboard.html`

**Teachers**
- Generated ID: `filatea00001`, `filatea00002`, etc.
- Default password: `fila123` (must change on first login)
- Access: `teacher-dashboard.html`

## 📁 File Structure

```
├── index.html                    # Home page
├── login.html                    # Login page
├── auth.js                       # Authentication logic
├── auth.css                      # Auth styles
│
├── admin-dashboard.html          # Admin interface
├── admin-dashboard.js            # Admin logic
│
├── teacher-dashboard.html        # Teacher interface
├── teacher-dashboard.js          # Teacher logic
├── create-quiz.html              # Quiz creation
├── create-quiz.js                # Quiz creation logic
│
├── dashboard.html                # Student dashboard
├── dashboard.js                  # Student logic
├── course.html                   # Course view
├── course.js                     # Course logic
│
├── teacher-quiz-info.html        # Quiz info page
├── teacher-quiz-attempt.html     # Quiz taking interface
├── teacher-quiz-attempt.js       # Quiz logic
├── quiz-submit.html              # Submission confirmation
├── quiz-submit.js                # Submission logic
├── quiz-results.html             # Results page
├── quiz-review.html              # Review submitted answers
│
├── teacher-quiz-submissions.html # Teacher view submissions
├── teacher-view-submission.html  # Teacher view single submission
│
├── change-password.html          # Password change page
├── change-password.js            # Password change logic
│
├── styles.css                    # Global styles
├── dashboard.css                 # Dashboard styles
├── quiz-attempt.css              # Quiz styles
├── zoom-controls.css             # Zoom feature styles
│
├── logo-loader.js                # Logo loading script
├── UPLOAD_GUIDE.md               # Detailed upload instructions
├── README.md                     # This file
```

## 🔐 Security Features

- Role-based access control (Admin, Teacher, Student)
- Password-protected quizzes
- First-login password change requirement
- Admin username change on first login
- Unique user ID generation
- Session-based authentication

## 💾 Data Storage

All data is stored in browser's **localStorage**:
- User accounts and credentials
- Quiz data and questions
- Student submissions and grades
- Course information
- System settings

**Note:** Data persists across browser sessions but is cleared if browser cache is cleared.

## 📋 Quiz Features

- **Multiple Choice:** 4 options per question
- **Time Limit:** Configurable per quiz
- **Password Protection:** Optional quiz password
- **Scheduling:** Set open and close dates/times
- **Grading:** Automatic scoring
- **Review:** Students can review submitted answers
- **Accessibility:** Zoom controls (50%-100%)
- **Flag Questions:** Mark questions for later review

## 👥 User Management

### Admin Registration
- Default admin account created on first system load
- Admin must change username and password on first login
- Admin never self-registers

### Student Registration
- Admin registers students
- System generates unique ID: `fila00001`, `fila00002`, etc.
- Default password: `fila123`
- Student must change password on first login

### Teacher Registration
- Admin registers teachers
- System generates unique ID: `filatea00001`, `filatea00002`, etc.
- Default password: `fila123`
- Teacher must change password on first login

## 🎓 Quiz Rules

- **One Attempt Per Quiz:** Each student can take each quiz only once
- **Time Limit:** Quiz auto-submits when time expires
- **Password Required:** Must enter quiz password to start
- **Schedule Window:** Quiz only available between open and close dates/times
- **Automatic Grading:** Results calculated immediately after submission
- **Review Access:** Students can review their submitted answers

## 🔧 Technical Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Storage:** Browser localStorage
- **Compatibility:** Chrome, Firefox, Safari, Edge
- **Responsive:** Mobile-friendly design

## 📱 Browser Requirements

- JavaScript enabled
- localStorage support
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

## ⚠️ Limitations

- Data stored in localStorage (not suitable for production without backend)
- No user authentication server
- No database persistence
- Data lost if browser cache is cleared
- Single browser/device per user

## 🚀 Future Enhancements

- Backend database integration
- User authentication server
- Email notifications
- Advanced analytics
- Mobile app
- Video content support
- Assignment submissions
- Discussion forums

## 📝 License

This project is provided as-is for educational purposes.

## 🤝 Support

For issues or questions, refer to:
- `UPLOAD_GUIDE.md` - Detailed setup and testing instructions
- `ADMIN-GUIDE.md` - Admin system documentation
- `SYSTEM-GUIDE.md` - System overview

## 📞 Contact

For support or inquiries, contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** March 2026  
**Status:** Production Ready
