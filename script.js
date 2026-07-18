const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const yearSpans = document.querySelectorAll('#year');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

yearSpans.forEach((span) => {
  span.textContent = new Date().getFullYear();
});
