const { PROFILE, PROJECTS, SKILL_CATEGORIES } = window.PORTFOLIO_DATA;
const bootstrap = window.bootstrap;

document.addEventListener('DOMContentLoaded', () => {
  window.initHeroShader('heroShaderCanvas');
  initPortraitFallbacks();
  initNavigation();
  renderSkillsGrid();
  initProjectsSection();
  initModals();
  initContactForm();
  initCopyEmailButtons();
});

function initPortraitFallbacks() {
  const portraitIds = ['heroPortraitImg', 'aboutPortraitImg'];
  portraitIds.forEach((id) => {
    const img = document.getElementById(id);
    if (!img) return;
    img.addEventListener('error', () => {
      if (img.getAttribute('src') !== PROFILE.portraitFallback) {
        img.setAttribute('src', PROFILE.portraitFallback);
      }
    });
  });
}

function initNavigation() {
  const navCollapseEl = document.getElementById('navbarContent');
  const navLinks = Array.from(document.querySelectorAll('.nav-item-link'));
  const sectionIds = ['about', 'skills', 'experience', 'projects', 'contact'];

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapseEl && navCollapseEl.classList.contains('show')) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              const target = link.getAttribute('href');
              link.classList.toggle('active', target === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
}

function renderSkillsGrid() {
  const gridEl = document.getElementById('skillsGrid');
  const nameEl = document.getElementById('selectedSkillName');
  const noteEl = document.getElementById('selectedSkillNote');
  if (!gridEl) return;

  let activeSkillName = 'Tornado';

  function updateReadout(item) {
    activeSkillName = item.name;
    if (nameEl) nameEl.textContent = item.name;
    if (noteEl) noteEl.textContent = item.note;

    const allBtns = gridEl.querySelectorAll('.skill-chip');
    allBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.skill === activeSkillName);
    });
  }

  gridEl.innerHTML = '';

  SKILL_CATEGORIES.forEach((category) => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-4';

    const card = document.createElement('div');
    card.className = `glass-card glass-card-interactive p-4 rounded-4 h-100 d-flex flex-column ${
      category.highlightBorder ? 'border-edu-secondary' : ''
    }`;

    const header = document.createElement('div');
    header.className = 'd-flex align-items-center gap-2 mb-4';
    header.innerHTML = `
      <i class="bi ${category.iconClass} fs-4 text-secondary-accent" aria-hidden="true"></i>
      <h3 class="font-display fs-5 fw-semibold mb-0 text-on-surface">${category.title}</h3>
    `;

    const chipWrap = document.createElement('div');
    chipWrap.className = 'd-flex flex-wrap gap-2';

    category.items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.skill = item.name;

      const toneClass =
        item.tone === 'secondary'
          ? 'text-secondary-accent fw-semibold'
          : item.tone === 'primary'
            ? 'text-primary-accent'
            : 'text-on-surface-variant';

      btn.className = `skill-chip font-mono ${toneClass} ${
        item.name === activeSkillName ? 'active' : ''
      }`;
      btn.textContent = item.name;
      btn.addEventListener('click', () => updateReadout(item));
      chipWrap.appendChild(btn);
    });

    card.appendChild(header);
    card.appendChild(chipWrap);
    col.appendChild(card);
    gridEl.appendChild(col);
  });
}

