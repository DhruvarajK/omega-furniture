// Shared navbar behaviour: active link, scroll state, hamburger toggle & hide-on-scroll.
(function () {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!navbar || !hamburger || !navLinks) return;

    function setOpen(open) {
        navLinks.classList.toggle('active', open);
        hamburger.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (open) navbar.classList.remove('nav-hidden');
    }

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!navLinks.classList.contains('active'));
    });

    navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 960) setOpen(false);
    });

    // Hide on scroll down, show on scroll up + subtle glass depth when scrolled
    let lastScroll = window.scrollY;
    function onScroll() {
        const current = window.scrollY;
        navbar.classList.toggle('nav-scrolled', current > 40);
        if (navLinks.classList.contains('active')) {
            lastScroll = current;
            return;
        }
        if (current > lastScroll && current > 110) {
            navbar.classList.add('nav-hidden');
        } else if (current < lastScroll) {
            navbar.classList.remove('nav-hidden');
        }
        lastScroll = current;
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
})();
