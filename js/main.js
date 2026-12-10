// Clarity – small helpers (Bootstrap handles the navbar, dropdown, tabs and accordion)

// 1. Portfolio filter buttons
const filterButtons = document.querySelectorAll('#filters button');
const projects = document.querySelectorAll('#projects > div');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.toggle('btn-primary', b === btn);
      b.classList.toggle('btn-outline-primary', b !== btn);
    });
    projects.forEach((item) => {
      item.classList.toggle('d-none', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

// 2. Contact form: Bootstrap validation + success toast
const form = document.getElementById('contactForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  form.reset();
  form.classList.remove('was-validated');
  bootstrap.Toast.getOrCreateInstance(document.getElementById('sentToast')).show();
});

// 3. Highlight the nav link of the section being viewed
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.site-nav .navbar-nav > .nav-item > a.nav-link[href^="#"]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => observer.observe(s));

// 4. Close the mobile menu after choosing a link
document.querySelectorAll('#mainMenu a.nav-link:not(.dropdown-toggle), #mainMenu .dropdown-item').forEach((a) => {
  a.addEventListener('click', () => {
    const menu = bootstrap.Collapse.getInstance(document.getElementById('mainMenu'));
    if (menu) menu.hide();
  });
});
