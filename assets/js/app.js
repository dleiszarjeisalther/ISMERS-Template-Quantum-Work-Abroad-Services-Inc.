document.addEventListener('DOMContentLoaded', () => {
    initializeSidebar();
    initializeNavbar();
    document.querySelectorAll('.table-custom').forEach(table => {
        const headers = Array.from(table.querySelectorAll('thead th'));
        // Complex tables keep horizontal scrolling instead of losing column relationships.
        if (!headers.length || table.querySelector('[colspan], [rowspan]')) return;
        table.classList.add('mobile-cards');
        table.querySelectorAll('tbody tr').forEach(row => {
            Array.from(row.cells).forEach((cell, index) => {
                cell.dataset.label = headers[index]?.textContent.trim() || 'Select';
            });
        });
    });
});
