/**
 * WakeUp Bell — Client Interactions (Wake Mission Simulator, FAQ Accordion, Mobile Menu)
 * Pure zero-dependency ES5-safe browser script.
 */
(function () {
  var menuBtn = document.querySelector('[data-wb-menu-toggle]');
  var drawer = document.querySelector('[data-wb-mobile-drawer]');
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

  // Interactive Wake Mission Simulator
  var simRoot = document.querySelector('[data-wb-simulator]');
  if (simRoot) {
    var stages = [];
    try {
      stages = JSON.parse(simRoot.getAttribute('data-stages') || '[]');
    } catch {
      stages = [];
    }

    var tabs = simRoot.querySelectorAll('[data-stage-index]');
    var tagEl = simRoot.querySelector('[data-sim-tag]');
    var titleEl = simRoot.querySelector('[data-sim-title]');
    var descEl = simRoot.querySelector('[data-sim-desc]');
    var pillEl = simRoot.querySelector('[data-sim-pill]');
    var scansEl = simRoot.querySelector('[data-sim-scans]');
    var rampEl = simRoot.querySelector('[data-sim-ramp]');
    var rampPctEl = simRoot.querySelector('[data-sim-ramp-pct]');
    var snoozeBtn = simRoot.querySelector('[data-sim-snooze]');
    var scanBtn = simRoot.querySelector('[data-sim-scan]');

    var activeIdx = 0;
    var requiredScans = 1;
    var snoozesUsed = 0;
    var cleared = false;

    function renderSim() {
      var stage = stages[activeIdx] || stages[0];
      if (stage) {
        if (tagEl) tagEl.textContent = stage.tag;
        if (titleEl) titleEl.textContent = stage.title;
        if (descEl) descEl.textContent = stage.desc;
      }

      tabs.forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === activeIdx);
        btn.setAttribute('aria-selected', idx === activeIdx ? 'true' : 'false');
      });

      var pct = cleared ? 100 : Math.min(95, 45 + activeIdx * 16 + snoozesUsed * 10);
      if (rampEl) {
        rampEl.style.width = pct + '%';
        rampEl.style.backgroundColor = cleared ? '#38d996' : activeIdx === 2 ? '#ff4d6a' : '#ff8c00';
      }
      if (rampPctEl) {
        rampPctEl.textContent = cleared ? 'HANDOFF COMPLETE' : 'RAMP ' + pct + '% · LOCKED';
      }
      if (scansEl) {
        scansEl.textContent = cleared
          ? 'MISSION CLEARED'
          : 'REQUIRED: ' + requiredScans + (requiredScans === 1 ? ' QR SCAN' : ' QR SCANS');
      }
      if (pillEl) {
        pillEl.textContent = cleared
          ? 'ALARM SILENCED'
          : snoozesUsed > 0
            ? 'PENALTY +' + snoozesUsed + ' ACTIVE'
            : 'RINGING · LOCKED';
      }
      if (snoozeBtn) {
        snoozeBtn.disabled = cleared || snoozesUsed >= 2;
        snoozeBtn.textContent =
          snoozesUsed >= 2 ? 'Max Snoozes Hit (2/2)' : 'Test Snooze (+1 Scan Penalty)';
      }
      if (scanBtn) {
        scanBtn.textContent = cleared ? 'Reset Alarm Demo' : 'Verify Registered QR';
      }
    }

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        cleared = false;
        activeIdx = Number(btn.getAttribute('data-stage-index')) || 0;
        renderSim();
      });
    });

    if (snoozeBtn) {
      snoozeBtn.addEventListener('click', function () {
        if (cleared || snoozesUsed >= 2) return;
        snoozesUsed += 1;
        requiredScans += 1;
        activeIdx = 2;
        renderSim();
      });
    }

    if (scanBtn) {
      scanBtn.addEventListener('click', function () {
        if (cleared) {
          cleared = false;
          snoozesUsed = 0;
          requiredScans = 1;
          activeIdx = 0;
        } else if (requiredScans > 1) {
          requiredScans -= 1;
          activeIdx = 1;
        } else {
          cleared = true;
          activeIdx = 3;
        }
        renderSim();
      });
    }

    renderSim();
  }

  // FAQ Accordion
  document.querySelectorAll('[data-wb-faq-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var icon = btn.querySelector('.wb-faq-icon');
      if (icon) icon.textContent = expanded ? '+' : '−';
      if (panel) panel.hidden = expanded;
    });
  });
})();
