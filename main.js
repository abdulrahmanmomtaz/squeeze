const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Slider Functionality
let slideIndex = 0;
showSlides();

function showSlides() {
    const slides = document.querySelectorAll(".slide");
    slides.forEach(slide => slide.style.display = "none");
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 4000); // يتغير كل 4 ثواني
}

// ===== MENU ANIMATION ON SCROLL =====
const menuCards = document.querySelectorAll('.menu-card');

window.addEventListener('scroll', () => {
    menuCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            card.classList.add('visible');
        }
    });
});

// ===== OFFERS ANIMATION ON SCROLL =====
const offerCards = document.querySelectorAll('.offer-card');

window.addEventListener('scroll', () => {
    offerCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            card.classList.add('visible');
        }
    });
});

