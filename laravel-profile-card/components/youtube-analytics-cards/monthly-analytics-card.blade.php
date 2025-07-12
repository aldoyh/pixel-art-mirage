{{--
    Laravel Blade component for Monthly YouTube Analytics Card
    Place in resources/views/components/youtube-analytics-cards/monthly-analytics-card.blade.php
--}}
<div class="yt-analytics-card bg-[var(--background)] rounded-2xl shadow-lg p-6 max-w-sm w-full mx-auto flex flex-col items-center" style="font-family: 'Inter', sans-serif;">
    <div class="flex items-center gap-3 mb-4">
        <img src="https://www.svgrepo.com/show/349513/youtube.svg" alt="YouTube Logo" class="w-10 h-10" />
        <h2 class="text-[22px] font-bold text-[var(--primary)]">Monthly YouTube Analytics</h2>
    </div>
    <div class="w-full flex flex-col gap-2 mb-4">
        <div class="flex justify-between">
            <span class="text-gray-600">Views</span>
            <span class="font-bold text-[var(--accent)]">{{ number_format($views ?? 0) }}</span>
        </div>
        <div class="flex justify-between">
            <span class="text-gray-600">Watch Time (hrs)</span>
            <span class="font-bold text-[var(--accent)]">{{ number_format($watchTime ?? 0, 1) }}</span>
        </div>
        <div class="flex justify-between">
            <span class="text-gray-600">Subscribers</span>
            <span class="font-bold text-[var(--accent)]">{{ number_format($subscribers ?? 0) }}</span>
        </div>
    </div>
    <div class="flex gap-3 w-full">
        <button class="flex-1 py-2 rounded-lg bg-[var(--primary)] text-white font-semibold transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] cursor-pointer" aria-label="View monthly analytics details">View Details</button>
        <button class="flex-1 py-2 rounded-lg bg-[var(--accent)] text-white font-semibold transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] cursor-pointer" aria-label="Export monthly analytics">Export</button>
    </div>
</div>
