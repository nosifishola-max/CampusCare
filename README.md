# CampusCare — Campus Welfare & Emergency Support Platform

> A polished, fully-navigable frontend MVP built for a fintech/student welfare innovation challenge.

![CampusCare](https://www.image2url.com/r2/default/images/1782668249030-e024aab3-a032-416f-8cac-4a9b6c787738.jpeg)

---

## 📁 Project Structure

```
campuscare/
├── index.html        — Landing page (hero, features, testimonials, FAQ)
├── login.html        — Student login page
├── signup.html       — Multi-step student registration
├── dashboard.html    — Student personal dashboard
├── sos.html          — Emergency SOS page
├── welfare.html      — Welfare request form
├── report.html       — Issue reporting form
├── admin.html        — Admin monitoring dashboard
├── css/
│   └── style.css     — All styles (variables, components, responsive)
└── js/
    └── main.js       — Shared JS (theme, toast, modal, storage, validation)
```

---

## 🚀 Running Locally

### Option 1 — Open directly (simplest)
1. Download or unzip the project folder.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. All pages work without a server since there's no backend.

### Option 2 — Local dev server (recommended to avoid CORS issues)

**Using VS Code Live Server:**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer).
2. Right-click `index.html` → **Open with Live Server**.

**Using Python:**
```bash
# Python 3
cd campuscare
python -m http.server 8080
# Open http://localhost:8080
```

**Using Node.js:**
```bash
npx serve campuscare
# or
npx http-server campuscare -p 8080
```

---

## 🌐 Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `campuscare`).
2. Push all project files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial CampusCare MVP"
   git remote add origin https://github.com/YOUR_USERNAME/campuscare.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repo.
4. Under **Source**, select `main` branch and `/ (root)` folder.
5. Click **Save**. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/campuscare/
   ```

---

## ▲ Deploying to Vercel

### Via Vercel CLI:
```bash
npm install -g vercel
cd campuscare
vercel
# Follow prompts — select "No framework", root directory "."
```

### Via Vercel Dashboard:
1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **"Add New Project"** → **Import Git Repository**.
3. Connect your GitHub repo.
4. Leave all settings as default (no build command needed for static HTML).
5. Click **Deploy**. Live in ~30 seconds.

---

## 🔑 Demo Credentials

| Role    | Student ID | Password     |
|---------|------------|--------------|
| Student | Any value  | Any value    |
| Admin   | ADMIN001   | Any value    |

> Login with any ID starting with **ADMIN** to access the admin dashboard directly.

---

## ✨ Features

- **Emergency SOS** — One-tap alert with confirmation modal, emergency contacts, safety tips, history log
- **Welfare Requests** — Medical, Food, Financial, Accommodation, Counselling support forms
- **Anonymous Reporting** — 7 issue categories with severity, location, image upload UI
- **Student Dashboard** — Activity feed, stats, profile, request history
- **Admin Panel** — Full data tables, search, filter, status update dropdowns
- **Dark Mode** — System-aware toggle on every page
- **Toast Notifications** — Contextual success/error/warning alerts
- **LocalStorage** — All data persists across browser sessions
- **Responsive** — Mobile-first, works on any screen size
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation, reduced motion

---

## 🎨 Tech Stack

- HTML5 (semantic)
- CSS3 (custom properties, Grid, Flexbox, animations)
- Vanilla JavaScript (ES6+, no frameworks)
- Font Awesome 6 CDN (icons)
- Google Fonts — Inter
- localStorage (data persistence)

---

## 📄 License

Built for educational and hackathon demonstration purposes.  
© 2026 CampusCare. All rights reserved.
