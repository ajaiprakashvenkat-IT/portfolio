/* ─────────────────────────────────────────────────────────────
   Terminal + Craft Portfolio — script.js
   Ajai Prakash V
───────────────────────────────────────────────────────────── */

'use strict';

/* ═══════════════════════════════
   1. TERMINAL TYPEWRITER
════════════════════════════════ */
const termBody = document.getElementById('term-body');

// Each step: type = 'cmd' | 'output' | 'blank'
// delay = ms to wait BEFORE rendering this line
const STEPS = [
  { type: 'cmd',    prompt: 'ajai@portfolio:~$ ', text: 'whoami',               delay: 300  },
  { type: 'output', html:  '<span class="hi">Ajai Prakash V</span> — Senior Full Stack Engineer', delay: 200 },
  { type: 'blank',  delay: 160 },
  { type: 'cmd',    prompt: 'ajai@portfolio:~$ ', text: 'cat stack.json',        delay: 420  },
  { type: 'output', html:  '{ <span class="val">"frontend"</span>: <span class="ok">"React + TypeScript"</span> }',  delay: 110 },
  { type: 'output', html:  '{ <span class="val">"backend"</span>:  <span class="ok">".NET + FastAPI"</span> }',      delay: 110 },
  { type: 'output', html:  '{ <span class="val">"cloud"</span>:    <span class="ok">"Azure + AWS"</span> }',         delay: 110 },
  { type: 'output', html:  '{ <span class="val">"devops"</span>:   <span class="ok">"GitHub Actions + ADO"</span> }',delay: 110 },
  { type: 'output', html:  '{ <span class="val">"ai"</span>:       <span class="ok">"Agentic + RAG"</span> }',       delay: 110 },
  { type: 'blank',  delay: 160 },
  { type: 'cmd',    prompt: 'ajai@portfolio:~$ ', text: 'node -e "impact()"',    delay: 420  },
  { type: 'output', html:  '<span class="dim">→</span> <span class="ok">5+ years</span> delivering <span class="hi">production-grade</span> systems', delay: 180 },
  { type: 'output', html:  '<span class="dim">→</span> <span class="ok">99.95%</span> uptime across cloud platforms',                                  delay: 130 },
  { type: 'output', html:  '<span class="dim">→</span> CI/CD automation cut costs by <span class="ok">-30%</span>',                                    delay: 130 },
  { type: 'blank',  delay: 200 },
  { type: 'cmd',    prompt: 'ajai@portfolio:~$ ', text: '', cursor: true, delay: 0 },
];

const TYPE_SPEED = 40;  // ms per char
const LINE_GAP   = 55;  // ms between output lines

function typeLine(spanEl, text, done) {
  let i = 0;
  const iv = setInterval(() => {
    spanEl.textContent += text[i++];
    if (i >= text.length) { clearInterval(iv); if (done) done(); }
  }, TYPE_SPEED);
}

(function runTerminal() {
  let elapsed = 0;

  STEPS.forEach(step => {
    elapsed += step.delay;
    const t = elapsed;

    if (step.type === 'blank') {
      setTimeout(() => {
        const sp = document.createElement('div');
        sp.className = 'term-spacer';
        termBody.appendChild(sp);
      }, t);
      return;
    }

    if (step.type === 'output') {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'term-output';
        el.innerHTML = step.html;
        termBody.appendChild(el);
      }, t);
      elapsed += LINE_GAP;
      return;
    }

    if (step.type === 'cmd') {
      setTimeout(() => {
        const line = document.createElement('div');
        line.className = 'term-line';

        const prompt = document.createElement('span');
        prompt.className = 'term-prompt';
        prompt.textContent = step.prompt;

        const cmd = document.createElement('span');
        cmd.className = 'term-cmd';

        line.appendChild(prompt);
        line.appendChild(cmd);

        if (step.cursor) {
          const cur = document.createElement('span');
          cur.className = 'term-cursor';
          line.appendChild(cur);
        }

        termBody.appendChild(line);
        if (step.text) typeLine(cmd, step.text, null);
      }, t);

      if (step.text) elapsed += step.text.length * TYPE_SPEED;
    }
  });
})();

/* ═══════════════════════════════
   2. TAGLINE CYCLER
════════════════════════════════ */
const taglineEl = document.getElementById('tagline-cycle');
const taglines = [
  'performance meets reliability.',
  'craft meets clean architecture.',
  'frontend talks to backend fluently.',
  'CI/CD ships fast and safely.',
  'AI is practical, not experimental.',
];
let taglineIndex = 0;

setInterval(() => {
  taglineIndex = (taglineIndex + 1) % taglines.length;
  taglineEl.style.opacity = '0';
  setTimeout(() => {
    taglineEl.textContent = taglines[taglineIndex];
    taglineEl.style.opacity = '1';
  }, 360);
}, 3400);

