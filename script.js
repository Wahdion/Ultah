const quizData = [
    { q: "1. KAMU SAYANG AKU GA? " },
    { q: "2. KAMU CINTA AKU GA? " },
    { q: "3. KANGEN GA AMA AKU? " }
];

let currentStep = 0;

// =========================
// 1. LOADING & INIT
// =========================
window.addEventListener('load', () => {
    initParticles();
    initScrollAnimation();

    setTimeout(() => {
        const loading = document.getElementById('loading-screen');
        if (loading) {
            loading.classList.add('animate__animated', 'animate__fadeOut');

            setTimeout(() => {
                loading.classList.add('hidden');
                const readiness = document.getElementById('readiness-section');
                if (readiness) readiness.classList.remove('hidden');
            }, 500);
        }
    }, 3000);
});


// =========================
// 2. NAVIGATION
// =========================
function goToQuiz() {
    const ready = document.getElementById('readiness-section');

    if (ready) {
        ready.classList.replace('animate__zoomIn', 'animate__fadeOutDown');

        setTimeout(() => {
            ready.classList.add('hidden');

            const quiz = document.getElementById('quiz-section');
            if (quiz) {
                quiz.classList.remove('hidden');
                quiz.classList.add('animate__animated', 'animate__zoomIn');
                showQuestion();
            }
        }, 500);
    }
}


// =========================
// 3. SCROLL ANIMATION
// =========================
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.2
    });

    document.querySelectorAll(".photo-card, .message-card").forEach(el => {
        observer.observe(el);
    });
}


// =========================
// 4. QUIZ ENGINE
// =========================
function showQuestion() {
    const textEl = document.getElementById('question-text');
    const barEl = document.getElementById('progress-bar');

    if (!textEl || !barEl) return;

    textEl.style.animation = 'none';
    textEl.offsetHeight;
    textEl.style.animation = null;

    textEl.innerText = quizData[currentStep].q;
    barEl.style.width = ((currentStep + 1) / quizData.length * 100) + "%";
}

function handleAnswer(isYes) {
    if (isYes) {
        if (currentStep < quizData.length - 1) {
            currentStep++;
            showQuestion();
        } else {
            finishQuiz();
        }
    } else {
        const card = document.querySelector('#quiz-section .card');
        if (card) {
            card.classList.add('animate__headShake');
            setTimeout(() => {
                card.classList.remove('animate__headShake');
            }, 500);
        }

        alert("Dih harus sayang, cinta, dan kangen dong! 😤❤️");
    }
}

function finishQuiz() {
    const quiz = document.getElementById('quiz-section');

    if (quiz) {
        quiz.classList.add('animate__fadeOut');

        setTimeout(() => {
            quiz.classList.add('hidden');

            const gift = document.getElementById('gift-section');
            if (gift) {
                gift.classList.remove('hidden');
                gift.classList.add('animate__animated', 'animate__backInUp');
            }

            // ❌ DIHAPUS: music.play di sini (biar tidak ke-block browser)

        }, 500);
    }
}


// =========================
// 5. GIFT ACTION
// =========================
function openGift() {
    const gift = document.getElementById('gift-box');

    if (gift) {
        gift.classList.replace('animate__tada', 'animate__zoomOut');
    }

    setTimeout(() => {
        const giftSection = document.getElementById('gift-section');
        if (giftSection) giftSection.classList.add('hidden');

        const main = document.getElementById('main-content');
        if (main) {
            main.classList.remove('hidden');
            main.classList.add('animate__animated', 'animate__fadeIn');
        }

        // ✅ PLAY MUSIC DI SINI (VALID USER INTERACTION)
        const music = document.getElementById('bgMusic');
        if (music) fadeInMusic(music);

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
}


// =========================
// 6. FADE IN MUSIC
// =========================
function fadeInMusic(audio) {
    audio.muted = false;
    audio.volume = 0;

    audio.play().catch(() => {
        console.log("Autoplay diblokir");
    });

    let vol = 0;
    const interval = setInterval(() => {
        if (vol < 0.5) {
            vol += 0.05;
            audio.volume = vol;
        } else {
            clearInterval(interval);
        }
    }, 200);
}


// =========================
// 7. PARTICLES
// =========================
function initParticles() {
    const container = document.getElementById('particles-js');
    if (!container) return;

    const colors = ['#10b981', '#3b82f6', '#fbbf24', '#f472b6', '#ffffff'];

    setInterval(() => {
        if (container.childElementCount < 50) {
            const p = document.createElement('div');
            p.className = 'particle';

            const size = Math.random() * 8 + 4 + 'px';
            p.style.width = size;
            p.style.height = size;

            p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = '-20px';
            p.style.opacity = Math.random() * 0.5 + 0.5;

            const duration = Math.random() * 3 + 3 + 's';
            p.style.animationDuration = duration;

            container.appendChild(p);

            setTimeout(() => {
                p.remove();
            }, parseFloat(duration) * 1000);
        }
    }, 300);
}