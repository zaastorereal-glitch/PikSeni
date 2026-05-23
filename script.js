document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.classList.replace('bg-opacity-75', 'bg-opacity-100');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.replace('bg-opacity-100', 'bg-opacity-75');
        }
    });
});
