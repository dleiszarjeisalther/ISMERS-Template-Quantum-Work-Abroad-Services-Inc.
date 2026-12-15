function initializeNavbar() {
    const clock = document.getElementById('navbar-clock');
    if (!clock) return;

    const timeFormat = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
    });
    function updateClock() {
        const now = new Date();
        const date = now.toLocaleDateString('en-US', {
            month: '2-digit', day: '2-digit', year: 'numeric'
        }).replaceAll('/', '-');
        clock.dateTime = now.toISOString();
        clock.textContent = timeFormat.format(now) + ' | ' + date;
    }
    updateClock();
    setInterval(updateClock, 1000);

    document.querySelector('.btn-clear-all')?.addEventListener('click', () => {
        document.querySelectorAll('.notification-unread-dot, #btn-notifications .navbar-action-badge')
            .forEach(dot => dot.hidden = true);
    });
}
