document.addEventListener('DOMContentLoaded', function() {
    // Payment Method Toggle
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    
    paymentOptions.forEach(option => {
        option.addEventListener('change', function() {
            // Hide all card details
            document.querySelectorAll('.card-details').forEach(details => {
                details.style.display = 'none';
            });
            
            // Show selected card details if applicable
            if (this.id === 'payment-card') {
                document.querySelector('.card-details').style.display = 'block';
            }
        });
    });
    
    // Form Validation
    const billingForm = document.getElementById('billing-form');
    
    billingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        let isValid = true;
        const requiredFields = this.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = 'var(--error-color)';
                isValid = false;
                
                // Reset border color when user starts typing
                field.addEventListener('input', function() {
                    this.style.borderColor = 'var(--border-color)';
                });
            }
        });
        
        // If form is valid, proceed to confirmation
        if (isValid) {
            // In a real app, you would process the payment here
            window.location.href = 'confirmation.html';
        } else {
            alert('الرجاء ملء جميع الحقول المطلوبة');
        }
    });
    
    // Card Input Formatting
    const cardNumber = document.getElementById('card-number');
    const cardExpiry = document.getElementById('card-expiry');
    const cardCvv = document.getElementById('card-cvv');
    
    if (cardNumber) {
        cardNumber.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '')
                .replace(/(\d{4})/g, '$1 ')
                .trim();
        });
    }
    
    if (cardExpiry) {
        cardExpiry.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '')
                .replace(/(\d{2})(\d)/, '$1/$2')
                .substring(0, 5);
        });
    }
    
    if (cardCvv) {
        cardCvv.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').substring(0, 4);
        });
    }
    
    // Coupon Form
    const couponForm = document.querySelector('.coupon-form');
    if (couponForm) {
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
    }
});