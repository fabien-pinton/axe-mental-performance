/* AXE · Le mental, expliqué simplement
   ------------------------------------------------------------------------------------
   Ce fichier ne calcule rien : il explique. Le diagnostic et le programme restent ceux
   des pages protocole-axe.html et protocole-mental-axe.html. Ici, on traduit ce qu'ils
   trouvent en phrases qu'un sportif de 12 ans comme un adulte comprennent du premier
   coup : ce que ça veut dire, pourquoi on fait cet exercice, ce que ça va changer.

   Trois règles d'écriture :
     1. Pas un mot technique sans son explication juste à côté.
     2. Toujours le sport du sportif (ses mots : coup d'envoi, service, gate…).
     3. Toujours la même structure : ce que tu vis → pourquoi on fait ça → ce qui change.

   À charger AVANT le script principal de la page :
     <script src="axe-mental-clair.js"></script>
*/
(function () {
  'use strict';

  function cap(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }
  /* « à » + article : au coup de sifflet, aux feux, à la gate. */
  function aArt(t) {
    t = String(t || '');
    if (/^le /.test(t)) return 'au ' + t.slice(3);
    if (/^les /.test(t)) return 'aux ' + t.slice(4);
    return 'à ' + t;
  }

  /* ---------------------------------------------------------------- les 4 blocages
     Les clés internes (portillon, rumination, confiance, avantage) ne s'affichent jamais.
     Pour chacune : un nom que tout le monde comprend, ce que le sportif vit, pourquoi
     l'exercice marche, et ce qui doit avoir changé au bout de 3 mois. */
  function explication(cle, l, tier) {
    l = l || {};
    var kid = tier === 'enfant';
    var depart = l.gateNom || 'le départ';
    var unite = l.unite || 'compétition';
    var pairs = l.pairs || 'les autres';
    var duCompet = l.delaCompet || 'de la compétition';
    var E = {
      portillon: kid ? {
        nom: 'Le stress juste avant ' + depart,
        quoi: 'Juste avant ' + depart + ', ton cœur bat très vite et ta tête part dans tous les sens. Du coup, tu ne fais pas aussi bien qu\'à l\'entraînement. Ce n\'est pas parce que tu n\'es pas fort : c\'est ta tête qui s\'affole au mauvais moment.',
        pourquoi: 'On va t\'apprendre un petit jeu en 4 étapes, toujours le même, à faire juste avant. Comme ta tête le connaît par cœur, elle se calme toute seule : elle sait quoi faire au lieu d\'avoir peur.',
        objectif: 'Au bout de 3 mois, ton petit jeu se fait tout seul, en 10 secondes, même quand ça compte beaucoup.'
      } : {
        nom: 'La pression juste avant ' + depart,
        quoi: 'Juste avant ' + depart + ', ton cœur s\'accélère, les pensées s\'enchaînent et tu ne fais pas ce que tu sais faire. Ce n\'est pas un manque de niveau : ta tête se met en alerte au moment précis où tu aurais besoin qu\'elle soit calme.',
        pourquoi: 'Une routine courte, toujours la même (un regard, une respiration, un mot-clé, un geste), donne à ta tête un chemin connu au moment où tout s\'emballe. À force de la répéter, ton corps associe ce moment à quelque chose de maîtrisé, et plus à un danger. C\'est exactement ce que font les meilleurs avant de servir, de tirer un penalty ou de partir.',
        objectif: 'Au bout de 3 mois, ta routine tient en 10 secondes et se déclenche toute seule, même sous pression.'
      },
      rumination: kid ? {
        nom: 'Les erreurs qui restent dans ta tête',
        quoi: 'Quand tu rates quelque chose, tu y repenses encore et encore, parfois jusqu\'au soir. Pendant que ta tête rejoue l\'erreur, elle ne pense plus à la suite.',
        pourquoi: 'Écrire l\'erreur, avec une chose que tu as réussie, c\'est comme ranger un jouet dans sa boîte : ta tête n\'a plus besoin de la garder. Elle sait que c\'est noté, et elle peut passer à autre chose.',
        objectif: 'Au bout de 3 mois, après une erreur, tu sais tout de suite quoi faire la prochaine fois, et tu passes à la suite.'
      } : {
        nom: 'Les erreurs qui tournent en boucle',
        quoi: 'Après une erreur, tu y repenses encore et encore. Elle te suit jusqu\'à la fin ' + duCompet + ', parfois jusqu\'au soir. Pendant que ta tête rejoue ce qui est passé, elle n\'est plus disponible pour la suite.',
        pourquoi: 'Ta tête rejoue une erreur tant qu\'elle la considère comme un problème non réglé. En l\'écrivant, avec une chose réussie et une consigne simple pour la prochaine fois, tu « fermes le dossier » : elle sait que c\'est noté et qu\'il existe une solution, donc elle arrête de tourner.',
        objectif: 'Au bout de 3 mois, après une erreur, ta consigne te vient en quelques secondes et tu passes à l\'action suivante.'
      },
      confiance: kid ? {
        nom: 'La confiance en toi',
        quoi: 'Tu as l\'impression d\'être moins fort que ' + pairs + '. Pourtant, à l\'entraînement, tu y arrives très bien. Ta tête se souvient plus facilement de ce que tu as raté que de ce que tu as réussi.',
        pourquoi: 'Chaque semaine, tu vas noter des moments où tu as réussi. En les relisant, ta tête apprend que tu es capable, avec des vraies preuves, et pas juste parce qu\'on te dit « crois en toi ».',
        objectif: 'Au bout de 3 mois, avant ' + depart + ', c\'est un de tes meilleurs souvenirs qui te vient en tête, et pas le doute.'
      } : {
        nom: 'La confiance en toi face aux autres',
        quoi: 'Tu doutes de ton niveau, surtout face à ' + pairs + '. Pourtant, à l\'entraînement, tu sais faire. Le doute ne vient pas de tes capacités : il vient de ce que ta tête retient. Elle garde naturellement mieux les ratés que les réussites.',
        pourquoi: 'Noter chaque semaine des preuves concrètes de ce qui a marché, puis les relire, apprend à ta tête à s\'appuyer sur des faits plutôt que sur une impression. La confiance se construit avec des souvenirs réels, pas avec des phrases du type « crois en toi ».',
        objectif: 'Au bout de 3 mois, juste avant ' + depart + ', c\'est l\'image d\'une de tes réussites qui te vient, pas le doute.'
      },
      avantage: kid ? {
        nom: 'Garder ton avance jusqu\'au bout',
        quoi: 'Quand tu es devant, tu as peur de perdre ton avance. Alors tu arrêtes d\'attaquer et tu fais attention à tout. Et c\'est souvent là que tu te fais rattraper.',
        pourquoi: 'Avant ' + depart + ', tu choisis une action que tu feras quand tu seras devant. Comme ça, ta tête pense à ce qu\'elle doit faire, et pas à ce qu\'elle a peur de perdre.',
        objectif: 'Au bout de 3 mois, quand tu passes devant, tu penses à ta prochaine action, pas à la fin.'
      } : {
        nom: 'Tenir quand tu mènes',
        quoi: 'Quand tu prends l\'avantage, tu changes de façon de faire : tu arrêtes d\'attaquer et tu te mets à protéger ce que tu as. C\'est souvent à ce moment-là que tout bascule.',
        pourquoi: 'Décider à l\'avance de l\'action que tu feras une fois devant donne à ta tête quelque chose à faire, au lieu de quelque chose à perdre. Ton attention reste sur le jeu, pas sur le résultat.',
        objectif: 'Au bout de 3 mois, quand tu passes devant, ta première pensée est ta prochaine action.'
      }
    };
    return E[cle] || E.portillon;
  }

  /* Le point fort, dit simplement : ce sur quoi on s'appuie. */
  function force(cle, l, tier) {
    l = l || {};
    var kid = tier === 'enfant';
    var depart = l.gateNom || 'le départ';
    var F = {
      portillon: kid ? 'Tu restes plutôt calme juste avant ' + depart + '.' : 'Tu restes plutôt calme juste avant ' + depart + ' : la pression ne te fait pas perdre tes moyens.',
      rumination: kid ? 'Après une erreur, tu passes vite à autre chose.' : 'Après une erreur, tu arrives à passer à la suite sans la ruminer.',
      confiance: kid ? 'Tu as confiance en toi pendant la compétition.' : 'En compétition, tu gardes confiance en toi et tu vois clair.',
      avantage: kid ? 'Quand tu es devant, tu continues à bien faire.' : 'Quand tu mènes, tu continues à jouer pour gagner, pas pour ne pas perdre.'
    };
    return (F[cle] || '') + (kid ? ' C\'est ta force, on va s\'en servir.' : ' C\'est ta ressource : on s\'appuie dessus pour construire le reste.');
  }

  /* Les trois étapes d'un exercice, sur trois mois. */
  var ETAPES = ['Étape 1 sur 3 · On met en place', 'Étape 2 sur 3 · On teste sous pression', 'Étape 3 sur 3 · Ça devient automatique'];
  function etape(i) { return ETAPES[Math.max(0, Math.min(2, i | 0))]; }

  /* Le titre de l'exercice du mois, dans les mots de tous les jours. */
  function titre(cle, l) {
    l = l || {};
    var T = {
      portillon: 'Ta routine avant ' + (l.gateNom || 'le départ'),
      rumination: 'Vider le sac après ' + (l.uniteArt || 'la compétition'),
      confiance: 'Le carnet des preuves',
      avantage: 'Finir ce qui est engagé'
    };
    return T[cle] || T.portillon;
  }

  /* ---------------------------------------------------------------- le « départ »
     Les missions de routine parlaient de « départs » pour tout le monde. Un footballeur
     ou un joueur de tennis n'a pas de départ à l'entraînement : il a un début d'exercice,
     un service. On traduit dans son sport, sans toucher aux sports qui partent vraiment. */
  var AVEC_DEPART = { bmx: 1, motocross: 1, natation: 1, athletisme: 1 };
  var EQUIV = {
    football: { un: 'début d\'exercice', des: 'débuts d\'exercice', verbe: 'commencer' },
    tennis: { un: 'service', des: 'services', verbe: 'servir' },
    tennistable: { un: 'service', des: 'services', verbe: 'servir' },
    basket: { un: 'lancer franc', des: 'lancers francs', verbe: 'tirer' },
    judo: { un: 'début de combat', des: 'débuts de combat', verbe: 'commencer' },
    generique: { un: 'début d\'exercice', des: 'débuts d\'exercice', verbe: 'commencer' }
  };
  function adapterDepart(txt, l, sport) {
    var t = String(txt || '');
    l = l || {};
    var avant = l.gateNom || 'le départ';
    // le jour de compétition : on parle du vrai moment, dans tous les sports
    t = t.replace(/au départ d'une vraie [^,.]+/g, 'juste avant ' + avant + ', un jour de ' + (l.jourMot || 'compétition'));
    if (AVEC_DEPART[sport]) return t;
    var e = EQUIV[sport] || EQUIV.generique;
    t = t.replace(/du réveil jusqu'au départ/g, 'du réveil ' + (l.jusquauDepart || 'jusqu\'au départ'))
         .replace(/du réveil au départ/g, 'du réveil ' + (l.jusquauDepart || 'jusqu\'au départ'))
         .replace(/juste avant le départ/g, 'juste avant ' + avant)
         .replace(/ta routine de départ/g, 'ta routine')
         .replace(/ta séquence d'avant-départ/g, 'ta séquence d\'avant-' + (l.jourMot || 'compétition'))
         .replace(/(lance|lancer) le départ/g, 'donne le signal')
         .replace(/en mimant le départ/g, 'en mimant ' + avant)
         .replace(/avant de partir/g, 'avant de ' + e.verbe)
         .replace(/Départs/g, cap(e.des))
         .replace(/départs/g, e.des)
         .replace(/Départ/g, cap(e.un))
         .replace(/départ/g, e.un);
    return t;
  }
  function adapterMissions(missions, l, sport) {
    if (!missions || !missions.portillon) return missions;
    missions.portillon.forEach(function (niveau) {
      Object.keys(niveau).forEach(function (k) {
        if (niveau[k] && niveau[k].txt) niveau[k].txt = adapterDepart(niveau[k].txt, l, sport);
      });
    });
    return missions;
  }

  /* ---------------------------------------------------------------- le profil sensoriel
     « Œil directeur » et « canal dominant », sans explication, ne disent rien à personne.
     On explique ce que c'est, et ce que ça change concrètement dans son sport. */
  function sensoriel(s, l, tier) {
    l = l || {};
    s = s || {};
    var kid = tier === 'enfant';
    var lignes = [];
    if (s.oeil === 'droit' || s.oeil === 'gauche') {
      lignes.push({
        t: 'Ton œil qui vise : le ' + s.oeil,
        d: kid
          ? 'On a tous un œil qui commande quand on vise, comme quand on regarde dans un trou de serrure. Le tien, c\'est le ' + s.oeil + '.'
          : 'On a tous un œil « chef », celui sur lequel le cerveau s\'appuie pour viser et juger les distances. Le tien, c\'est le ' + s.oeil + '. Ça compte pour te placer et pour regarder au bon endroit.'
      });
    }
    if (s.canal === 'auditif' || s.canal === 'visuel') {
      var vue = s.canal === 'visuel';
      lignes.push({
        t: vue ? 'Tu captes d\'abord avec les yeux' : 'Tu captes d\'abord avec les oreilles',
        d: vue
          ? (kid ? 'Ce que tu vois t\'aide plus que ce que tu entends. Pour apprendre un geste, il vaut mieux qu\'on te le montre.'
                 : 'Ce que tu vois te parle plus vite que ce que tu entends. Pour apprendre, une démonstration ou une vidéo te servira plus qu\'une longue explication.')
          : (kid ? 'Ce que tu entends t\'aide plus que ce que tu vois. Pour apprendre un geste, il vaut mieux qu\'on te l\'explique.'
                 : 'Ce que tu entends te parle plus vite que ce que tu vois. Pour apprendre, une consigne dite à voix haute te servira plus qu\'une image.')
      });
      var signal = vue ? l.signalVisuel : l.signalSonore;
      var conseil;
      if (s.confiance === 'marquée') {
        conseil = (l.momentSignal || ('Juste avant ' + (l.gateNom || 'le départ'))) + ', cale-toi sur ' + (signal || (vue ? 'ce que tu vois' : 'ce que tu entends')) + ' : c\'est là que tu réagiras le plus vite. Vérifie-le à l\'entraînement.';
      } else if (s.confiance === 'légère') {
        conseil = 'Ça penche ' + (vue ? 'vers les yeux' : 'vers les oreilles') + ', mais de peu. À l\'entraînement, essaie de réagir ' + aArt(l.signalSonore || 'ce que tu entends') + ', puis ' + aArt(l.signalVisuel || 'ce que tu vois') + ', et garde ce qui te rend le plus vif.';
      }
      if (conseil) lignes.push({ t: 'Mon conseil', d: conseil });
    } else if (s.confiance === 'équilibré') {
      lignes.push({
        t: 'Tes yeux et tes oreilles travaillent autant',
        d: 'Tu n\'as pas de préférence nette. Par défaut, cale-toi sur ' + (l.signalSonore || 'ce que tu entends') + ' : on réagit en général un peu plus vite à un son qu\'à une image. Vérifie-le à l\'entraînement.'
      });
    }
    return lignes;
  }

  window.AxeClair = {
    explication: explication, force: force, etape: etape, titre: titre,
    adapterDepart: adapterDepart, adapterMissions: adapterMissions, sensoriel: sensoriel
  };
})();

