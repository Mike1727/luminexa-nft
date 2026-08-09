(function () {
  'use strict';

  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  ['connectWalletBtn', 'heroBidBtn'].forEach(function (id) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', function () {
      showToast('Wallet connection demo — coming soon');
    });
  });

  var navToggle = document.getElementById('navToggle');
  var header = document.querySelector('.site-header');
  if (navToggle && header) {
    navToggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('#main-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var countdownEl = document.getElementById('heroCountdown');
  if (countdownEl) {
    var auctionEnd = Date.now() + (7 * 3600 + 42 * 60 + 18) * 1000;

    function tick() {
      var remaining = auctionEnd - Date.now();
      if (remaining <= 0) {
        countdownEl.textContent = '00:00:00';
        clearInterval(intervalId);
        return;
      }
      var totalSeconds = Math.floor(remaining / 1000);
      var hours = Math.floor(totalSeconds / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;
      var pad = function (n) { return String(n).padStart(2, '0'); };
      countdownEl.textContent = pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
    }

    tick();
    var intervalId = setInterval(tick, 1000);
  }

  var form = document.getElementById('applyForm');
  if (form) {
    var successBox = document.getElementById('formSuccess');

    var validators = {
      fullName: function (v) { return v.trim().length >= 2; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
      portfolio: function (v) {
        try { var u = new URL(v.trim()); return u.protocol === 'http:' || u.protocol === 'https:'; }
        catch (e) { return false; }
      },
      category: function (v) { return v.trim().length > 0; },
      about: function (v) { return v.trim().length >= 20; },
      agree: function (v) { return v === true; }
    };

    var messages = {
      fullName: 'Please enter your full name (at least 2 characters).',
      email: 'Please enter a valid email address.',
      portfolio: 'Please enter a valid URL, including https://',
      category: 'Please select a category.',
      about: 'Tell us a bit more — at least 20 characters.',
      agree: 'You must confirm you hold rights to your work.'
    };

    function validateField(name) {
      var field = form.elements[name];
      var errorEl = document.getElementById('err-' + name);
      var row = field.closest('.form-row');
      var value = field.type === 'checkbox' ? field.checked : field.value;
      var isValid = validators[name](value);

      if (row) row.classList.toggle('is-invalid', !isValid);
      if (errorEl) errorEl.textContent = isValid ? '' : messages[name];
      return isValid;
    }

    Object.keys(validators).forEach(function (name) {
      var field = form.elements[name];
      if (!field) return;
      var evt = (field.tagName === 'SELECT' || field.type === 'checkbox') ? 'change' : 'input';
      field.addEventListener(evt, function () { validateField(name); });
      field.addEventListener('blur', function () { validateField(name); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allValid = Object.keys(validators).every(validateField);

      if (!allValid) {
        var firstInvalid = form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        if (successBox) successBox.hidden = true;
        return;
      }

      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      Object.keys(validators).forEach(function (name) {
        var row = form.elements[name].closest('.form-row');
        if (row) row.classList.remove('is-invalid');
        var errorEl = document.getElementById('err-' + name);
        if (errorEl) errorEl.textContent = '';
      });
    });
  }
})();
