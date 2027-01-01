(function () {
  const root = document.body;
  const key = root.dataset.project;
  const data = window.PortfolioData;
  const project = data && data.projects[key];
  if (!project) return;

  const prefix = '../../';
  const gallery = document.getElementById('gallery');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeLightbox = document.getElementById('lightboxClose');
  let lastFocus = null;

  const imageClass = (layout) => ['full', 'wide', 'large', 'portrait'].includes(layout) ? layout : '';

  document.getElementById('kicker').textContent = project.kicker;
  document.getElementById('title').textContent = project.title;
  document.getElementById('intro').textContent = project.intro;
  document.getElementById('meta').innerHTML = project.meta.map((entry) => `<span>${entry}</span>`).join('');
  document.getElementById('story').innerHTML = project.sections.map((section) =>
    `<article class="story-card"><h2>${section.title}</h2><p>${section.copy}</p></article>`
  ).join('');

  gallery.innerHTML = project.images.map((image, index) =>
    `<figure class="figure ${imageClass(image.layout)}">
      <button type="button" data-src="${prefix + image.src}" aria-label="Expand image: ${image.alt}">
        <img src="${prefix + image.src}" alt="${image.alt}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
      </button>
      ${image.caption ? `<figcaption><strong>${image.alt}</strong>${image.caption}</figcaption>` : ''}
    </figure>`
  ).join('');

  if (project.url) {
    const link = document.createElement('a');
    link.href = project.url;
    link.className = 'project-action';
    link.textContent = 'Visit ' + project.title + ' ↗';
    gallery.querySelector('figcaption').append(link);
  }

  if (project.demo) {
    const sample = document.createElement('section');
    sample.className = 'sample';
    sample.setAttribute('aria-label', 'Interactive example');
    sample.innerHTML = '<h2>Try the workflow</h2><p class="eyebrow">Interactive example · Sample data</p><p role="status"></p><div></div>';
    gallery.prepend(sample);
    const status = sample.querySelector('[role="status"]');
    const actions = sample.querySelector('div');
    function action(label, handler) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.className = 'project-action';
      button.onclick = handler;
      actions.append(button);
      return button;
    }
    if (key === 'scoreflow') {
      const points = [];
      const update = () => {
        const home = points.filter(team => team === 'Foxes').length;
        status.textContent = 'Family view · Set 3 · Foxes ' + (21 + home) + ' : ' + (19 + points.length - home) + ' Eagles' + (points.length === 4 ? ' · End of sample' : '');
        undo.disabled = !points.length;
        for (const button of teams) button.disabled = points.length >= 4;
      };
      const teams = ['Foxes', 'Eagles'].map(team => action(team + ' +1', () => {
        points.push(team);
        update();
      }));
      const undo = action('Undo', () => { points.pop(); update(); });
      action('Reset', () => { points.length = 0; update(); });
      update();
    } else {
      const steps = key === 'playflow' ? [
        ['Two siblings arrive. One waiver is already on file.', 'Check waivers'],
        ['Alex · Waiver on file. Sam · Waiver needed.', 'Simulate parent signing'],
        ['Both waivers are on file. Two prepaid admissions available.', 'Check in both'],
        ['Alex and Sam are checked in. Balance due: $0.', 'Start over']
      ] : [
        ['Gift carton · Proof 01 is ready for the customer.', 'Share proof'],
        ['Customer review · The panel size needs a correction.', 'Request revision'],
        ['Revision requested · The designer adjusts the panel.', 'Share proof 02'],
        ['Gift carton · Proof 02 is ready for review.', 'Approve proof 02'],
        ['Proof 02 approved for production. Proof 01 stays in the job history.', 'Start over']
      ];
      let step = 0;
      const advance = action('', () => { step = (step + 1) % steps.length; update(); });
      function update() {
        [status.textContent, advance.textContent] = steps[step];
      }
      update();
    }
  }

  const order = Object.keys(data.projectRoutes);
  const routes = Object.fromEntries(order.map(id => [id, prefix + data.projectRoutes[id]]));
  const currentIndex = order.indexOf(key);
  const previous = order[(currentIndex - 1 + order.length) % order.length];
  const next = order[(currentIndex + 1) % order.length];

  document.getElementById('prev').href = routes[previous];
  document.getElementById('prevName').textContent = data.projects[previous].title;
  document.getElementById('next').href = routes[next];
  document.getElementById('nextName').textContent = data.projects[next].title;

  function focusableElements() {
    return [...lightbox.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.offsetParent !== null);
  }

  function hideLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lastFocus?.focus();
  }

  gallery.addEventListener('click', (event) => {
    const button = event.target.closest('[data-src]');
    if (!button) return;
    lastFocus = button;
    lightboxImg.src = button.dataset.src;
    lightboxImg.alt = button.querySelector('img').alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    closeLightbox.focus();
  });

  closeLightbox.addEventListener('click', hideLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) hideLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') {
      hideLightbox();
      return;
    }
    if (event.key !== 'Tab') return;

    const elements = focusableElements();
    if (!elements.length) return;
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
