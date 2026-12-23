'use strict';
(function () {
  const input = document.getElementById('guide-search');
  if (!input) return;
  const sections = [...document.querySelectorAll('main.guide section, main.guide .toc, main.guide h1, main.guide > p')];
  const tocLinks = [...document.querySelectorAll('.toc a')];

  function apply() {
    const q = input.value.trim().toLowerCase();
    document.querySelectorAll('main.guide section').forEach(section => {
      const hit = !q || section.textContent.toLowerCase().includes(q);
      section.classList.toggle('hidden-by-search', !hit);
    });
    tocLinks.forEach(link => {
      const id = (link.getAttribute('href') || '').slice(1);
      const section = document.getElementById(id);
      const hit = !q || (section && section.textContent.toLowerCase().includes(q)) || link.textContent.toLowerCase().includes(q);
      link.classList.toggle('hidden-by-search', !hit);
    });
  }

  input.addEventListener('input', apply);
})();
