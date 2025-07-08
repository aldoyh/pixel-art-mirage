{{--
    Example usage of the profile card Blade component
    Place in resources/views/components/profile-card/example.blade.php or use as a reference
--}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile Card Example</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/components/profile-card/profile-card.css">
    <style>
      body { background: var(--background); }
    </style>
</head>
<body class="flex items-center justify-center min-h-screen">
    @include('components.profile-card.profile-card', [
        'profilePicture' => 'https://randomuser.me/api/portraits/men/32.jpg',
        'username' => 'John Doe',
        'bio' => 'Web developer. Coffee enthusiast. Dreamer.',
        'followers' => 1280,
        'following' => 345
    ])
</body>
</html>
