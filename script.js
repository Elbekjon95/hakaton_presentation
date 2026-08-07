document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const progressBar = document.getElementById('progress');
    let currentSlide = 0;
    let isAnimating = false;

    function updateProgress() {
        const progress = ((currentSlide) / (slides.length - 1)) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function goToSlide(index) {
        if (isAnimating || index < 0 || index >= slides.length) return;
        
        isAnimating = true;
        
        slides[currentSlide].classList.remove('active');
        
        setTimeout(() => {
            isAnimating = false;
        }, 800); // 0.8s transition time from CSS
        
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        
        updateProgress();
    }

    // Навигация с клавиатуры
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
            goToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            goToSlide(currentSlide - 1);
        }
    });

    // Навигация колесиком мыши
    let wheelTimeout;
    document.addEventListener('wheel', (e) => {
        if(isAnimating) return;
        if(wheelTimeout) return; 
        
        if (e.deltaY > 0) {
            goToSlide(currentSlide + 1);
        } else if (e.deltaY < 0) {
            goToSlide(currentSlide - 1);
        }
        
        wheelTimeout = setTimeout(() => {
            wheelTimeout = null;
        }, 1200);
    });

    // Навигация кликом
    document.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const clickX = e.clientX;
        const screenWidth = window.innerWidth;
        
        if (clickX > screenWidth / 2) {
            goToSlide(currentSlide + 1);
        } else {
            goToSlide(currentSlide - 1);
        }
    });

    // 3D Tilt Effect для Bento Box
    const cards = document.querySelectorAll('.bento-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease, border-color 0.4s ease, box-shadow 0.4s ease';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // Initial Progress Setup
    updateProgress();
});
