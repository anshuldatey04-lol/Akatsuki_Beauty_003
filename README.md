# Campus Hub

### Discover. Connect. Experience Campus Life.

Campus Hub is a centralized platform designed to simplify how students discover college events, explore student clubs, and stay connected with campus activities.

College workshops, club recruitments, competitions, fests, and other activities are often scattered across multiple WhatsApp groups and social media platforms. Campus Hub brings these opportunities together into one organized and interactive experience.

## Features

### 1. Event Discovery
- Explore upcoming college events and workshops.
- Browse events across different categories.
- Search events by name, club, or interest.
- Filter events by Tech, Design, Cultural, Sports, and more.
- View event dates, timings, venues, and organizers.
- Mark events as Interested or Registered.

### 2. Trending in Campus
- Interactive search bar with autocomplete suggestions.
- Discover trending campus events directly from the search dropdown.
- Quickly access popular events without browsing the entire website.
- Dynamic search results and empty-result handling.

### 3. Featured Events
- Cinematic hero section showcasing highlighted campus activities.
- Interactive carousel with navigation controls.
- Promotional content and quick event discovery.
- Dedicated calls to action for exploring events.

### 4. Clubs Directory
- Explore different student clubs at MIT.
- Discover technical, cultural, sports, design, and social clubs.
- View club descriptions, activities, and achievements.
- Access recruitment information.
- Discover upcoming workshops and events organized by individual clubs.

### 5. Recruitment Information
- Explore club recruitment opportunities.
- View recruitment status and application information.
- Discover clubs currently accepting applications.
- Access club-specific recruitment details.

### 6. Past Events & Workshops
- Browse previously conducted college events and workshops.
- Explore historical activities organized by different clubs.
- View event descriptions, dates, venues, and highlights.
- Expired events are automatically displayed in a monochrome black-and-white visual style.
- Registration is disabled for expired events.

### 7. Interactive Campus Highlights
- Relive college fests and campus activities through video reels.
- Cinematic horizontal event carousel.
- Hover-to-expand event cards.
- Automatically play muted local videos when hovering over cards.
- Smooth transitions between poster and video previews.
- Dedicated event highlight details.

## Design Philosophy

Campus Hub focuses on a clean, modern, and intuitive user experience.

Design principles:
- Minimal and premium interface.
- SF Pro Display and SF Pro Text typography.
- Responsive layouts for desktop, tablet, and mobile.
- Smooth animations and interactive elements.
- Clear event information and visual hierarchy.
- Cinematic event showcases.

## Tech Stack

The planned frontend stack includes:

- React.js — Component-based UI development.
- Tailwind CSS — Styling and responsive layouts.
- JavaScript — Application logic and interactions.
- Lucide React — Icons.
- HTML5 Video — Local event video previews.
- CSS Animations — Hover effects, transitions, and 3D card interactions.

## Project Structure

A suggested project structure:

```text
campus-hub/
│
├── public/
│   ├── images/
│   └── videos/
│       ├── fest-highlights.mp4
│       ├── cultural-night.mp4
│       ├── hackathon-recap.mp4
│       └── sports-day.mp4
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── TrendingDropdown.jsx
│   │   ├── FeaturedEvent.jsx
│   │   ├── EventCard.jsx
│   │   ├── EventGrid.jsx
│   │   ├── ClubCard.jsx
│   │   ├── EventDetailsModal.jsx
│   │   └── CampusHighlights.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Events.jsx
│   │   ├── Clubs.jsx
│   │   └── ClubDetails.jsx
│   │
│   ├── data/
│   │   ├── events.js
│   │   └── clubs.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd campus-hub
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Current Development Scope

Campus Hub is being developed as a frontend-focused project using sample event and club data.

Current prototype functionality includes:
- Frontend event discovery.
- Search and category filtering.
- Interactive event cards.
- Mock registration and interested states.
- Club discovery and navigation.
- Past event showcases.
- Local video previews.

Real authentication, persistent registrations, database integration, and administrative event management can be introduced in future iterations.

## Future Improvements

- Student authentication and personalized profiles.
- Club administrator dashboards.
- Real-time event publishing.
- Online club recruitment applications.
- Persistent event registrations.
- Personalized event recommendations.
- Event reminders and notifications.
- Photo galleries and campus community features.

## Project Vision

Campus Hub aims to make campus life easier to discover and participate in.

Instead of searching through scattered announcements, students should have one destination to discover opportunities, connect with clubs, participate in activities, and experience everything happening around their campus.

**One Campus. Every Opportunity. One Hub.**
