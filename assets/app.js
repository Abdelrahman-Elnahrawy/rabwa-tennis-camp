/* RABWA Tennis Camp — minimal vanilla JS: nav toggle, WhatsApp registration, price calculation */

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
  var CAMP_WA = '201103660450';

  /* Weekly rate card. Fees are quoted and paid PER WEEK only — no daily rates are published.
     `standard` is the list price; `weekly` is what the player pays after the 10% discount.
     Booking BOTH weeks takes a further 10% off the two-week total (TWO_WEEK below).
     Change a number here and the visible table on pricing.html must change too. */
  var DISCOUNT = 0.10;
  var TWO_WEEK = 0.10;
  var PLANS = {
    performance: [
      { value: 'Performance — 5 days a week', weekly: 4320, standard: 4800 },
      { value: 'Performance — 3 days a week', weekly: 2916, standard: 3240 }
    ],
    junior: [
      { value: 'Junior — 3 days a week', weekly: 2268, standard: 2520 },
      { value: 'Junior — 5 days a week', weekly: 3348, standard: 3720 }
    ]
  };

  var form = document.getElementById('reg-form');
  if (form) {
    var priceOut = document.getElementById('price-out');
    var attendance = document.getElementById('attendance');
    var weeksBoxes = form.querySelectorAll('input[name="weeks"]');

    function currentGroup() {
      var g = form.querySelector('input[name="group"]:checked');
      if (!g) return null;
      return g.value.indexOf('Performance') === 0 ? 'performance' : 'junior';
    }

    function planFor(value, group) {
      var list = PLANS[group] || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].value === value) return list[i];
      }
      return null;
    }

    function weeksCount() {
      var n = 0;
      weeksBoxes.forEach(function (b) { if (b.checked) n += 1; });
      return n;
    }

    function rebuildPlans() {
      if (!attendance) return;
      var group = currentGroup();
      attendance.innerHTML = '';
      var blank = document.createElement('option');
      blank.value = '';
      blank.textContent = group ? 'Select attendance…' : 'Choose a group first';
      attendance.appendChild(blank);
      (PLANS[group] || []).forEach(function (p) {
        var o = document.createElement('option');
        o.value = p.value;
        o.textContent = p.value.split('— ')[1] + ' — EGP ' + p.weekly.toLocaleString('en-US') + ' per week · both weeks EGP ' + twoWeekTotal(p).toLocaleString('en-US');
        attendance.appendChild(o);
      });
      if (attendance.options.length > 1) attendance.selectedIndex = 1;
      recalc();
    }

    function twoWeekTotal(p) {
      return Math.round(p.weekly * 2 * (1 - TWO_WEEK));
    }

    function recalc() {
      var plan = planFor(attendance ? attendance.value : '', currentGroup());
      var w = weeksCount();
      if (!plan || !w) {
        if (priceOut) priceOut.textContent = 'Select a group, attendance and at least one week';
        return null;
      }
      var perWeek = plan.weekly;
      var total, note;
      if (w === 2) {
        total = twoWeekTotal(plan);
        note = ' — 2 × ' + perWeek.toLocaleString('en-US') + ' per week, less extra 10% two-week discount · 10% discount included on each week';
      } else {
        total = perWeek * w;
        note = ' — EGP ' + perWeek.toLocaleString('en-US') + ' per week · 10% discount included';
      }
      if (priceOut) {
        priceOut.textContent = 'EGP ' + total.toLocaleString('en-US') + note;
      }
      return { plan: plan, perWeek: perWeek, total: total, weeks: w };
    }

    form.addEventListener('change', function (e) {
      if (e.target.name === 'group') rebuildPlans();
      else recalc();
    });
    form.addEventListener('input', recalc);
    rebuildPlans();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var calc = recalc();
      var d = new FormData(form);
      var get = function (k) { return (d.get(k) || '').toString().trim(); };
      var weeksList = [];
      weeksBoxes.forEach(function (c) { if (c.checked) weeksList.push(c.value); });
      var isAdult = get('group').indexOf('Performance') === 0;

      var lines = [
        'RABWA TENNIS CAMP — registration',
        '',
        'Player: ' + get('player') + ' (' + get('age') + ')',
        'Group: ' + get('group'),
        'Attendance: ' + get('attendance'),
        'Weeks: ' + weeksList.join(' + '),
        'Level: ' + get('level'),
        'Parent / guardian: ' + get('parent'),
        'Phone: ' + get('phone'),
        'Email: ' + get('email'),
        'Medical notes: ' + (get('medical') || 'none declared'),
        'Emergency contact: ' + get('emergency'),
        'Payment method: ' + get('payment'),
        'Photo consent: ' + (form.querySelector('#consent-media').checked ? 'yes' : 'no'),
        'Estimated total: ' + (calc
          ? 'EGP ' + calc.total.toLocaleString('en-US') + ' for ' + calc.weeks +
            ' week(s), paid weekly at EGP ' + calc.perWeek.toLocaleString('en-US') + ' per week (10% discount included' +
            (calc.weeks === 2 ? ' + extra 10% two-week discount)' : ')')
          : 'see website'),
        'Meals: ' + (isAdult ? 'healthy meals included' : 'snack only (meals not included)'),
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
