# Local Testing Guide - Before GitHub Upload

## 🧪 Test Everything Locally First

Follow these steps to test the entire system on your computer before uploading to GitHub.

---

## Step 1: Open Login Page

1. Open file explorer
2. Navigate to your project folder
3. Right-click on `login.html`
4. Select "Open with" → Choose your browser (Chrome, Firefox, etc.)
5. You should see the login page

---

## Step 2: Test Admin Login

### Admin First Login
1. **Username:** `admin`
2. **Password:** `fila123`
3. Click **"Login"**
4. You should be redirected to `change-credentials.html`

### Change Admin Credentials
1. Enter new username (e.g., `myadmin`)
2. Enter new password (e.g., `MyPassword123`)
3. Confirm password
4. Click **"Update"**
5. You should see success message
6. Redirected to `admin-dashboard.html`

✅ **Test Result:** Admin login and credential change works

---

## Step 3: Test Admin Dashboard

### Register a Student
1. Click **"Register Student"** button
2. Fill in:
   - Full Name: `Test Student`
   - Email: `student@example.com` (or phone)
3. Click **"Register"**
4. You should see:
   - Generated ID: `fila00001`
   - Default password: `fila123`
5. Click **"OK"**

✅ **Test Result:** Student registration works

### Register a Teacher
1. Click **"Register Teacher"** button
2. Fill in:
   - Full Name: `Test Teacher`
   - Email: `teacher@example.com` (or phone)
3. Click **"Register"**
4. You should see:
   - Generated ID: `filatea00001`
   - Default password: `fila123`
5. Click **"OK"**

✅ **Test Result:** Teacher registration works

### View Users
1. Click **"Manage Users"** section
2. Click **"All Users"** button
3. You should see table with:
   - Test Student (fila00001)
   - Test Teacher (filatea00001)

✅ **Test Result:** User management works

### Manage Subjects
1. Click **"Manage Subjects"** button
2. Add subject:
   - Name: `Linear Algebra`
   - Code: `UEE4152`
   - Color: `Blue`
3. Click **"Add Subject"**
4. You should see subject in list

✅ **Test Result:** Subject management works

---

## Step 4: Test Student Login

### Student First Login
1. Open `login.html` in new tab
2. **Username:** `fila00001`
3. **Password:** `fila123`
4. Click **"Login"**
5. Redirected to `change-password.html`

### Change Student Password
1. Enter new password (e.g., `StudentPass123`)
2. Confirm password
3. Click **"Update"**
4. You should see success message
5. Redirected to `dashboard.html`

✅ **Test Result:** Student login and password change works

### Student Dashboard
1. You should see:
   - Welcome message
   - "My Courses" section
   - "All Courses" section
2. Click **"My Courses"**
3. You should see available courses

✅ **Test Result:** Student dashboard works

---

## Step 5: Test Teacher Login

### Teacher First Login
1. Open `login.html` in new tab
2. **Username:** `filatea00001`
3. **Password:** `fila123`
4. Click **"Login"**
5. Redirected to `change-password.html`

### Change Teacher Password
1. Enter new password (e.g., `TeacherPass123`)
2. Confirm password
3. Click **"Update"**
4. You should see success message
5. Redirected to `teacher-dashboard.html`

✅ **Test Result:** Teacher login and password change works

### Teacher Dashboard
1. You should see:
   - Welcome message
   - "My Courses" tab
   - "Quizzes" tab
   - "Students" tab

✅ **Test Result:** Teacher dashboard works

---

## Step 6: Test Quiz Creation

### Create a Quiz
1. Click **"Quizzes"** tab
2. Click **"+ Create New Quiz"** button
3. Fill in:
   - Title: `Linear Algebra Midterm`
   - Course: (select from dropdown)
   - Type: `Midterm`
   - Time: `60`
   - Start Date: Today's date
   - Start Time: `09:00`
   - End Date: Today's date
   - End Time: `11:00`
   - Password: `quiz123`
4. Click **"Create & Add Questions →"**
5. You should be redirected to `quiz-edit.html`

✅ **Test Result:** Quiz creation works

### Add Questions
1. You should see form to add questions
2. Add question:
   - Question: `What is 2+2?`
   - Option A: `3`
   - Option B: `4` (mark as correct)
   - Option C: `5`
   - Option D: `6`
