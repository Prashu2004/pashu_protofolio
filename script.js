// TIME DISPLAY
function updateTime() {
    const timeEl = document.getElementById("currentTime");
    const now = new Date();
    timeEl.innerText = now.toLocaleTimeString();
}
setInterval(updateTime, 1000);
updateTime();

// ENTER BUTTON
document.getElementById("enterBtn").onclick = () => {
    document.getElementById("wakeScreen").style.display = "none";
};
// ===== Contact Modal =====
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeBtn = document.getElementById('closeBtn');

contactBtn.addEventListener('click', () => {
    contactModal.classList.remove('hidden');
    contactModal.classList.add('flex');
});

closeBtn.addEventListener('click', () => {
    contactModal.classList.add('hidden');
    contactModal.classList.remove('flex');
});

contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
    }
});

// ===== Feedback Modal =====
const feedbackBtn = document.getElementById('feedbackBtn');
const feedbackModal = document.getElementById('feedbackModal');
const closeFeedbackBtn = document.getElementById('closeFeedbackBtn');

feedbackBtn.addEventListener('click', () => {
    feedbackModal.classList.remove('hidden');
    feedbackModal.classList.add('flex');
});

closeFeedbackBtn.addEventListener('click', () => {
    feedbackModal.classList.add('hidden');
    feedbackModal.classList.remove('flex');
});

feedbackModal.addEventListener('click', (e) => {
    if (e.target === feedbackModal) {
        feedbackModal.classList.add('hidden');
        feedbackModal.classList.remove('flex');
    }
});

// ================= SKILLS CAROUSEL =================
const skillsCarousel = document.getElementById('skillsCarousel');
const nextSkill = document.getElementById('nextSkill');
const prevSkill = document.getElementById('prevSkill');

let scrollAmount = 0;
const cardWidth = 220; // approx min-width + gap

nextSkill.addEventListener('click', () => {
    scrollAmount += cardWidth;
    skillsCarousel.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

prevSkill.addEventListener('click', () => {
    scrollAmount -= cardWidth;
    if (scrollAmount < 0) scrollAmount = 0;
    skillsCarousel.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

// ===== ELEMENTS =====
const enterBtn = document.getElementById("enterBtn");
const wakeScreen = document.getElementById("wakeScreen");


// ===== INITIAL STATE =====
document.body.classList.add("locked");

// ===== ENTER PORTFOLIO =====
enterBtn.addEventListener("click", () => {
    wakeScreen.classList.add("fade-out");

    setTimeout(() => {
        wakeScreen.style.display = "none";
        document.body.classList.remove("locked");
    }, 600);
});
document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        document.getElementById(targetId).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });