(() => {
  'use strict';

  /* ==================================
     THEME SWITCHER
  ================================== */

  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-toggle-icon');
  const themeLabel = themeToggle?.querySelector('.theme-toggle-label');

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';

    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
      themeToggle.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    }

    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀' : '☾';
    }

    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
  };

  let savedTheme = 'light';

  try {
    const storedTheme = localStorage.getItem('utvik-portfolio-theme');

    if (storedTheme === 'dark' || storedTheme === 'light') {
      savedTheme = storedTheme;
    }
  } catch (error) {
    // Continue with light theme if browser storage is unavailable.
  }

  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme =
        document.documentElement.dataset.theme || 'light';

      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      applyTheme(nextTheme);

      try {
        localStorage.setItem('utvik-portfolio-theme', nextTheme);
      } catch (error) {
        // Theme still works for the current page session.
      }
    });
  }


  /* ==================================
     MOBILE NAVIGATION
  ================================== */

  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');

  const closeMenu = () => {
    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen =
        menuToggle.getAttribute('aria-expanded') === 'true';

      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Open navigation' : 'Close navigation'
      );

      mainNav.classList.toggle('open', !isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }


  /* ==================================
     SCROLL REVEAL ANIMATIONS
  ================================== */

  const revealTargets = document.querySelectorAll(
    '.section-heading, .about-lead-card, .about-copy, .skills-layout, .experience-card, .project-card, .education-item'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -25px 0px'
      }
    );

    revealTargets.forEach((target) => {
      target.classList.add('reveal');
      revealObserver.observe(target);
    });
  }


  /* ==================================
     SCROLL PROGRESS
  ================================== */

  const progressBar = document.getElementById('scrollProgress');

  const updateProgress = () => {
    if (!progressBar) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width =
      `${Math.min(100, Math.max(0, percent))}%`;
  };

  window.addEventListener('scroll', updateProgress, {
    passive: true
  });

  window.addEventListener('resize', updateProgress);

  updateProgress();


  /* ==================================
     COPYRIGHT YEAR
  ================================== */

  const year = document.getElementById('year');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }


  /* ==================================
     EMAIL COPY FUNCTION
  ================================== */

  const toast = document.querySelector('.toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 1900);
  };

  const copyButton = document.querySelector('.copy-email');

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email =
        copyButton.dataset.email || 'ubkumbhani1@gmail.com';

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showToast('EMAIL COPIED');
          return;
        }

        const field = document.createElement('textarea');

        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';

        document.body.appendChild(field);
        field.select();

        const copied = document.execCommand('copy');

        field.remove();

        if (copied) {
          showToast('EMAIL COPIED');
        } else {
          window.location.href = `mailto:${email}`;
        }

      } catch (error) {
        window.location.href = `mailto:${email}`;
      }
    });
  }


  /* ==================================
     ACTIVE NAVIGATION LINK
  ================================== */

  const navLinks = Array.from(
    document.querySelectorAll('.nav-link')
  );

  const sections = navLinks
    .map((link) =>
      document.querySelector(link.getAttribute('href'))
    )
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const active =
              link.getAttribute('href') === `#${entry.target.id}`;

            link.classList.toggle('active', active);
          });
        });
      },
      {
        rootMargin: '-25% 0px -65% 0px'
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

})();