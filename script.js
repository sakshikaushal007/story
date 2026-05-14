// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let isHovering = false;

document.addEventListener('mousemove', (e) => {
    // Smooth trailing for the outer circle
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Instant following for the dot
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    
    // Create sparkle trail occasionally
    if (Math.random() > 0.8) {
        createSparkle(e.clientX, e.clientY);
    }
});

// Cursor hover effects on links and buttons
const interactables = document.querySelectorAll('a, button, .cursor-pointer');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.borderColor = '#FFD6E7';
        cursor.style.backgroundColor = 'rgba(244, 213, 141, 0.1)';
        isHovering = true;
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.borderColor = '#F4D58D';
        cursor.style.backgroundColor = 'transparent';
        isHovering = false;
    });
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'absolute w-1 h-1 bg-moongold rounded-full pointer-events-none';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.boxShadow = '0 0 5px 1px #F4D58D';
    document.body.appendChild(sparkle);
    
    gsap.to(sparkle, {
        y: y + (Math.random() * 40 - 20),
        x: x + (Math.random() * 40 - 20),
        opacity: 0,
        scale: 0,
        duration: 0.5 + Math.random() * 0.5,
        onComplete: () => sparkle.remove()
    });
}

// Particle Generation
function initParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
    }
    
    // Add some stars
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = Math.random() * 2 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDuration = (Math.random() * 3 + 1) + 's';
        star.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(star);
    }
}

initParticles();

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('py-2');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.add('py-4');
        navbar.classList.remove('py-2');
    }
});

// Background Music Logic
const musicToggle = document.getElementById('music-toggle');
const heroCta = document.getElementById('hero-cta');
const bgMusic = document.getElementById('bg-music');
let isMusicPlaying = false;

function updateMusicUI() {
    if (isMusicPlaying) {
        musicToggle.innerHTML = '<i data-lucide="volume-2" class="w-5 h-5 text-royal group-hover:scale-110 transition-transform"></i>';
        musicToggle.classList.remove('bg-white/60');
        musicToggle.classList.add('bg-white');
    } else {
        musicToggle.innerHTML = '<i data-lucide="music" class="w-5 h-5 text-royal group-hover:scale-110 transition-transform"></i>';
        musicToggle.classList.remove('bg-white');
        musicToggle.classList.add('bg-white/60');
    }
    lucide.createIcons();
}

if (musicToggle && bgMusic) {
    // Set a pleasant background volume level
    bgMusic.volume = 0.4;
    
    musicToggle.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
        } else {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
        }
        isMusicPlaying = !isMusicPlaying;
        updateMusicUI();
    });
}

if (heroCta && bgMusic) {
    heroCta.addEventListener('click', () => {
        if (!isMusicPlaying) {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
            isMusicPlaying = true;
            updateMusicUI();
        }
        // Scroll to characters section as it's the start of the adventure
        document.getElementById('characters').scrollIntoView({ behavior: 'smooth' });
    });
}

// Video Narration Logic
const storyVideo = document.getElementById('story-narration');
const videoOverlay = document.getElementById('video-overlay');

if (storyVideo && videoOverlay) {
    videoOverlay.addEventListener('click', () => {
        if (storyVideo.paused) {
            // Pause background music if playing
            if (isMusicPlaying) {
                bgMusic.pause();
                // We don't change isMusicPlaying so we can resume it later if needed
                // But for a better UX, let's actually toggle the state
                isMusicPlaying = false;
                updateMusicUI();
            }
            storyVideo.play();
            videoOverlay.style.opacity = '0';
            videoOverlay.style.pointerEvents = 'none';
        }
    });

    storyVideo.addEventListener('click', () => {
        if (!storyVideo.paused) {
            storyVideo.pause();
            videoOverlay.style.opacity = '1';
            videoOverlay.style.pointerEvents = 'auto';
        }
    });

    storyVideo.addEventListener('ended', () => {
        videoOverlay.style.opacity = '1';
        videoOverlay.style.pointerEvents = 'auto';
        // Optionally resume music
        if (!isMusicPlaying) {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
            isMusicPlaying = true;
            updateMusicUI();
        }
    });
}

// GSAP Animations
window.addEventListener('load', () => {
    // Hero Animations
    const heroTimeline = gsap.timeline();
    
    heroTimeline.to('.hero-elem', {
        y: -20,
        opacity: 1,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out',
        delay: 0.2
    });

    // Parallax background
    gsap.to('.parallax-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Story Section Reveal
    gsap.to('.story-card', {
        scrollTrigger: {
            trigger: '#story',
            start: 'top 80%',
        },
        y: -30,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out'
    });

    // Character Cards Stagger
    gsap.to('.character-card', {
        scrollTrigger: {
            trigger: '#characters',
            start: 'top 70%',
        },
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)'
    });

    // Map Reveal
    gsap.to('.map-container', {
        scrollTrigger: {
            trigger: '#map',
            start: 'top 70%',
        },
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out'
    });

    // Gallery Items Reveal
    gsap.to('.gallery-item', {
        scrollTrigger: {
            trigger: '#gallery',
            start: 'top 80%',
        },
        y: -20,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power1.out'
    });
});
