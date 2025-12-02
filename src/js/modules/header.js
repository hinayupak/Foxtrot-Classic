const header = document.querySelector('header.site-header');

const headerBg = () => {
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
};

// On scroll
window.addEventListener('scroll', headerBg);
// On page load
headerBg();