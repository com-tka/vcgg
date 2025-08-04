document.addEventListener('DOMContentLoaded', function() {
    // Quantity Selectors
    const quantitySelectors = document.querySelectorAll('.quantity-selector');
    
    quantitySelectors.forEach(selector => {
        const decreaseBtn = selector.querySelector('.decrease-qty');
        const increaseBtn = selector.querySelector('.increase-qty');
        const input = selector.querySelector('input');
        
        decreaseBtn.addEventListener('click', function() {
            if (input.value > 1) {
                input.value--;
                updateCartItem(this.closest('.cart-item'));
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            input.value++;
            updateCartItem(this.closest('.cart-item'));
        });
        
        input.addEventListener('change', function() {
            if (this.value < 1) this.value = 1;
            updateCartItem(this.closest('.cart-item'));
        });
    });
    
    // Remove Items
    const removeButtons = document.querySelectorAll('.remove-item');
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            cartItem.classList.add('removing');
            
            // Animation before removal
            setTimeout(() => {
                cartItem.remove();
                updateCartSummary();
                
                // If no items left, show empty cart message
                if (document.querySelectorAll('.cart-item').length === 0) {
                    showEmptyCart();
                }
            }, 300);
        });
    });
    
    // Update Cart Item
    function updateCartItem(cartItem) {
        const price = parseFloat(cartItem.querySelector('.current-price').textContent);
        const quantity = parseInt(cartItem.querySelector('input').value);
        const subtotal = cartItem.querySelector('.subtotal-cell span');
        
        subtotal.textContent = (price * quantity).toFixed(2) + ' ج.م';
        updateCartSummary();
    }
    
    // Update Cart Summary
    function updateCartSummary() {
        let subtotal = 0;
        const items = document.querySelectorAll('.cart-item');
        
        items.forEach(item => {
            const itemSubtotal = parseFloat(item.querySelector('.subtotal-cell span').textContent);
            subtotal += itemSubtotal;
        });
        
        const shipping = 30; // Fixed shipping cost
        const total = subtotal + shipping;
        
        document.querySelector('.summary-row:nth-child(2) span:last-child').textContent = subtotal.toFixed(2) + ' ج.م';
        document.querySelector('.summary-row:nth-child(3) span:last-child').textContent = shipping.toFixed(2) + ' ج.م';
        document.querySelector('.summary-row.total span:last-child').textContent = total.toFixed(2) + ' ج.م';
    }
    
    // Show Empty Cart
    function showEmptyCart() {
        const cartTable = document.querySelector('.cart-table');
        cartTable.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>عربة التسوق فارغة</h3>
                <p>ليس لديك أي منتجات في عربة التسوق</p>
                <a href="shop.html" class="btn">تسوق الآن</a>
            </div>
        `;
        
        // Add styles for empty cart
        const style = document.createElement('style');
        style.textContent = `
            .empty-cart {
                padding: 50px 20px;
                text-align: center;
            }
            
            .empty-cart i {
                font-size: 50px;
                color: var(--light-text-color);
                margin-bottom: 20px;
            }
            
            .empty-cart h3 {
                font-size: 24px;
                margin-bottom: 10px;
                color: var(--secondary-dark-color);
            }
            
            .empty-cart p {
                color: var(--light-text-color);
                margin-bottom: 20px;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Coupon Form
    const couponForm = document.querySelector('.coupon-form');
    couponForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const couponCode = this.querySelector('input').value;
        
        // In a real app, you would validate the coupon code with the server
        if (couponCode.trim() !== '') {
            alert('تم تطبيق كود الخصم بنجاح');
            this.querySelector('input').value = '';
        } else {
            alert('الرجاء إدخال كود الخصم');
        }
    });
    
    // Update Cart Button
    const updateCartBtn = document.querySelector('.btn-secondary');
    updateCartBtn.addEventListener('click', function() {
        // In a real app, you would update the cart on the server
        alert('تم تحديث عربة التسوق بنجاح');
    });
    
    // Initialize cart summary
    updateCartSummary();
});