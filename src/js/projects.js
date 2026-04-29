document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.project-tab');
    const categories = document.querySelectorAll('.project-category');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Hide all categories
            categories.forEach(cat => cat.classList.remove('active'));
            // Show selected category
            const category = tab.dataset.category;
            document.getElementById(`${category}-projects`).classList.add('active');
        });
    });
});