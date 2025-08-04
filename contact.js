document.addEventListener('DOMContentLoaded', function() {
    // Highlight current page in navigation
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        if (link.textContent.includes('اتصل بنا')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '500';
        }
    });
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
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
            
            // If form is valid, show success message
            if (isValid) {
                alert('شكراً لك على رسالتك! سنتواصل معك في أقرب وقت ممكن.');
                this.reset();
            } else {
                alert('الرجاء ملء جميع الحقول المطلوبة');
            }
        });
    }
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-icons a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                alert('سيتم توجيهك إلى صفحة وسائل التواصل الاجتماعي الخاصة بنا');
            }
        });
    });
});