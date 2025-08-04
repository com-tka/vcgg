// Initialize women's category page
document.addEventListener('DOMContentLoaded', function() {
    // Highlight current category in sidebar
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        if (link.textContent.includes('نسائية') {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '500';
        }
    });
    
    // Add women-specific functionality here
    console.log("Women's category page loaded");
});