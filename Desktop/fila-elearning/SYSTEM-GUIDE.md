# 🎓 Fila eLearning - Complete System Guide

## 🚀 QUICK START

### 1. Open the System
- Open `login.html` in your browser
- Admin account auto-created: `admin` / `admin123`

### 2. Login as Admin
- Username: `admin`
- Password: `admin123`
- You see Admin Dashboard

### 3. Create Test Accounts (Optional)
- Click purple button: "Initialize Test Accounts"
- Creates 10 students + 10 teachers
- Common password: `fila1213`

---

## 👥 USER ROLES & FUNCTIONS

### 👨‍💼 ADMIN
**Can Do:**
- Register students/teachers (system auto-generates IDs)
- Create courses
- Assign teachers to courses
- View all users
- Delete users
- Manage entire system

**Cannot Do:**
- Create quizzes (only teachers)
- Grade students (only teachers)

---

### 👨‍🏫 TEACHER
**Can Do:**
- View assigned courses
- Create quizzes for their courses
- Grade student submissions
- View enrolled students
- Add course materials

**Cannot Do:**
- Add new courses (only admin)
- Register users (only admin)
- Access other teachers' courses

---

### 👨‍🎓 STUDENT
**Can Do:**
- View all courses
- Enroll in courses
- Take quizzes
- View their grades
- Access course materials

**Cannot Do:**
- Create courses
- Create quizzes
- Grade anything
- See other students' grades

---

## 🔐 REGISTRATION PROCESS

### Admin Registers New Student:

```
1. Student goes to admin office
2. Admin verifies student identity
3. Admin opens admin-dashboard.html
4. Admin clicks "+ Add New User"
5. Admin fills:
   - Full Name: Maria Garcia
   - Email: maria@fila.edu
   - Password: fila1213
   - Role: Student
6. System generates: fila000001
7. Admin tells Maria:
   "Your ID: fila000001"
   "Your password: fila1213"
   "Change password on first login"
```

### Admin Registers New Teacher:

```
Same process, but:
- Role: Teacher
- System generates: filatea000001
```

---

## 🔄 FIRST LOGIN FLOW

### Student/Teacher First Login:

```
1. Go to login.html
2. Enter ID: fila000001
3. Enter password: fila1213
4. System detects: First login
5. Redirects to: change-password.html
6. User enters:
   - Current password: fila1213
   - New password: (personal choice)
   - Confirm password: (same)
7. Click "Change Password"
8. Redirects to dashboard
```

### Next Login:
```
1. Enter ID: fila000001
2. Enter personal password
3. Goes directly to dashboard (no password change)
```

---

## 📚 COURSE MANAGEMENT

### Admin Creates Course:

```
1. Admin Dashboard → "Course Management" tab
2. Click "+ Add New Course"
3. Fill in:
   - Course Code: CS101
   - Course Name: Introduction to Programming
   - Description: Learn programming basics
   - Teacher: Select from dropdown (filatea000001)
4. Click "Add Course"
5. Course is created and assigned to teacher
```

### Teacher Views Course:

```
1. Teacher logs in
2. Goes to teacher-dashboard.html
3. Sees "My Courses" tab
4. Can see all assigned courses
5. Can create quizzes for these courses
```

---

## 📝 QUIZ WORKFLOW (Coming Soon)

### Teacher Creates Quiz:
```
1. Teacher Dashboard → "Quizzes" tab
2. Click "+ Create New Quiz"
3. Fill in:
   - Quiz title
   - Course
   - Time limit
   - Add questions
4. Publish quiz
5. System generates quiz code
```

### Student Takes Quiz:
```
1. Student gets quiz code from teacher
2. Goes to quiz-code.html
3. Enters quiz code
4. Takes quiz
5. Submits answers
```

### Teacher Grades:
```
1. Teacher Dashboard → "Grading" tab
2. Select quiz
3. View student submissions
4. Auto-grade multiple choice
5. Manually grade essays
6. Save grades
```

---

## 💾 DATA STORAGE

Everything stored in browser localStorage:

```javascript
users: [
  {
    username: "fila000001",
    fullname: "Maria Garcia",
    email: "maria@fila.edu",
    password: "personal_password",
    role: "student",
    passwordChanged: true,
    registeredBy: "admin",
    registeredAt: "2026-03-13T..."
  }
]

courses: [
  {
    code: "CS101",
    name: "Introduction to Programming",
    description: "...",
    teacher: "filatea000001",
    students: ["fila000001", "fila000002"],
    createdAt: "2026-03-13T..."
  }
]
```

---

## 🔑 DEFAULT ACCOUNTS

| Username | Password | Role | Notes |
|----------|----------|------|-------|
| admin | admin123 | Admin | Auto-created, no password change required |
| fila000001-fila000010 | fila1213 | Student | Must change password on first login |
| filatea000001-filatea000010 | fila1213 | Teacher | Must change password on first login |

---

## ✅ COMPLETED FEATURES

- ✅ Admin dashboard with user management
- ✅ Auto-generated unique IDs for students/teachers
- ✅ Role-based login redirect
- ✅ Password change on first login
- ✅ Course creation and assignment
- ✅ Teacher dashboard with course view
- ✅ Student enrollment system

## ⏳ COMING SOON

- Quiz creation for teachers
- Grading system
- Student grade view
- Course materials upload
- Reports and analytics

---

**System is ready to use! Open `login.html` to start.** 🎉
