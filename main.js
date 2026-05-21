// =============================================
//  NovaBio Lab — main.js
// =============================================

// ── Navbar: scroll shadow + mobile toggle ──
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// ── Publications: Year filter + Search ──
const filterBtns = document.querySelectorAll('.filter-btn');
const pubSearch = document.getElementById('pubSearch');

if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });
}

if (pubSearch) {
  pubSearch.addEventListener('input', applyFilters);
}

function applyFilters() {
  const activeYear = document.querySelector('.filter-btn.active')?.dataset.year || 'all';
  const query = pubSearch?.value.toLowerCase().trim() || '';

  document.querySelectorAll('.pub-entry').forEach(entry => {
    const year = entry.dataset.year;
    const text = entry.textContent.toLowerCase();

    const yearMatch = activeYear === 'all' || year === activeYear;
    const searchMatch = query === '' || text.includes(query);

    entry.classList.toggle('hidden', !(yearMatch && searchMatch));
  });

  // Hide empty year groups
  document.querySelectorAll('.pub-year-group').forEach(group => {
    const visible = group.querySelectorAll('.pub-entry:not(.hidden)').length > 0;
    group.classList.toggle('hidden', !visible);
  });
}


// ── Smooth fade-in on scroll (Intersection Observer) ──
const fadeEls = document.querySelectorAll(
  '.area-card, .member-card, .pub-entry, .news-item, .pi-card, .alumni-row:not(.alumni-header)'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });

  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });
}
