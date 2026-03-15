# Quick Start Guide - Fila eLearning

## 🎯 In 5 Minutes

### 1. Open the System
```
Open: login.html in your browser
```

### 2. Admin Login
```
Username: admin
Password: fila123
```

### 3. Change Admin Credentials
- New username: (your choice)
- New password: (your choice)
- Click "Update"

### 4. Register a Student
- Click "Register Student"
- Fill: Full Name, Email or Phone
- Click "Register"
- System generates ID: `fila00001`
- Default password: `fila123`

### 5. Register a Teacher
- Click "Register Teacher"
- Fill: Full Name, Email or Phone
- Click "Register"
- System generates ID: `filatea00001`
- Default password: `fila123`

---

## 👨‍🏫 Teacher Quick Start

### Login
```
Username: filatea00001
Password: fila123
```

### First Login
- Change password to something personal
- Click "Update"

### Create a Quiz
1. Go to "Quizzes" tab
2. Click "+ Create New Quiz"
3. Fill in:
   - Title: "Linear Algebra Midterm"
   - Course: (select from dropdown)
   - Type: Midterm
   - Time: 60 minutes
   - Start Date: Today
   - Start Time: 09:00
   - End Date: Today
   - End Time: 11:00
   - Password: `quiz123`
4. Click "Create & Add Questions →"
5. Add questions with 4 options each
6. Mark correct answer
7. Save quiz

---

## 👨‍🎓 Student Quick Start

### Login
```
Username: fila00001
Password: fila123
```

### First Login
- Change password to something personal
- Click "Update"

### Take a Quiz
1. Go to "My Courses"
2. Select a course
3. Click quiz title
4. Enter quiz password: `quiz123`
5. Click "Start Quiz"
6. Answer questions
7. Click "Finish"
8. See results

### Review Answers
1. Go to "My Courses"
2. Select course
3. Click quiz → "View"
4. See all answers with correct/incorrect marking

---

## 📊 Admin Quick Start

### View Users
1. Click "Manage Users"
2. Filter by: All / Students / Teachers
3. See all registered users

### Delete User
1. Click "Manage Users"
2. Find user
3. Click "Delete"

### Recover User
1. Click "Manage Users"
2. Click "Recover"
3. Select deleted user
4. Click "Recover"

### Manage Subjects
1. Click "Manage Subjects"
2. Add subject:
   - Name: "Linear Algebra"
   - Code: "UEE4152"
   - Color: Blue
3. Click "Add Subject"

### Upload Logo
1. Click "Upload Logo"
2. Choose image file
3. Click "Upload Logo"

---

## 🔑 Default Credentials

| Role | Username | Password | First Login |
|------|----------|----------|-------------|
| Admin | `admin` | `fila123` | Change username + password |
| Student | `fila00001` | `fila123` | Change password |
| Teacher | `filatea00001` | `fila123` | Change password |

---

## 📱 Key Features

✅ **Admin**
- Register students/teachers
- Manage users
- Manage subjects
- Upload logo

✅ **Teacher**
- Create quizzes
- Set schedules
- View results
- Grade submissions

✅ **Student**
- Take quizzes
- View results
- Review answers
- Track progress

✅ **Quiz**
- Multiple choice
- Timer
- Password protection
- Automatic grading
- Zoom controls

---

## ⚠️ Important Rules

1. **One Quiz Per Student**
   - Each student can take each quiz only ONCE
   - After submission, cannot retake

2. **Schedule Window**
   - Quiz only available between start and end dates/times
   - Outside window = quiz not visible

3. **Password Required**
   - Must enter quiz password to start
   - Wrong password = cannot start

4. **First Login**
   - All new users must change password on first login
   - Admin must change username AND password

5. **Auto-Submit**
   - Quiz auto-submits when time expires
   - Cannot continue after time limit

---

## 🆘 Troubleshooting

### "Quiz not found"
- Make sure teacher created quiz
- Check quiz is within schedule window
- Refresh page (Ctrl+F5)

### "Access denied"
- Check you're logged in
- Check your role (admin/teacher/student)
- Try logging out and back in

### "Cannot change password"
- New password must be different from default
- Passwords must match
- Try refreshing page

### "Data not saving"
- Check browser localStorage is enabled
- Try clearing cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)

### "Quiz password wrong"
- Ask teacher for correct password
- Check for spaces or typos
- Try again

---

## 📞 Support

For detailed information, see:
- `README.md` - Project overview
- `UPLOAD_GUIDE.md` - Setup instructions
- `ADMIN-GUIDE.md` - Admin documentation
- `SYSTEM-GUIDE.md` - System overview
- `PROJECT_CHECKLIST.md` - Feature checklist

---

## 🚀 Next Steps

1. **Upload to Server**
   - See `UPLOAD_GUIDE.md`

2. **Upload to GitHub**
   - See `GITHUB_UPLOAD.md`

3. **Test System**
   - Follow steps above
   - Test all user roles
   - Test quiz flow

4. **Go Live**
   - Share login URL
   - Provide admin credentials
   - Monitor for issues

---

**Ready to go? Start with Step 1 above!**

**Questions? Check the documentation files.**

**Need help? Review the troubleshooting section.**
