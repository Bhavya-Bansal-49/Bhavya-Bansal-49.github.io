(function () {
  'use strict';

  var SITE = 'https://bhavya-bansal-49.github.io/';
  var CALL = 'https://calendly.com/bhavyabansalai/30min';

  function siteUrl() {
    try {
      var onWeb = location.protocol === 'https:' || location.protocol === 'http:';
      var preview = /claude|localhost|127\.0\.0\.1/.test(location.hostname);
      if (onWeb && !preview) return location.origin + '/';
    } catch (e) {}
    return SITE;
  }

  /* Copy a summary a recruiter can forward to a hiring manager */
  var copyBtn = document.getElementById('copy-summary');
  if (copyBtn) {
    var status = document.getElementById('copy-status');
    var fallback = document.getElementById('copy-fallback');
    var url = siteUrl();
    var text = [
      'Bhavya Bansal, Senior Product Manager (AI)',
      '7+ years shipping AI products in regulated consumer marketplaces: RAG support automation, agents gated on evals, ranking, and fraud models.',
      'Most recently Senior PM, GenAI at Credible (2023 to 2026). Before that JustAnswer, Express Scripts, and Udaan.',
      'Austin, TX. Open to remote, New York, or San Francisco. Available now.',
      'Portfolio: ' + url,
      'Resume: ' + url + 'Bhavya-Bansal-Resume.pdf',
      'Book a call: ' + CALL
    ].join('\n');
    var timer;

    function showFallback() {
      if (!fallback) return;
      var area = fallback.querySelector('textarea');
      area.value = text;
      fallback.hidden = false;
      area.focus();
      area.select();
      status.textContent = 'Copying is blocked here. The summary is selected below, so press Ctrl+C or Cmd+C.';
    }

    copyBtn.addEventListener('click', function () {
      try {
        navigator.clipboard.writeText(text).then(function () {
          status.textContent = 'Summary copied. Paste it into an email or your ATS.';
          clearTimeout(timer);
          timer = setTimeout(function () { status.textContent = ''; }, 6000);
        }, showFallback);
      } catch (e) {
        showFallback();
      }
    });
  }

  /* How I work: the loop is a tab list */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.loop [role="tab"]'));
  if (tabs.length) {
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  }

  /* Printing opens every case study so the printout is complete */
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.setAttribute('data-was-open', d.open ? '1' : '0'); d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    document.querySelectorAll('details').forEach(function (d) { d.open = d.getAttribute('data-was-open') === '1'; });
  });
})();
