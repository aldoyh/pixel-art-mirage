# Installation & Usage Instructions

## 1. Add the Component Files

Copy the following files into your Laravel project:

- `profile-card.blade.php` → `resources/views/components/profile-card/profile-card.blade.php`
- `profile-card.css` → `public/components/profile-card/profile-card.css`

## 2. Add the Example View (Optional)

Copy `example.blade.php` to `resources/views/components/profile-card/example.blade.php` for demo/testing.

## 3. Load the Inter Font

Add this to your main Blade layout's `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
```

## 4. Include the CSS

Add this to your main Blade layout's `<head>`:

```html
<link rel="stylesheet" href="/components/profile-card/profile-card.css">
```

## 5. Usage Example

In any Blade view:

```blade
@include('components.profile-card.profile-card', [
    'profilePicture' => 'https://randomuser.me/api/portraits/men/32.jpg',
    'username' => 'John Doe',
    'bio' => 'Web developer. Coffee enthusiast. Dreamer.',
    'followers' => 1280,
    'following' => 345
])
```

## 6. Customization

- Adjust colors in `profile-card.css` using the CSS variables.
- Modify layout or add features in the Blade file as needed.

## 7. Accessibility & Responsiveness

- The component is accessible and responsive by default, but test with your app's layout for best results.
