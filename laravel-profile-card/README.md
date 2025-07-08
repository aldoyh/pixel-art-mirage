# Laravel User Profile Card Component

This project contains a specification for building a modern, responsive, and accessible user profile card as a reusable Laravel component.

## Objective

Develop a user profile card component for Laravel (latest version) that matches the look and feel of leading social media platforms. The component should be pixel-perfect, interactive, and accessible.

## Requirements

- **Framework & Structure**
  - Use Laravel (latest version) with Blade components.
  - Organize code in a dedicated `components/profile-card` directory.
  - All styles should be encapsulated (preferably with Laravel Mix and SCSS or Tailwind CSS).
  - Use CSS variables for the color scheme:
    - `--primary: #9370DB`
    - `--background: #F5EEF8`
    - `--accent: #6A5ACD`
  - Load the Inter font from Google Fonts (weights: 400, 700).

- **Layout & Content**
  - Circular profile picture (120px diameter).
  - Username in Inter Bold, 24px.
  - Bio in Inter Regular, 16px.
  - Follower and Following counts, spaced for clarity.

- **Interactivity**
  - "Edit Profile" button (uses primary color).
  - "Message" button (uses accent color).
  - All interactive elements must have:
    - Pointer cursor on hover.
    - 0.2s opacity transition on hover.

- **Accessibility**
  - Use semantic HTML and ARIA attributes where appropriate.
  - Ensure keyboard navigability and sufficient color contrast.

- **Responsiveness**
  - The card must adapt gracefully to various screen sizes (mobile, tablet, desktop).

## Deliverables

- Blade component(s) for the profile card.
- SCSS or Tailwind CSS file(s) for styling.
- Example usage in a Blade view with mock data.
- Instructions for integration and customization.

## Additional Notes

- Follow best practices for Laravel component structure and state management.
- Ensure the design is visually consistent with modern social media profile cards.
- Comment your code for clarity.
