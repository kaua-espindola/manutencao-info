document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('feedback-track');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const mario = document.getElementById('mario-anim');
    const cards = document.querySelectorAll('.feedback-card');
    
    let currentIndex = 0;
    
    function getCardsVisible() {
        return window.innerWidth >= 768 ? 2 : 1;
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - getCardsVisible());
    }

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth;
        const gap = 20; 
        const moveAmount = cardWidth + gap;
        
        track.style.transform = `translateX(-${currentIndex * moveAmount}px)`;
        
        const max = getMaxIndex();
        const progress = max > 0 ? currentIndex / max : 0;
        mario.style.left = `calc(10% + ${progress * 70}%)`;
        
        mario.classList.remove('mario-jump');
        void mario.offsetWidth; 
        mario.classList.add('mario-jump');
    }
    
    nextBtn.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    });
    
    prevBtn.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex;
        }
        updateCarousel();
    });
    
    window.addEventListener('resize', () => {
        const maxIndex = getMaxIndex();
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        updateCarousel();
    });
});
