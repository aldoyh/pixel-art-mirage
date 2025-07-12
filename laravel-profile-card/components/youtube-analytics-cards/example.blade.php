{{--
    Example usage of the YouTube Analytics Card Blade components
    Place in resources/views/components/youtube-analytics-cards/example.blade.php or use as a reference
--}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>YouTube Analytics Cards Example</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/components/youtube-analytics-cards/youtube-analytics-card.css">
    <style>
      body { background: var(--background); }
    </style>
</head>
<body class="flex flex-col items-center justify-center min-h-screen gap-8">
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
</body>
</html>
