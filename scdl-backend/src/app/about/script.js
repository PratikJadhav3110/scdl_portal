let currentSlide = 0;

function changeSlide(direction) {
    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slide').length;

    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    const offset = -currentSlide * 100;

    slides.style.transform = 'translateX(${offset}%)';
}

document.addEventListener('DOMContentLoaded', () => {
    changeSlide(0); // Initialize to the first slide
});