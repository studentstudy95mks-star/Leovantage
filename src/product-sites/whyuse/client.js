/**
 * Why Use — Client Interactions (5-Second Mindful Breath Pause & Intention Gatekeeper,
 * Swiss Lightbox, FAQ Accordion, Mobile Drawer)
 */
(function () {
  var menuBtn = document.querySelector('[data-wu-menu-toggle]');
  var drawer = document.querySelector('[data-wu-mobile-drawer]');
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

  // Interactive Mindful Breath Pause + Intention Gatekeeper
  var bench = document.querySelector('[data-wu-bench]');
  if (bench) {
    var startBtn = bench.querySelector('[data-wu-start]');
    var idlePanel = bench.querySelector('[data-wu-state="idle"]');
    var breathPanel = bench.querySelector('[data-wu-state="breath"]');
    var gatePanel = bench.querySelector('[data-wu-state="gate"]');
    var ringEl = bench.querySelector('[data-wu-ring]');
    var countEl = bench.querySelector('[data-wu-count]');
    var phaseEl = bench.querySelector('[data-wu-phase]');
    var outcomeEl = bench.querySelector('[data-wu-outcome]');
    var resetBtn = bench.querySelector('[data-wu-reset]');
    var choiceBtns = bench.querySelectorAll('[data-wu-choice]');

    var timerId = null;

    function showPanel(name) {
      if (idlePanel) idlePanel.hidden = name !== 'idle';
      if (breathPanel) breathPanel.hidden = name !== 'breath';
      if (gatePanel) gatePanel.hidden = name !== 'gate';
    }

    function runBreathPause() {
      if (timerId) clearInterval(timerId);
      showPanel('breath');
      if (outcomeEl) outcomeEl.hidden = true;
      choiceBtns.forEach(function (c) {
        c.classList.remove('is-selected');
      });

      var remaining = 5;
      if (countEl) countEl.textContent = String(remaining);
      if (phaseEl) phaseEl.textContent = 'INHALE SLOWLY';
      if (ringEl) ringEl.classList.add('is-expanding');

      timerId = setInterval(function () {
        remaining -= 1;
        if (remaining > 0) {
          if (countEl) countEl.textContent = String(remaining);
          if (phaseEl) phaseEl.textContent = remaining <= 2 ? 'EXHALE CALMLY' : 'HOLD GENTLY';
          if (ringEl) ringEl.classList.toggle('is-expanding', remaining > 2);
        } else {
          clearInterval(timerId);
          timerId = null;
          showPanel('gate');
        }
      }, 850);
    }

    if (startBtn) {
      startBtn.addEventListener('click', runBreathPause);
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (timerId) clearInterval(timerId);
        showPanel('idle');
      });
    }

    choiceBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        choiceBtns.forEach(function (c) {
          c.classList.remove('is-selected');
        });
        btn.classList.add('is-selected');
        var msg = btn.getAttribute('data-wu-msg') || '';
        if (outcomeEl) {
          outcomeEl.textContent = msg;
          outcomeEl.hidden = false;
        }
      });
    });
  }

  // Lightbox for 6-plate walkthrough
  var lightbox = document.querySelector('[data-wu-lightbox]');
  var lbImg = document.querySelector('[data-wu-lb-img]');
  var lbTitle = document.querySelector('[data-wu-lb-title]');
  var lbClose = document.querySelector('[data-wu-lb-close]');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  if (lightbox && lbImg) {
    document.querySelectorAll('[data-wu-open-img]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbImg.src = btn.getAttribute('data-wu-open-img') || '';
        lbImg.alt = btn.getAttribute('data-wu-open-title') || '';
        if (lbTitle) lbTitle.textContent = btn.getAttribute('data-wu-open-title') || '';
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
  document.querySelectorAll('[data-wu-faq-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var icon = btn.querySelector('.wu-faq-icon');
      if (icon) icon.textContent = expanded ? '+' : '−';
      if (panel) panel.hidden = expanded;
    });
  });
})();
