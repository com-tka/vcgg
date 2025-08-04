// Hero Slider
const heroSlider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.slide');
const prevSlideBtn = document.querySelector('.prev-slide');
const nextSlideBtn = document.querySelector('.next-slide');
let currentSlide = 0;
const slideCount = slides.length;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    showSlide(currentSlide);
}

nextSlideBtn.addEventListener('click', nextSlide);
prevSlideBtn.addEventListener('click', prevSlide);

// Auto slide change
let slideInterval = setInterval(nextSlide, 5000);

heroSlider.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

heroSlider.addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 5000);
});

// Testimonials Slider
const testimonials = document.querySelectorAll('.testimonial');
const prevTestimonialBtn = document.querySelector('.prev-testimonial');
const nextTestimonialBtn = document.querySelector('.next-testimonial');
let currentTestimonial = 0;
const testimonialCount = testimonials.length;

function showTestimonial(index) {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    testimonials[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCount;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCount) % testimonialCount;
    showTestimonial(currentTestimonial);
}

nextTestimonialBtn.addEventListener('click', nextTestimonial);
prevTestimonialBtn.addEventListener('click', prevTestimonial);

// Quick View Modal
const quickViewBtns = document.querySelectorAll('.quick-view');
const quickViewModal = document.querySelector('.quick-view-modal');
const closeModalBtn = document.querySelector('.close-modal');
const modalContent = document.querySelector('.modal-content');

quickViewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const productId = this.getAttribute('data-id');
        loadProductDetails(productId);
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

closeModalBtn.addEventListener('click', closeModal);
quickViewModal.addEventListener('click', function(e) {
    if (e.target === quickViewModal) {
        closeModal();
    }
});

function closeModal() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Mock product data - in a real app, this would come from an API
const products = [
    {
        id: 1,
        title: "حمالة صدر نسائية",
        price: 120,
        oldPrice: 150,
        image: "product1.jpg",
        description: "حمالة صدر نسائية عالية الجودة بتصميم مريح وأنيق، مصنوعة من مواد قطنية ناعمة على البشرة. مثالية للارتداء اليومي مع توفير الدعم اللازم.",
        colors: ["أحمر", "أسود", "بيج"],
        sizes: ["S", "M", "L", "XL"],
        availability: "متوفر في المخزن"
    },
    {
        id: 2,
        title: "بوكسر رجالي",
        price: 90,
        image: "product2.jpg",
        description: "بوكسر رجالي مصنوع من القطن بنسبة 95% لتحقيق أقصى درجات الراحة والتنفس. تصميم كلاسيكي مع شريط مطاطي مريح حول الخصر.",
        colors: ["أبيض", "أسود", "رمادي", "أزرق"],
        sizes: ["M", "L", "XL", "XXL"],
        availability: "متوفر في المخزن"
    },
    {
        id: 3,
        title: "طقم داخلى اولادي",
        price: 155,
        image: "product3.jpg",
        description: "مجموعة ملابس داخلية للأطفال مصنوعة من القطن العضوي الناعم والآمن على بشرة الأطفال. تصميمات ملونة وجذابة مع علامات خالية من المواد الضارة.",
        colors: ["وردي", "أزرق", "أخضر"],
        sizes: ["4-6 سنوات", "6-8 سنوات", "8-10 سنوات"],
        availability: "متوفر في المخزن"
    },
    {
        id: 4,
        title: "اندر حريمي",
        price: 135,
        image: "product4.jpg",
        description: "اندر   مريح ،   خليط من ط القطن والاسباندكس لتحقيق المرونة والراحة. حاشية مسطحة لتجنب ظهور الخطوط تحت الملابس.",
        colors: ["أسود", "بيج", "رمادي"],
        sizes: ["S", "M", "L"],
        availability: "متوفر في المخزن"
    }
];

