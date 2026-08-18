<div align="center">

# ⚛️ React.js Learning Journey

### A complete, structured learning path from JavaScript fundamentals to advanced React — featuring real-world projects with Redux Toolkit, React Router, Context API, Axios, Tailwind CSS, and external API integrations.

![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.x-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## 📖 About This Repository

This repository is a **progressive learning journal** documenting my complete journey through modern React.js development. Starting from raw JavaScript and HTML/CSS fundamentals, it systematically builds up through React core concepts, state management with Redux Toolkit, API integrations, client-side routing, and culminates in full-featured, multi-page applications.

Each folder represents a class session or a standalone project — a live, version-controlled record of skills developed over time.

---

## 🗂️ Repository Structure

```
React_JS/
│
├── 📁 js_basic/              — JavaScript ES6 module fundamentals
├── 📁 React_basics/          — First steps with React (no JSX)
├── 📁 React_folder_struc/    — Understanding the Vite + React project structure
│
├── 📁 class0/                — Intro: Vanilla HTML, CSS & JS
├── 📁 class5/                — useState Hook — counter app
├── 📁 class6/                — Controlled forms & state management
├── 📁 class7/                — LocalStorage, CRUD with components
├── 📁 class9/                — API fetching with Axios
├── 📁 class11/               — React Router DOM — multi-page routing
├── 📁 class13/               — Context API introduction
├── 📁 class15/               — Full-stack-style app: Context + Routing + API
│
├── 📁 tailwindcss/           — Profile card UI built with Tailwind CSS
├── 📁 uiux/                  — UI/UX practice with React
│
├── 📁 cards_project/         — 🃏 Profile Cards Project (React + Props)
├── 📁 project1/              — Mini React application
│
├── 📁 redux_tut/             — Redux Toolkit tutorial (counter with slices)
├── 📁 redux-yt/              — Counter app with Redux Toolkit (YouTube guide)
│
└── 📁 gif-project/           — 🚀 Capstone: Media Search App (Redux + Router + API)
```

---

## 🎓 Concepts Learned — Class by Class

### 🔰 Foundations

| Folder | Topic | Key Concepts |
|---|---|---|
| `js_basic/` | JavaScript Fundamentals | ES6 modules, `export default`, named exports |
| `React_basics/` | React Without JSX | `React.createElement()`, rendering elements |
| `React_folder_struc/` | Project Architecture | Vite setup, `main.jsx`, component tree |
| `class0/` | Vanilla Web | HTML structure, CSS styling, DOM with JS |

---

### ⚛️ Core React Concepts

#### `class5/` — `useState` Hook
- Introduced the `useState` hook
- Built a simple counter that increments on button click
- Understood reactive state and re-rendering

```jsx
let [num, setNum] = useState(89);
<button onClick={() => setNum(num + 1)}>increment</button>
```

---

#### `class6/` — Controlled Forms
- Learned controlled input components
- Managed form submission with `onSubmit`
- Built a dynamic list that updates on form submit

```jsx
const [name, setName] = useState('');
const [allUsers, setUsers] = useState([]);
```

---

#### `class7/` — LocalStorage + CRUD with Components
- Persisted state to `localStorage`
- Passed props between parent (`App`) and child (`Card`) components
- Implemented delete functionality with index-based splice
- Styled with Tailwind CSS utility classes

```jsx
localStorage.setItem('all-users', JSON.stringify(oldUser));
const deleteHandler = (idx) => { ... copyUser.splice(idx, 1) }
```

---

#### `class9/` — Axios & External APIs
- First API integration using `axios`
- Fetched real data from `jsonplaceholder.typicode.com`
- Rendered dynamic list from API response

```jsx
const response = await axios.get('https://jsonplaceholder.typicode.com/users');
setAlldata(response.data);
```

---

#### `class11/` — React Router DOM (Multi-page Navigation)
- Set up `BrowserRouter`, `Routes`, and `Route`
- Built a multi-page app with: Home, About, Courses, Products, Not Found pages
- Implemented **nested routes** (`/courses/kodr`, `/courses/kodex`)
- Added a persistent `Navbar` and `Footer`

```jsx
<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/courses' element={<Courses />}>
    <Route path='/courses/kodr' element={<Kodr />} />
  </Route>
</Routes>
```

---

#### `class13/` — Context API
- Created a `UserContext` with `React.createContext()`
- Wrapped components with `Context.Provider`
- Consumed context in deeply nested components without prop drilling

---

#### `class15/` — Context API + Routing + API (Combined)
- Built a product listing app using Fake Store API
- Used `useContext` to share product data across pages
- Used `useParams` to render individual product detail pages
- Implemented `ProductDetails` page with ratings, pricing, and actions

```jsx
const { id } = useParams();
const selectedProduct = productData.find(elem => elem.id === Number(id));
```

---

### 🔴 Redux Toolkit

#### `redux_tut/` — Slices & Store (Tutorial)
- Learned `createSlice`, `configureStore` from `@reduxjs/toolkit`
- Dispatched actions: `increment`, `decrement`, `incrementBy5`
- Connected with `useSelector` and `useDispatch`

#### `redux-yt/` — Counter App (Practice)
- Created `counterSlice` with actions: `increament`, `decreament`, `increamentByAmount`
- Implemented `incrementByAmount` with a number input
- Managed async state updates via `dispatch`

```jsx
const count = useSelector((state) => state.counter.value);
dispatch(increamentByAmount(Number(num)));
```

---

### 🎨 UI/UX & Styling

#### `tailwindcss/` — Profile Card (Pure HTML + Tailwind)
- Designed a social media profile card from scratch
- Used cover image, profile picture overlay, stats grid
- Integrated Remix Icons for social links (Instagram, Twitter/X, Threads)

#### `uiux/` — React UI Practice
- Practiced layout and component composition with React
- Focused on clean component structuring

---

## 🚀 Projects

### 🃏 Cards Project (`cards_project/`)

A responsive **user profile card grid** built with React and props.

**Features:**
- Displays 10 unique profile cards with cover image, avatar, name, bio, and stats
- Data-driven rendering using `Array.map()` over a `userProfiles` array
- Each card shows: **Likes**, **Posts**, and **Views** counts
- Clean component separation: `App.jsx` → `Cards.jsx`

**Tech Stack:** React 19, Vite, CSS Modules

```
cards_project/
├── src/
│   ├── App.jsx            ← Data layer (userProfiles array)
│   └── Components/
│       ├── Cards.jsx      ← Card UI component
│       └── Card.css       ← Card styles
```

---

### 🎬 GIF / Media Search App (`gif-project/`) — Capstone Project

The most advanced project — a fully functional **Media Search Application** that integrates everything learned.

**Features:**
- 🔍 Real-time search bar that dispatches queries to Redux store
- 🖼️ Fetch & display **Photos** from Unsplash API
- 🎥 Fetch & display **Videos** from Pexels API
- 🗂️ Tab-based switching between Photos and Videos
- 💾 Save media to a **personal collection** (Redux-managed)
- 🔔 Toast notifications on collection actions
- 🧭 Multi-page routing: `Home` ↔ `Collection`
- ⏳ Loading and error states handled gracefully

**Tech Stack:**
- React 19 + Vite
- Redux Toolkit (`@reduxjs/toolkit`)
- React Router DOM v7
- Axios
- Tailwind CSS v4
- React Toastify

**Architecture:**
```
gif-project/src/
├── api/
│   └── mediaApi.js          ← Axios calls (Unsplash + Pexels)
├── components/
│   ├── NavBar.jsx           ← Navigation
│   ├── SearchBar.jsx        ← Dispatches search query to Redux
│   ├── Tabs.jsx             ← Photos / Videos switcher
│   ├── ResultGrid.jsx       ← Fetches & renders results grid
│   ├── ResultCard.jsx       ← Individual media card
│   └── CollectionCard.jsx   ← Saved collection card
├── pages/
│   ├── HomePage.jsx         ← Search + Results
│   └── CollectionPage.jsx   ← Saved items
└── redux/
    ├── store.js             ← Redux store
    └── feature/
        ├── searchSlice.js   ← Query, results, loading, error
        └── collectionSlice.js ← Saved media items
```

**Key Implementation — ResultGrid.jsx:**
```jsx
useEffect(() => {
  const getData = async () => {
    dispatch(setLoading());
    if (activeTabs === "photos") {
      const response = await fetchPhotos(searchQuery);
      // normalize & dispatch
    }
    if (activeTabs === "video") {
      const response = await fetchVideos(searchQuery);
      // normalize & dispatch
    }
  };
  getData();
}, [query, activeTabs, dispatch]);
```

---

## 🛠️ Tech Stack Summary

| Technology | Version | Usage |
|---|---|---|
| **React** | 19.x | Core UI framework |
| **Vite** | 7.x | Build tool & dev server |
| **Redux Toolkit** | 2.x | Global state management |
| **React Router DOM** | 7.x | Client-side routing |
| **Axios** | 1.x | HTTP API requests |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **React Toastify** | 11.x | Toast notifications |
| **Context API** | Built-in | Lightweight state sharing |
| **localStorage** | Browser API | Data persistence |

---

## 📈 Learning Progression

```
JavaScript Basics (ES6 Modules)
        ↓
React Without JSX (createElement)
        ↓
JSX + Components + Props
        ↓
useState → Controlled Forms → LocalStorage
        ↓
Axios + External APIs
        ↓
React Router DOM (Client-side Routing)
        ↓
Context API (Global State - Lightweight)
        ↓
Redux Toolkit (Global State - Scalable)
        ↓
Full Capstone: Media Search App
(Redux + Router + Axios + Tailwind + Toastify)
```

---

## ⚡ Getting Started

Each project is an independent Vite app. To run any project:

```bash
# Navigate to the project directory
cd gif-project   # or any other folder

# Install dependencies
npm install

# Start the development server
npm run dev
```

> **Note:** For the `gif-project`, you need to configure your API keys in a `.env` file:
> ```env
> VITE_UNSPLASH_API_KEY=your_unsplash_access_key
> VITE_PEXELS_API_KEY=your_pexels_api_key
> ```

---

## 👨‍💻 Author

**Darshan Walher**

> *"Every expert was once a beginner. This repository is proof of the journey."*

---

<div align="center">

Built with ❤️ using React, Redux Toolkit, Vite & Tailwind CSS

</div>
