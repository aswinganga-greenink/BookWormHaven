
// Shared utility functions
document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
// Tab switching functionality
    const tabButtons = document.querySelectorAll('[data-tab-target]');
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab-target');
            const tabContent = document.getElementById(tabId);
            
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Deactivate all tab buttons
            document.querySelectorAll('[data-tab-target]').forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            
            // Show selected tab
            tabContent.classList.add('active');
            button.classList.add('bg-indigo-600', 'text-white');
            button.classList.remove('bg-gray-200', 'text-gray-700');
        });
    });
});

// Initialize first tab as active by default
document.addEventListener('DOMContentLoaded', () => {
    const defaultTab = document.querySelector('.tab-content');
    const defaultTabButton = document.querySelector('[data-tab-target]');
    
    if (defaultTab && defaultTabButton) {
        defaultTab.classList.add('active');
        defaultTabButton.classList.add('bg-indigo-600', 'text-white');
        defaultTabButton.classList.remove('bg-gray-200', 'text-gray-700');
    }
});