/* ---------------------------------------------------------------- les mots du BMX
   Le protocole est né sur une piste de BMX : il reste des « start », des « boss du
   start » et un « Tu as couru ? » écrits en dur. Pour un footballeur ou une nageuse,
   ce sont des mots d'un autre sport. Une passe sur le texte affiché les remplace par
   les siens, à chaque fois que la page change d'écran. Le BMX et le motocross gardent
   leur vocabulaire, c'est le leur. */
(function () {
  var observe = null, regles = [];
  function passer(racine) {
    if (!racine) return;
    var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        return (n.__axeOrig !== undefined || /start|couru|après une course/i.test(n.nodeValue))
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n, liste = [];
    while ((n = w.nextNode())) liste.push(n);
    liste.forEach(function (t) {
      // on repart toujours du texte d'origine : si le sport change (changement de compte
      // sur le même téléphone), la page ne garde pas les mots du sport précédent
      if (t.__axeOrig === undefined) t.__axeOrig = t.nodeValue;
      else if (t.nodeValue !== t.__axeVu) t.__axeOrig = t.nodeValue;   // la page a réécrit ce texte
      var v = t.__axeOrig;
      regles.forEach(function (r) { v = v.replace(r[0], r[1]); });
      t.__axeVu = v;
      if (t.nodeValue !== v) t.nodeValue = v;
    });
  }
  window.AxeClair.sportiser = function (l, sport) {
    l = l || {};
    if (sport === 'bmx' || sport === 'motocross') { regles = []; passer(document.body); return; }
    var avantJour = 'd\'avant-' + (l.jourMot || 'compétition');
    var boss = String(l.bossTitre || 'BOSS DU DÉPART');
    regles = [
      [/BOSS DU START/g, boss.toUpperCase()],
      [/[Bb]oss du start/g, function (m) { return m.charAt(0) + boss.toLowerCase().slice(1); }],
      [/(film|cinéma|labo|journal|Journal|secret|préparation) du start/g, function (m, mot) { return mot + ' ' + avantJour; }],
      [/\bTu as couru \?/g, 'Juste après ' + (l.uniteArt || 'ta compétition') + ' ?'],
      [/Juste après une course/g, 'Juste après ' + (l.uniteIndef || 'une compétition')],
      [/\bSTART\b/g, 'DÉPART'],
      [/\bStart\b/g, 'Départ'],
      [/\bstart\b/g, 'départ']
    ];
    passer(document.body);
    if (observe || !window.MutationObserver) return;
    var attente = null;
    observe = new MutationObserver(function () {
      if (attente) return;
      attente = setTimeout(function () { attente = null; passer(document.body); }, 30);
    });
    observe.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
})();
