// ===== Dark mode (lesson 2) =====
const themeButton = document.querySelector('#theme');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeButton.textContent = 'Light mode';
}

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeButton.textContent = isDark ? 'Light mode' : 'Dark mode';
});

const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

// ===== Projects =====
const projects = [
  {
    title: 'San Travel — Data Analyst',
    text: 'Working with travel data, creating reports, and finding useful insights for better decisions.',
    tag: 'work',
    image: 'project1.svg',
    link: '#contact',
  },
  {
    title: 'Reading & Republic Certificate',
    text: 'Love reading books and earned a Republic-level certificate for my achievements.',
    tag: 'hobby',
    image: 'project2.svg',
    link: '#about',
  },
  {
    title: 'Personal Portfolio Website',
    text: 'Built this responsive personal page using semantic HTML, CSS Grid, and dark mode.',
    tag: 'web',
    image: 'project3.svg',
    link: 'https://mohiraxon0107.github.io/',
  },
  {
    title: 'Group TRM-01:24 Study Notes',
    text: 'Organizing course assignments, data analytics notes, and web mastering practice tasks.',
    tag: 'study',
    image: 'project1.svg',
    link: '#projects',
  },
];

const list = document.querySelector('.cards');
const countText = document.querySelector('#count');
const searchInput = document.querySelector('#search');
const filterButtons = document.querySelectorAll('.filters button');

let activeTag = 'all';

function showProjects(items) {
  countText.textContent = `${items.length} of ${projects.length} projects`;

  if (items.length === 0) {
    list.innerHTML = '<p>No projects here yet.</p>';
    return;
  }

  list.innerHTML = items.map(p => `
    <article class="card">
      <div>
        <img src="${p.image}" alt="${p.title}">
        <h3>${p.title}</h3>
        <p>${p.text}</p>
      </div>
      <div class="card-footer">
        <span class="tag">${p.tag}</span>
        <a href="${p.link}">View</a>
      </div>
    </article>`).join('');
}

function updateProjects() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = projects.filter(p => {
    const matchesTag = activeTag === 'all' || p.tag === activeTag;
    const matchesSearch = p.title.toLowerCase().includes(query);
    return matchesTag && matchesSearch;
  });
  showProjects(filtered);
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    activeTag = button.dataset.tag;
    updateProjects();
  });
});

searchInput.addEventListener('input', updateProjects);

showProjects(projects);

// ===== Contact form =====
const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');
const messageInput = document.querySelector('#message');
const charCount = document.querySelector('#char-count');

messageInput.addEventListener('input', () => {
  charCount.textContent = `${messageInput.value.length} / 500`;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const text = form.message.value.trim();
  if (text.length < 10) {
    note.textContent = 'Please write at least 10 characters.';
    return;
  }

  note.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      note.textContent = 'Thanks! I will reply soon.';
      form.reset();
      charCount.textContent = '0 / 500';
    } else {
      note.textContent = 'Something went wrong. Try again.';
    }
  } catch {
    note.textContent = 'Network error. Please try again.';
  }
});

// ===== Back to top =====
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
