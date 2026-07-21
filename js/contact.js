/* ── Contact Page: form validation + SMTP submission ── */
(function () {
  var MAIL_ENDPOINT = 'mail.php';

  var form     = document.querySelector('form[data-contact]');
  var toast    = document.getElementById('contact-toast');
  var submitBtn = form ? form.querySelector('.btn-submit') : null;
  if (!form) return;

  /* Helper: show / hide field error */
  function setError(input, msg) {
    input.classList.toggle('invalid', !!msg);
    var errEl = input.parentElement.querySelector('.field-error');
    if (errEl) {
      errEl.textContent = msg || '';
      errEl.classList.toggle('show', !!msg);
    }
  }

  function clearError(input) { setError(input, ''); }

  /* Validate the full form — returns true if valid */
  function validate() {
    var ok = true;
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var firstname = form.querySelector('[name="firstname"]');
    var lastname  = form.querySelector('[name="lastname"]');
    var email     = form.querySelector('[name="email"]');
    var phone     = form.querySelector('[name="phone"]');
    var message   = form.querySelector('[name="message"]');

    if (!firstname.value.trim()) { setError(firstname, 'First name is required.'); ok = false; }
    else clearError(firstname);

    if (!lastname.value.trim()) { setError(lastname, 'Last name is required.'); ok = false; }
    else clearError(lastname);

    if (!email.value.trim()) { setError(email, 'Email is required.'); ok = false; }
    else if (!emailRe.test(email.value.trim())) { setError(email, 'Please enter a valid email address.'); ok = false; }
    else clearError(email);

    if (phone && phone.value.trim()) {
      if (!/^\d{10}$/.test(phone.value.trim())) { setError(phone, 'Phone number must be exactly 10 digits.'); ok = false; }
      else clearError(phone);
    } else if (phone) clearError(phone);

    if (!message.value.trim()) { setError(message, 'Please enter your message.'); ok = false; }
    else clearError(message);

    return ok;
  }

  /* Show toast */
  function showToast(type, msg) {
    if (!toast) return;
    toast.className = 'form-toast ' + type;
    toast.textContent = msg;
    toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Live validation */
  form.querySelectorAll('input, textarea').forEach(function (el) {
    el.addEventListener('blur', function () { validate(); });
    el.addEventListener('input', function () {
      /* Phone: show digit-count feedback while typing */
      if (el.name === 'phone') {
        var v = el.value.trim();
        if (v === '') { clearError(el); return; }
        if (!/^\d+$/.test(v)) {
          setError(el, 'Phone number must contain digits only.');
        } else if (v.length < 10) {
          setError(el, 'Phone number must be exactly 10 digits (' + v.length + '/10).');
        } else if (v.length > 10) {
          setError(el, 'Phone number must be exactly 10 digits (too long).');
        } else {
          clearError(el);
        }
        return;
      }
      clearError(el);
    });
  });

  /* Submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    var firstname = form.querySelector('[name="firstname"]').value.trim();
    var lastname  = form.querySelector('[name="lastname"]').value.trim();
    var email     = form.querySelector('[name="email"]').value.trim();
    var phone     = (form.querySelector('[name="phone"]') || {}).value || '';
    var message   = form.querySelector('[name="message"]').value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    var mailtoUrl = 'mailto:hello@zenithenergy.com' +
      '?subject=' + encodeURIComponent('Contact Request from ' + firstname + ' ' + lastname) +
      '&body=' + encodeURIComponent('Name: ' + firstname + ' ' + lastname + '\nEmail: ' + email + '\nPhone: ' + phone.trim() + '\n\nMessage:\n' + message);

    fetch('api/send-email.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formType: 'Contact Page Submission', firstname: firstname, lastname: lastname, email: email, phone: phone.trim(), message: message })
    })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data.ok) {
        showToast('success', 'Thank you! We\'ll be in touch shortly.');
        form.reset();
        form.querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });
      } else {
        showToast('error', (data.error || 'Something went wrong.') + ' Opening mail client fallback...');
        window.location.href = mailtoUrl;
      }
    })
    .catch(function () {
      showToast('error', 'Submission failed. Opening mail client fallback...');
      window.location.href = mailtoUrl;
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 256 256" fill="#fff"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg> Submit Now';
    });
  });
})();

/* ── Banner scroll scale ── */
(function () {
  var img       = document.getElementById('contactBannerImgEl');
  var container = document.getElementById('contactBannerImg');
  if (!img || !container) return;

  function updateScale() {
    var rect     = container.getBoundingClientRect();
    var winH     = window.innerHeight;
    if (rect.top > winH || rect.bottom < 0) return;
    var progress = 1 - (rect.top + rect.height * 0.5) / (winH + rect.height * 0.5);
    progress     = Math.max(0, Math.min(1, progress));
    img.style.transform = 'scale(' + (1 + progress * 0.12) + ')';
  }

  window.addEventListener('scroll', updateScale, { passive: true });
  window.addEventListener('resize', updateScale);
  updateScale();
})();
