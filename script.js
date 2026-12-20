/* ─────────────────────────────────────────────────────────────
   Ajai Prakash V — Interactive Architecture Portfolio (script.js)
───────────────────────────────────────────────────────────── */

'use strict';

/* ═══════════════════════════════
   1. THEME TOGGLE & SCROLL PROGRESS
════════════════════════════════ */
const themeToggle = document.getElementById('theme-toggle');
const rootEl = document.documentElement;
const progressEl = document.getElementById('scroll-progress');

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  const icon = themeToggle?.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
  try {
    localStorage.setItem('ajai-portfolio-theme', theme);
  } catch {
    // Ignore storage errors
  }
}

(function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('ajai-portfolio-theme');
  } catch {
    saved = null;
  }
  applyTheme(saved === 'light' ? 'light' : 'dark');
})();

themeToggle?.addEventListener('click', () => {
  const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});

const backToTopBtn = document.getElementById('back-to-top');

const syncScrollUI = () => {
  if (progressEl) {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    progressEl.style.width = `${pct}%`;
  }
  backToTopBtn?.classList.toggle('visible', window.scrollY > 120);
};

window.addEventListener('scroll', syncScrollUI, { passive: true });
syncScrollUI();

/* ═══════════════════════════════
   2. ARCHITECTURE TOPOLOGY INSPECTOR
════════════════════════════════ */
const NODE_DATA = {
  'mfe-react': {
    title: 'React Micro-Frontend Shell',
    badge: 'Enlivio / EMIS',
    desc: 'Modular single-spa applications and parcels with shared import maps and live LaunchDarkly feature flags so teams ship UI updates safely.',
    tags: ['React', 'single-spa', 'Module Federation', 'LaunchDarkly'],
  },
  'mfe-angular': {
    title: 'Angular Reactive UI Shell',
    badge: 'Storefronts & State',
    desc: 'Standalone components, Signals, and NgRx Store/Effects built for responsive e-commerce storefronts and book management apps with Jasmine/Karma tests.',
    tags: ['Angular', 'TypeScript', 'NgRx', 'Signals', 'Angular Material'],
  },
  cloud: {
    title: 'APIs & Containers',
    badge: 'AWS + Azure',
    desc: 'Containerized .NET and Python (FastAPI/Flask) services running across Docker, ECS Fargate, Kubernetes, and AWS Lambda with resilient messaging.',
    tags: ['.NET', 'Python', 'Docker & Kubernetes', 'ECS Fargate', 'AWS & Azure'],
  },
  data: {
    title: 'Databases & Redis Caching',
    badge: 'SQL + NoSQL',
    desc: 'High-throughput Redis caching paired with SQL Server, Aurora PostgreSQL (PostGIS), DynamoDB, and Cosmos DB using EF Core and Dapper.',
    tags: ['Redis', 'Aurora PostgreSQL', 'MS SQL', 'DynamoDB', 'EF Core & Dapper'],
  },
  genai: {
    title: 'Agentic AI & Hybrid RAG',
    badge: 'Optum AI Dojo',
    desc: 'Context-grounded clinical assistants using LangGraph multi-agent routing, BM25 + ChromaDB hybrid search, and automated DeepEval quality scoring.',
    tags: ['Agentic AI', 'Azure OpenAI', 'LangGraph', 'Hybrid RAG', 'DeepEval'],
  },
  qa: {
    title: 'CI/CD & Automated Quality Gates',
    badge: 'GitHub Actions + ADO',
    desc: 'Automated build, security scan, and deployment pipelines across GitHub Actions and Azure DevOps backed by xUnit, Reqnroll BDD, Playwright, and Pytest.',
    tags: ['GitHub Actions', 'Azure DevOps', 'Reqnroll BDD', 'Playwright', 'Pytest'],
  },
};

const topoNodes = document.querySelectorAll('.topo-node');
const topoInspector = document.getElementById('topo-inspector');

function renderNodeInspector(key) {
  const n = NODE_DATA[key];
  if (!n || !topoInspector) return;
  const tags = n.tags.map(t => `<span class="tech-pill">${t}</span>`).join('');
  topoInspector.innerHTML = `
    <div class="insp-top">
      <span class="insp-title">${n.title}</span>
      <span class="insp-badge">${n.badge}</span>
    </div>
    <p class="insp-desc">${n.desc}</p>
    <div class="insp-tags">${tags}</div>
  `;
}

