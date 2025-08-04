document.addEventListener('DOMContentLoaded', function() {
    // Accordion functionality
    const accordionBtns = document.querySelectorAll('.accordion-btn');
    
    accordionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
    
    // FAQ search functionality
    const faqSearch = document.querySelector('.faq-search input');
    const faqQuestions = document.querySelectorAll('.accordion-btn span');
    
    faqSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        faqQuestions.forEach(question => {
            const questionText = question.textContent.toLowerCase();
            const accordionItem = question.closest('.accordion-item');
            
            if (questionText.includes(searchTerm)) {
                accordionItem.style.display = 'block';
                
                // Open the accordion if it's closed
                const btn = question.closest('.accordion-btn');
                const content = btn.nextElementSibling;
                
                if (!btn.classList.contains('active')) {
                    btn.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            } else {
                accordionItem.style.display = 'none';
            }
        });
    });
    
    // FAQ category filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    const faqSections = document.querySelectorAll('.faq-section');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            faqSections.forEach(section => {
                if (category === 'all' || section.getAttribute('data-category') === category) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });
    
    // Open first accordion by default
    if (accordionBtns.length > 0) {
        accordionBtns[0].classList.add('active');
        accordionBtns[0].nextElementSibling.style.maxHeight = 
            accordionBtns[0].nextElementSibling.scrollHeight + 'px';
    }
});