const button = document.querySelector('#theme');

// 1. on load: restore the saved choice
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  button.textContent = 'Light mode';
}

// 2. on click: switch and save
button.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  button.textContent = isDark ? 'Light mode' : 'Dark mode';
});

// 3. the year in the footer, always current
const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

// 4. "Back to top" button
const backToTop = document.querySelector('#back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
