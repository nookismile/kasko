document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    if (accordionItems.length > 0) {
        accordionItems[0].classList.add('active');
    }
    
    accordionItems.forEach((item, index) => {       
        item.setAttribute('data-number', index + 1);
        item.addEventListener('click', function() {
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            item.classList.toggle('active');
        });
    });
});
