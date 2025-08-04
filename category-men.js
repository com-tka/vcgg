// Initialize category page
document.addEventListener('DOMContentLoaded', function() {
    // Highlight current category in sidebar
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        if (link.textContent.includes('رجالي')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '500';
        }
    });
    
    // Add additional category-specific functionality here
});