// Email before download: asks for an email before any template download, with an optional box to join Steph's list.
// Only emails with the box checked go to her Brevo list, through the Brevo sign-up form below.
// After that this browser remembers the visitor: for good if they joined, for the visit if they didn't.
(function () {
  // Brevo sign-up form address: Brevo > Marketing > Forms > your form > Share > HTML code,
  // the action="..." of the <form>. While it is empty, downloads work with no email step.
  var FORM_URL = '';
  var KEY = 'sz-email-ok';

  var preview = /[?&]descarga=prueba\b/.test(location.search);
  if (!FORM_URL && !preview) return;

  var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = en ? {
    title: 'Before you download',
    lead: 'Type your email to download the template.',
    email: 'Your email',
    consent: 'I want to receive emails from Stephanie Zavala with new resources and news. I can unsubscribe at any time.',
    privacy: 'Privacy notice', privacyHref: 'privacy.html',
    go: 'Download', cancel: 'Cancel',
    badEmail: 'Type a valid email.', sending: 'Sending…'
  } : {
    title: 'Antes de descargar',
    lead: 'Escribe tu correo para descargar la plantilla.',
    email: 'Tu correo',
    consent: 'Quiero recibir correos de Stephanie Zavala con recursos nuevos y novedades. Puedo darme de baja cuando quiera.',
    privacy: 'Aviso de privacidad', privacyHref: 'privacidad.html',
    go: 'Descargar', cancel: 'Cancelar',
    badEmail: 'Escribe un correo válido.', sending: 'Enviando…'
  };

  function remembered() {
    try { return !preview && (localStorage.getItem(KEY) === '1' || sessionStorage.getItem(KEY) === '1'); } catch (e) { return false; }
  }
  function remember(joined) {
    try { (joined ? localStorage : sessionStorage).setItem(KEY, '1'); } catch (e) {}
  }

  var dlg = document.createElement('dialog');
  dlg.className = 'gate';
  dlg.setAttribute('aria-labelledby', 'gate-title');
  dlg.innerHTML =
    '<form class="gate-form" novalidate>' +
    '<h2 id="gate-title"></h2><p class="gate-lead"></p>' +
    '<label class="gate-label" for="gate-email"></label>' +
    '<input id="gate-email" name="EMAIL" type="email" autocomplete="email" required>' +
    '<label class="gate-check"><input type="checkbox" name="OPT_IN" value="1"> <span></span></label>' +
    '<p class="gate-privacy"><a target="_blank" rel="noopener"></a></p>' +
    '<p class="gate-error" role="alert" aria-live="polite"></p>' +
    '<p class="actions"><button class="btn" type="submit"></button><button class="btn ghost" type="button" value="cancel"></button></p>' +
    '</form>';
  dlg.querySelector('h2').textContent = T.title;
  dlg.querySelector('.gate-lead').textContent = T.lead;
  dlg.querySelector('.gate-label').textContent = T.email;
  dlg.querySelector('.gate-check span').textContent = T.consent;
  var priv = dlg.querySelector('.gate-privacy a');
  priv.textContent = T.privacy;
  priv.href = T.privacyHref;
  var go = dlg.querySelector('button[type=submit]');
  var cancel = dlg.querySelector('button[value=cancel]');
  go.textContent = T.go;
  cancel.textContent = T.cancel;
  document.body.appendChild(dlg);

  var form = dlg.querySelector('form');
  var email = form.querySelector('#gate-email');
  var box = form.querySelector('input[type=checkbox]');
  var err = form.querySelector('.gate-error');
  var pending = null;

  function download(a) {
    var x = document.createElement('a');
    x.href = a.href;
    x.setAttribute('download', a.getAttribute('download') || '');
    x.setAttribute('data-gate-ok', '');
    document.body.appendChild(x);
    x.click();
    x.remove();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[download]');
    if (!a || a.hasAttribute('data-gate-ok') || remembered()) return;
    e.preventDefault();
    pending = a;
    err.textContent = '';
    go.disabled = false;
    go.textContent = T.go;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    email.focus();
  });

  cancel.addEventListener('click', function () { dlg.close(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { err.textContent = T.badEmail; email.focus(); return; }
    err.textContent = '';
    go.disabled = true;
    go.textContent = T.sending;
    var data = new FormData();
    data.append('EMAIL', email.value.trim());
    data.append('OPT_IN', '1');
    data.append('email_address_check', '');
    data.append('locale', en ? 'en' : 'es');
    var joined = box.checked;
    var sent = (preview || !joined) ? Promise.resolve() : fetch(FORM_URL, { method: 'POST', mode: 'no-cors', body: data });
    sent.then(function () { remember(joined); }, function () {}).then(function () {
      dlg.close();
      if (pending) download(pending);
      pending = null;
    });
  });
})();
