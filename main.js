/* ── Tema ────────────────────────────────────────────────────── */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');

let currentTheme = localStorage.getItem('theme') || 'light';
applyTheme(currentTheme);

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  currentTheme = theme;
  localStorage.setItem('theme', theme);
  if (theme === 'dark') {
    iconSun.classList.add('hidden');
    iconMoon.classList.remove('hidden');
  } else {
    iconSun.classList.remove('hidden');
    iconMoon.classList.add('hidden');
  }
}

themeToggle.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* ── Tabla de contenidos (solo en páginas de artículo) ───────── */
const tocList = document.getElementById('tocList');
const articleBody = document.getElementById('articleBody');

if (tocList && articleBody) {
  const headings = articleBody.querySelectorAll('h2, h3');

  headings.forEach(h => {
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.className = `toc-link${h.tagName === 'H3' ? ' h3' : ''}`;
    a.textContent = h.textContent;
    const li = document.createElement('li');
    li.appendChild(a);
    tocList.appendChild(li);
  });

  const tocLinks = tocList.querySelectorAll('.toc-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tocLinks.forEach(l => l.classList.remove('active'));
        const link = tocList.querySelector(`a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  headings.forEach(h => observer.observe(h));
}

/* ── Barra de progreso (solo en páginas de artículo) ─────────── */
const progressFill = document.getElementById('progressFill');

if (progressFill) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    progressFill.style.width = docHeight > 0 ? `${Math.min((scrollTop / docHeight) * 100, 100)}%` : '0%';
  }, { passive: true });
}