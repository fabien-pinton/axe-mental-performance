/* AXE Mental Performance® · consentement aux cookies
   ------------------------------------------------------------------
   Google Analytics, Google Ads et le pixel Meta ne se chargent QU'APRÈS
   un « Accepter ». Avant ça, rien ne part vers Google ni vers Meta : c'est
   ce que demande la CNIL pour des traceurs de mesure et de publicité.

   « Refuser » est aussi simple qu'« Accepter », sur le même écran.
   Le choix est gardé 6 mois sur l'appareil, puis redemandé.
   Le lien « Gérer mes cookies » du pied de page rouvre la question :
   il appelle axeCookies().

   Pour ajouter cette gestion à une page : une seule ligne avant </body>
     <script src="/axe-consent.js" defer></script>
*/
(function () {
  var CLE = 'axe_consent_v1';
  var DUREE = 182 * 24 * 3600 * 1000;          // 6 mois
  var GA = 'G-E9LL33EDPP', ADS = 'AW-17960470630', META = '26122160607379448';
  var charge = false;

  function lire() {
    try {
      var c = JSON.parse(localStorage.getItem(CLE) || 'null');
      if (c && (Date.now() - c.t) < DUREE) return c.v;
    } catch (e) {}
    return null;
  }
  function ecrire(v) {
    try { localStorage.setItem(CLE, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function chargerTraceurs() {
    if (charge) return; charge = true;
    // Google Analytics + Google Ads
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA);
    gtag('config', ADS);
    // Pixel Meta
    !function (f, b, e, v, n, t, s2) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s2 = b.getElementsByTagName(e)[0]; s2.parentNode.insertBefore(t, s2);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META);
    fbq('track', 'PageView');
  }

  var CSS = '#axeck{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:560px;margin:0 auto;' +
    'background:#1A1612;color:#FDFAF5;border:1px solid rgba(201,169,78,.45);border-radius:12px;padding:18px 18px 16px;' +
    'font:14.5px/1.55 "DM Sans",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.35)}' +
    '#axeck b{display:block;font-size:15.5px;margin-bottom:4px;color:#E2C77E}' +
    '#axeck p{margin:0;color:rgba(253,250,245,.78)}' +
    '#axeck a{color:#E2C77E}' +
    '#axeck .r{display:flex;gap:10px;margin-top:14px}' +
    '#axeck button{flex:1;padding:12px 10px;border-radius:7px;font:600 14.5px/1.2 inherit;font-family:inherit;cursor:pointer;' +
    'border:1px solid rgba(253,250,245,.4);background:transparent;color:#FDFAF5}' +
    '#axeck button.ok{background:#FDFAF5;color:#1A1612;border-color:#FDFAF5}';

  function bandeau() {
    if (document.getElementById('axeck')) return;
    if (!document.getElementById('axeck-css')) {
      var st = document.createElement('style'); st.id = 'axeck-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var d = document.createElement('div');
    d.id = 'axeck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<b>Vous choisissez.</b>' +
      '<p>Avec votre accord, j’utilise Google et Meta pour mesurer les visites et savoir quelles publicités vous ont amené ici. ' +
      'Sans votre accord, rien n’est déposé, et le site fonctionne exactement pareil. ' +
      '<a href="/confidentialite.html#cookies">En savoir plus</a></p>' +
      '<div class="r"><button type="button" class="non">Refuser</button><button type="button" class="ok">Accepter</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ok').onclick = function () { ecrire('oui'); d.remove(); chargerTraceurs(); };
    d.querySelector('.non').onclick = function () {
      var avant = lire(); ecrire('non'); d.remove();
      // les traceurs déjà chargés sur cette page ne se déchargent pas : on recharge
      if (avant === 'oui' && charge) location.reload();
    };
  }

  window.axeCookies = function () { bandeau(); return false; };

  function demarrer() {
    var v = lire();
    if (v === 'oui') chargerTraceurs();
    else if (v === null) bandeau();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
