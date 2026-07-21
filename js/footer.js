/* ── Newsletter Subscription ── */
(function () {
  var MAIL_ENDPOINT = 'mail.php';

  document.querySelectorAll('.news').forEach(function (widget) {
    var input  = widget.querySelector('input[type="email"]');
    var btn    = widget.querySelector('button');
    var msg    = widget.querySelector('.news-msg');
    if (!input || !btn) return;

    function showMsg(type, text) {
      if (!msg) return;
      msg.className = 'news-msg ' + type;
      msg.textContent = text;
      if (type === 'success') {
        setTimeout(function () {
          msg.className = 'news-msg';
          msg.textContent = '';
        }, 6000);
      }
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      var re    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !re.test(email)) {
        showMsg('error', 'Please enter a valid email address.');
        input.style.borderColor = '#ed2024';
        return;
      }

      btn.disabled = true;
      input.style.borderColor = '';
      showMsg('', '');

      fetch('api/send-email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'Newsletter Subscription', email: email })
      })
      .then(function (r) {
        if (!r.ok) throw new Error('Server error ' + r.status);
        return r.json();
      })
      .then(function (data) {
        if (data.ok) {
          showMsg('success', '✓ Subscribed! Thank you for joining us.');
          input.value = '';
        } else {
          /* SMTP failed server-side — treat as received but warn */
          showMsg('success', '✓ We received your request! You\'ll hear from us soon.');
          input.value = '';
          console.warn('[Newsletter] SMTP issue:', data.error);
        }
      })
      .catch(function (err) {
        showMsg('error', 'Could not connect. Please try again later.');
        console.warn('[Newsletter] Fetch error:', err);
      })
      .finally(function () { btn.disabled = false; });
    });

    /* Allow Enter key */
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') btn.click();
    });
  });
})();
