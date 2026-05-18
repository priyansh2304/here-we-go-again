/* frame3.js - Complete optimized file */
window.onload = () => {
    // Preserve audio seamlessly
    const audio = document.getElementById("bgMusic");
    const isPlaying = localStorage.getItem("isMusicPlaying");
    const savedTime = localStorage.getItem("musicCurrentTime");

    if (isPlaying === "true" && audio) {
        audio.src = "https://www.bensound.com/bensound-music/bensound-slowmotion.mp3"; 
        audio.currentTime = parseFloat(savedTime) || 0;
        audio.play().catch(e => console.log("Audio sync active."));
    }

    // ==========================================================================
    // 1. CONFETTI INITIALIZATION (Generate particles immediately)
    // ==========================================================================
    const container = document.getElementById('confetti-container');
    const particleCount = 110; // Total confetti + shimmer
    const mainPalette = ['#b085ff', '#00f0ff']; // [Violet, Cyan]

    // Create the particles and pre-calculate their explosion vectors
    for (let i = 0; i < particleCount; i++) {
        const confetti = document.createElement('div');
        const isStar = i % 12 === 0; // Every 12th is a shimmer star
        const isFloat = i % 2 === 0; // Every other will fall "till the end"

        confetti.className = `confetti ${isStar ? 'shimmer-star' : ''} ${isFloat ? 'confetti-float' : ''}`;
        confetti.style.background = mainPalette[i % mainPalette.length];
        
        // Randomize initial angles/position to appear hidden right behind the center text
        confetti.style.top = '50%';
        confetti.style.left = '50%';
        
        // --- Calculate Random Explosion Variables ---
        
        // 1. Burst Direction (Angle) and Distance
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 250 + 50; // Distance of the primary burst
        const xBurst = Math.cos(angle) * radius;
        const yBurst = Math.sin(angle) * radius;
        
        // 2. Continuous Fall Position (Ends scattered and lower)
        const xEndDist = (Math.random() - 0.5) * 800; // Scattered wide
        const yEndDist = 300 + Math.random() * 400; // Scattered low

        // 3. Static sway variable for continuous fall shimmer
        const swayDist = (Math.random() - 0.5); // Random static shift value [-0.5 to 0.5]

        // 4. Random dynamic rotation angles
        const rX = Math.random() * 720 - 360; // [-360 to 360 degrees]
        const rY = Math.random() * 720 - 360;

        // Apply pre-calculated CSS variables to the inline style (to use in CSS @keyframes)
        confetti.style.setProperty('--x', `${xBurst}px`);
        confetti.style.setProperty('--y', `${yBurst}px`);
        confetti.style.setProperty('--x-end', `${xBurst + xEndDist}px`);
        confetti.style.setProperty('--y-end', `${yBurst + yEndDist}px`);
        confetti.style.setProperty('--x-sway', `${swayDist}`); // Unitless, used for sway calculation in keyframe
        confetti.style.setProperty('--rx', `${rX}deg`);
        confetti.style.setProperty('--ry', `${rY}deg`);

        container.appendChild(confetti);
    }

    // ==========================================================================
    // 2. TIMED SEQUENCING & TRIGGERING
    // ==========================================================================

    // At 2 seconds: Trigger both the Text Bounce AND the Party Popper Explosion
    setTimeout(() => {
        // [1] Trigger the Text Bounce (ElasticPop)
        const wish = document.getElementById("main-wish");
        if (wish) wish.className = "visible-element";

        // [2] Trigger the Confetti Explosion instantly
        const particles = document.querySelectorAll('.confetti');
        particles.forEach(particle => {
            particle.classList.add('confetti-active');
        });
    }, 2000);

    // At 4.5 seconds: Fade in the 4 Glass Chits around the sides
    setTimeout(() => {
        const chits = document.querySelectorAll(".chit");
        chits.forEach(chit => {
            chit.style.opacity = "1";
        });
    }, 4500);

    // --- INTERACTIVE CHIT SYSTEM ---
    const chits = document.querySelectorAll(".chit");
    const openedRegistry = new Set();
    let currentActiveChit = null;

    chits.forEach(chit => {
        chit.addEventListener("click", function() {
            if (currentActiveChit === this) {
                this.classList.remove("current-active");
                currentActiveChit = null;
                return;
            }

            chits.forEach(c => c.classList.remove("current-active"));
            openedRegistry.add(this);
            this.classList.remove("has-been-opened");
            this.classList.add("current-active");
            currentActiveChit = this;

            chits.forEach(c => {
                if (c !== currentActiveChit && openedRegistry.has(c)) {
                    c.classList.add("has-been-opened");
                }
            });

            if (openedRegistry.size === chits.length) {
                setTimeout(() => {
                    const nextBtn = document.getElementById("next-frame-btn");
                    if (nextBtn && nextBtn.className !== "visible-element") {
                        nextBtn.className = "visible-element";
                    }
                }, 1000);
            }
        });
    });
};

function navigateToFrame4() {
    const audio = document.getElementById("bgMusic");
    if (audio) {
        localStorage.setItem("musicCurrentTime", audio.currentTime);
    }
    window.location.href = "frame4.html"; 
}