/* ═══════════════════════════════
   3. SKILL CHIP → DETAIL PANEL
════════════════════════════════ */
const skillData = {
  performance: {
    title: 'Performance',
    badge: 'Optimization',
    desc:  'Practical optimization, measurable improvements, and clean refactor outcomes that accelerate delivery.',
    code:  [
      { t: 'comment', v: '// Impact' },
      { t: 'kv', k: 'refactor_gain', v: '"31.7%"' },
      { t: 'kv', k: 'method',        v: '"measure → profile → fix"' },
    ],
    tags: ['React', 'Profiling', 'Bundle Analysis', 'Core Web Vitals'],
  },
  frontend: {
    title: 'Frontend Engineering',
    badge: 'UI Engineering',
    desc:  'Responsive React interfaces with clear state flow, reusable components, and maintainable UI architecture.',
    code:  [
      { t: 'comment', v: '// Impact' },
      { t: 'kv', k: 'ux_improvement', v: '"+35%"' },
      { t: 'kv', k: 'approach',       v: '"usability first, then polish"' },
    ],
    tags: ['React', 'TypeScript', 'State Management', 'Design Systems'],
  },
  backend: {
    title: 'Backend Engineering',
    badge: 'API Design',
    desc:  'Reliable APIs and service logic with clean layering, robust data handling, and predictable behavior.',
    code:  [
      { t: 'comment', v: '// Stack' },
      { t: 'kv', k: 'api_stack', v: '".NET + FastAPI"' },
      { t: 'kv', k: 'pattern',   v: '"CQRS + Microservices"' },
    ],
    tags: ['.NET', 'FastAPI', 'CQRS', 'Microservices', 'PostgreSQL'],
  },
  cloud: {
    title: 'Cloud & Platform',
    badge: 'Azure + AWS',
    desc:  'Deploy scalable services with observability, resilient communication, and operational clarity.',
    code:  [
      { t: 'comment', v: '// Metrics' },
      { t: 'kv', k: 'availability', v: '"99.95%"' },
      { t: 'kv', k: 'runtime',      v: '"Dockerized"' },
    ],
    tags: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Observability'],
  },
  devops: {
    title: 'CI/CD & DevOps',
    badge: 'Automation',
    desc:  'Pipelines and automation that reduce manual work, improve release confidence, and keep teams shipping.',
    code:  [
      { t: 'comment', v: '// Impact' },
      { t: 'kv', k: 'pipelines', v: '"GitHub Actions + ADO"' },
      { t: 'kv', k: 'cost_cut',  v: '"-30%"' },
    ],
    tags: ['GitHub Actions', 'Azure DevOps', 'Terraform', 'Release Automation'],
  },
  ai: {
    title: 'AI Integration',
    badge: 'Agentic + RAG',
    desc:  'Agentic AI and RAG patterns with guardrails and human verification loops for safer product workflows.',
    code:  [
      { t: 'comment', v: '// Approach' },
      { t: 'kv', k: 'pattern', v: '"Agentic + RAG"' },
      { t: 'kv', k: 'safety',  v: '"guardrails + human loop"' },
    ],
    tags: ['LLM', 'RAG', 'Langchain', 'Guardrails', 'Agentic'],
  },
};

const detailPanel = document.getElementById('skill-detail');
const chips       = document.querySelectorAll('.chip');
let   activeChip  = null;

function renderDetail(key) {
  const d = skillData[key];
  if (!d) return;

  let codeLines = d.code.map(line => {
    if (line.t === 'comment') {
      return `<span class="code-comment">${line.v}</span>`;
    }
    return `<span class="code-key">${line.k}</span><span class="code-op"> = </span><span class="code-val">${line.v}</span>`;
  }).join('<br>');

  let tagsHtml = d.tags.map(t => `<span class="tag">${t}</span>`).join('');

  detailPanel.innerHTML = `
    <div class="detail-header">
      <span class="detail-title">${d.title}</span>
      <span class="detail-badge">${d.badge}</span>
    </div>
    <p class="detail-desc">${d.desc}</p>
    <div class="detail-code">${codeLines}</div>
    <div class="detail-tags">${tagsHtml}</div>
  `;
  detailPanel.classList.add('has-content');
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const key = chip.dataset.skill;
    if (activeChip === chip) {
      // deselect
      chip.classList.remove('active');
      activeChip = null;
      detailPanel.innerHTML = '<p class="detail-hint">← Select a skill to explore details</p>';
      detailPanel.classList.remove('has-content');
      return;
    }
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeChip = chip;
    renderDetail(key);
  });
});

/* ═══════════════════════════════
   4. NAVBAR SCROLL STATE
   (for narrow responsive mode)
════════════════════════════════ */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });