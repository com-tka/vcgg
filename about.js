document.addEventListener('DOMContentLoaded', function() {
    // Highlight current page in navigation
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        if (link.textContent.includes('من نحن')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = '500';
        }
    });
    
    // Team member hover effect
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const social = this.querySelector('.member-social');
            social.style.bottom = '0';
        });
        
        member.addEventListener('mouseleave', function() {
            const social = this.querySelector('.member-social');
            social.style.bottom = '-50px';
        });
    });
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            
            if (email.trim() !== '' && email.includes('@')) {
                alert('شكراً لك على الاشتراك في نشرتنا البريدية!');
                this.querySelector('input').value = '';
            } else {
                alert('الرجاء إدخال بريد إلكتروني صحيح');
            }
        });
    }
});