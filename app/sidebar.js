// sidebar display
const hamburger = document.getElementById('hamburger');

function showMenu () {
    
}



// Small Animals Page Accordian FAQ
document.addEventListener('DOMContentLoaded', () => {
    const faqContainer = document.querySelector('.faq-accordion-template');
            
        if (faqContainer) {
            const questions = faqContainer.querySelectorAll('.faq-question');
                
            questions.forEach(question => {
                question.addEventListener('click', () => {
                    const faqItem = question.closest('.faq-item');
                    const isExpanded = question.getAttribute('aria-expanded') === 'true';

                    question.setAttribute('aria-expanded', !isExpanded);
                    faqItem.classList.toggle('active');
                });
            });
        }
});