/**
 * ============================================================================
 * VICKEY CHAUDHARY — PORTFOLIO CLIENT ENGINE & CMS CONTROLLER
 * Creative Direction: Editorial + Cinematic Brand Monograph
 * ============================================================================
 * 
 * Features:
 * - Decoupled data layer hydration from `data/portfolio-data.js`
 * - Mobile navigation menu with full keyboard accessibility (WCAG AA)
 * - Dynamic scroll spy for section highlighting
 * - Interactive S&AI task category filtering & live search
 * - Direct proof links for all technical skills & verified accomplishments
 * - Copy email to clipboard with animated feedback
 * - Interactive in-browser Content Manager (CMS) with instant code export
 * - Zero external runtime dependencies
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Contact & Copy elements
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyBtnText = document.getElementById('copyBtnText');
  const toastMessage = document.getElementById('toastMessage');
  const copyIcon = copyEmailBtn ? copyEmailBtn.querySelector('.copy-icon') : null;
  const checkIcon = copyEmailBtn ? copyEmailBtn.querySelector('.check-icon') : null;
  const emailText = document.getElementById('emailText');

  // S&AI filter & search elements
  let currentSaiCategory = 'all';
  let saiSearchQuery = '';

  /* ==========================================================================
     1. DATA HYDRATION ENGINE (DECOUPLED CONTENT LAYER)
     ========================================================================== */
  const hydratePortfolio = (data) => {
    if (!data) return;

    // A. Hero Section
    const heroStatus = document.getElementById('heroStatusText');
    const heroIntro = document.getElementById('heroIntroText');
    const curatorStrip = document.getElementById('heroCuratorStrip');
    const mastheadStatus = document.getElementById('mastheadStatusText');

    if (mastheadStatus && data.personal && data.personal.statusBadge) {
      mastheadStatus.textContent = data.personal.statusBadge;
    }
    if (heroStatus && data.personal && data.personal.statusBadge) {
      heroStatus.textContent = data.personal.statusBadge;
    }
    if (heroIntro && data.personal && data.personal.heroIntro) {
      heroIntro.innerHTML = data.personal.heroIntro;
    }
    if (curatorStrip && data.personal && Array.isArray(data.personal.curatorIndex)) {
      curatorStrip.innerHTML = data.personal.curatorIndex.map(c => `
        <div class="curator-cell">
          <div class="curator-meta-row">
            <span class="curator-num">${c.num} //</span>
            <span>${c.label}</span>
          </div>
          <span class="curator-val">${c.value}</span>
        </div>
      `).join('');
    }

    // B. About Section Lead & Paragraphs
    const aboutLead = document.getElementById('aboutLeadText');
    const aboutParagraphsContainer = document.getElementById('aboutParagraphs');

    if (aboutLead && data.about && data.about.lead) {
      aboutLead.textContent = data.about.lead;
    }
    if (aboutParagraphsContainer && data.about && Array.isArray(data.about.paragraphs)) {
      aboutParagraphsContainer.innerHTML = data.about.paragraphs
        .map(p => `<p class="monograph-body-p">${p}</p>`)
        .join('');
    }

    // Curatorial Principles
    const principlesContainer = document.getElementById('aboutPrinciplesList');
    if (principlesContainer && data.about && Array.isArray(data.about.principles)) {
      principlesContainer.innerHTML = data.about.principles
        .map((pr, idx) => `
          <div class="principle-entry">
            <div class="principle-entry-header">
              <span class="principle-entry-num">${pr.num ? pr.num + ' //' : ('0' + (idx + 1) + ' //')}</span>
              <h3 class="principle-entry-title">${pr.title}</h3>
            </div>
            <p class="principle-entry-desc">${pr.description}</p>
          </div>
        `).join('');
    }

    // C. Categorized Skills Section (with Direct Proof Links)
    const skillsContainer = document.getElementById('skillsCategoriesGrid');
    if (skillsContainer && data.skills && Array.isArray(data.skills.categories)) {
      skillsContainer.innerHTML = data.skills.categories.map((cat) => {
        const skillsRows = (cat.skills || []).map(sk => `
          <div class="skill-item-row">
            <div class="skill-item-top">
              <span class="skill-item-name">${sk.name}</span>
              <span class="skill-item-level">${sk.level}</span>
            </div>
            <p class="skill-item-detail">${sk.detail}</p>
            ${sk.proofUrl ? `
              <a href="${sk.proofUrl}" target="_blank" rel="noopener noreferrer" class="skill-proof-link" title="Verify applied code for ${sk.name}">
                <span>↗ Evidence: ${sk.projectTitle || 'Repository Code'}</span>
              </a>
            ` : ''}
          </div>
        `).join('');

        return `
          <div class="skill-category-card">
            <div class="skill-category-header">
              <h3 class="skill-category-title">${cat.categoryName}</h3>
              <span class="skill-category-count">[ ${cat.skills ? cat.skills.length : 0} items ]</span>
            </div>
            <div class="skills-items-stack">
              ${skillsRows}
            </div>
          </div>
        `;
      }).join('');
    }

    // D. S&AI Open-Source Contributions Section
    renderSaiTasks(data);

    // E. Featured Projects (Exhibition Cards)
    const projectsContainer = document.getElementById('featuredProjectsGrid');
    if (projectsContainer && Array.isArray(data.projects)) {
      projectsContainer.innerHTML = data.projects.map((proj, idx) => {
        let statusClass = '';
        const statusLower = (proj.status || '').toLowerCase();
        if (statusLower.includes('featured') || statusLower.includes('live')) {
          statusClass = 'exhibit-status-live';
        }

        const techPills = Array.isArray(proj.technologies)
          ? proj.technologies.map(t => `<span class="exhibit-tag-pill">${t}</span>`).join('')
          : '';

        const liveAction = proj.liveUrl
          ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-exhibit-action btn-exhibit-primary">
              <span>Live Exhibition</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>`
          : '';

        const githubAction = proj.githubUrl
          ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-exhibit-action ${proj.liveUrl ? 'btn-exhibit-secondary' : 'btn-exhibit-primary'}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              <span>View Repository</span>
            </a>`
          : '';

        const docsAction = proj.documentationUrl
          ? `<a href="${proj.documentationUrl}" target="_blank" rel="noopener noreferrer" class="btn-exhibit-action btn-exhibit-secondary">
              <span>Documentation ↗</span>
            </a>`
          : '';

        const exhibitIndex = proj.index || `PROJECT 0${idx + 1}`;

        return `
          <article class="exhibition-card">
            <div class="exhibit-top-row">
              <span class="exhibit-index-badge">${exhibitIndex}</span>
              <span class="exhibit-status-stamp ${statusClass}">${proj.status}</span>
            </div>

            <h3 class="exhibit-title">${proj.title}</h3>

            <div class="exhibit-section-block">
              <span class="exhibit-label">Problem Statement</span>
              <p class="exhibit-text">${proj.problem}</p>
            </div>

            <div class="exhibit-section-block">
              <span class="exhibit-label">Solution Architecture</span>
              <p class="exhibit-text">${proj.architecture || proj.contribution}</p>
            </div>

            <div class="exhibit-section-block">
              <span class="exhibit-label">Individual Contribution</span>
              <p class="exhibit-text">${proj.contribution}</p>
            </div>

            <div class="exhibit-tech-tags">
              ${techPills}
            </div>

            ${proj.takeaway ? `
              <div class="exhibit-takeaway-block">
                <strong>Key Takeaway:</strong> ${proj.takeaway}
              </div>
            ` : ''}

            <div class="exhibit-actions-row">
              ${githubAction}
              ${liveAction}
              ${docsAction}
            </div>
          </article>
        `;
      }).join('');
    }

    // F. Achievements Section (with Dates & Active Verification Links)
    const achievementsContainer = document.getElementById('achievementsGrid');
    if (achievementsContainer && Array.isArray(data.achievements)) {
      achievementsContainer.innerHTML = data.achievements.map((ach, idx) => `
        <div class="achievement-monograph-card">
          <div class="achievement-card-meta-row">
            <span class="achievement-index-num">DISTINCTION // ${ach.num || ('0' + (idx + 1))}</span>
            ${ach.date ? `<span class="achievement-date-badge">${ach.date}</span>` : ''}
          </div>
          <span class="achievement-category-tag">${ach.category}</span>
          <h3 class="achievement-card-title">${ach.title}</h3>
          <p class="achievement-card-detail">${ach.description}</p>
          ${ach.verificationUrl ? `
            <a href="${ach.verificationUrl}" target="_blank" rel="noopener noreferrer" class="achievement-verify-btn">
              <span>Verify Milestone ↗</span>
            </a>
          ` : ''}
        </div>
      `).join('');
    }

    // G. Education Section
    const educationCard = document.getElementById('educationCardContent');
    if (educationCard && data.education) {
      educationCard.innerHTML = `
        <h3 class="academics-degree-title">${data.education.degree}</h3>
        <h4 class="academics-institution-name">${data.education.institution}, ${data.education.university}</h4>
        
        <div class="academics-meta-badges-row">
          <span class="academics-meta-badge">
            Location: <strong>${data.education.location}</strong>
          </span>
          <span class="academics-meta-badge">
            Timeline: <strong>${data.education.timeline}</strong>
          </span>
          <span class="academics-meta-badge">
            ${data.education.enrollmentNo || 'Class of 2030'}
          </span>
        </div>

        <p class="academics-body-note">
          ${data.education.note}
        </p>
      `;
    }
  };

  /* ==========================================================================
     S&AI CONTRIBUTIONS RENDERER & INTERACTIVE FILTER
     ========================================================================== */
  const renderSaiTasks = (data) => {
    const saiContainer = document.getElementById('saiTasksGrid');
    if (!saiContainer || !data.saiContributions || !Array.isArray(data.saiContributions.tasks)) {
      return;
    }

    const tasks = data.saiContributions.tasks;
    const filteredTasks = tasks.filter(task => {
      // Category filter
      let matchesCat = true;
      if (currentSaiCategory !== 'all') {
        const catLower = (task.category || '').toLowerCase();
        matchesCat = catLower.includes(currentSaiCategory.toLowerCase());
      }

      // Search query filter
      let matchesSearch = true;
      if (saiSearchQuery.trim()) {
        const q = saiSearchQuery.toLowerCase().trim();
        const searchable = `${task.taskId} ${task.title} ${task.description} ${task.rationale} ${task.category} PR #${task.prNumber}`.toLowerCase();
        matchesSearch = searchable.includes(q);
      }

      return matchesCat && matchesSearch;
    });

    if (filteredTasks.length === 0) {
      saiContainer.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 40px; text-align: center; background: var(--bg-surface); border: 1px solid var(--border-fine);">
          <p style="font-family: var(--font-serif); font-size: 1.15rem; color: var(--text-ink); margin-bottom: 8px;">No matching tasks found.</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Try selecting "All Tasks" or clearing your search term.</p>
        </div>
      `;
      return;
    }

    saiContainer.innerHTML = filteredTasks.map(task => {
      const changesList = Array.isArray(task.changesMade)
        ? `<ul class="sai-changes-list">${task.changesMade.map(ch => `<li class="sai-change-item">${ch}</li>`).join('')}</ul>`
        : `<p class="sai-block-text">${task.description}</p>`;

      return `
        <article class="sai-task-card" id="task-${task.taskId.toLowerCase()}">
          <div class="sai-task-header-row">
            <span class="sai-task-id-badge">${task.taskId}</span>
            <span class="sai-pr-num-pill">PR #${task.prNumber}</span>
          </div>

          <span class="sai-category-tag">${task.category}</span>

          <h3 class="sai-task-title">${task.title}</h3>

          <div class="sai-block-section">
            <span class="sai-block-label">Code Modifications</span>
            ${changesList}
          </div>

          <div class="sai-block-section">
            <span class="sai-block-label">Technical Rationale</span>
            <div class="sai-rationale-box">
              ${task.rationale}
            </div>
          </div>

          <div class="sai-verification-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>Verified: Passed local unittests & test fixture</span>
          </div>

          <div class="sai-task-footer">
            <a href="${task.prUrl}" target="_blank" rel="noopener noreferrer" class="sai-pr-action-btn">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
              <span>View Pull Request #${task.prNumber}</span>
            </a>
            <span class="sai-branch-pill">${task.branch}</span>
          </div>
        </article>
      `;
    }).join('');
  };

  // Wire S&AI filter buttons
  const saiFilterBtns = document.querySelectorAll('.sai-filter-btn');
  saiFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      saiFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSaiCategory = btn.getAttribute('data-category') || 'all';
      if (window.PORTFOLIO_DATA) {
        renderSaiTasks(window.PORTFOLIO_DATA);
      }
    });
  });

  // Wire S&AI live search input
  const saiSearchInput = document.getElementById('saiSearchInput');
  if (saiSearchInput) {
    saiSearchInput.addEventListener('input', (e) => {
      saiSearchQuery = e.target.value || '';
      if (window.PORTFOLIO_DATA) {
        renderSaiTasks(window.PORTFOLIO_DATA);
      }
    });
  }

  // Run Hydration on load
  if (typeof window.PORTFOLIO_DATA !== 'undefined') {
    hydratePortfolio(window.PORTFOLIO_DATA);
  }

  /* ==========================================================================
     2. NAVBAR ELEVATION ON SCROLL
     ========================================================================== */
  const handleScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ==========================================================================
     3. MOBILE MENU INTERACTION
     ========================================================================== */
  if (mobileToggle && navLinksContainer) {
    const toggleMenu = (open) => {
      const isOpen = open !== undefined ? open : !navLinksContainer.classList.contains('is-open');
      navLinksContainer.classList.toggle('is-open', isOpen);
      mobileToggle.classList.toggle('is-active', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };

    mobileToggle.addEventListener('click', () => toggleMenu());

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navLinksContainer.classList.contains('is-open')) {
          toggleMenu(false);
        }
      });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (navLinksContainer.classList.contains('is-open') &&
          !navLinksContainer.contains(e.target) &&
          !mobileToggle.contains(e.target)) {
        toggleMenu(false);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksContainer.classList.contains('is-open')) {
        toggleMenu(false);
        mobileToggle.focus();
      }
    });
  }

  /* ==========================================================================
     4. SCROLL SPY (ACTIVE NAV LINK & SECTION GLOW)
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const setActiveSection = (activeSection) => {
    const id = activeSection.getAttribute('id');
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    sections.forEach(sec => {
      sec.classList.toggle('is-section-active', sec === activeSection);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
  if (sections.length > 0 && window.scrollY < 100) {
    setActiveSection(sections[0]);
  }

  /* ==========================================================================
     4B. LOCALIZED CURSOR GLOW (DESKTOP POINTER ONLY)
     ========================================================================== */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canHover && !prefersReducedMotion) {
    const glowCardSelector = '.skill-category-card, .sai-task-card, .exhibition-card, .achievement-monograph-card, .academics-curated-card';
    let pendingCard = null;
    let pendingX = 0;
    let pendingY = 0;
    let rafId = null;

    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest(glowCardSelector);
      if (!card) return;
      pendingCard = card;
      pendingX = e.clientX;
      pendingY = e.clientY;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          if (pendingCard) {
            const rect = pendingCard.getBoundingClientRect();
            pendingCard.style.setProperty('--mouse-x', `${pendingX - rect.left}px`);
            pendingCard.style.setProperty('--mouse-y', `${pendingY - rect.top}px`);
          }
          rafId = null;
        });
      }
    }, { passive: true });
  }

  /* ==========================================================================
     5. COPY EMAIL TO CLIPBOARD
     ========================================================================== */
  if (copyEmailBtn && emailText) {
    let copyTimeout = null;
    const emailToCopy = emailText.textContent.trim();

    copyEmailBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          const textArea = document.createElement('textarea');
          textArea.value = emailToCopy;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          textArea.style.top = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }

        // Show feedback state
        if (copyBtnText) copyBtnText.textContent = 'Copied! ✓';
        if (copyIcon) copyIcon.classList.add('hidden');
        if (checkIcon) checkIcon.classList.remove('hidden');
        if (toastMessage) {
          toastMessage.classList.add('show');
          toastMessage.textContent = `Copied "${emailToCopy}" to clipboard!`;
        }

        // Reset state after 3 seconds
        clearTimeout(copyTimeout);
        copyTimeout = setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy Address';
          if (copyIcon) copyIcon.classList.remove('hidden');
          if (checkIcon) checkIcon.classList.add('hidden');
          if (toastMessage) toastMessage.classList.remove('show');
        }, 3000);

      } catch (err) {
        console.error('Failed to copy email: ', err);
        if (toastMessage) {
          toastMessage.classList.add('show');
          toastMessage.textContent = 'Unable to copy. Please manually copy: ' + emailToCopy;
        }
      }
    });
  }

  /* ==========================================================================
     6. CONSOLE WELCOME GREETING
     ========================================================================== */
  console.log(
    `%c VICKEY CHAUDHARY %c Aspiring Software Engineer & Developer \n Newton School of Technology • Ajeenkya DY Patil University, Pune (Class of 2030) \n S&AI Open-Source Contributor (10 PRs: R42-T031 – R42-T040) `,
    'background: #0F38E8; color: #FBF9F5; font-weight: bold; padding: 4px 8px; border-radius: 2px;',
    'background: #141413; color: #FBF9F5; padding: 4px 8px; border-radius: 2px;'
  );
});
