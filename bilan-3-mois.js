/* AXE · Le bilan des 3 mois, annoncé clairement
   ------------------------------------------------------------------
   À la fin des mois 3, 6, 9… (les 7 derniers jours du mois), la page renvoie le
   sportif vers un nouveau diagnostic, puis vers son bilan du mois. Sans explication, ça ressemble à une
   première connexion et il croit avoir tout perdu. Ce script le lui dit :
   un écran d'accueil « Ton bilan des 3 mois », puis un bandeau qui reste en
   haut du diagnostic.

   Il ne change rien au fonctionnement : il lit seulement ce que la page a
   déjà chargé (window.axeRider et axeEtape) et ne s'affiche que si
     - l'étape est le diagnostic,
     - ET un diagnostic a déjà été fait (sinon c'est vraiment la première fois).

   À ajouter juste avant </body> de protocole-axe.html et protocole-mental-axe.html :
     <script src="bilan-3-mois.js"></script>
*/
(function () {
  var MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août',
              'septembre','octobre','novembre','décembre'];

  function prenomDe(r) {
    try {
      var p = typeof r.profil === 'string' ? JSON.parse(r.profil) : r.profil;
      if (p && p.prenom) return String(p.prenom);
    } catch (e) {}
    return r.nom ? String(r.nom).split(' ')[0] : '';
  }
  function dateLongue(iso) {
    var p = String(iso || '').slice(0, 10).split('-');
    if (p.length < 3) return '';
    return Number(p[2]) + ' ' + MOIS[Number(p[1]) - 1];
  }
  function ecart(iso) {          // nombre de mois entiers depuis le dernier diagnostic (3 au minimum)
    var p = String(iso || '').slice(0, 10).split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var n = new Date();
    var m = (n.getFullYear() - d.getFullYear()) * 12 + (n.getMonth() - d.getMonth());
    if (n.getDate() < d.getDate()) m--;
    return isNaN(m) || m < 3 ? 3 : m;
  }
  function echappe(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function bandeau(depuis) {
    if (document.getElementById('axeBilanBandeau')) return;
    var b = document.createElement('div');
    b.id = 'axeBilanBandeau';
    b.style.cssText = 'position:sticky;top:0;z-index:9000;background:#C9A227;color:#0A0907;' +
      'font:600 14px/1.45 "DM Sans",system-ui,sans-serif;text-align:center;padding:11px 16px';
    b.textContent = 'Bilan des 3 mois · étape 1 sur 2 : le diagnostic. Ensuite, ton bilan du mois.';
    document.body.insertBefore(b, document.body.firstChild);
  }

  /* Le bilan ne repasse pas par l'inscription : sa fiche (prénom, âge, jours, niveau)
     est reprise de son dernier diagnostic, et on l'emmène directement aux questions.
     C'est le même chemin que la page prend déjà quand un ancien diagnostic est illisible. */
  function versDiagnostic(r) {
    try {
      var p = typeof r.profil === 'string' ? JSON.parse(r.profil) : (r.profil || {});
      if (p.prenom) state.prenom = p.prenom;
      if (typeof p.age !== 'undefined') state.age = p.age;
      if (p.naissance) state.naissance = p.naissance;
      if (p.niveau) state.level = p.niveau;
      if (Array.isArray(p.jours) && 'trainingDays' in state) state.trainingDays = p.jours;
      else if (typeof p.jours === 'number' && typeof joursParDefaut === 'function' && 'trainingDays' in state)
        state.trainingDays = joursParDefaut(p.jours);
      if (typeof p.salle !== 'undefined' && 'gym' in state) state.gym = p.salle;
      if (r.mois) state.month = r.mois;
      var champ = document.getElementById('prenomRider');
      if (champ) champ.value = state.prenom || '';
      if (typeof rebuildSportContent === 'function') rebuildSportContent();
      go('diag');
    } catch (e) {
      try { go('profil'); } catch (e2) {}
    }
    window.scrollTo(0, 0);
  }

  function accueil(r) {
    var prenom = prenomDe(r);
    var depuis = dateLongue(r.date_diag);
    var d = document.createElement('div');
    d.id = 'axeBilanAccueil';
    d.setAttribute('role', 'dialog');
    d.style.cssText = 'position:fixed;inset:0;z-index:99990;background:#0A0907;display:flex;' +
      'align-items:center;justify-content:center;padding:28px;overflow:auto';
    d.innerHTML =
      '<div style="width:100%;max-width:380px;text-align:center;color:#E8E2D8;' +
      'font-family:\'DM Sans\',system-ui,sans-serif">' +
      '<div style="font-size:11px;letter-spacing:.28em;color:#C9A227;font-weight:700">BILAN DES 3 MOIS</div>' +
      '<div style="font-family:\'Bebas Neue\',Impact,sans-serif;font-size:40px;line-height:1;' +
      'letter-spacing:.02em;margin:14px 0 18px">' +
      (prenom ? echappe(prenom.toUpperCase()) + ',<br>' : '') +
      'C\'EST L\'HEURE DE TON BILAN.</div>' +
      '<p style="font-size:15.5px;line-height:1.6;color:rgba(232,226,216,.82);margin:0 0 14px">' +
      'Ton mois ' + (Number(r.mois) || 3) + ' se termine. Deux étapes, une seule fois :</p>' +
      '<p style="font-size:15.5px;line-height:1.6;color:rgba(232,226,216,.82);margin:0 0 14px;text-align:left">' +
      '<b style="color:#C9A227">1.</b> Le diagnostic, les mêmes questions qu\'au début' +
      (depuis ? ' (le dernier date du ' + echappe(depuis) + ')' : '') + ', pour voir ce qui a bougé.<br>' +
      '<b style="color:#C9A227">2.</b> Ton bilan du mois : ce qui a marché, ce qui bloque encore.</p>' +
      '<p style="font-size:15.5px;line-height:1.6;color:rgba(232,226,216,.82);margin:0 0 14px">' +
      '<b style="color:#E8E2D8">Rien n\'est perdu.</b> Ton rituel, tes séances, ta routine ' +
      'd\'avant-départ et tes notes sont gardés.</p>' +
      '<p style="font-size:15.5px;line-height:1.6;color:rgba(232,226,216,.82);margin:0 0 24px">' +
      'Réponds comme tu te sens aujourd\'hui, pas comme il y a 3 mois. Ton mois ' +
      ((Number(r.mois) || 3) + 1) + ' se construit ensuite sur ces deux étapes.</p>' +
      '<button type="button" id="axeBilanGo" style="width:100%;padding:15px;border:none;border-radius:6px;' +
      'background:#C9A227;color:#0A0907;font:600 15.5px \'DM Sans\',system-ui,sans-serif;cursor:pointer">' +
      'Commencer mon bilan</button>' +
      '<div style="margin-top:14px;font-size:12px;color:rgba(232,226,216,.45)">Une dizaine de minutes en tout.</div>' +
      '</div>';
    document.body.appendChild(d);
    document.documentElement.style.overflow = 'hidden';
    document.getElementById('axeBilanGo').onclick = function () {
      d.remove();
      document.documentElement.style.overflow = '';
      bandeau(depuis);
      versBilanDuMois();
      versDiagnostic(r);
    };
    // si le sportif revient sur l'écran d'accueil, il n'y lit pas « inscription »
    var btn = document.querySelector('#hero .cta-row .btn');
    if (btn) {
      btn.textContent = 'Commencer mon bilan';
      btn.onclick = function () { versDiagnostic(r); };
    }
  }

  /* Étape 2 : le diagnostic enregistré, on l'emmène directement à son bilan du mois.
     Sans ça, il croit avoir tout fini et son mois suivant ne s'ouvre pas. */
  function versBilanDuMois(){
    var avant = window.ouvrirApresDiagnostic;
    if(typeof avant !== 'function' || avant.__axeBilan) return;
    var apres = function(){
      try{ if(typeof buildProgram === 'function') buildProgram(); }catch(e){}
      var b = document.getElementById('axeBilanBandeau');
      if(b) b.textContent = 'Bilan des 3 mois · étape 2 sur 2 : ton bilan du mois. C\'est lui qui ouvre ton mois suivant.';
      try{
        if(typeof rapportOuvert === 'function' && rapportOuvert()){ go('report'); window.scrollTo(0,0); return; }
      }catch(e){}
      if(b) b.remove();
    };
    apres.__axeBilan = true;
    window.ouvrirApresDiagnostic = apres;
    // le bilan du mois envoyé, les deux étapes sont faites : le bandeau s'en va
    var envoi = window.submitReport;
    if(typeof envoi === 'function' && !envoi.__axeBilan){
      var fin = function(){
        // le bandeau ne s'en va que si le bilan est vraiment parti
        var res = envoi.apply(this, arguments);
        Promise.resolve(res).then(function(ok){
          if(ok === false) return;
          var b = document.getElementById('axeBilanBandeau'); if(b) b.remove();
        });
        return res;
      };
      fin.__axeBilan = true;
      window.submitReport = fin;
    }
  }

  var essais = 0;
  var minuteur = setInterval(function () {
    essais++;
    if (essais > 80) { clearInterval(minuteur); return; }   // 20 secondes maximum
    var r = window.axeRider;
    if (!r) return;
    clearInterval(minuteur);
    var etape = '';
    try { etape = axeEtape; } catch (e) { return; }
    if (etape !== 'diagnostic' || !r.date_diag) return;   // vraie première fois : on ne dit rien
    if (document.getElementById('axeVerrou')) return;     // l'écran du code est encore ouvert
    accueil(r);
  }, 250);
})();
