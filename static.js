
const header = document.querySelector('.glass-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) entry.target.classList.add('is-revealed');
}, { threshold: 0.12, rootMargin: '0px 0px -6%' });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
