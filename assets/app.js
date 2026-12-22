/* RABWA Tennis Camp — minimal vanilla JS: nav toggle, WhatsApp registration, year stamp */

(function () {
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('main-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- registration form -> WhatsApp deep link -------------------------------
  // Nothing is stored server-side: the form composes a message and opens WhatsApp.
  var CAMP_WA = '201000000000'; // TODO(owner): replace with the camp's real WhatsApp number

  var form = document.getElementById('reg-form');
  if (form) {
    var priceOut = document.getElementById('price-out');

    var PRICES = {
      performance: 9500,
      junior: 6500
    };
    var WEEK_PRICES = {
      performance: 5200,
      junior: 3600
    };

    function recalc() {
      var group = form.querySelector('input[name="group"]:checked');
      var weeks = form.querySelectorAll('input[name="weeks"]:checked').length;
      var total = 0;
      if (group) {
        var g = group.value.indexOf('Performance') === 0 ? 'performance' : 'junior';
        total = weeks >= 2 ? PRICES[g] : WEEK_PRICES[g];
      }
      if (priceOut) {
        priceOut.textContent = total
          ? 'EGP ' + total.toLocaleString('en-US') + ' (deposit EGP ' + Math.round(total / 2).toLocaleString('en-US') + ')'
          : 'Select a group and at least one week';
      }
      return total;
    }

    form.addEventListener('change', recalc);
    form.addEventListener('input', recalc);
    recalc();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var d = new FormData(form);
      var get = function (k) { return (d.get(k) || '').toString().trim(); };
      var weeks = [];
      form.querySelectorAll('input[name="weeks"]:checked').forEach(function (c) {
        weeks.push(c.value);
      });

      var lines = [
        'RABWA TENNIS CAMP — registration',
        '',
        'Player: ' + get('player') + ' (' + get('age') + ')',
        'Group: ' + get('group'),
        'Weeks: ' + weeks.join(' + '),
        'Level: ' + get('level'),
        'Parent / guardian: ' + get('parent'),
        'Phone: ' + get('phone'),
        'Email: ' + get('email'),
        'Medical notes: ' + (get('medical') || 'none declared'),
        'Emergency contact: ' + get('emergency'),
        'Payment method: ' + get('payment'),
        'Photo consent: ' + (form.querySelector('#consent-media').checked ? 'yes' : 'no'),
        'Estimated total: ' + (priceOut ? priceOut.textContent : ''),
        '',
        'Waiver accepted: yes'
      ];

      var url = 'https://wa.me/' + CAMP_WA + '?text=' + encodeURIComponent(lines.join('\n'));
      var done = document.getElementById('reg-done');
      if (done) {
        done.hidden = false;
        done.querySelector('a.wa-link').href = url;
      }
      window.open(url, '_blank', 'noopener');
    });
  }
})();
