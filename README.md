# omkar-testing-

A simple web application with user **login / registration** powered by [Supabase](https://supabase.com) (PostgreSQL + Auth).

---

## Features

- **Sign up** with email & password
- **Sign in** / Sign out
- **Protected dashboard** – automatically redirects unauthenticated visitors back to the login page
- User profile info pulled directly from Supabase Auth (email, user ID, provider, join date)
- Fully client-side – no backend server required (just open the HTML files or serve them via any static host)

---

## Project structure

```
.
├── index.html          # Login page
├── register.html       # Registration page
├── dashboard.html      # Protected dashboard
├── css/
│   └── style.css       # All styles
└── js/
    ├── supabase-config.js  # ← put your Supabase credentials here
    ├── auth.js             # Login & registration logic
    └── dashboard.js        # Dashboard auth-guard & data loading
```

---

## Setup

### 1. Create a Supabase project

1. Go to <https://app.supabase.com> and create a free project.
2. In your project go to **Settings → API**.
3. Copy the **Project URL** and **anon / public** API key.

### 2. Add your credentials

Open `js/supabase-config.js` and replace the placeholder values:

```js
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
```

### 3. (Optional) Disable email confirmation for local testing

In Supabase go to **Authentication → Providers → Email** and toggle off
*"Confirm email"* so you can log in immediately after registering.

### 4. Open the app

Open `index.html` in your browser (or serve the folder with any static server, e.g. `npx serve .`).

---

## Usage

| Page | URL | Description |
|------|-----|-------------|
| Login | `index.html` | Sign in with email & password |
| Register | `register.html` | Create a new account |
| Dashboard | `dashboard.html` | Protected area – visible only when logged in |

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| UI | Vanilla HTML / CSS / JavaScript |
| Auth | Supabase Auth (email + password) |
| Database | Supabase (PostgreSQL) |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel, etc.) |
