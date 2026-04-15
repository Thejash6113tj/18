// 1. CRACKER BLAST ON LOAD
window.onload = function() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FFD700', '#FF69B4', '#B31B1B']
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FFD700', '#FF69B4', '#B31B1B']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
};

// Scroll-triggered reveals & countdown
document.addEventListener("DOMContentLoaded", function() {

    // Intersection Observer for scroll-triggered animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Observe all sections for scroll-triggered reveal
    document.querySelectorAll('.img-section').forEach(section => {
        sectionObserver.observe(section);
    });

    // Live Countdown Timer with Flip Effect — May 18, 2026, 10:00 AM
    const weddingDate = new Date("May 18, 2026 10:00:00").getTime();

    const elDays = document.getElementById("days");
    const elHours = document.getElementById("hours");
    const elMinutes = document.getElementById("minutes");
    const elSeconds = document.getElementById("seconds");

    const formatTime = (time) => time < 10 ? `0${time}` : time;

    function animateFlip(element, newValue) {
        if (element.innerText !== newValue.toString()) {
            element.parentElement.classList.remove('flip');
            void element.parentElement.offsetWidth; // Trigger reflow
            element.parentElement.classList.add('flip');
            setTimeout(() => {
                element.innerText = newValue;
            }, 300);
        }
    }

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            elDays.innerText = "00";
            elHours.innerText = "00";
            elMinutes.innerText = "00";
            elSeconds.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        animateFlip(elDays, formatTime(days));
        animateFlip(elHours, formatTime(hours));
        animateFlip(elMinutes, formatTime(minutes));
        animateFlip(elSeconds, formatTime(seconds));
    }

    // Set initial values immediately
    const initialDistance = weddingDate - new Date().getTime();
    if (initialDistance > 0) {
        elDays.innerText = formatTime(Math.floor(initialDistance / (1000 * 60 * 60 * 24)));
        elHours.innerText = formatTime(Math.floor((initialDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
        elMinutes.innerText = formatTime(Math.floor((initialDistance % (1000 * 60 * 60)) / (1000 * 60)));
        elSeconds.innerText = formatTime(Math.floor((initialDistance % (1000 * 60)) / 1000));
    }

    // Update every second
    setInterval(updateCountdown, 1000);
});
