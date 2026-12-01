/* AXE · les portes du tableau de bord
   L'accueil ne montre plus tout d'un coup : il ouvre sur des portes (Physique, Mental,
   Quotidien), chacune avec le nombre de choses à faire AUJOURD'HUI. Un geste validé
   aujourd'hui sort du compte le jour même.
   La page hôte marque chaque bloc du tableau de bord avec data-porte="accueil|mental|
   physique|quotidien" (plusieurs possibles, séparés par un espace) et appelle :
     AxePortes.init({ portes:['physique','mental','quotidien'] })
     AxePortes.maj({ quotidien:[lignes], mental:[lignes], physique:[lignes],
                     hier:{quotidien:[], physique:[]}, etat:'ok'|'pause'|'attente' })
   Une ligne : { titre, sous, court, ecran } (ouvre un écran) ou { ..., aller } (va au bloc). */
(function(){
  var INFO = {
    physique:  { nom:'PHYSIQUE',  quoi:'Tes séances de la semaine, à valider une fois faites.',
                 vide:'Pas de séance aujourd\'hui. Récupère, c\'est aussi de l\'entraînement.' },
    mental:    { nom:'MENTAL',    quoi:'Ton exercice du mois, ton rendez-vous du dimanche et ce que tu as construit.',
                 vide:'Rien à faire ici aujourd\'hui. Ton exercice du mois reste là si tu veux le relire.' },
    quotidien: { nom:'QUOTIDIEN', quoi:'Les petits gestes de tous les jours : le rituel du matin, le film du soir, ton boss du start.',
                 vide:'Tes gestes du jour sont faits. À demain.' }
  };
  var CSS = ''
  + '.axe-cache{display:none!important}'
  + '.portes{display:grid;gap:10px;margin:0 0 26px}'
  + '.portes-head{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--dim);font-weight:700;margin-bottom:2px}'
  + '.porte{display:flex;align-items:center;gap:16px;width:100%;text-align:left;cursor:pointer;font-family:inherit;color:var(--ink);'
  +   'background:rgba(255,255,255,.55);border:1.5px solid var(--line-strong);border-left:5px solid var(--pc);border-radius:8px;padding:16px 18px;transition:.2s var(--ease)}'
  + '.porte:hover{transform:translateY(-2px);border-color:var(--pc)}'
  + '.porte .po-nb{flex-shrink:0;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
  +   'background:var(--pc);color:var(--cream);font-family:"Bebas Neue";font-size:28px;line-height:1;padding-top:3px}'
  + '.porte.zero .po-nb{background:none;border:1.5px solid var(--line-strong);color:var(--dim);font-family:"DM Sans";font-size:20px;padding-top:0}'
  + '.porte .po-txt{flex:1;min-width:0}'
  + '.porte .po-txt b{display:block;font-family:"Bebas Neue";font-size:24px;letter-spacing:.06em;line-height:1.05;color:var(--pc)}'
  + '.porte .po-txt small{display:block;font-size:13px;color:var(--ink);margin-top:3px;line-height:1.4}'
  + '.porte.zero .po-txt small{color:var(--dim)}'
  + '.porte .po-go{font-size:20px;color:var(--pc);flex-shrink:0}'
  + '.porte.p-physique,.porte-tete.p-physique{--pc:var(--physique)}'
  + '.porte.p-mental,.porte-tete.p-mental{--pc:var(--mental)}'
  + '.porte.p-quotidien,.porte-tete.p-quotidien{--pc:var(--gold)}'
  + '.porte-tete{margin:0 0 24px}'
  + '.pt-retour{background:none;border:none;font-family:inherit;font-size:14px;font-weight:600;color:var(--dim);cursor:pointer;padding:6px 0;margin-bottom:8px}'
  + '.pt-retour:hover{color:var(--ink)}'
  + '.pt-titre{font-family:"Bebas Neue";font-size:34px;letter-spacing:.05em;line-height:1;color:var(--pc);border-left:5px solid var(--pc);padding-left:12px}'
  + '.pt-quoi{font-size:13.5px;color:var(--dim);margin:8px 0 16px;line-height:1.5}'
  + '.cols>div{min-width:0}'
  + '.dash[data-porte-actif="mental"] .cols,.dash[data-porte-actif="physique"] .cols{grid-template-columns:1fr}';

  var cfg = { portes:['mental','quotidien'] }, actuelle = 'accueil', donnees = null;

  function $(id){ return document.getElementById(id); }
  function nbTxt(p, n){
    if(p === 'physique') return n + ' séance' + (n > 1 ? 's' : '');
    return n + ' à faire';
  }
  function ligneHtml(l){
    var action = l.ecran ? ("go('" + l.ecran + "')") : ("allerVers('" + l.aller + "')");
    return '<button class="todo-line" onclick="' + action + '">'
         + '<span class="tl-txt">' + l.titre + '<small>' + l.sous + '</small></span>'
         + '<span class="tl-go">→</span></button>';
  }

  function rendreAccueil(){
    var z = $('portesZone'); if(!z) return;
    var d = donnees || {}, h = '<div class="portes-head">Aujourd\'hui</div>';
    cfg.portes.forEach(function(p){
      var l = d[p] || [], n = l.length, sous;
      if(d.etat === 'attente')    sous = 'Ça démarre bientôt';
      else if(d.etat === 'pause') sous = 'Pause anniversaire';
      else if(!n)                 sous = 'Rien aujourd\'hui';
      else if(p === 'physique')   sous = nbTxt(p, n) + ' aujourd\'hui';
      else                        sous = l.map(function(x){ return x.court || x.titre; }).join(' · ');
      h += '<button class="porte p-' + p + (n ? '' : ' zero') + '" onclick="AxePortes.ouvrir(\'' + p + '\')"'
         + ' aria-label="' + INFO[p].nom + ', ' + (n ? nbTxt(p, n) : 'rien à faire') + '">'
         + '<span class="po-nb">' + (n ? n : '✓') + '</span>'
         + '<span class="po-txt"><b>' + INFO[p].nom + '</b><small>' + sous + '</small></span>'
         + '<span class="po-go">→</span></button>';
    });
    z.innerHTML = h;
  }

  function rendreTete(){
    var t = $('porteTete'); if(!t || actuelle === 'accueil') return;
    var d = donnees || {}, l = d[actuelle] || [], hier = (d.hier || {})[actuelle] || [];
    t.className = 'porte-tete p-' + actuelle;
    var h = '<button class="pt-retour" onclick="AxePortes.ouvrir(\'accueil\')">‹ Accueil</button>'
          + '<div class="pt-titre">' + INFO[actuelle].nom + '</div>'
          + '<p class="pt-quoi">' + INFO[actuelle].quoi + '</p>';
    if(d.etat === 'ok'){
      if(l.length){
        h += '<div class="todo-box"><div class="todo-head">À faire aujourd\'hui</div>';
        l.forEach(function(x){ h += ligneHtml(x); });
        h += '</div>';
      } else {
        h += '<div class="todo-box"><div class="todo-fini"><span><b>' + INFO[actuelle].vide + '</b></span></div></div>';
      }
      if(hier.length){
        h += '<div class="todo-box hier"><div class="todo-head">Hier, tu n\'as pas validé</div>';
        hier.forEach(function(x){
          h += x.aller ? ligneHtml(x)
             : '<div class="todo-line fige"><span class="tl-txt">' + x.titre + '<small>' + x.sous + '</small></span></div>';
        });
        h += '</div>';
      }
    }
    t.innerHTML = h;
  }

  function appliquer(){
    var dash = document.querySelector('#dash .dash');
    if(dash) dash.setAttribute('data-porte-actif', actuelle);
    document.querySelectorAll('#dash [data-porte]').forEach(function(el){
      var l = el.getAttribute('data-porte').split(/\s+/);
      el.classList.toggle('axe-cache', l.indexOf(actuelle) < 0);
    });
  }

  function ouvrir(p, garderScroll){
    actuelle = (p === 'accueil' || cfg.portes.indexOf(p) >= 0) ? p : 'accueil';
    appliquer();
    rendreTete();
    if(!garderScroll) window.scrollTo({ top:0, behavior:'instant' });
  }

  /* allerVers() vise un bloc qui peut être derrière une autre porte : on ouvre la bonne. */
  function montrer(id){
    var el = $(id); if(!el) return;
    var porte = el.closest('[data-porte]');
    if(!porte) return;
    var l = porte.getAttribute('data-porte').split(/\s+/);
    if(l.indexOf(actuelle) < 0){
      var cible = l.filter(function(x){ return x === 'accueil' || cfg.portes.indexOf(x) >= 0; })[0];
      if(cible) ouvrir(cible, true);
    }
  }

  function init(o){
    cfg = o || cfg;
    if(!$('axePortesCss')){
      var s = document.createElement('style'); s.id = 'axePortesCss'; s.textContent = CSS;
      document.head.appendChild(s);
    }
    ouvrir('accueil', true);
  }

  function maj(d){
    donnees = d || {};
    rendreAccueil();
    rendreTete();
  }

  window.AxePortes = { init:init, maj:maj, ouvrir:ouvrir, montrer:montrer,
                       actuelle:function(){ return actuelle; },
                       compte:function(p){ return ((donnees || {})[p] || []).length; } };
})();
