const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = [...document.querySelectorAll('.nav-link')];
const backToTop = document.querySelector('.back-to-top');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const typedTitle = document.querySelector('#typed-title');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navMenu.classList.toggle('is-open', !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      navMenu.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      navMenu.classList.remove('is-open');
      menuToggle.focus();
    }
  });
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window && sections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

function updateScrollControls() {
  backToTop?.classList.toggle('visible', window.scrollY > 420);
}
window.addEventListener('scroll', updateScrollControls, { passive: true });
updateScrollControls();

if (typedTitle && !reducedMotion) {
  const titles = ['Aspiring Software Developer', 'Data Science Student', 'Python & Analytics Learner'];
  let titleIndex = 0;
  let characterIndex = titles[0].length;
  let deleting = true;

  function typeNext() {
    const currentTitle = titles[titleIndex];
    if (deleting) {
      characterIndex -= 1;
      typedTitle.textContent = currentTitle.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        window.setTimeout(typeNext, 350);
        return;
      }
      window.setTimeout(typeNext, 38);
      return;
    }

    const nextTitle = titles[titleIndex];
    characterIndex += 1;
    typedTitle.textContent = nextTitle.slice(0, characterIndex);
    if (characterIndex >= nextTitle.length) {
      deleting = true;
      window.setTimeout(typeNext, 1800);
      return;
    }
    window.setTimeout(typeNext, 65);
  }
  window.setTimeout(typeNext, 2200);
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.classList.remove('is-success');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  formStatus.textContent = 'Your message is filled out and valid, but has not been sent. Connect a form service to receive submissions.';
  formStatus.classList.add('is-success');
});

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