topoNodes.forEach(node => {
  node.addEventListener('click', () => {
    topoNodes.forEach(n => n.classList.remove('active'));
    node.classList.add('active');
    renderNodeInspector(node.dataset.node);
  });
});

renderNodeInspector('mfe-react');

/* ═══════════════════════════════
   3. TAGLINE ROTATOR
════════════════════════════════ */
const taglineEl = document.getElementById('tagline-cycle');
const TAGLINES = [
  'clean, reliable products.',
  'scalable React & Angular apps.',
  'resilient AWS & Azure platforms.',
  'evaluated Agentic AI workflows.',
];
let taglineIdx = 0;

if (taglineEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    taglineIdx = (taglineIdx + 1) % TAGLINES.length;
    taglineEl.style.opacity = '0';
    setTimeout(() => {
      taglineEl.textContent = TAGLINES[taglineIdx];
      taglineEl.style.opacity = '1';
    }, 240);
  }, 3400);
}

/* ═══════════════════════════════
   4. PROJECT DOMAIN FILTER
════════════════════════════════ */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

/* ═══════════════════════════════
   5. CURSOR SPOTLIGHT + REVEAL + NAV SPY
════════════════════════════════ */
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

const revealEls = document.querySelectorAll('.reveal');
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => revealObserver.observe(el));

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(sec => navObserver.observe(sec));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

/* ═══════════════════════════════
   6. COPY EMAIL & TOAST
════════════════════════════════ */
const copyEmailBtn = document.getElementById('copy-email-btn');
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

async function copyEmail() {
  const email = 'ajaiprakashvenkat@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email}`);
  } catch {
    window.location.href = `mailto:${email}`;
  }
}

copyEmailBtn?.addEventListener('click', copyEmail);

/* ═══════════════════════════════
   7. COMMAND PALETTE (Ctrl+K / Cmd+K)
════════════════════════════════ */
const cmdTrigger = document.getElementById('cmd-trigger');
const cmdBackdrop = document.getElementById('cmd-backdrop');
const cmdSearch = document.getElementById('cmd-search');
const cmdList = document.getElementById('cmd-list');
const cmdClose = document.getElementById('cmd-close');

const COMMANDS = [
  { label: 'Jump to Work Experience', hint: '#experience', run: () => location.hash = '#experience' },
  { label: 'Jump to Featured Projects', hint: '#projects', run: () => location.hash = '#projects' },
  { label: 'Jump to Certifications & Awards', hint: '#credentials', run: () => location.hash = '#credentials' },
  { label: 'Copy Email (ajaiprakashvenkat@gmail.com)', hint: 'Clipboard', run: copyEmail },
  { label: 'Toggle Light / Dark Theme', hint: 'Theme', run: () => themeToggle?.click() },
  { label: 'Open LinkedIn Profile', hint: 'External', run: () => window.open('https://www.linkedin.com/in/ajai-prakash-venkatesh/', '_blank', 'noreferrer') },
  { label: 'Open GitHub Profile', hint: 'External', run: () => window.open('https://github.com/ajaiprakashvenkat-IT', '_blank', 'noreferrer') },
];

function renderCommands(query = '') {
  if (!cmdList) return;
  const q = query.trim().toLowerCase();
  const filtered = COMMANDS.filter(c => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  cmdList.innerHTML = '';

  filtered.forEach(item => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item';
    btn.innerHTML = `<span>${item.label}</span><span class="cmd-item-hint">${item.hint}</span>`;
    btn.addEventListener('click', () => {
      closeCmdPalette();
      item.run();
    });
    li.appendChild(btn);
    cmdList.appendChild(li);
  });
}

function openCmdPalette() {
  if (!cmdBackdrop) return;
  cmdBackdrop.hidden = false;
  renderCommands('');
  if (cmdSearch) {
    cmdSearch.value = '';
    cmdSearch.focus();
  }
}

function closeCmdPalette() {
  if (!cmdBackdrop) return;
  cmdBackdrop.hidden = true;
}

cmdTrigger?.addEventListener('click', openCmdPalette);
cmdClose?.addEventListener('click', closeCmdPalette);
cmdBackdrop?.addEventListener('click', e => {
  if (e.target === cmdBackdrop) closeCmdPalette();
});
cmdSearch?.addEventListener('input', e => renderCommands(e.target.value));

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdBackdrop?.hidden) openCmdPalette();
    else closeCmdPalette();
  } else if (e.key === 'Escape' && cmdBackdrop && !cmdBackdrop.hidden) {
    closeCmdPalette();
  }
});
