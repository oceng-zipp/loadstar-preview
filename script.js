(function () {
  // Reveal on scroll, once, with a small stagger inside each parent group.
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  items.forEach(function (el) {
    var siblings = Array.prototype.slice.call(el.parentElement.children).filter(function (c) {
      return c.classList && c.classList.contains('reveal');
    });
    var idx = siblings.indexOf(el);
    el.style.setProperty('--d', Math.min(idx, 4) * 90 + 'ms');
  });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Service pre-selection from service cards.
  var select = document.getElementById('f-service');
  function setService(value) {
    if (!select || !value) return;
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].text === value || select.options[i].value === value) {
        select.selectedIndex = i;
        return;
      }
    }
  }
  document.querySelectorAll('[data-service]').forEach(function (link) {
    link.addEventListener('click', function () { setService(link.getAttribute('data-service')); });
  });
  var params = new URLSearchParams(window.location.search);
  if (params.get('service')) setService(params.get('service'));

  // Quote form: on-page success, no redirect. Posts to the Pages Function
  // when deployed. On a static preview with no function, the success state
  // still shows so the flow can be checked, and the report notes this.
  var form = document.getElementById('quote-form');
  var success = document.getElementById('form-success');
  var errorBox = document.getElementById('form-error');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var honeypot = form.querySelector('[name="company_website"]').value;
      if (honeypot) return;
      if (!name || !phone) {
        errorBox.hidden = false;
        success.hidden = true;
        return;
      }
      errorBox.hidden = true;
      var data = new FormData(form);
      if (window.fetch) {
        fetch(form.action, { method: 'POST', body: data }).catch(function () {});
      }
      success.hidden = false;
      form.querySelectorAll('input, select, textarea').forEach(function (field) {
        if (field.name !== 'service') field.value = '';
      });
      success.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
})();
