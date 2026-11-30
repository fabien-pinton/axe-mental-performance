# fabien-pinton.fr · AXE Mental Performance®

Site déployé par Netlify à chaque modification de ce dépôt.
Les pages restent à la racine : leurs adresses sont dans les mails envoyés,
les QR codes imprimés et les icônes déjà posées sur les téléphones.

## Pages publiques (vente)
- index.html : accueil
- rejoindre.html : les protocoles et l'inscription (complet 89 €, mental 49 €, parents 120 €, Flash 29 €)
- rejoindre-parents.html : le protocole parents
- blocage-flash-clair.html, blocage-flash.html : la page de vente de la gourde
- mentions-legales.html, cgv.html, confidentialite.html, axe-consent.js (cookies)

## Protocole Flash (gourde)
- F/index.html : la porte, visée par le QR de l'étiquette. C'est la SEULE entrée.
- flash.html, flash.js : le protocole. Il refuse de s'ouvrir sans passage par /F/.
- Pas d'application à installer.

## Espaces abonnés
- acces.html : lien du mail de bienvenue, envoie vers le bon protocole
- protocole-axe.html, protocole-mental-axe.html, protocole-parents.html
- espace-parent.html, observateur.html (espace coach), robin.html
- briques.js, rdv.js, vocal.js, bilan-3-mois.js, installer.js, sw.js
- manifest*.webmanifest et icônes *.png : les icônes des espaces abonnés

## Démos
- demo-axe.html, demo-parents.html, sw-demo.js

## Technique
- _redirects : redirections Netlify (anciennes pages, /f)
- netlify.toml, netlify/functions, package.json : webhook Stripe
- sitemap.xml, robots.txt, llms.txt : moteurs de recherche et IA
