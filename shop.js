// Shop View Toggle
const viewOptions = document.querySelectorAll('.view-option');
const shopView = document.querySelector('.shop-view');

viewOptions.forEach(option => {
    option.addEventListener('click', function() {
        viewOptions.forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
        
        if (this.dataset.view === 'grid') {
            shopView.classList.remove('products-list');
            shopView.classList.add('products-grid');
        } else {
            shopView.classList.remove('products-grid');
            shopView.classList.add('products-list');
        }
    });
});

// Price Slider
const priceSliderMin = document.querySelector('.price-slider-min');
const priceSliderMax = document.querySelector('.price-slider-max');
const priceSliderTrack = document.querySelector('.price-slider-track');
const minPriceInput = document.getElementById('min-price');
const maxPriceInput = document.getElementById('max-price');
let minGap = 50;

function updatePriceSlider() {
    let minVal = parseInt(priceSliderMin.value);
    let maxVal = parseInt(priceSliderMax.value);
    
    if (maxVal - minVal < minGap) {
        if (this === priceSliderMin) {
            priceSliderMin.value = maxVal - minGap;
        } else {
            priceSliderMax.value = minVal + minGap;
        }
    } else {
        priceSliderTrack.style.right = (minVal / priceSliderMin.max) * 100 + "%";
        priceSliderTrack.style.left = 100 - (maxVal / priceSliderMax.max) * 100 + "%";
        
        minPriceInput.value = minVal;
        maxPriceInput.value = maxVal;
    }
}

priceSliderMin.addEventListener('input', updatePriceSlider);
priceSliderMax.addEventListener('input', updatePriceSlider);

minPriceInput.addEventListener('change', function() {
    let minVal = parseInt(this.value);
    let maxVal = parseInt(maxPriceInput.value);
    
    if (minVal < 0) minVal = 0;
    if (minVal > maxVal - minGap) minVal = maxVal - minGap;
    
    priceSliderMin.value = minVal;
    updatePriceSlider.call(priceSliderMin);
});

maxPriceInput.addEventListener('change', function() {
    let maxVal = parseInt(this.value);
    let minVal = parseInt(minPriceInput.value);
    
    if (maxVal > 500) maxVal = 500;
    if (maxVal < minVal + minGap) maxVal = minVal + minGap;
    
    priceSliderMax.value = maxVal;
    updatePriceSlider.call(priceSliderMax);
});

// Sort Products
const sortSelect = document.getElementById('sort-by');
const productCards = Array.from(document.querySelectorAll('.product-card'));

sortSelect.addEventListener('change', function() {
    const value = this.value;
    const productsContainer = document.querySelector('.shop-view');
    
    productCards.sort((a, b) => {
        const aPrice = parseFloat(a.querySelector('.current-price').textContent);
        const bPrice = parseFloat(b.querySelector('.current-price').textContent);
        const aTitle = a.querySelector('.product-title').textContent;
        const bTitle = b.querySelector('.product-title').textContent;
        
        switch(value) {
            case 'price-low':
                return aPrice - bPrice;
            case 'price-high':
                return bPrice - aPrice;
            case 'name':
                return aTitle.localeCompare(bTitle);
            case 'newest':
                // In a real app, this would use actual dates
                return Math.random() - 0.5;
            case 'popular':
                // In a real app, this would use actual popularity data
                return Math.random() - 0.5;
            default:
                return 0;
        }
    });
    
    // Remove all products
    productCards.forEach(card => card.remove());
    
    // Add sorted products back
    productCards.forEach(card => productsContainer.appendChild(card));
});

// Initialize price slider
updatePriceSlider();