function initProjectsSection() {
  const gridEl = document.getElementById('projectsGrid');
  const filterTabs = Array.from(document.querySelectorAll('#projectFilterTabs .filter-tab'));
  const modalEl = document.getElementById('projectModal');
  if (!gridEl || !modalEl) return;

  const projectModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  let currentFilter = 'All';

  function openProjectModal(project) {
    const imgEl = document.getElementById('projectModalImg');
    const metaEl = document.getElementById('projectModalMeta');
    const titleEl = document.getElementById('projectModalTitle');
    const summaryEl = document.getElementById('projectModalSummary');
    const archEl = document.getElementById('projectModalArchitecture');
    const highlightsEl = document.getElementById('projectModalHighlights');
    const stackEl = document.getElementById('projectModalStack');
    const repoEl = document.getElementById('projectModalRepo');

    if (imgEl) {
      imgEl.setAttribute('src', project.image);
      imgEl.setAttribute('alt', project.imageAlt);
    }
    if (metaEl) metaEl.textContent = `${project.category} · ${project.year}`;
    if (titleEl) titleEl.textContent = project.title;
    if (summaryEl) summaryEl.textContent = project.summary;
    if (archEl) archEl.textContent = project.architecture;
    if (stackEl) stackEl.textContent = project.stack.join(' · ');
    if (repoEl) repoEl.setAttribute('href', project.repoUrl);

    if (highlightsEl) {
      highlightsEl.innerHTML = '';
      project.highlights.forEach((h) => {
        const li = document.createElement('li');
        li.textContent = h;
        highlightsEl.appendChild(li);
      });
    }

    projectModal.show();
  }

  function renderCards() {
    const items =
      currentFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    gridEl.innerHTML = '';

    items.forEach((project) => {
      const col = document.createElement('div');
      col.className = 'col-12 col-md-6';

      const card = document.createElement('article');
      card.className =
        'glass-card glass-card-interactive project-card rounded-4 overflow-hidden d-flex flex-column h-100';

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <img
            src="${project.image}"
            alt="${project.imageAlt}"
            referrerpolicy="no-referrer"
            class="project-thumb-img"
          />
          <div class="project-thumb-scrim" aria-hidden="true"></div>
          <div class="position-absolute bottom-0 start-0 end-0 p-3 d-flex align-items-center justify-content-between">
            <span class="font-mono small text-on-surface-variant">
              ${project.category} &middot; <span class="tabular-nums">${project.year}</span>
            </span>
            <span class="project-thumb-badge">
              <i class="bi ${project.iconClass}" aria-hidden="true"></i>
            </span>
          </div>
        </div>
        <div class="p-4 d-flex flex-column flex-grow-1">
          <h3 class="font-display fs-4 fw-semibold text-on-surface mb-2">${project.title}</h3>
          <p class="small text-secondary-muted mb-4 flex-grow-1" style="line-height: 1.6;">
            ${project.summary}
          </p>
          <div class="d-flex justify-content-between align-items-center pt-3 border-top border-subtle-line gap-3">
            <span class="font-mono small text-secondary-accent">${project.stack.join(' · ')}</span>
            <button type="button" class="btn btn-link p-0 font-mono small text-primary-accent text-decoration-none d-inline-flex align-items-center gap-1 text-nowrap">
              <span>Details</span>
              <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openProjectModal(project));
      col.appendChild(card);
      gridEl.appendChild(col);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentFilter = tab.dataset.filter || 'All';
      filterTabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
      renderCards();
    });
  });

  renderCards();
}

function initModals() {
  const resumeModalEl = document.getElementById('resumeModal');
  if (!resumeModalEl) return;

  const resumeModal = bootstrap.Modal.getOrCreateInstance(resumeModalEl);

  const openButtons = ['navResumeBtn', 'footerResumeBtn'];
  openButtons.forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => resumeModal.show());
    }
  });

  const printBtn = document.getElementById('printResumeBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  const downloadBtn = document.getElementById('downloadResumeBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const lines = [
        `${PROFILE.fullName} — ${PROFILE.role}`,
        `Email: ${PROFILE.email} | Location: ${PROFILE.location}`,
        '',
        'SUMMARY',
        'Detail-oriented Software Engineer with 2 years of experience building scalable asynchronous backend systems with Python (FastAPI, Tornado), MongoDB, Redis, and JavaScript.',
        '',
        'EXPERIENCE',
        'Software Engineer — QuickMetrix Social Listening Software (Oct 2022 - Present)',
        '  • Spearheaded backend migration from Python 2 to Python 3, achieving a 30% boost in overall performance.',
        '  • Architected AI-driven backend services using FastAPI and Tornado frameworks.',
        '  • Optimized complex MongoDB aggregation pipelines and implemented Redis caching.',
        '',
        'TECHNICAL SKILLS',
        ...SKILL_CATEGORIES.map(
          (c) => `${c.title}: ${c.items.map((i) => i.name).join(', ')}`
        ),
        '',
        'FEATURED PROJECTS',
        ...PROJECTS.map((p) => `• ${p.title} (${p.stack.join(', ')}) — ${p.summary}`),
        '',
        'EDUCATION',
        '• AJIET Mangaluru — Bachelor of Engineering (Graduated)',
        '• Vidyadayinee PU College, Surathkal — Pre-University Course (PUC)',
        '• KREC English Medium High School — SSLC',
      ];

      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Swasthik_Achar_Resume.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const errorBox = document.getElementById('contactFormError');
  const successBox = document.getElementById('contactSuccessState');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const messageInput = document.getElementById('contactMessage');

  if (!form || !errorBox || !successBox) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !message) {
      errorBox.textContent = 'Please complete your name, email address, and message.';
      errorBox.classList.remove('d-none');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = 'Please enter a valid email address.';
      errorBox.classList.remove('d-none');
      return;
    }

    errorBox.classList.add('d-none');
    form.classList.add('d-none');
    successBox.classList.remove('d-none');
    form.reset();
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      successBox.classList.add('d-none');
      form.classList.remove('d-none');
    });
  }
}

function initCopyEmailButtons() {
  const toastEl = document.getElementById('copyEmailToast');
  const toast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 }) : null;

  const copyButtons = ['heroCopyEmailBtn', 'contactCopyEmailBtn'];
  copyButtons.forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
      } catch {
        // Ignore clipboard denial in restricted frames
      }
      if (toast) toast.show();
    });
  });
}
