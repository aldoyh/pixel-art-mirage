{{--
    Laravel Blade component for a modern user profile card
    Place in resources/views/components/profile-card/profile-card.blade.php
--}}
<div class="profile-card bg-[var(--background)] rounded-2xl shadow-lg p-6 max-w-sm w-full mx-auto flex flex-col items-center" style="font-family: 'Inter', sans-serif;">
    <img src="{{ $profilePicture ?? 'https://via.placeholder.com/120' }}" alt="{{ $username ?? 'User' }} profile picture" class="w-[120px] h-[120px] rounded-full object-cover border-4 border-[var(--primary)] mb-4" />
    <h2 class="text-[24px] font-bold text-[var(--primary)] mb-1">{{ $username ?? 'Username' }}</h2>
    <p class="text-[16px] text-gray-700 mb-4 text-center">{{ $bio ?? 'This is a short bio.' }}</p>
    <div class="flex gap-6 mb-6">
        <div class="text-center">
            <div class="text-lg font-bold text-[var(--accent)]">{{ $followers ?? 0 }}</div>
            <div class="text-xs text-gray-500">Followers</div>
        </div>
        <div class="text-center">
            <div class="text-lg font-bold text-[var(--accent)]">{{ $following ?? 0 }}</div>
            <div class="text-xs text-gray-500">Following</div>
        </div>
    </div>
    <div class="flex gap-3 w-full">
        <button class="flex-1 py-2 rounded-lg bg-[var(--primary)] text-white font-semibold transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] cursor-pointer">Edit Profile</button>
        <button class="flex-1 py-2 rounded-lg bg-[var(--accent)] text-white font-semibold transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] cursor-pointer">Message</button>
    </div>
</div>
