# 🎬 Netflix Clone – Movie Streaming Website

A **responsive web application** (website) that recreates the look and feel of Netflix.
Users can **sign up / sign in**, browse **real, up-to-date movies** in categories, **search** for any movie, and **watch its trailer**.

> 📌 **Project type:** Front-end web application (Single Page Application) built with React, using Firebase as the backend service and the TMDB API for movie data.

![Home Page](screenshots/home.png)

---

## 🛠️ Tech Stack

| Layer | Technology | Used for |
|---|---|---|
| **Language** | JavaScript (ES6+), JSX | App logic and UI components |
| **Markup / Styling** | HTML5, CSS3 | Page structure, layout, animations |
| **Frontend Library** | [React 19](https://react.dev/) | Component-based UI, state management (Hooks) |
| **Routing** | [React Router DOM 7](https://reactrouter.com/) | Navigation between pages without reloading |
| **Build Tool** | [Vite](https://vite.dev/) | Fast dev server and production build |
| **Authentication** | [Firebase Authentication](https://firebase.google.com/products/auth) | Email & password sign up / sign in / sign out |
| **Database** | [Cloud Firestore](https://firebase.google.com/products/firestore) | Stores registered user details |
| **Movie Data API** | [TMDB API](https://developer.themoviedb.org/) | Movie lists, search results, trailers |
| **Video** | YouTube Embed | Plays movie trailers |
| **Notifications** | [React Toastify](https://fkhadra.github.io/react-toastify/) | Error / alert popups |
| **Deployment** | [Vercel](https://vercel.com/) | Hosting the website |
| **Code Quality** | ESLint | Linting |

---

## ✨ Features

- 🔐 **User Authentication** – Sign up and sign in with email & password (Firebase). Users who are not logged in are automatically redirected to the login page.
- 🏠 **Home Page** – Netflix-style hero banner and horizontally scrollable movie rows:
  *Popular on Netflix, Blockbuster Movies, Only on Netflix, Upcoming, Top Picks for You.*
- 🎞️ **Live Movie Data** – All movie rows load real data from the TMDB API (now playing, top rated, popular, upcoming, trending).
- 🔍 **Search** – Search any movie by name and see the results in a grid.
- ▶️ **Trailer Player** – Click a movie to watch its official YouTube trailer.
- 🧭 **Sticky Navbar** – Turns dark when you scroll, with a profile dropdown to sign out.
- 🖱️ **Mouse-wheel scrolling** – Scroll the movie rows sideways with the mouse wheel.
- ⏳ **Loading spinner & error messages** – Netflix spinner while logging in, toast popups for errors.

---

## 📸 Screenshots

### 1. Login / Sign Up Page
![Login Page](screenshots/login.png)

### 2. Home Page – Movie Categories
![Home Page with movie rows](screenshots/home-rows.png)

### 3. Search Page
![Search Results](screenshots/search.png)

### 4. Trailer Player Page
![Trailer Player](screenshots/player.png)

---

## 🔄 How It Works

```
User opens website
      │
      ▼
App.jsx checks login status (Firebase onAuthStateChanged)
      │
 ┌────┴─────────────┐
 Not logged in     Logged in
 │                  │
 ▼                  ▼
/login page       / Home page
 │                  │
 Sign In / Sign Up  TitleCards ──► TMDB API ──► movie rows
 (Firebase Auth)    │
                    ├─► Search  ──► TMDB search API ──► results grid
                    │
                    └─► Click a movie ──► /player/:id ──► TMDB videos API ──► YouTube trailer
```

---

## 📁 Project Structure

```
netflix-clone/
├── public/                  # Static files (banner image, favicon)
├── screenshots/             # README screenshots
├── src/
│   ├── assets/              # Images and icons
│   ├── components/
│   │   ├── Navbar/          # Top navigation bar + search + sign out
│   │   ├── TitleCards/      # Horizontal movie row (fetches from TMDB)
│   │   └── Footer/          # Footer links and social icons
│   ├── pages/
│   │   ├── Home/            # Main page with hero banner and movie rows
│   │   ├── Login/           # Sign in / Sign up form
│   │   ├── Search/          # Search results page
│   │   └── Player/          # Trailer player page
│   ├── firebase.js          # Firebase setup + signup / login / logout
│   ├── App.jsx              # Routes and auth redirect logic
│   └── main.jsx             # App entry point
├── .env.example             # Template for API keys
├── vercel.json              # Vercel SPA routing config
└── package.json
```

### Pages (Routes)

| URL | Page | Description |
|---|---|---|
| `/login` | Login | Sign in or create a new account |
| `/` | Home | Hero banner + movie category rows |
| `/search?q=...` | Search | Movie search results |
| `/player/:id` | Player | YouTube trailer of the selected movie |

---

## 🚀 Run Locally

**Requirements:** [Node.js](https://nodejs.org/) (v18 or above)

1. **Clone the repository**
   ```bash
   git clone https://github.com/jathursha31/netflix-clone.git
   cd netflix-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your API keys** – copy `.env.example` to `.env.local` and fill in:
   - `VITE_TMDB_TOKEN` – from [themoviedb.org](https://www.themoviedb.org/settings/api) → *API Read Access Token*
   - `VITE_FIREBASE_*` – from Firebase Console → *Project settings → Your apps → Web app*

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open **http://localhost:5173** in your browser.

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 🔮 Future Improvements

- "My List" – save favourite movies to Firestore
- TV Shows section
- Google sign-in
- Movie details page (cast, rating, overview)

---

## ⚠️ Disclaimer

This project was built **for educational purposes only**. It is not affiliated with or endorsed by Netflix.
Movie data and images are provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
