# Task: Create a Laravel Blade component for a user profile card interface

## Requirements

- Build a responsive profile card Blade component that matches modern social media aesthetics
- Implement all interactive elements with proper state management (using Laravel Livewire or Alpine.js if needed)
- Ensure pixel-perfect visual replication of standard profile layouts

## Technical Parameters

- Use Blade components (Laravel 11+ recommended)
- Organize code in `components/profile-card/`
- Use SCSS or Tailwind CSS for styling
- Implement CSS variables for the color scheme:
  --primary: #9370DB
  --background: #F5EEF8
  --accent: #6A5ACD
- Load Inter font from Google Fonts (400, 700)
- Follow accessibility best practices

## The component should:

1. Display profile information in a structured layout:
   - Circular profile picture (120px diameter)
   - Username in Inter Bold (24px)
   - Bio text in Inter Regular (16px)
   - Follower/Following counts with proper spacing
2. Include interactive elements:
   - Edit Profile button (primary color)
   - Message button (accent color)
3. Implement hover states and transitions:
   - Button hover: 0.2s opacity transition
   - Interactive elements: cursor pointer

## Additional Features

- Responsive design for mobile, tablet, and desktop
- Semantic HTML and ARIA attributes
- Example Blade view with mock data
- Well-commented code
