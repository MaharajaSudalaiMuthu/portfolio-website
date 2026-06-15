document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.classList.toggle('dark', savedTheme === 'dark');
    updateIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const isDark = html.classList.toggle('dark');
        const newTheme = isDark ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === 'dark') {
            themeIcon.textContent = 'light_mode';
            themeIcon.style.color = '#b4c5ff';
        } else {
            themeIcon.textContent = 'dark_mode';
            themeIcon.style.color = '#0053db';
        }
    }
});