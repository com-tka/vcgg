// Product Gallery Image Change
document.addEventListener('DOMContentLoaded', function() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('main-image');
    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked thumbnail
            this.classList.add('active');
            
            // Change main image
            const newImageSrc = this.getAttribute('data-image');
            mainImage.src = newImageSrc;
        });
    });
    
    // Quantity Selector
    const decreaseBtn = document.querySelector('.decrease-qty');
    const increaseBtn = document.querySelector('.increase-qty');
    const qtyInput = document.querySelector('.quantity-selector input');
    
    decreaseBtn.addEventListener('click', function() {
        if (qtyInput.value > 1) {
            qtyInput.value--;
        }
    });
    
    increaseBtn.addEventListener('click', function() {
        qtyInput.value++;
    });
    
    // Product Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Add to Cart from Product Page
    const addToCartBtn = document.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', function() {
        // In a real app, you would get the selected variations and quantity
        const productId = 1; // This should be dynamic
        const quantity = parseInt(qtyInput.value);
        
        // Add to cart
        addToCart(productId, quantity);
        
        // Show notification
        showCartNotification(document.querySelector('.product-title').textContent);
    });
    
    // Rating Input
    const ratingStars = document.querySelectorAll('.rating-input label');
    ratingStars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.previousElementSibling.value;
            console.log(`Selected rating: ${rating}`);
        });
    });
});

// These functions are defined in script.js
function addToCart(productId, quantity) {
    // Implementation from script.js
}

function showCartNotification(productTitle) {
    // Implementation from script.js
}