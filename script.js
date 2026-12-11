// Mobile navigation toggle
(function () {
    var toggle   = document.getElementById('nav-toggle');
    var links    = document.getElementById('nav-links');
    var main     = document.getElementById('main-content');
    var footer   = document.querySelector('.footer');
    var logo     = document.querySelector('.nav-logo');
    var skipLink = document.querySelector('.skip-link');
    var themeBtn = document.getElementById('theme-toggle');
    if (!toggle || !links) return;

    function toggleInert(el, state) {
        if (!el) return;
        el.inert = state;
        if (state) {
            el.setAttribute('inert', '');
        } else {
            el.removeAttribute('inert');
        }
    }

    function getTrapTargets() {
        var targets = Array.prototype.slice.call(links.querySelectorAll('a'));
        if (themeBtn) targets.push(themeBtn);
        targets.push(toggle);
        return targets;
    }

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        links.classList.toggle('open', open);
        document.body.classList.toggle('nav-open', open);
        toggleInert(main, open);
        toggleInert(footer, open);
        toggleInert(logo, open);
        toggleInert(skipLink, open);
        if (open) {
            var first = links.querySelector('a');
            if (first) first.focus();
        }
    }

    toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        setOpen(!open);
    });

    links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
            setOpen(false);
        });
    });

    document.addEventListener('keydown', function (e) {
        if (toggle.getAttribute('aria-expanded') !== 'true') return;
        if (e.key === 'Escape') {
            setOpen(false);
            toggle.focus();
            return;
        }
        if (e.key === 'Tab') {
            var targets = getTrapTargets();
            if (!targets.length) return;
            var first = targets[0];
            var last = targets[targets.length - 1];
            var idx = targets.indexOf(document.activeElement);
            if (e.shiftKey) {
                if (idx === -1 || document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
            } else if (idx === -1 || document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    var desktopMq = window.matchMedia('(min-width: 769px)');
    var onBreakpoint = function (e) {
        if (e.matches && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
        }
    };
    if (desktopMq.addEventListener) {
        desktopMq.addEventListener('change', onBreakpoint);
    } else if (desktopMq.addListener) {
        desktopMq.addListener(onBreakpoint);
    }
})();

// Dark / light theme toggle
(function () {
    var btn  = document.getElementById('theme-toggle');
    var html = document.documentElement;
    if (!btn) return;

    function label(theme) {
        btn.setAttribute('aria-label',
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }

    // Set initial label (theme already applied by inline <head> script)
    label(html.getAttribute('data-theme'));

    btn.addEventListener('click', function () {
        var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        label(next);
    });
})();

// Scroll-spy for section navigation
(function () {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    var linkById = {};
    var sections = [];
    navLinks.forEach(function (a) {
        var id = a.getAttribute('href').slice(1);
        var el = document.getElementById(id);
        if (el) {
            linkById[id] = a;
            sections.push(el);
        }
    });

    if (!sections.length) return;

    function setActive(id) {
        navLinks.forEach(function (a) {
            var active = a === linkById[id];
            a.classList.toggle('is-active', active);
            if (active) {
                a.setAttribute('aria-current', 'location');
            } else {
                a.removeAttribute('aria-current');
            }
        });
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                setActive(entry.target.id);
            }
        });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });

    sections.forEach(function (sec) { observer.observe(sec); });

    var hero = document.querySelector('.hero');
    if (hero) {
        var heroObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActive(null);
                }
            });
        }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
        heroObserver.observe(hero);
    }

    window.addEventListener('scroll', function () {
        if (window.scrollY < 40) {
            setActive(null);
        }
    }, { passive: true });
})();

// Copy email to clipboard with subtle feedback
(function () {
    var buttons = document.querySelectorAll('[data-copy]');
    var live = document.getElementById('copy-status');
    if (!buttons.length) return;

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
    }

    buttons.forEach(function (btn) {
        var original = btn.textContent;
        var timer = null;

        btn.addEventListener('click', function () {
            var val = btn.getAttribute('data-copy');
            if (!val) return;

            var done = function () {
                btn.textContent = '[copied]';
                btn.classList.add('copied');
                if (live) live.textContent = 'Email copied to clipboard';
                clearTimeout(timer);
                timer = setTimeout(function () {
                    btn.textContent = original;
                    btn.classList.remove('copied');
                }, 1800);
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(val).then(done, function () {
                    fallbackCopy(val);
                    done();
                });
            } else {
                fallbackCopy(val);
                done();
            }
        });
    });
})();