function loadProductDetails(productId) {
    const product = products.find(p => p.id == productId);
    if (!product) return;
    
    const modalDetails = document.querySelector('.modal-product-details');
    modalDetails.innerHTML = `
        <div class="modal-product-img">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="modal-product-info">
            <h2 class="modal-product-title">${product.title}</h2>
            <div class="modal-product-price">
                ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
                <span class="current-price">${product.price} ج.م</span>
            </div>
            <p class="modal-product-description">${product.description}</p>
            <div class="modal-product-meta">
                <div>
                    <span>الألوان:</span>
                    <span>${product.colors.join('، ')}</span>
                </div>
                <div>
                    <span>المقاسات:</span>
                    <span>${product.sizes.join('، ')}</span>
                </div>
                <div>
                    <span>التوفر:</span>
                    <span>${product.availability}</span>
                </div>
            </div>
            <div class="modal-product-actions">
                <div class="quantity-selector">
                    <button class="decrease-qty">-</button>
                    <input type="number" value="1" min="1">
                    <button class="increase-qty">+</button>
                </div>
                <button class="modal-add-to-cart" data-id="${product.id}">أضف إلى السلة</button>
            </div>
        </div>
    `;
    
    // Add event listeners for quantity buttons
    const decreaseBtn = modalDetails.querySelector('.decrease-qty');
    const increaseBtn = modalDetails.querySelector('.increase-qty');
    const qtyInput = modalDetails.querySelector('input');
    
    decreaseBtn.addEventListener('click', () => {
        if (qtyInput.value > 1) {
            qtyInput.value--;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        qtyInput.value++;
    });
    
    // Add to cart from modal
    const modalAddToCart = modalDetails.querySelector('.modal-add-to-cart');
    modalAddToCart.addEventListener('click', () => {
        addToCart(product.id, parseInt(qtyInput.value));
        closeModal();
        showCartNotification(product.title);
    });
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id == productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function showCartNotification(productTitle) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>تم إضافة "${productTitle}" إلى سلة التسوق</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add to cart buttons
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function() {
        const productId = this.getAttribute('data-id');
        addToCart(productId);
        showCartNotification(products.find(p => p.id == productId).title);
    });
});

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);

// Style for cart notification
const style = document.createElement('style');
style.textContent = `
.cart-notification {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: var(--success-color);
    color: white;
    padding: 15px 25px;
    border-radius: 5px;
    box-shadow: var(--box-shadow);
    display: flex;
    align-items: center;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    z-index: 9999;
}

.cart-notification.show {
    opacity: 1;
    transform: translateY(0);
}

.cart-notification i {
    margin-left: 10px;
    font-size: 20px;
}
`;
document.head.appendChild(style);    font-size: 20px;
}
`;
document.head.appendChild(style);style);style);

// mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const searchBox = document.querySelector('.search-box');
    const searchToggle = document.createElement('button');
    
    // إنشاء أيقونة البحث للجوال
    searchToggle.innerHTML = '<i class="fas fa-search"></i>';
    searchToggle.className = 'search-toggle';
    searchToggle.style.background = 'none';
    searchToggle.style.border = 'none';
    searchToggle.style.fontSize = '20px';
    searchToggle.style.color = 'var(--secondary-dark-color)';
    searchToggle.style.marginRight = '15px';
    searchToggle.style.cursor = 'pointer';
    searchToggle.style.display = 'none';
    
    // إضافة أيقونة البحث للهيدر
    const headerIcons = document.querySelector('.header-icons');
    headerIcons.parentNode.insertBefore(searchToggle, headerIcons);
    
    // التحكم في القائمة المزدوجة
    mobileToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        this.innerHTML = mainNav.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // التحكم في شريط البحث للجوال
    searchToggle.addEventListener('click', function() {
        searchBox.style.display = searchBox.style.display === 'block' ? 'none' : 'block';
    });
    
    // إظهار/إخفاء العناصر حسب حجم الشاشة
    function handleResponsive() {
        if (window.innerWidth <= 992) {
            searchToggle.style.display = 'block';
            searchBox.style.display = 'none';
        } else {
            searchToggle.style.display = 'none';
            searchBox.style.display = 'block';
            mainNav.classList.remove('active');
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
    
    // استدعاء الدالة عند التحميل وعند تغيير حجم النافذة
    handleResponsive();
    window.addEventListener('resize', handleResponsive);
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                mainNav.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
});