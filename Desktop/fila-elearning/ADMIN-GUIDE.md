# Fila eLearning - Admin Guide

## Default Admin Account

When you first load the login page, a default admin account is automatically created:

- **Username:** admin
- **Password:** admin123
- **Email:** admin@fila.edu

## Admin Features

### 1. User Management
- View all registered users
- Add new users (students, teachers, or admins)
- Edit user information
- Delete users
- Assign roles (student, teacher, admin)

### 2. Test Accounts
Click "Initialize Test Accounts" to automatically create:

**Student Accounts (10):**
- fila000001 to fila000010
- Password: student123
- Email: fila000001@fila.edu to fila000010@fila.edu

**Teacher Accounts (10):**
- filatea000001 to filatea000010
- Password: teacher123
- Email: filatea000001@fila.edu to filatea000010@fila.edu

### 3. Course Management
- Add new courses
- Assign teachers to courses
- View enrolled students
- Edit course information
- Delete courses

## How to Access Admin Dashboard

1. Go to login page (login.html)
2. Login with admin credentials
3. You will be automatically redirected to admin-dashboard.html

## User Roles

- **Admin:** Full access to user and course management
- **Teacher:** Can manage their assigned courses
- **Student:** Can enroll and access courses

## Notes

- All data is stored in browser localStorage
- Passwords are stored in plain text (for development only)
- In production, implement proper password hashing and backend authentication
