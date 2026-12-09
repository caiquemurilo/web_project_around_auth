# Around the U.S. — React & Authentication

This is a responsive web application developed as part of the TripleTen Software Engineering bootcamp. The project showcases a social networking style platform where authenticated users can share photos of places they've visited, like posts, and edit their profiles.

Originally built from scratch in Vanilla JavaScript using Object-Oriented Programming and later migrated to React, this version introduces full front-end authentication, client-side routing, protected routes, persistent JWT sessions, and defensive form security.

✅ **Current Status: Sprint 17 Complete**  
This iteration implemented user registration (`/signup`), login (`/signin`), route protection (`ProtectedRoute`), and automatic session validation via JWT stored in `localStorage`. All user-facing forms were also hardened with client-side validation, input sanitization, and dependency vulnerability auditing.

## 🚀 Features

- **User Registration & Authentication:** Dedicated `/signup` and `/signin` views allowing new users to create accounts and authenticate via the TripleTen registration API.
- **Protected Routes:** Client-side routing powered by React Router (`ProtectedRoute`) that restricts access to the main feed (`/`) and automatically redirects unauthenticated visitors to `/signin`.
- **Persistent JWT Sessions:** Token utility module (`utils/token.js`) that persists the user's JWT in `localStorage` and validates active sessions on page load via `/users/me`.
- **Visual Feedback Modals:** Dynamic `InfoTooltip` modal component providing clear visual confirmation for successful registrations or error alerts when requests fail.
- **Authenticated API Integration:** Full synchronization with remote endpoints to fetch and update user profiles, avatars, and card lists using `Authorization: Bearer` headers.
- **Global State & State Lifting:** Implementation of React's Context API (`CurrentUserContext`) to broadcast user data globally, paired with state lifting in `App` for real-time card updates.
- **Defensive Form Validation & Security:** Native HTML5 constraints reinforced with JavaScript `checkValidity()`, whitespace trimming, `http(s)` protocol checks for image URLs, and audited dependencies (`npm audit`).
- **Responsive Design:** Fully responsive layout optimized for desktop, tablet, and mobile devices (including adaptive auth headers), preserving modular BEM CSS architecture.

## 🛠️ Technologies Used

- **React (v18+):** Functional components, Hooks (`useState`, `useEffect`, `useContext`, `useRef`), and Context API.
- **React Router (`react-router-dom`):** Declarative client-side routing, navigation (`Link`, `useNavigate`), and route protection.
- **Vite:** Next-generation frontend tooling used for fast scaffolding, local development, and optimized production builds.
- **JavaScript (ES6+ / JSX):** Modular asynchronous API services (`async/await`), token utilities, and declarative UI rendering.
- **JWT (JSON Web Tokens):** Stateless client-side session persistence and Bearer token authorization.
- **HTML5 & CSS3:** Semantic structure, native constraint validation, and modular styling using Flexbox, Grid, and BEM methodology.
- **Figma:** Built from a professional design specification across desktop and mobile viewports.

## 📂 Project Structure

```text
web_project_around_auth/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/          # Vite & React static assets
│   ├── blocks/          # Modular BEM stylesheets (including auth.css)
│   ├── components/
│   │   ├── App.jsx
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── InfoTooltip/
│   │   ├── Login/
│   │   ├── Main/
│   │   │   └── components/
│   │   │       ├── Card/
│   │   │       └── Popup/
│   │   │           └── components/
│   │   │               ├── EditAvatar/
│   │   │               ├── EditProfile/
│   │   │               ├── ImagePopup/
│   │   │               └── NewCard/
│   │   ├── ProtectedRoute/
│   │   └── Register/
│   ├── contexts/        # Global state (CurrentUserContext.js)
│   ├── images/          # UI icons, feedback icons, and placeholders
│   ├── utils/           # API & auth modules (api.js, auth.js, token.js)
│   ├── vendor/          # Normalize CSS and Inter web fonts
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## 🔧 Installation and Setup

Since this project is built with Vite and React, the setup process requires Node.js.

**1. Clone the repository:**

```bash
git clone [https://github.com/caiquemurilo/web_project_around_auth.git](https://github.com/caiquemurilo/web_project_around_auth.git)
cd web_project_around_auth
```

**2. Install dependencies:**

```bash
npm install
```

**3. Run the development server:**

```bash
npm run dev
```

The application will start locally (at `http://localhost:3000`).

## 📝 Development Roadmap & Project Lineage

This project evolved across three repositories, progressing from Vanilla JavaScript to a full React application with authentication:

1. **Vanilla JS & OOP Foundation:** [`web_project_around_pt`](https://github.com/caiquemurilo/web_project_around_pt)
2. **React Migration & API Integration (Sprints 13–14):** [`web_project_around_react`](https://github.com/caiquemurilo/web_project_around_react)
3. **Authentication, Routing & Security (Sprint 17 — Current):** `web_project_around_auth`

---

### Sprint 17: Authentication, Routing & Security (`web_project_around_auth`)

- **Client-Side Routing:** Configuring public (`/signin`, `/signup`) and protected (`/`) routes using React Router.
- **JWT Lifecycle Management:** Storing, retrieving, and clearing tokens in `localStorage` (`utils/token.js`) and attaching `Bearer` tokens to protected API requests.
- **Auth Service Separation:** Isolating authentication requests (`/signup`, `/signin`, `/users/me`) in `utils/auth.js` while handling state transitions and modal feedback in `App.jsx`.
- **Front-End Security Hardening:** Enforcing form validation across all inputs, preventing malformed URLs/whitespace submissions, and resolving dependency vulnerabilities via `npm audit`.

### Sprint 14: API Integration & Global State (`web_project_around_react`)

- **Asynchronous JavaScript in React:** Managing `useEffect` hooks to handle initial API fetching without causing infinite render loops.
- **React Context API:** Architecting global state to distribute user data efficiently across deep component trees.
- **Lifting State Up:** Moving state from child components (`Main`) to parent components (`App`) to share data and behavior across parallel UI elements (like Popups).
- **Component Architecture:** Differentiating between controlled components (tied to React state) and uncontrolled components (using refs) for form submission.
- **Data Immutability:** Updating arrays and objects in React using functional state updates, `.map()`, and `.filter()` to ensure predictable UI changes.

### Sprint 13: UI Componentization & Local State (`web_project_around_react`)

- **React Fundamentals:** Transitioning from procedural DOM manipulation (Vanilla JS) to declarative rendering using JSX.
- **Componentization:** Breaking down a monolithic HTML file into modular, reusable, and isolated UI pieces.
- **Data Flow:** Understanding unidirectional data flow by passing props from parent to child components.
- **Modern Tooling:** Setting up and configuring a React environment from scratch using Vite.

### Earlier Sprints: Vanilla JavaScript & OOP (`web_project_around_pt`)

- **OOP Architecture:** Encapsulating application logic into modular ES6 classes (`Card`, `FormValidator`, `Section`, `Popup`, `Api`) with loose coupling.
- **RESTful API & UX Feedback:** Syncing user profiles, likes, and card deletions with a remote server, including loading states (`"Saving..."`) and delete confirmation modals.
- **Custom Validation & Responsive Layout:** Building client-side form validation classes and adaptive grid interfaces using BEM methodology, Flexbox, Grid, and Media Queries.

---

_Developed by Caique Murilo Sacramento_
