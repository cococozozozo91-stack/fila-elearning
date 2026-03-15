# Upload to GitHub - Step by Step

## Prerequisites
- GitHub account (create at https://github.com)
- Git installed on your computer (https://git-scm.com)

---

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Fill in:
   - **Repository name:** `fila-elearning` (or your choice)
   - **Description:** "Fila eLearning Platform - Web-based LMS"
   - **Public** (so others can see it)
   - Check "Add a README file" (optional, we have one)
3. Click **"Create repository"**

---

## Step 2: Clone Repository to Your Computer

Open terminal/command prompt and run:

```bash
git clone https://github.com/YOUR_USERNAME/fila-elearning.git
cd fila-elearning
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Step 3: Copy Project Files

1. Copy all project files from your current location
2. Paste them into the cloned repository folder
3. Make sure these files are included:
   - All `.html` files
   - All `.js` files
   - All `.css` files
   - `README.md`
   - `UPLOAD_GUIDE.md`
   - `ADMIN-GUIDE.md`
   - `SYSTEM-GUIDE.md`
   - `PROJECT_CHECKLIST.md`
   - `.gitignore`

---

## Step 4: Add Files to Git

In terminal, run:

```bash
git add .
```

This stages all files for commit.

---

## Step 5: Commit Changes

```bash
git commit -m "Initial commit: Fila eLearning Platform v1.0"
```

---

## Step 6: Push to GitHub

```bash
git push origin main
```

If you get an error about "main" vs "master", try:

```bash
git push origin master
```

---

## Step 7: Verify on GitHub

1. Go to https://github.com/YOUR_USERNAME/fila-elearning
2. You should see all your files listed
3. README.md should display on the main page

---

## Step 8: (Optional) Enable GitHub Pages

To host the project as a live website:

1. Go to repository Settings
2. Scroll to "GitHub Pages"
3. Select "main" branch as source
4. Click Save
5. Your site will be live at: `https://YOUR_USERNAME.github.io/fila-elearning`

---

## Step 9: Share Your Repository

- **GitHub URL:** `https://github.com/YOUR_USERNAME/fila-elearning`
- **Live Site URL:** `https://YOUR_USERNAME.github.io/fila-elearning` (if Pages enabled)

---

## Making Updates Later

When you make changes to files:

```bash
# Stage changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

---

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log

# See what changed
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## Troubleshooting

### "fatal: not a git repository"
- Make sure you're in the cloned folder
- Run: `git init`

### "Permission denied (publickey)"
- Set up SSH key: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Or use HTTPS instead of SSH

### "Everything up-to-date"
- No changes to commit
- Make sure you ran `git add .`

### Files not showing on GitHub
- Wait a few seconds for GitHub to refresh
- Hard refresh browser (Ctrl+F5)
- Check `.gitignore` isn't excluding files

---

## GitHub Repository Structure

After upload, your repository will look like:

```
fila-elearning/
├── README.md
├── UPLOAD_GUIDE.md
├── ADMIN-GUIDE.md
├── SYSTEM-GUIDE.md
├── PROJECT_CHECKLIST.md
├── GITHUB_UPLOAD.md
├── .gitignore
├── .git/
│
├── index.html
├── login.html
├── auth.js
├── auth.css
│
├── admin-dashboard.html
├── admin-dashboard.js
│
├── teacher-dashboard.html
├── teacher-dashboard.js
│
├── dashboard.html
├── dashboard.js
│
├── course.html
├── course.js
│
├── quiz-attempt.html
├── quiz-attempt.js
│
└── [all other files...]
```

---

## Next Steps

1. **Share the link** with your team/users
2. **Enable GitHub Pages** for live hosting
3. **Add collaborators** (Settings → Collaborators)
4. **Create issues** for bugs/features
5. **Use Releases** to tag versions

---

## Resources

- GitHub Docs: https://docs.github.com
- Git Tutorial: https://git-scm.com/book/en/v2
- GitHub Pages: https://pages.github.com

---

**Ready to upload? Follow the steps above!**
