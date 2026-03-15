# Email Integration Guide - Fila eLearning

## 📧 Email Features to Add

### 1. Gmail Integration
- Send registration credentials to students/teachers
- Send quiz reminders
- Send results notifications
- Send password reset links

### 2. Email Notifications
- Student registered → Send credentials
- Teacher registered → Send credentials
- Quiz created → Notify students
- Quiz submitted → Notify teacher
- Results ready → Notify student

---

## 🔧 Implementation Options

### Option 1: EmailJS (Recommended for Frontend)
**Pros:** No backend needed, easy setup, free tier available
**Cons:** Limited to 200 emails/month free

**Setup:**
1. Go to https://www.emailjs.com
2. Sign up with Gmail
3. Create service (Gmail)
4. Create template
5. Get Service ID, Template ID, Public Key
6. Add to JavaScript

**Code Example:**
```javascript
// Include EmailJS library
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>

// Initialize
emailjs.init("YOUR_PUBLIC_KEY");

// Send email
function sendEmail(to, subject, message) {
    emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        to_email: to,
        subject: subject,
        message: message
    }).then(response => {
        console.log("Email sent:", response);
    });
}
```

---

### Option 2: Formspree (Simple Form Emails)
**Pros:** Very simple, no setup needed
**Cons:** Limited features

**Setup:**
1. Go to https://formspree.io
2. Create form
3. Get form endpoint
4. Use in HTML form

---

### Option 3: Backend Service (Production)
**Pros:** Full control, unlimited emails, secure
**Cons:** Requires backend server

**Options:**
- Node.js + Nodemailer
- Python + Flask + smtplib
- PHP + PHPMailer
- AWS SES
- SendGrid
- Mailgun

---

## 📋 Email Templates

### 1. Student Registration Email
```
Subject: Welcome to Fila eLearning - Your Login Credentials

Dear [Student Name],

Welcome to Fila eLearning!

Your account has been created. Here are your login credentials:

Username: [fila00001]
Password: [fila123]
Login URL: [your-server.com/login.html]

⚠️ IMPORTANT: You must change your password on first login.

Best regards,
Fila eLearning Admin
```

### 2. Teacher Registration Email
```
Subject: Welcome to Fila eLearning - Teacher Account

Dear [Teacher Name],

Your teacher account has been created.

Username: [filatea00001]
Password: [fila123]
Login URL: [your-server.com/login.html]

⚠️ IMPORTANT: You must change your password on first login.

Best regards,
Fila eLearning Admin
```

### 3. Quiz Reminder Email
```
Subject: Quiz Reminder: [Quiz Title]

Dear [Student Name],

A new quiz is available in your course [Course Name]:

Quiz: [Quiz Title]
Opens: [Date Time]
Closes: [Date Time]
Time Limit: [60 minutes]

Click here to take the quiz: [link]

Best regards,
Fila eLearning
```

### 4. Quiz Results Email
```
Subject: Quiz Results: [Quiz Title]

Dear [Student Name],

Your quiz has been graded!

Quiz: [Quiz Title]
Grade: [85/100]
Percentage: [85%]
Submitted: [Date Time]

View your results: [link]

Best regards,
Fila eLearning
```

### 5. Teacher Submission Notification
```
Subject: New Quiz Submission: [Quiz Title]

Dear [Teacher Name],

A student has submitted a quiz:

Student: [Student Name]
Quiz: [Quiz Title]
Submitted: [Date Time]
Grade: [85/100]

View submission: [link]

Best regards,
Fila eLearning
```

---

## 🚀 Quick Implementation (EmailJS)

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com
2. Sign up with Gmail
3. Verify email

### Step 2: Setup Gmail Service
1. Go to Dashboard → Services
2. Click "Add Service"
3. Select "Gmail"
4. Connect your Gmail account
5. Copy Service ID

### Step 3: Create Email Template
1. Go to Dashboard → Email Templates
2. Click "Create New Template"
3. Create template with variables:
   ```
   Subject: {{subject}}
   
   {{message}}
   ```
4. Copy Template ID

### Step 4: Get Public Key
1. Go to Account → API Keys
2. Copy Public Key

### Step 5: Add to Your Code

**Create file: `email-service.js`**
```javascript
// Initialize EmailJS
emailjs.init("YOUR_PUBLIC_KEY");

// Send registration email
function sendRegistrationEmail(email, userId, password, role) {
    const subject = role === 'student' 
        ? 'Welcome to Fila eLearning - Student Account'
        : 'Welcome to Fila eLearning - Teacher Account';
    
    const message = `
Dear User,

Your ${role} account has been created!

Username: ${userId}
Password: ${password}
Login: login.html

⚠️ Change your password on first login.

Best regards,
Fila eLearning Admin
    `;
    
    emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        to_email: email,
        subject: subject,
        message: message
    }).then(response => {
        console.log("Email sent successfully");
    }).catch(error => {
        console.log("Email failed:", error);
    });
}

// Send quiz reminder
function sendQuizReminder(email, studentName, quizTitle, quizLink) {
    const message = `
