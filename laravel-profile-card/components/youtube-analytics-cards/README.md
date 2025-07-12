# Laravel YouTube Analytics Cards

A suite of modern, responsive, and accessible Blade components for displaying YouTube analytics (Daily, Weekly, Monthly) in Laravel.

## Features

- Pixel-perfect, social-media inspired analytics cards
- Daily, Weekly, and Monthly variants
- Responsive and accessible
- Customizable via CSS variables
- Inter font from Google Fonts
- Example usage included

## Usage

1. Place the Blade files in `resources/views/components/youtube-analytics-cards/`.

2. Place `youtube-analytics-card.css` in your public assets and include it in your layout:

   ```html
   <link rel="stylesheet" href="/components/youtube-analytics-cards/youtube-analytics-card.css">
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
   ```

3. Use the components in your Blade view:

   ```blade
   @include('components.youtube-analytics-cards.daily-analytics-card', [
       'views' => 1234,
       'watchTime' => 56,
       'subscribers' => 12
   ])
   @include('components.youtube-analytics-cards.weekly-analytics-card', [
       'views' => 9876,
       'watchTime' => 340,
       'subscribers' => 45
   ])
   @include('components.youtube-analytics-cards.monthly-analytics-card', [
       'views' => 54321,
       'watchTime' => 1200,
       'subscribers' => 120
   ])
   ```

## Customization

- Edit CSS variables in `youtube-analytics-card.css` for color scheme.
- Modify the Blade files for layout or feature changes.

## Accessibility & Responsiveness

- Fully accessible and responsive by default.
- Test with your app's layout for best results.
