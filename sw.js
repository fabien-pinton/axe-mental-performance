/* =====================================================================================
   Protocole Flash · service worker

   Son seul rôle : que la page s'ouvre quand il n'y a pas de réseau.

   Un terrain de BMX, un gymnase, un bord de bassin, c'est zéro barre. Sans ce
   fichier, le sportif scanne sa gourde le jour de la compétition et tombe sur une
   page blanche, c'est-à-dire au seul moment qui compte.

   Au premier passage, celui qui se fait tranquillement à la maison, tout est mis
   en cache. Ensuite la page s'ouvre hors ligne, instantanément.

   Les appels à Supabase ne sont JAMAIS mis en cache : des données périmées seraient
   pires que pas de données. Le scan non parti est gardé par la page elle-même, dans
   sa file d'attente, et repart quand le signal revient.

   Les pages passent par le réseau d'abord : une mise à jour arrive dès l'ouverture
   suivante. Pour forcer aussi le rafraîchissement des scripts et des images, changer
   le numéro de CACHE ci-dessous (v10 depuis le 9 décembre 2026 : AXE Compétition parle avec la voix de Fabien, audios gardés à part. v9 depuis le 3 décembre 2026 : ajout du prototype « compétition », la page à installer qui dicte les actions à voix haute. v8 depuis le 3 décembre 2026 : activation possible avec une carte achetée en magasin, sport et âge obligatoires, e-mail facultatif. v7 depuis le 1er décembre 2026 : bilan des 3 mois en deux étapes. v6 : le Flash ne s'installe
   plus en icône, on y entre uniquement en scannant l'étiquette de la gourde).
   ===================================================================================== */
var CACHE = 'axe-flash-v10';
/* Les audios d'AXE Compétition ont leur propre cache : il survit aux changements de version
   de la page (95 fichiers, on ne les retélécharge pas à chaque mise à jour). */
var CACHE_VOIX = 'axe-voix-v1';

var FICHIERS = [
  '/flash.html',
  '/flash.js',
  '/F/',
  '/competition.html',
  '/manifest-competition.webmanifest',
  '/axe-192.png',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'
];

self.addEventListener('install', function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){
    /* Un fichier manquant ne doit pas faire échouer toute l'installation. */
    return Promise.all(FICHIERS.map(function(u){
      return c.add(new Request(u, {cache:'reload'})).catch(function(){});
    }));
  }));
});

self.addEventListener('activate', function(e){
  var miseAJour = false;   // vrai si le téléphone avait une ancienne version
  e.waitUntil(
    caches.keys().then(function(noms){
      return Promise.all(noms.map(function(n){
        if(n === CACHE || n === CACHE_VOIX) return null;
        miseAJour = true;
        return caches.delete(n);
      }));
    }).then(function(){ return self.clients.claim(); })
      .then(function(){
        /* Le téléphone affichait encore l'ancienne copie de la page : on la recharge
           une seule fois, tout de suite, pour qu'il n'ait pas à rouvrir l'application.
           Ça n'arrive qu'au changement de version, jamais à l'usage normal. */
        if(!miseAJour) return;
        return self.clients.matchAll({type:'window'}).then(function(fenetres){
          fenetres.forEach(function(f){ try{ f.navigate(f.url); }catch(err){} });
        });
      })
  );
});

self.addEventListener('fetch', function(e){
  var r = e.request;
  if(r.method !== 'GET') return;

  var u;
  try { u = new URL(r.url); } catch(err){ return; }

  /* Les données restent toujours fraîches ou absentes, jamais périmées. */
  if(u.hostname.indexOf('supabase.co') >= 0) return;

  /* LES PAGES (protocole, Flash, accueil) : le réseau d'abord.
     Avec du réseau, le sportif a toujours la dernière version : une mise à jour
     publiée le matin est là dès l'ouverture suivante. Sans réseau, on sert la
     dernière copie gardée, pour que la page s'ouvre quand même au bord de la piste. */
  if(r.mode === 'navigate'){
    e.respondWith(
      fetch(r).then(function(rep){
        if(rep && rep.status === 200){
          var copie = rep.clone();
          caches.open(CACHE).then(function(c){ c.put(r, copie); });
        }
        return rep;
      }).catch(function(){
        /* Le QR de l'étiquette ouvre « /F » : sans réseau, on sert la porte gardée en
           cache, c'est elle qui ouvre le Flash. */
        if(/^\/f\/?$/i.test(u.pathname)) return caches.match('/F/');
        return caches.match(r, {ignoreSearch:true}).then(function(hit){
          return hit || caches.match('/flash.html');
        });
      })
    );
    return;
  }

  /* LES AUDIOS D'AXE COMPÉTITION : la copie gardée, sans retélécharger derrière.
     Un enregistrement ne change pas ; s'il devait changer, il changerait de nom. */
  if(u.pathname.indexOf('/voix/') === 0){
    e.respondWith(
      caches.open(CACHE_VOIX).then(function(c){
        return c.match(r).then(function(hit){
          if(hit) return hit;
          return fetch(r).then(function(rep){
            if(rep && rep.status === 200) c.put(r, rep.clone());
            return rep;
          });
        });
      })
    );
    return;
  }

  /* LE RESTE (scripts, images, polices) : la copie gardée tout de suite, et on
     rafraîchit derrière. Le sportif n'attend jamais le réseau pour une icône. */
  e.respondWith(
    caches.match(r).then(function(hit){
      var reseau = fetch(r).then(function(rep){
        if(rep && rep.status === 200 && (rep.type === 'basic' || rep.type === 'cors')){
          var copie = rep.clone();
          caches.open(CACHE).then(function(c){ c.put(r, copie); });
        }
        return rep;
      }).catch(function(){ return hit; });
      return hit || reseau;
    })
  );
});