Dear ${studentName},

A new quiz is available: ${quizTitle}

Click here: ${quizLink}

Best regards,
Fila eLearning
    `;
    
    emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        to_email: email,
        subject: `Quiz Reminder: ${quizTitle}`,
        message: message
    });
}

// Send results email
function sendResultsEmail(email, studentName, quizTitle, grade, total) {
    const percentage = Math.round((grade / total) * 100);
    const message = `
Dear ${studentName},

Your quiz has been graded!

Quiz: ${quizTitle}
Grade: ${grade}/${total}
Percentage: ${percentage}%

Best regards,
Fila eLearning
    `;
    
    emailjs.send("SERVICE_ID", "TEMPLATE_ID", {
        to_email: email,
        subject: `Quiz Results: ${quizTitle}`,
        message: message
    });
}
```

### Step 6: Update Admin Registration

**In `admin-dashboard.js`, update registration:**
```javascript
// After user is registered, send email
if (newUser.email) {
    sendRegistrationEmail(
        newUser.email,
        newUser.userId,
        'fila123',
        newUser.role
    );
}
```

### Step 7: Update Quiz Submission

**In `teacher-quiz-attempt.js`, after submission:**
```javascript
// Send results email to student
if (currentUser.email) {
    sendResultsEmail(
        currentUser.email,
        currentUser.fullname,
        quizData.title,
        grade,
        totalMarks
    );
}

// Send notification to teacher
const teacher = allUsers.find(u => u.userId === quizData.createdBy);
if (teacher && teacher.email) {
    sendTeacherNotification(
        teacher.email,
        teacher.fullname,
        currentUser.fullname,
        quizData.title,
        grade
    );
}
```

---

## 📱 Alternative: Simple Notification System (No Email)

If you don't want to use email, create in-app notifications:

**Create file: `notifications.js`**
```javascript
// Store notifications in localStorage
function addNotification(type, title, message, link = null) {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    
    notifications.push({
        id: Date.now(),
        type: type, // 'info', 'success', 'warning', 'error'
        title: title,
        message: message,
        link: link,
        timestamp: new Date().toLocaleString(),
        read: false
    });
    
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// Get unread notifications
function getUnreadNotifications() {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    return notifications.filter(n => !n.read);
}

// Mark as read
function markAsRead(notificationId) {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }
}

// Display notifications
function displayNotifications() {
    const unread = getUnreadNotifications();
    const badge = document.querySelector('.notification-badge');
    if (badge) {
        badge.textContent = unread.length;
        badge.style.display = unread.length > 0 ? 'block' : 'none';
    }
}
```

---

## 🔔 In-App Notification Examples

### When Student Registers:
```javascript
addNotification(
    'success',
    'Student Registered',
    'New student fila00001 has registered',
    'admin-dashboard.html'
);
```

### When Quiz is Created:
```javascript
addNotification(
    'info',
    'New Quiz Available',
    'Quiz "Linear Algebra Midterm" is now available',
    'course.html'
);
```

### When Quiz is Submitted:
```javascript
addNotification(
    'success',
    'Quiz Submitted',
    'Your quiz has been submitted and graded',
    'quiz-results.html'
);
```

---

## 📊 Comparison

| Feature | EmailJS | In-App | Backend |
|---------|---------|--------|---------|
| Setup Time | 5 min | 10 min | 1 hour |
| Cost | Free (200/mo) | Free | Varies |
| Complexity | Easy | Medium | Hard |
| Scalability | Limited | Good | Excellent |
| User Experience | Email | In-app | Both |

---

## ✅ Recommended Approach

**For Now (Quick):**
- Use in-app notifications (no email)
- Store in localStorage
- Display in notification center

**For Later (Production):**
- Add EmailJS for email notifications
- Keep in-app notifications as backup
- Consider backend service for scale

---

## 🚀 Implementation Steps

### Phase 1: In-App Notifications (This Week)
1. Create `notifications.js`
2. Add notification display in navbar
3. Show unread count badge
4. Add notification center page

### Phase 2: EmailJS Integration (Next Week)
1. Create EmailJS account
2. Create `email-service.js`
3. Update registration to send emails
4. Update quiz submission to send emails

### Phase 3: Backend Email (Future)
1. Set up backend server
2. Implement proper email service
3. Add email templates
4. Scale to production

---

## 📝 Files to Create

1. **email-service.js** - EmailJS integration
2. **notifications.js** - In-app notifications
3. **notification-center.html** - Notification page
4. **EMAIL_INTEGRATION.md** - This guide

---

## 🎯 Next Steps

1. **Choose approach:** Email or In-App or Both
2. **Create files:** Based on choice
3. **Test:** Send test notifications
4. **Deploy:** Update to production

---

**Ready to add email/notifications? Let me know which approach you prefer!**
