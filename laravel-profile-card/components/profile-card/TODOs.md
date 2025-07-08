# Task: Laravel Blade User Profile Card Component

## Requirements

- Build a responsive profile card Blade component matching modern social media aesthetics
- Implement interactive elements with proper state management (Livewire/Alpine.js if needed)
- Ensure pixel-perfect, accessible, and visually consistent layout

## Technical Parameters

- Use Blade components (Laravel 11+ recommended)
- Organize code in `components/profile-card/`
- Use SCSS or Tailwind CSS for styling
- Implement CSS variables for color scheme:
  --primary: #9370DB
  --background: #F5EEF8
  --accent: #6A5ACD
- Load Inter font from Google Fonts (400, 700)
- Follow accessibility best practices

## Component Features

1. Structured profile info:
   - Circular profile picture (120px)
   - Username (Inter Bold, 24px)
   - Bio (Inter Regular, 16px)
   - Follower/Following counts
2. Interactive elements:
   - Edit Profile button (primary color)
   - Message button (accent color)
3. Hover states & transitions:
   - Button hover: 0.2s opacity transition
   - Interactive elements: cursor pointer

## Additional Features

- Responsive for all devices
- Semantic HTML & ARIA
- Example Blade view with mock data
- Well-commented code
