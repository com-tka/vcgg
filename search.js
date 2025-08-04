document.addEventListener('DOMContentLoaded', function() {
    // Search functionality
    const searchForm = document.querySelector('.search-box form');
    const searchInput = document.querySelector('.search-box input');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim();
            
            if (searchTerm) {
                // In a real app, this would redirect to search results with the term
                console.log('Searching for:', searchTerm);
                // window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}`;
            }
        });
    }
    
    // Filter functionality
    const applyFiltersBtn = document.querySelector('.apply-filters');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            const sortValue = document.getElementById('sort').value;
            const categoryValue = document.getElementById('category').value;
            
            console.log('Applying filters:', {
                sort: sortValue,
                category: categoryValue
            });
            
            // In a real app, this would filter the products
            // Here we just simulate it by showing/hiding products
            const products = document.querySelectorAll('.product-card');
            
            products.forEach(product => {
                const productCategory = product.getAttribute('data-category') || 'all';
                
                if (categoryValue === 'all' || productCategory === categoryValue) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
            
            // Sort products (simplified example)
            if (sortValue === 'price-low') {
                console.log('Sorting by price: low to high');
            } else if (sortValue === 'price-high') {
                console.log('Sorting by price: high to low');
            }
        });
    }
    
    // Simulate no results (for demo purposes)
    const simulateNoResults = false; // Set to true to see the no results message
    
    if (simulateNoResults) {
        document.querySelector('.search-results').style.display = 'none';
        document.querySelector('.no-results').style.display = 'block';
    }
});