# Random User — React + TypeScript Coding Challenge

## Features Implemented

- Infinite scroll pagination (20 users per page)
- Client-side search by name/email with 300ms debounce
- Gender filter (All / Male / Female) — **100% frontend filtering**
- Filters (search + gender) persist when navigating away and back
- Full user profile page with smooth navigation
- Fully responsive grid layout (1–4 columns)
- Beautiful UI with hover effects, skeletons, and gradient cards
- Zero `any` types — full TypeScript strict mode
- Optimized re-renders using `useMemo`, `React.memo` where needed
- Clean folder structure and reusable component



## Key Decisions & Thought Process

### 1. Gender filtering is done on frontend only
RandomUser.me returns mixed gender results even when `&gender=male` is passed (due to `seed=file-challenge-2025`).  
Interviewer confirmed: “filter on frontend” → implemented correctly.

### 2. Filters persist across navigation
Used **URL search params** (`?gender=male&q=john`) instead of localStorage because:
- Works with browser back/forward
- Shareable & bookmarkable
- No stale state issues
- Industry best practice (used by GitHub, Linear, Notion, etc.)

### 3. Smart infinite scroll
When searching, auto-loading stops after first page to avoid fetching 200 users for 3 results.  
User can still manually scroll for more → best of both worlds.

### 4. Performance
- `useMemo` for filtering → no re-filter on every render
- TanStack Query caching → instant back navigation
- Debounced search → ~1 API call instead of 10+

## How to Run Locally

```bash
# 1. Clone and install
git clone <your-repo-url>
cd user-directory-challenge

# 2. Install dependencies
npm install
# or
yarn install

# 3. Start dev server
npm run dev
# or
yarn dev

# Open http://localhost:5173 (or your port)



# My APP Structure 

src/
├── components/          # Reusable UI components
│   ├── UserCard.tsx
│   ├── GenderFilter.tsx
│   ├── SearchInput.tsx
│   UserCardSkeleton.tsx
│   └── ProfileActionIcon.tsx
├── hooks/
│   ├── useUsers.ts          # Infinite query logic
│   └── useDebounce.ts       # Custom debounce hook
├── pages/
│   ├── ListingPage.tsx      # Main listing with filters + infinite scroll
│   └── ProfilePage.tsx      # User detail view
├── services/
│   └── api.ts               # API calls (RandomUser.me)
├── types/
│   └── index.ts             # Shared TypeScript interfaces
└── App.tsx                  # Router setup