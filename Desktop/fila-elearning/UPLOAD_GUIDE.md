# Upload & Test Guide - Fila eLearning

## Step 1: Upload All Files to Server

Upload all HTML, CSS, and JS files to your web server:

```
index.html
login.html
auth.js
auth.css
logo-loader.js

admin-dashboard.html
admin-dashboard.js
admin-dashboard.css (if exists)

teacher-dashboard.html
teacher-dashboard.js
dashboard.css

course.html
course.js
course.css

dashboard.html
dashboard.js
dashboard.css

create-quiz.html
create-quiz.js

quiz-attempt.html
quiz-attempt.js
quiz-attempt.css
zoom-controls.css

quiz-submit.html
quiz-submit.js
quiz-submit.css

quiz-results.html
quiz-review.html

teacher-quiz-info.html
teacher-quiz-attempt.html
teacher-quiz-attempt.js

teacher-quiz-submissions.html
teacher-view-submission.html

change-password.html
change-password.js

my-courses.html
all-courses.html
all-courses.js
all-courses.css

my-courses.css

styles.css
notifications.html
notifications.css
profile.html
profile.css

logo.png (optional)
```

## Step 2: Test Admin Login

1. Open browser → `http://yourserver.com/login.html`
2. Login with:
   - **Username:** `admin`
   - **Password:** `fila123`
3. You will be redirected to `change-credentials.html` (first login)
4. Change your username and password to something personal
5. After change, you go to `admin-dashboard.html`

## Step 3: Register Students & Teachers

From Admin Dashboard:

1. Click **"Register Student"** button
2. Fill in:
   - Full Name
   - Email OR Phone (at least one required)
   - Click Register
3. System generates ID like: `fila00001`, `fila00002`, etc.
4. Default password: `fila123`
5. Repeat for Teachers (generates `filatea00001`, `filatea00002`, etc.)

## Step 4: Student First Login

1. Student opens `login.html`
2. Login with:
   - **Username:** `fila00001` (their generated ID)
   - **Password:** `fila123` (default)
3. Redirected to `change-password.html`
4. Change password to personal password
5. After change, redirected to `dashboard.html`

## Step 5: Teacher First Login

1. Teacher opens `login.html`
2. Login with:
   - **Username:** `filatea00001` (their generated ID)
   - **Password:** `fila123` (default)
3. Redirected to `change-password.html`
4. Change password to personal password
5. After change, redirected to `teacher-dashboard.html`

## Step 6: Teacher Creates Quiz

From Teacher Dashboard:

1. Click **"Quizzes"** tab
2. Click **"+ Create New Quiz"** button
3. Fill in:
   - Quiz Title (e.g., "Linear Algebra Midterm")
   - Course (select from dropdown)
   - Type (Midterm/Final/Practice)
   - Time Limit (minutes)
   - Start Date & Time
   - End Date & Time
   - Password (for quiz access)
4. Click **"Create & Add Questions →"**
5. Redirected to `quiz-edit.html` to add questions

## Step 7: Student Takes Quiz

1. Student logs in → Dashboard
2. Click **"My Courses"** → Select a course
3. See available quizzes
4. Click quiz title → `teacher-quiz-info.html`
5. See quiz details
6. Click **"Start Quiz"** → `teacher-quiz-attempt.html`
7. Answer questions
8. Click **"Finish"** → Submit
9. Redirected to `quiz-submit.html` (success page)
10. Click **"Back to Course"** → See results

## Step 8: View Results

**Student View:**
- Dashboard → My Courses → Course → Quiz → "View" link → `quiz-results.html`
- Shows grade, submission time, time taken
- Click "View" → `quiz-review.html` (read-only review)

**Teacher View:**
- Teacher Dashboard → Quizzes tab
- Click quiz → "📊 Results" button
- See all student submissions
- Click "View" on a submission → `teacher-view-submission.html`
- See student's answers with correct/incorrect marking

## Step 9: Manage Users (Admin)

From Admin Dashboard:

1. Click **"Manage Users"** section
2. Filter by: All / Students / Teachers
3. View all registered users
4. Delete users with "Delete" button
5. Recover deleted users with "Recover" button

## Step 10: Manage Subjects (Admin)

From Admin Dashboard:

1. Click **"Manage Subjects"** button
2. Add new subject:
   - Subject Name (e.g., "Linear Algebra")
   - Code (e.g., "UEE4152")
   - Description (optional)
   - Color
3. Click "Add Subject"
4. View all subjects in list

## Step 11: Upload Logo (Admin)

From Admin Dashboard:

1. Click **"Upload Logo"** button
2. Choose option:
   - Upload from gallery, OR
   - Paste image (Ctrl+V)
3. Click "Upload Logo"
4. Logo appears in navbar on all pages

---

## Important Notes

### Storage
- All data stored in browser's **localStorage**
- Data persists across sessions
- Clear browser cache to reset (Ctrl+Shift+Delete)

### Default Credentials
- **Admin:** username=`admin`, password=`fila123`
- **New Students:** username=`fila00001`, password=`fila123`
- **New Teachers:** username=`filatea00001`, password=`fila123`

### First Login Rule
- All new users MUST change password on first login
- Admin MUST change username AND password on first login

### Quiz Rules
- Each student can take each quiz only ONCE
- After submission, student sees results
- Teacher can view all student submissions
- Quiz must be within open window (start/end date & time)
- Quiz requires password to start

### Browser Compatibility
- Works on Chrome, Firefox, Safari, Edge
- Requires JavaScript enabled
- Uses localStorage (not supported in private/incognito mode)

---

## Troubleshooting

### "Quiz not found" error
- Make sure teacher created quiz with correct course code
- Check quiz is within open date/time window

### "Access denied" error
- Check you're logged in with correct role
- Admin → admin-dashboard.html
- Teacher → teacher-dashboard.html
- Student → dashboard.html

### Data not saving
- Check browser localStorage is enabled
- Try clearing cache and reloading
- Check browser console for errors (F12)

### Password not changing
- Make sure new password ≠ default password (`fila123`)
- Passwords must match in both fields
- Try refreshing page after change

---

## File Structure Summary

```
Login Flow:
login.html → auth.js → (admin/teacher/student)-dashboard.html

Admin:
admin-dashboard.html → admin-dashboard.js
- Register students/teachers
- Manage users
- Manage subjects
- Upload logo

Teacher:
teacher-dashboard.html → teacher-dashboard.js
- View courses
- Create quizzes
- View student results
- Manage students

Student:
dashboard.html → dashboard.js
- View courses
- Take quizzes
- View results
- Review submissions

Quiz Flow:
teacher-quiz-info.html → teacher-quiz-attempt.html → quiz-submit.html → quiz-results.html → quiz-review.html
```

---

## Quick Test Checklist

- [ ] Admin login works
- [ ] Admin can register student
- [ ] Admin can register teacher
- [ ] Student can login with generated ID
- [ ] Student must change password on first login
- [ ] Teacher can login with generated ID
- [ ] Teacher can create quiz
- [ ] Student can see quiz in course
- [ ] Student can take quiz
- [ ] Student sees results after submission
- [ ] Teacher can view student results
- [ ] Teacher can view individual submission
- [ ] Student cannot retake same quiz
- [ ] Quiz respects open/close dates
- [ ] Quiz requires password
