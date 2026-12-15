/**
 * Nihal Shah — Recruiter-First Interactive Portfolio Engine
 * Features:
 *  - Scroll progress bar & sliding scroll-spy nav pill
 *  - Subtle mouse-repelling Hero particle constellation
 *  - Rotating role headline & animated KPI count-ups
 *  - Interactive Experience Explorer + Expand All toggle
 *  - Filterable Projects Grid + animated Case Study modal
 *  - Interactive 3-Column Career Knowledge Graph with live SVG Bézier edges
 *  - 3D portrait micro-tilt, pointer card spotlight, magnetic CTAs & copy toasts
 */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Toast ---------- */
  function toast(msg) {
    const host = document.getElementById('toast-host');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 240);
    }, 2200);
  }

  /* ---------- Scroll Progress & Sliding Scroll-Spy Nav Pill ---------- */
  function initNavAndScroll() {
    const bar = document.getElementById('scroll-bar');
    const nav = document.getElementById('navbar');
    const pill = document.getElementById('nav-pill-bg');
    const links = Array.from(document.querySelectorAll('#nav-links a'));
    const sections = links.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);

    function movePill(activeLink) {
      if (!pill || !activeLink || window.innerWidth <= 1024) return;
      const ul = activeLink.closest('ul');
      const rLink = activeLink.getBoundingClientRect();
      const rUl = ul.getBoundingClientRect();
      pill.style.width = `${rLink.width}px`;
      pill.style.transform = `translateX(${(rLink.left - rUl.left - 4).toFixed(1)}px)`;
    }

    function updateScroll() {
      const y = window.scrollY;
      if (nav) nav.classList.toggle('is-scrolled', y > 16);
      if (bar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      }

      const marker = y + window.innerHeight * 0.34;
      let current = sections[0]?.id || 'overview';
      for (const sec of sections) {
        if (sec.offsetTop <= marker) current = sec.id;
      }
      links.forEach((a) => {
        const isAct = a.dataset.section === current;
        a.classList.toggle('active', isAct);
        if (isAct) movePill(a);
      });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { updateScroll(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', () => requestAnimationFrame(updateScroll), { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateScroll);
    updateScroll();

    const menuBtn = document.getElementById('menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      const close = () => {
        drawer.classList.remove('open');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      };
      menuBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        menuBtn.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('no-scroll', open);
      });
      drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    }
  }

  /* ---------- Rotating Role Subtitle ---------- */
  function initRoleRotator() {
    const el = document.getElementById('rotating-role');
    const roles = DATA.profile.rotatingRoles;
    if (!el || !roles.length || reduced) return;
    let idx = 0;
    setInterval(() => {
      el.classList.add('is-swapping');
      setTimeout(() => {
        idx = (idx + 1) % roles.length;
        el.textContent = roles[idx];
        el.classList.remove('is-swapping');
      }, 320);
    }, 3000);
  }

  /* ---------- Subtle Mouse-Repelling Hero Particle Field ---------- */
  function initHeroParticles() {
    const canvas = document.getElementById('hero-canvas');
    const hero = document.getElementById('overview');
    if (!canvas || !hero || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, active = true;
    let pts = [];
    const ptr = { x: -9999, y: -9999, on: false };
    const REPEL = 135;
    const LINK = 104;

    function seed() {
      const n = w < 640 ? 20 : w < 1080 ? 34 : 48;
      pts = Array.from({ length: n }, (_, i) => {
        const blue = i % 3 === 0;
        const spd = 0.16 + Math.random() * 0.22;
        const ang = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          bvx: Math.cos(ang) * spd,
          bvy: Math.sin(ang) * spd,
          r: blue ? 1.8 + Math.random() * 1.4 : 1.4 + Math.random() * 1.2,
          blue,
          alpha: blue ? 0.24 + Math.random() * 0.16 : 0.1 + Math.random() * 0.1,
          glow: 0
        };
      });
    }

    function resize() {
      const r = hero.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.on = true;
    }, { passive: true });
    hero.addEventListener('mouseleave', () => { ptr.on = false; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { active = es[0].isIntersecting; }, { threshold: 0.02 }).observe(hero);
    }
    window.addEventListener('resize', () => requestAnimationFrame(resize), { passive: true });
    resize();

    function draw() {
      if (active) {
        ctx.clearRect(0, 0, w, h);
        for (const p of pts) {
          if (ptr.on) {
            const dx = p.x - ptr.x, dy = p.y - ptr.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < REPEL * REPEL && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const f = 1 - d / REPEL;
              p.vx += (dx / d) * f * f * 2.2;
              p.vy += (dy / d) * f * f * 2.2;
              p.glow = Math.min(1, p.glow + f * 0.24);
            } else p.glow *= 0.92;
          } else p.glow *= 0.92;

          p.vx += (p.bvx - p.vx) * 0.04;
          p.vy += (p.bvy - p.vy) * 0.04;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
        }

        const accentRgb = (getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb') || '255, 203, 154').trim();

        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i], b = pts[j];
            const dx = a.x - b.x, dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < LINK * LINK) {
              const al = (1 - Math.sqrt(d2) / LINK) * 0.16;
              ctx.strokeStyle = (a.blue || b.blue)
                ? `rgba(${accentRgb}, ${al.toFixed(3)})`
                : `rgba(209, 232, 226, ${(al * 0.78).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        for (const p of pts) {
          const al = Math.min(0.9, p.alpha + p.glow * 0.45);
          ctx.fillStyle = (p.blue || p.glow > 0.25)
            ? `rgba(${accentRgb}, ${al.toFixed(3)})`
            : `rgba(209, 232, 226, ${al.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r + p.glow, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---------- Animated KPI Count-Ups & Progressive Scroll Reveals ---------- */
  function initRevealsAndCounters() {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (!reduced && 'IntersectionObserver' in window) {
      const vh = window.innerHeight || 900;
      const pending = [];
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > vh * 0.96) {
          el.classList.add('reveal-pending');
          pending.push(el);
        }
      });

      if (pending.length) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0.05, rootMargin: '0px 0px -12px 0px' });
        pending.forEach((el) => io.observe(el));

        const checkVisible = () => {
          const h = window.innerHeight || 900;
          pending.forEach((el) => {
            if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < h * 1.02) {
              el.classList.add('is-in');
            }
          });
        };
        window.addEventListener('scroll', () => requestAnimationFrame(checkVisible), { passive: true });
        window.addEventListener('hashchange', () => setTimeout(checkVisible, 80));
      }
    }

    if (reduced || !('IntersectionObserver' in window)) return;
    const counters = document.querySelectorAll('[data-count]');
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.decimals || '0', 10);
        const suf = el.dataset.suffix || '';
        const dur = 750;
        const start = performance.now();
        function step(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = (target * eased).toFixed(dec) + suf;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.25 });
    counters.forEach((c) => cio.observe(c));
  }

  /* ---------- Interactive Experience Explorer + Expand All Toggle ---------- */
  function initExperience() {
    const rail = document.getElementById('exp-rail');
    const detail = document.getElementById('exp-detail');
    const allList = document.getElementById('exp-all-list');
    const interactive = document.getElementById('exp-interactive');
    const modeBtn = document.getElementById('exp-mode-btn');
    if (!rail || !detail || !allList) return;

    let activeId = DATA.experience[0].id;

    function detailMarkup(item) {
      return `
        <div class="exp-panel-anim">
          <div class="exp-detail-head">
            <div>
              <h3>${item.role} · ${item.company}</h3>
              <div class="exp-detail-meta">${item.period} · ${item.location}</div>
            </div>
            <span class="role-badge">${item.badge}</span>
          </div>
          <p class="exp-summary">${item.summary}</p>
          <ul class="exp-bullets">
            ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="tag-row">
            ${item.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      `;
    }

    function renderRail() {
      rail.innerHTML = DATA.experience.map((item) => `
        <button type="button" role="tab" class="exp-tab ${item.id === activeId ? 'active' : ''}" aria-selected="${item.id === activeId}" data-exp-id="${item.id}">
          <div class="exp-tab-top">
            <strong>${item.company}</strong>
            <span class="exp-tab-period">${item.period.split('–')[0].trim()}</span>
          </div>
          <span class="exp-tab-role">${item.role}</span>
        </button>
      `).join('');

      rail.querySelectorAll('[data-exp-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.expId;
          renderRail();
          renderDetail();
        });
      });
    }

    function renderDetail() {
      const item = DATA.experience.find((e) => e.id === activeId) || DATA.experience[0];
      detail.innerHTML = detailMarkup(item);
    }

    allList.innerHTML = DATA.experience.map((item) => `
      <article class="exp-detail">${detailMarkup(item)}</article>
    `).join('');

    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        const expanded = modeBtn.getAttribute('aria-pressed') === 'true';
        modeBtn.setAttribute('aria-pressed', String(!expanded));
        modeBtn.textContent = expanded ? 'Expand All Roles' : 'Compact Tab View';
        interactive.classList.toggle('is-hidden', !expanded);
        allList.classList.toggle('is-hidden', expanded);
      });
    }

    renderRail();
    renderDetail();
  }

  /* ---------- Filterable Projects Grid & Animated Case Study Modal ---------- */
  function initProjects() {
    const grid = document.getElementById('projects-grid');
    const modal = document.getElementById('case-modal');
    const panel = document.getElementById('modal-panel');
    if (!grid) return;

    grid.innerHTML = DATA.projects.map((p) => `
      <button type="button" class="proj-card reveal" data-cat="${p.category}" data-open-proj="${p.id}">
        <div class="proj-media">
          <img src="${p.cover}" alt="${p.title} cover" loading="lazy">
          <div class="proj-media-top">
            <span class="proj-pill">${p.index} / ${p.categoryLabel}</span>
          </div>
          <div class="proj-media-metric">
            <strong>${p.metric}</strong>
            <small>${p.metricNote}</small>
          </div>
        </div>
        <div class="proj-body">
          <div class="proj-head">
            <h3>${p.title}</h3>
            <span class="proj-cta">Case study ↗</span>
          </div>
          <p class="proj-desc">${p.summary}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      </button>
    `).join('');

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        grid.querySelectorAll('.proj-card').forEach((card) => {
          card.classList.toggle('is-hidden', f !== 'all' && card.dataset.cat !== f);
        });
      });
    });

    function openModal(id) {
      const p = DATA.projects.find((x) => x.id === id);
      if (!p || !modal || !panel) return;
      const cs = p.caseStudy;
      panel.innerHTML = `
        <div class="modal-top">
          <div>
            <span class="eyebrow" style="margin-bottom:4px;">${p.categoryLabel} · ${cs.period}</span>
            <h2 id="modal-title" style="margin:0;font-size:26px;font-weight:800;letter-spacing:-0.03em;">${p.title}</h2>
          </div>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close case study">✕</button>
        </div>
        <div class="modal-kpis">
          ${cs.metrics.map((m) => `<div class="modal-kpi"><strong>${m.val}</strong><span>${m.label}</span></div>`).join('')}
        </div>
        <h4 class="modal-sec-title">Challenge</h4>
        <p class="modal-text">${cs.challenge}</p>
        <h4 class="modal-sec-title">Execution</h4>
        <p class="modal-text">${cs.solution}</p>
        <h4 class="modal-sec-title">Key Highlights</h4>
        <ul class="exp-bullets" style="margin-bottom:18px;">
          ${cs.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div class="tag-row" style="margin-bottom:20px;">
          ${cs.stack.map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:16px;border-top:1px solid var(--line);">
          ${cs.liveUrl ? `<a href="${cs.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Visit Live Site ↗</a>` : ''}
          <button type="button" class="btn btn--ghost btn--sm" id="modal-jump-kg" data-kg-target="${cs.graphNode}">Trace in Knowledge Graph ↓</button>
        </div>
      `;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      panel.querySelector('#modal-close-btn').addEventListener('click', closeModal);
      panel.querySelector('#modal-jump-kg').addEventListener('click', () => {
        closeModal();
        if (window.focusGraphNode) window.focusGraphNode(cs.graphNode);
        document.getElementById('knowledge-graph')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    }

    grid.querySelectorAll('[data-open-proj]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openProj));
    });
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal(); });
  }

  /* ---------- Interactive 3-Column Career Knowledge Graph ---------- */
  function initKnowledgeGraph() {
    const body = document.getElementById('kg-body');
    const inspector = document.getElementById('kg-inspector');
    const presetsEl = document.getElementById('graph-presets');
    if (!body || !inspector || !presetsEl) return;

    const { columns, presets, nodes, edges } = DATA.graph;
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const adj = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach((e) => {
      if (!nodeMap.has(e.s) || !nodeMap.has(e.t)) return;
      adj.get(e.s).push({ node: nodeMap.get(e.t), rel: e.rel });
      adj.get(e.t).push({ node: nodeMap.get(e.s), rel: e.rel });
    });

    let selectedId = 'google-cloud';
    let hoveredId = null;
    let presetKey = 'all';

    presetsEl.innerHTML = Object.entries(presets).map(([k, v]) => `
      <button type="button" class="f-pill ${k === 'all' ? 'active' : ''}" data-kg-preset="${k}">${v.label}</button>
    `).join('');

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'kg-svg');
    svg.setAttribute('aria-hidden', 'true');

    const colsWrap = document.createElement('div');
    colsWrap.className = 'kg-cols';
    const btnMap = new Map();

    columns.forEach((col) => {
      const colEl = document.createElement('div');
      colEl.innerHTML = `<div class="kg-col-head">${col.label}</div>`;
      const stack = document.createElement('div');
      stack.className = 'kg-stack';
      nodes.filter((n) => n.col === col.key).forEach((n) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'kg-node';
        b.innerHTML = `<strong>${n.label}</strong><span>${n.meta}</span>`;
        b.addEventListener('mouseenter', () => { hoveredId = n.id; sync(); });
        b.addEventListener('mouseleave', () => { hoveredId = null; sync(); });
        b.addEventListener('click', () => { selectedId = n.id; renderInspector(); sync(); });
        stack.appendChild(b);
        btnMap.set(n.id, b);
      });
      colEl.appendChild(stack);
      colsWrap.appendChild(colEl);
    });

    body.innerHTML = '';
    body.appendChild(svg);
    body.appendChild(colsWrap);

    const edgePaths = [];

    function drawEdges() {
      const r = body.getBoundingClientRect();
      if (r.width < 10 || window.innerWidth <= 768) return;
      svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      svg.innerHTML = '';
      edgePaths.length = 0;

      edges.forEach((e) => {
        const a = btnMap.get(e.s), b = btnMap.get(e.t);
        if (!a || !b) return;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const x1 = ra.right - r.left, y1 = ra.top + ra.height / 2 - r.top;
        const x2 = rb.left - r.left, y2 = rb.top + rb.height / 2 - r.top;
        const ctrl = (x2 - x1) * 0.5;
        const p = document.createElementNS(svgNS, 'path');
        p.setAttribute('class', 'kg-edge');
        p.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + ctrl).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - ctrl).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`);
        svg.appendChild(p);
        edgePaths.push({ edge: e, path: p });
      });
      sync();
    }

    function sync() {
      const focus = hoveredId || selectedId;
      const preset = presets[presetKey];
      const allowed = preset && preset.nodes ? new Set(preset.nodes) : null;
      const hop1 = new Set([focus]);
      (adj.get(focus) || []).forEach(({ node }) => hop1.add(node.id));

      btnMap.forEach((btn, id) => {
        btn.classList.toggle('is-selected', id === selectedId);
        btn.classList.toggle('is-neighbor', hop1.has(id) && id !== focus && (!allowed || allowed.has(id)));
        btn.classList.toggle('is-dim', allowed ? !allowed.has(id) : !hop1.has(id));
      });

      edgePaths.forEach(({ edge, path }) => {
        const hot = edge.s === focus || edge.t === focus;
        const ok = !allowed || (allowed.has(edge.s) && allowed.has(edge.t));
        path.classList.toggle('is-active', hot && ok);
        path.classList.toggle('is-dim', allowed ? !ok : !hot);
      });
    }

    function renderInspector() {
      const n = nodeMap.get(selectedId) || nodes[0];
      const conns = adj.get(n.id) || [];
      inspector.innerHTML = `
        <div>
          <div class="kg-ins-kicker">${n.metric}</div>
          <h3>${n.label}</h3>
          <p>${n.summary}</p>
        </div>
        <div>
          <div class="kg-ins-kicker" style="margin-bottom:8px;">Connected (${conns.length})</div>
          <div class="kg-chips">
            ${conns.map(({ node, rel }) => `<button type="button" class="kg-chip" data-kg-jump="${node.id}">${node.label}<em>${rel}</em></button>`).join('')}
          </div>
        </div>
        <div>
          <a href="${n.action}" class="btn btn--white btn--sm">Jump to Section →</a>
        </div>
      `;
      inspector.querySelectorAll('[data-kg-jump]').forEach((b) => {
        b.addEventListener('click', () => {
          presetKey = 'all';
          presetsEl.querySelectorAll('[data-kg-preset]').forEach((p) => p.classList.toggle('active', p.dataset.kgPreset === 'all'));
          selectedId = b.dataset.kgJump;
          renderInspector();
          sync();
        });
      });
    }

    presetsEl.querySelectorAll('[data-kg-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        presetKey = btn.dataset.kgPreset;
        presetsEl.querySelectorAll('[data-kg-preset]').forEach((b) => b.classList.toggle('active', b === btn));
        if (presets[presetKey]?.focus) selectedId = presets[presetKey].focus;
        renderInspector();
        sync();
      });
    });

    window.focusGraphNode = (id) => {
      if (!nodeMap.has(id)) return;
      presetKey = 'all';
      presetsEl.querySelectorAll('[data-kg-preset]').forEach((p) => p.classList.toggle('active', p.dataset.kgPreset === 'all'));
      selectedId = id;
      renderInspector();
      sync();
    };

    if ('ResizeObserver' in window) new ResizeObserver(() => requestAnimationFrame(drawEdges)).observe(body);
    window.addEventListener('resize', () => requestAnimationFrame(drawEdges), { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(drawEdges));
    renderInspector();
    drawEdges();
  }

  /* ---------- Credentials Grid ---------- */
  function initCredentials() {
    const grid = document.getElementById('creds-grid');
    if (!grid) return;
    grid.innerHTML = DATA.credentials.map((c) => `
      <article class="cred-card reveal" data-spotlight>
        <div>
          <div class="cred-top">
            <span class="cred-badge">${c.badge}</span>
            <span class="cred-date">${c.date}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.issuer}</p>
        </div>
        ${c.url || c.code ? `
          <div class="cred-actions">
            ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cred-link">Verify Credential ↗</a>` : ''}
            ${c.code ? `<button type="button" class="cred-copy" data-copy="${c.code}" data-copy-label="Credential ID">ID: ${c.code}</button>` : ''}
          </div>
        ` : ''}
      </article>
    `).join('');
  }

  /* ---------- 3D Tilt, Spotlight, Magnetic Buttons & Copy ---------- */
  function initPolish() {
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const val = btn.dataset.copy;
      const lbl = btn.dataset.copyLabel || 'Copied';
      try { await navigator.clipboard.writeText(val); } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      toast(`${lbl} copied to clipboard`);
    });

    if (reduced || !finePointer) return;

    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      }, { passive: true });
    });

    const portrait = document.getElementById('portrait-tilt');
    if (portrait) {
      portrait.addEventListener('mousemove', (e) => {
        const r = portrait.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        portrait.style.transform = `rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
      }, { passive: true });
      portrait.addEventListener('mouseleave', () => {
        portrait.style.transform = '';
      });
    }

    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.12;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCredentials();
    initProjects();
    initExperience();
    initKnowledgeGraph();
    initNavAndScroll();
    initRoleRotator();
    initHeroParticles();
    initRevealsAndCounters();
    initPolish();
  });
})();