3. Click **"Add Question"**
4. Repeat for 2-3 more questions
5. Click **"Save Quiz"**

✅ **Test Result:** Question addition works

---

## Step 7: Test Student Taking Quiz

### View Quiz
1. Login as student (fila00001)
2. Go to **"My Courses"**
3. Select a course
4. You should see the quiz you created
5. Click quiz title
6. You should see quiz info page with:
   - Quiz title
   - Number of questions
   - Time limit
   - "Start Quiz" button

✅ **Test Result:** Quiz visibility works

### Take Quiz
1. Click **"Start Quiz"**
2. Enter quiz password: `quiz123`
3. Click **"Start Quiz"** again
4. You should see:
   - Question 1
   - 4 answer options
   - Timer counting down
   - Left panel with question number
   - Navigation buttons (Previous/Next)

✅ **Test Result:** Quiz taking interface works

### Answer Questions
1. Click answer option (e.g., Option B)
2. You should see it's selected
3. Click **"Next"** button
4. You should see Question 2
5. Answer all questions
6. Click **"Finish"** button
7. Confirm submission

✅ **Test Result:** Question answering works

### View Results
1. You should be redirected to `quiz-submit.html`
2. You should see:
   - "Quiz Submitted Successfully!" message
   - Submission time
   - Time taken
   - Questions answered count
3. Click **"Back to Course"**
4. You should see quiz marked as "Submitted"
5. Click **"View"** link
6. You should see `quiz-results.html` with:
   - Grade
   - Submission time
   - Time taken
   - "View" button to review answers

✅ **Test Result:** Results page works

### Review Answers
1. Click **"View"** button on results page
2. You should see `quiz-review.html` with:
   - All questions
   - Your answers
   - Correct answers highlighted
   - Incorrect answers highlighted
   - Read-only (cannot change)

✅ **Test Result:** Review page works

---

## Step 8: Test Teacher Viewing Results

### View Student Results
1. Login as teacher (filatea00001)
2. Go to **"Quizzes"** tab
3. Find the quiz you created
4. Click **"📊 Results"** button
5. You should see:
   - Student name
   - Grade
   - Submission time
   - "View" link

✅ **Test Result:** Teacher results view works

### View Individual Submission
1. Click **"View"** link
2. You should see `teacher-view-submission.html` with:
   - Student name and ID
   - Quiz title
   - Grade
   - All questions with student's answers
   - Correct answers highlighted
   - Incorrect answers highlighted

✅ **Test Result:** Teacher submission view works

---

## Step 9: Test Quiz Rules

### Test One Attempt Rule
1. Login as student
2. Go to course
3. Try to take the same quiz again
4. You should see:
   - Quiz marked as "Submitted"
   - Cannot click to take again
   - Shows grade instead

✅ **Test Result:** One attempt rule works

### Test Schedule Window
1. Create new quiz with:
   - Start Date: Tomorrow
   - Start Time: 09:00
2. Login as student
3. Go to course
4. Quiz should NOT be visible (outside window)
5. Change quiz end date to yesterday
6. Quiz should NOT be visible (outside window)

✅ **Test Result:** Schedule window works

### Test Password Protection
1. Create quiz with password: `test123`
2. Login as student
3. Try to take quiz
4. Enter wrong password
5. You should see error message
6. Enter correct password
7. Quiz should start

✅ **Test Result:** Password protection works

---

## Step 10: Test Zoom Controls

### Test Zoom Feature
1. Login as student
2. Start a quiz
3. You should see zoom controls at top right
4. Click **"−"** button
5. Quiz should zoom out (smaller)
6. Click **"+"** button
7. Quiz should zoom in (larger)
8. Zoom level should show (50%-100%)

✅ **Test Result:** Zoom controls work

---

## Step 11: Test Timer

### Test Timer Countdown
1. Create quiz with 1 minute time limit
2. Login as student
3. Start quiz
4. Watch timer count down
5. When time reaches 0:
   - Quiz should auto-submit
   - You should see results page

✅ **Test Result:** Timer works

---

## Step 12: Test Data Persistence

### Test Data Saves
1. Login as admin
2. Register a student
3. Close browser completely
4. Open browser again
5. Go to `login.html`
6. Login as admin
7. Go to "Manage Users"
8. You should still see the student you registered

✅ **Test Result:** Data persistence works

---

## 🧪 Complete Test Checklist

### Admin Tests
- [ ] Admin login works
- [ ] Admin can change credentials
- [ ] Admin can register student
- [ ] Admin can register teacher
- [ ] Admin can view users
- [ ] Admin can manage subjects
- [ ] Admin can upload logo

### Student Tests
- [ ] Student login works
- [ ] Student can change password
- [ ] Student can view courses
- [ ] Student can view quizzes
- [ ] Student can take quiz
- [ ] Student can submit quiz
- [ ] Student can view results
- [ ] Student can review answers
- [ ] Student cannot retake quiz

### Teacher Tests
- [ ] Teacher login works
- [ ] Teacher can change password
- [ ] Teacher can create quiz
- [ ] Teacher can add questions
- [ ] Teacher can view results
- [ ] Teacher can view submissions

### Quiz Tests
- [ ] Timer works correctly
- [ ] Auto-submit on time expiration
- [ ] Zoom controls work
- [ ] Questions marked as answered
- [ ] Previous/Next buttons work
- [ ] Password protection works
- [ ] Schedule window works
- [ ] One attempt rule works
- [ ] Automatic grading works
- [ ] Real submission time recorded

### Data Tests
- [ ] Data persists after browser close
- [ ] Multiple users can be registered
- [ ] Multiple quizzes can be created
- [ ] Multiple submissions tracked

---

## 🐛 Troubleshooting

### "Page not found" error
- Make sure you're opening `login.html` from the correct folder
- Check file path is correct
- Try opening in different browser

### "Quiz not found" error
- Make sure teacher created quiz
- Check quiz is within schedule window
- Refresh page (Ctrl+F5)

### "Cannot change password" error
- New password must be different from default
- Passwords must match
- Try refreshing page

### "Data not saving" error
- Check browser localStorage is enabled
- Try clearing cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)

### "Quiz password wrong" error
- Check password is correct
- Look for spaces or typos
- Try again

---

## ✅ Ready to Upload?

After passing all tests above:

1. ✅ All features work locally
2. ✅ No errors in console
3. ✅ Data persists correctly
4. ✅ All user roles tested
5. ✅ Quiz flow complete

**Then you're ready to upload to GitHub!**

---

## 📝 Test Report Template

```
TEST REPORT - Fila eLearning
Date: [Today's Date]
Tester: [Your Name]

ADMIN TESTS:
- Login: ✅ PASS / ❌ FAIL
- Register Student: ✅ PASS / ❌ FAIL
- Register Teacher: ✅ PASS / ❌ FAIL
- Manage Users: ✅ PASS / ❌ FAIL
- Manage Subjects: ✅ PASS / ❌ FAIL

STUDENT TESTS:
- Login: ✅ PASS / ❌ FAIL
- View Courses: ✅ PASS / ❌ FAIL
- Take Quiz: ✅ PASS / ❌ FAIL
- View Results: ✅ PASS / ❌ FAIL
- Review Answers: ✅ PASS / ❌ FAIL

TEACHER TESTS:
- Login: ✅ PASS / ❌ FAIL
- Create Quiz: ✅ PASS / ❌ FAIL
- View Results: ✅ PASS / ❌ FAIL
- View Submission: ✅ PASS / ❌ FAIL

QUIZ TESTS:
- Timer: ✅ PASS / ❌ FAIL
- Password: ✅ PASS / ❌ FAIL
- Schedule: ✅ PASS / ❌ FAIL
- One Attempt: ✅ PASS / ❌ FAIL
- Grading: ✅ PASS / ❌ FAIL

OVERALL: ✅ READY / ❌ NOT READY

Issues Found:
[List any issues]

Notes:
[Any additional notes]
```

---

## 🚀 Next Steps After Testing

1. **All tests pass?** → Upload to GitHub
2. **Found issues?** → Fix them → Test again
3. **Ready?** → Follow `GITHUB_UPLOAD.md`

---

**Start testing now! Follow the steps above. 🧪**
