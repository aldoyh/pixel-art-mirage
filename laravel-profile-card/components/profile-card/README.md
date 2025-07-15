# Laravel Profile Card Blade Component

A modern, responsive, and accessible user profile card Blade component for Laravel (latest version).

## Features

- Pixel-perfect, social-media inspired design
- Responsive and accessible
- Customizable via CSS variables
- Inter font from Google Fonts
- Example usage included

## Usage

1. Place `profile-card.blade.php` in `resources/views/components/profile-card/`.
2. Place `profile-card.css` in your public assets and include it in your layout:

   ```html
   <link rel="stylesheet" href="/components/profile-card/profile-card.css">
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
   ```

3. Use the component in your Blade view:

   ```blade
   @include('components.profile-card.profile-card', [
       'profilePicture' => 'https://randomuser.me/api/portraits/men/32.jpg',
       'username' => 'John Doe',
       'bio' => 'Web developer. Coffee enthusiast. Dreamer.',
       'followers' => 1280,
       'following' => 345
   ])
   ```

## Customization

- Edit CSS variables in `profile-card.css` for color scheme.
- Modify the Blade file for layout or feature changes.

## Accessibility & Responsiveness

- Fully accessible and responsive by default.
- Test with your app's layout for best results.
