(() => {
  // 1. 真实 Hash 路由与历史栈 + 顶栏自适应（解决橙海报/暗黑/浅底硬切问题）
  const views = {
    home: document.getElementById('view-home'),
    brands: document.getElementById('view-brands'),
    stores: document.getElementById('view-stores')
  };
  const header = document.getElementById('topHeader');
  const secManifesto = document.getElementById('sec-manifesto');
  const secEngine = document.getElementById('sec-engine');
  const backBtn = document.getElementById('navBackHome');
  const routeTriggers = document.querySelectorAll('[data-route]');

  function syncHeaderTheme() {
    header.classList.remove('is-scrolled', 'is-on-orange', 'is-on-dark');
    if (!views.home.classList.contains('is-active')) {
      header.classList.add(views.brands.classList.contains('is-active') ? 'is-on-dark' : 'is-scrolled');
      return;
    }
    const sy = window.scrollY;
    if (sy <= 60) return;

    const mr = secManifesto ? secManifesto.getBoundingClientRect() : null;
    const er = secEngine ? secEngine.getBoundingClientRect() : null;
    if (mr && mr.top <= 40 && mr.bottom >= 56) {
      header.classList.add('is-on-orange');
    } else if (er && er.top <= 40 && er.bottom >= 56) {
      header.classList.add('is-on-dark');
    } else {
      header.classList.add('is-scrolled');
    }
  }

  function applyRoute(name, pushHash = true) {
    if (!views[name]) name = 'home';
    Object.entries(views).forEach(([k, el]) => el.classList.toggle('is-active', k === name));
    backBtn.classList.toggle('is-visible', name !== 'home');
    routeTriggers.forEach((b) => b.classList.toggle('is-current', b.dataset.route === name));
    if (pushHash) {
      const targetHash = '#' + name;
      if (window.location.hash !== targetHash) window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    syncHeaderTheme();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  routeTriggers.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      applyRoute(el.dataset.route, true);
    });
  });

  window.addEventListener('hashchange', () => {
    const h = (window.location.hash || '#home').replace('#', '');
    if (views[h]) applyRoute(h, false);
  });

  const initHash = (window.location.hash || '').replace('#', '');
  if (views[initHash] && initHash !== 'home') applyRoute(initHash, false);
  window.addEventListener('scroll', syncHeaderTheme, { passive: true });
  syncHeaderTheme();

  // 2. 第 3 屏 4 列手风琴展幕
  const cols = document.querySelectorAll('.cur-col');
  cols.forEach((col) => {
    col.addEventListener('mouseenter', () => {
      cols.forEach((c) => c.classList.remove('is-expanded'));
      col.classList.add('is-expanded');
    });
    col.addEventListener('click', (e) => {
      if (e.target.closest('#openArchiveSample')) return;
      cols.forEach((c) => c.classList.remove('is-expanded'));
      col.classList.add('is-expanded');
    });
  });

  // 3. 第 5 屏 01-04 与右侧聚光舞台真正联动（改缩放、聚光方位/色温、底部结构标牌）
  const spotMeta = [
    {
      glow: 'radial-gradient(circle at 46% 36%, rgba(253,89,0,0.22) 0%, transparent 56%)',
      transform: 'scale(1.04) translate3d(0, -10px, 0)',
      tag: '结构聚焦 · 蓝宝石上盖与实体交互触发层',
      metric: '首发剧场 → 30 秒无导购体验台'
    },
    {
      glow: 'radial-gradient(circle at 52% 48%, rgba(255,255,255,0.16) 0%, transparent 56%)',
      transform: 'scale(1.08) translate3d(-6px, 0, 0)',
      tag: '服务组合 · 新品首发 / 零售实验 / 验证 / 增长',
      metric: '按产品实际阶段自由选配'
    },
    {
      glow: 'radial-gradient(circle at 48% 58%, rgba(44,70,206,0.26) 0%, transparent 58%)',
      transform: 'scale(1.02) translate3d(6px, 8px, 0)',
      tag: '底座复用 · 五大共享能力沉淀与 AI 辅助匹配',
      metric: '越跑越多，单品发行成本越低'
    },
    {
      glow: 'radial-gradient(circle at 54% 66%, rgba(207,230,150,0.20) 0%, transparent 56%)',
      transform: 'scale(0.98) translate3d(0, 12px, 0)',
      tag: '交接资产 · 0.5㎡ 硬件座 + 折页卡 + 直供清单',
      metric: '支持品牌跑顺后自主直供门店'
    }
  ];
  const focusRows = document.querySelectorAll('.eng-focus-row');
  const cinemaGlow = document.getElementById('cinemaGlow');
  const explodedImg = document.getElementById('explodedImg');
  const cinemaTag = document.getElementById('cinemaTag');
  const cinemaMetric = document.getElementById('cinemaMetric');

  focusRows.forEach((row) => {
    row.addEventListener('click', () => {
      focusRows.forEach((r) => r.classList.remove('is-on'));
      row.classList.add('is-on');
      const m = spotMeta[Number(row.dataset.spot) || 0];
      if (cinemaGlow) cinemaGlow.style.background = m.glow;
      if (explodedImg) explodedImg.style.transform = m.transform;
      if (cinemaTag) cinemaTag.textContent = m.tag;
      if (cinemaMetric) cinemaMetric.textContent = m.metric;
    });
  });

  // 4. GSAP ScrollTrigger 电影级长卷视差
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('#heroPhotoLayer', {
      yPercent: 7, scale: 1.04, ease: 'none',
      scrollTrigger: { trigger: '#sec-hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
    });

    gsap.fromTo('#manifestoBg',
      { yPercent: -4, scale: 1.04 },
      { yPercent: 5, scale: 1, ease: 'none',
        scrollTrigger: { trigger: '#sec-manifesto', start: 'top bottom', end: 'bottom top', scrub: 0.7 }
      }
    );

    gsap.fromTo('#explodedParallax',
      { y: 18 },
      { y: -18, ease: 'none',
        scrollTrigger: { trigger: '#engSpotlight', start: 'top 80%', end: 'bottom 25%', scrub: 0.8 }
      }
    );
  }

  // 5. 二级页表单交互
  document.querySelectorAll('.form-chips').forEach((group) => {
    group.querySelectorAll('.f-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.f-chip').forEach((c) => c.classList.remove('is-on'));
        chip.classList.add('is-on');
      });
    });
  });

  document.querySelectorAll('[data-submit-form]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.submitForm;
      const code = 'XW-' + Math.floor(100000 + Math.random() * 899999);
      if (type === 'brand') {
        const name = (document.getElementById('brandNameInput').value || '未命名硬件产品').trim();
        const contact = (document.getElementById('brandContactInput').value || '待补全联系方式').trim();
        const stageEl = document.querySelector('[data-chip-group="brandStage"] .f-chip.is-on');
        const msg = document.getElementById('brandFormMsg');
        msg.innerHTML = `已登记演示档案编号 <strong>${code}</strong>（产品：${name}｜阶段：${stageEl ? stageEl.textContent : ''}｜联系：${contact}）。部署上线后此处将直接提交至品牌选品中台（当前静态预览包不向外发送网络请求）。`;
        msg.style.display = 'block';
      } else {
        const name = (document.getElementById('storeNameInput').value || '待确认合作门店').trim();
        const contact = (document.getElementById('storeContactInput').value || '待补全联系方式').trim();
        const typeEl = document.querySelector('[data-chip-group="storeType"] .f-chip.is-on');
        const msg = document.getElementById('storeFormMsg');
        msg.innerHTML = `已登记门店接入号 <strong>${code}</strong>（空间：${name}｜类型：${typeEl ? typeEl.textContent : ''}｜联系：${contact}）。后续运营团队将依门店商圈客群匹配当期 0.5㎡ 适售新品清单与陈列工具包。`;
        msg.style.display = 'block';
      }
    });
  });

  // 6. 抽屉控制
  function bindModal(openId, backdropId, closeId) {
    const opener = document.getElementById(openId);
    const backdrop = document.getElementById(backdropId);
    const closer = document.getElementById(closeId);
    if (!opener || !backdrop || !closer) return;
    opener.addEventListener('click', () => backdrop.classList.add('is-open'));
    closer.addEventListener('click', () => backdrop.classList.remove('is-open'));
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.classList.remove('is-open'); });
  }
  bindModal('openQuietBrief', 'modalBackdrop', 'closeModal');
  bindModal('openArchiveSample', 'sampleBackdrop', 'closeSampleModal');
})();
