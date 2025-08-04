// Initialize kids' category page
document.addEventListener('DOMContentLoaded', function() {
    // Highlight current category in sidebar
    const categoryLinks = document.querySelectorAll('.category-list a');
    categoryLinks.forEach(link => {
        if (link.textContent.includes('أطفال')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '500';
        }
    });
    
    // Add kids-specific functionality here
    console.log("Kids' category page loaded");
});