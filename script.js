const slider = document.querySelector('.hero-slider-div');
const images = document.querySelectorAll('.hero-slider-div-img');

const next = document.querySelector('.hero-slider-btn.right');
const prev = document.querySelector('.hero-slider-btn.left');

let currentSlide = 0;
let duration = 2000;
let animationFrame;

function showSlide() {
    cancelAnimationFrame(animationFrame);

    const start = slider.scrollLeft;
    const end = currentSlide * slider.clientWidth;
    const startTime = performance.now();

    function animate(time) {
        let progress = Math.min((time - startTime) / duration, 1);
        let ease = progress * progress * (3 - 2 * progress);

        slider.scrollLeft = start + (end - start) * ease;

        if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
        }
    }

    animationFrame = requestAnimationFrame(animate);
}

next.addEventListener('click', () => {
    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    showSlide();
});

prev.addEventListener('click', () => {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }

    showSlide();
});