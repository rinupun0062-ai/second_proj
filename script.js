/* ─── ORBIT DOTS ──────────────────────────────────── */
const techs = [
    { label: 'HTML', ring: 1, angle: 0 },
    { label: 'CSS', ring: 1, angle: 90 },
    { label: 'JS', ring: 1, angle: 180 },
    { label: 'TW', ring: 1, angle: 270 },
    { label: 'BS', ring: 2, angle: 45 },
    { label: 'Node', ring: 2, angle: 225 },
];
const orbit = document.querySelector('.tech-orbit');
const ringRadii = { 1: 140, 2: 100 };
const center = 140;
techs.forEach(t => {
    const r = ringRadii[t.ring];
    const rad = (t.angle * Math.PI) / 180;
    const x = center + r / 2 * Math.cos(rad) - 18;
    const y = center + r / 2 * Math.sin(rad) - 18;
    const dot = document.createElement('div');
    dot.className = 'orbit-dot';
    dot.textContent = t.label;
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    orbit.appendChild(dot);
});

/* ─── NAV HAMBURGER ───────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
hamburger.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ─── SCROLL REVEAL ───────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObs.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* ─── NAV SCROLL ────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) nav.style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)';
    else nav.style.boxShadow = 'var(--glass-shadow)';
});

/* ─── SMOOTH SCROLL ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ─── FORM ────────────────────────────────────────── */
function submitForm() {
    const btn = document.getElementById('formSubmit');
    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg = document.getElementById('fmsg').value.trim();

    if (!name || !email || !msg) {
        btn.style.background = 'linear-gradient(135deg,#DC2626,#B91C1C)';
        btn.textContent = 'Please fill all fields';
        setTimeout(() => {
            btn.style.background = '';
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
        }, 2000);
        return;
    }

    btn.classList.add('sending');
    btn.textContent = 'Sending...';

    setTimeout(() => {
        document.getElementById('formArea').style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
    }, 1400);
}



const techs = [
    { label: 'HTML', ring: 1, angle: 0 },
    { label: 'BS', ring: 2, angle: 45 },
    // ... remaining items
];

techs.forEach(t => {
    const dot = document.createElement('div');
    dot.className = 'orbit-dot';
    dot.textContent = t.label;
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    orbit.appendChild(dot);
});



function submitForm() {
    const name = document.getElementById('fname').value.trim();
    if (!name) {
        btn.style.background = 'linear-gradient(135deg,#DC2626,#B91C1C)';
        btn.textContent = 'Please fill all fields';
    }
}