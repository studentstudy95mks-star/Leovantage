/**
 * Consistency — Client Interactions (Daily Balance Score Ring, 5-10-10 Timer Switcher,
 * 7-Screen Category Filter, Lightbox, FAQ Accordion, Mobile Menu)
 */
(function () {
  var menuBtn = document.querySelector('[data-cs-menu-toggle]');
  var drawer = document.querySelector('[data-cs-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Daily Balance Score + 5-10-10 Progressive Timer Widget
  var widget = document.querySelector('[data-cs-widget]');
  if (widget) {
    var ring = widget.querySelector('[data-cs-ring]');
    var scoreEl = widget.querySelector('[data-cs-score]');
    var radarEl = widget.querySelector('[data-cs-radar]');
    var floorBtns = widget.querySelectorAll('[data-cs-floor-btn]');
    var circumference = 2 * Math.PI * 28;

    if (ring) {
      ring.style.strokeDasharray = String(circumference);
    }

    var state = [
      { id: 'study', mins: 15, floor: 15 },
      { id: 'coding', mins: 20, floor: 20 },
      { id: 'writing', mins: 5, floor: 10 },
      { id: 'exercise', mins: 0, floor: 15 }
    ];

    function renderBalance() {
      var totalRatio = 0;
      var neglected = 0;

      state.forEach(function (item, idx) {
        var ratio = Math.min(1, item.mins / item.floor);
        totalRatio += ratio;
        if (item.mins === 0) neglected += 1;

        var metaEl = widget.querySelector('[data-cs-floor-meta="' + idx + '"]');
        var btnEl = floorBtns[idx];
        if (metaEl) {
          metaEl.textContent = item.mins + 'm / ' + item.floor + 'm floor';
        }
        if (btnEl) {
          var isMet = item.mins >= item.floor;
          btnEl.classList.toggle('is-met', isMet);
          btnEl.textContent = isMet ? 'Floor Met (Reset)' : '+5m Starter';
        }
      });

      var pct = Math.round((totalRatio / state.length) * 100);
      if (scoreEl) scoreEl.textContent = pct + '%';
      if (ring) {
        var offset = circumference - (pct / 100) * circumference;
        ring.style.strokeDashoffset = String(offset);
        ring.style.stroke = pct === 100 ? '#0d9488' : pct >= 70 ? '#2e5bff' : '#d94e0a';
      }
      if (radarEl) {
        radarEl.textContent =
          pct === 100
            ? 'All 4 daily floors met — balanced day locked'
            : neglected > 0
              ? 'Neglect Radar: ' + neglected + ' priority untouched today'
              : 'Close to 100% — tap +5m Starter to finish remaining floor';
      }
    }

    floorBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        var item = state[idx];
        if (!item) return;
        if (item.mins >= item.floor) {
          item.mins = 0;
        } else {
          item.mins = Math.min(item.floor, item.mins + 5);
        }
        renderBalance();
      });
    });

    renderBalance();

    // 5-10-10 Stage Switcher
    var stages = [];
    try {
      stages = JSON.parse(widget.getAttribute('data-timer-stages') || '[]');
    } catch {
      stages = [];
    }
    var timerTabs = widget.querySelectorAll('[data-cs-timer-idx]');
    var clockEl = widget.querySelector('[data-cs-timer-clock]');
    var stageLabelEl = widget.querySelector('[data-cs-timer-label]');
    var stageDescEl = widget.querySelector('[data-cs-timer-desc]');

    timerTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var idx = Number(tab.getAttribute('data-cs-timer-idx')) || 0;
        var st = stages[idx];
        if (!st) return;
        timerTabs.forEach(function (t, tIdx) {
          t.classList.toggle('is-active', tIdx === idx);
          t.setAttribute('aria-selected', tIdx === idx ? 'true' : 'false');
        });
        if (clockEl) clockEl.textContent = st.duration;
        if (stageLabelEl) stageLabelEl.textContent = st.label;
        if (stageDescEl) stageDescEl.textContent = st.desc;
      });
    });
  }

  // 7-Screen Category Filter
  var filterBtns = document.querySelectorAll('[data-cs-filter]');
  var screenCards = document.querySelectorAll('[data-cs-screen-tag]');
  if (filterBtns.length && screenCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chosen = btn.getAttribute('data-cs-filter') || 'All';
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        screenCards.forEach(function (card) {
          var tag = card.getAttribute('data-cs-screen-tag') || '';
          card.hidden = chosen !== 'All' && tag !== chosen;
        });
      });
    });
  }

  // Lightbox
  var lightbox = document.querySelector('[data-cs-lightbox]');
  var lbImg = document.querySelector('[data-cs-lb-img]');
  var lbTitle = document.querySelector('[data-cs-lb-title]');
  var lbClose = document.querySelector('[data-cs-lb-close]');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  if (lightbox && lbImg) {
    document.querySelectorAll('[data-cs-open-img]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbImg.src = btn.getAttribute('data-cs-open-img') || '';
        lbImg.alt = btn.getAttribute('data-cs-open-title') || '';
        if (lbTitle) lbTitle.textContent = btn.getAttribute('data-cs-open-title') || '';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  // FAQ Accordion
  document.querySelectorAll('[data-cs-faq-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var icon = btn.querySelector('.cs-faq-icon');
      if (icon) icon.textContent = expanded ? '+' : '−';
      if (panel) panel.hidden = expanded;
    });
  });
})();
