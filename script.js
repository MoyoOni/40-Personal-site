// Shared site script: mobile menu, active nav link, smooth scroll,
// scroll-reveal animations, project filters and header shadow.
(function () {

    // ---- Site settings -------------------------------------------------
    // Paste a form endpoint here (for example from Formspree, Buttondown or
    // Mailchimp) to collect signups. Left empty, the forms open an email to Ilu Foti.
    const SITE = {
        email: 'moyooni@gmail.com',
        newsletterEndpoint: '',
        earlyAccessEndpoint: ''
    };

    // Dark mode toggle
    const themeToggle = document.getElementById('theme-toggle');
    const applyTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        if (themeToggle) {
            themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        }
    };
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }

    // Newsletter and early-access forms
    document.querySelectorAll('form[data-form]').forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const kind = form.dataset.form;
            const note = form.querySelector('.form-note');
            const data = new FormData(form);
            const endpoint = kind === 'newsletter' ? SITE.newsletterEndpoint : SITE.earlyAccessEndpoint;
            if (endpoint) {
                try {
                    const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
                    if (!res.ok) throw new Error(res.status);
                    form.reset();
                    if (note) note.textContent = 'Thank you! You are on the list.';
                } catch (err) {
                    if (note) note.textContent = 'Sorry, that did not go through. Please try again.';
                }
                return;
            }
            const subject = kind === 'newsletter' ? 'Newsletter signup' : 'E-commerce early access';
            const lines = [];
            data.forEach((value, key) => lines.push(key + ': ' + value));
            location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
            if (note) note.textContent = 'Your email app should open. Just press send.';
        });
    });

    // CV "Download as PDF" uses the browser's print-to-PDF
    const printBtn = document.getElementById('print-cv');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    // Mobile navigation toggle
    if (hamburger && navLinks) {
        const setOpen = (open) => {
            navLinks.classList.toggle('active', open);
            hamburger.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        };
        hamburger.addEventListener('click', () => setOpen(!navLinks.classList.contains('active')));
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    }

    // Highlight the current page in the navigation
    const currentPage = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) link.classList.add('active');
    });

    // Smooth scrolling for links that point to a section on this page
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const url = new URL(this.href, location.href);
            if (url.pathname !== location.pathname || !url.hash) return;
            const target = document.querySelector(url.hash);
            if (!target) return;
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            history.replaceState(null, '', url.hash);
        });
    });

    // Scroll-reveal animation
    const revealEls = document.querySelectorAll('.animate-on-scroll');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('appear', 'visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        revealEls.forEach(el => observer.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('appear', 'visible'));
    }

    // Project filters (home page portfolio and projects page)
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('[data-category]');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            filterItems.forEach(item => {
                item.style.display = (filter === 'all' || item.dataset.category === filter) ? '' : 'none';
            });
        });
    });

    // Header shadow on scroll
    const header = document.querySelector('header');
    if (header) {
        const onScroll = () => {
            const scrolled = window.scrollY > 100;
            header.style.boxShadow = scrolled ? '0 4px 12px rgba(0, 0, 0, 0.1)' : '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.background = scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)';
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Keep the footer year current
    document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
