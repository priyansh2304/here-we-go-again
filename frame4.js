window.onload = () => {
    localStorage.setItem("isMusicPlaying", "false");
    const globalAudio = document.getElementById("bgMusic");
    if (globalAudio) { globalAudio.pause(); globalAudio.remove(); }

    const container = document.getElementById('canvas-container');
    const particleCount = 100;
    const particles = [];
    const colors = ['#b085ff', '#00f0ff'];
    window.viewedScrolls = new Set();

    // Generate Stardust Background
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'dust-particle';
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.background = colors[i % colors.length];
        particle.style.opacity = (Math.random() * 0.25 + 0.1).toString();
        container.appendChild(particle);
        particles.push({ element: particle, baseX: x, baseY: y });
    }

    // Interactive Touch/Mouse Tracker
    const handleInteraction = (inputX, inputY) => {
        particles.forEach(p => {
            const dx = inputX - p.baseX;
            const dy = inputY - p.baseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxInfluenceRange = 180;

            if (distance < maxInfluenceRange) {
                const force = (maxInfluenceRange - distance) / maxInfluenceRange;
                const pullX = (inputX - p.baseX) * force * 0.45;
                const pullY = (inputY - p.baseY) * force * 0.45;
                p.element.style.transform = `translate3d(${pullX}px, ${pullY}px, 0) scale(1.5)`;
                p.element.style.opacity = '0.9';
            } else {
                p.element.style.transform = 'translate3d(0, 0, 0) scale(1)';
                p.element.style.opacity = (Math.random() * 0.25 + 0.1).toString();
            }
        });
    };

    window.addEventListener('mousemove', (e) => handleInteraction(e.clientX, e.clientY));
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });
};

function toggleScroll(id) {
    const target = document.getElementById(`scroll-wrapper-${id}`);
    const allScrolls = document.querySelectorAll('.scroll-wrapper');
    const tracker = window.viewedScrolls;

    if (target.classList.contains('scroll-open')) {
        target.classList.remove('scroll-open');
        return;
    }

    // Clean close on previous scroll
    allScrolls.forEach(scroll => scroll.classList.remove('scroll-open'));

    // Open the targeted scroll
    target.classList.add('scroll-open');
    tracker.add(id);

    if (tracker.size === 3) {
        setTimeout(() => {
            const outro = document.getElementById('final-outro');
            if (outro) outro.className = 'visible-outro';
        }, 2000); // Deliberate delay matching the slower animations
    }
}

function closeTheNight() {
    const stage = document.querySelector('.stage-container');
    const bgCanvas = document.getElementById('canvas-container');
    stage.style.transition = 'opacity 2.5s ease-in-out';
    bgCanvas.style.transition = 'opacity 2.5s ease-in-out';
    stage.style.opacity = '0';
    bgCanvas.style.opacity = '0';
    setTimeout(() => { window.location.href = 'frame5.html'; }, 3500);
}