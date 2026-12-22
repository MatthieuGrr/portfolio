---
title: Quedalle, launcher Android publié sur F-Droid
summary: Un écran d’accueil Android minimaliste, sans internet ni tracking. Développé avec l’IA comme outil, de l’idée à la v3, publié sur F-Droid et nourri par les retours de ses utilisateurs.
date: 2026-11-23
category: Application
order: 5
tags: [Kotlin, Jetpack Compose, Android, Développement assisté par IA, GitHub Actions, F-Droid]
cover: ./cover.png
coverAlt: Bannière de Quedalle, le logo à quatre tuiles et la mention « Rien de plus. » à côté d’une grille de tuiles texte
context:
  equipe: Projet personnel
  role: 'Mené seul : produit, développement, publication'
  duree: Mai à novembre 2026, maintenu
stats:
  - { value: '10', label: 'versions publiées en six mois' }
  - { value: '0', label: 'permission internet' }
  - { value: '400+', label: 'téléchargements directs, hors F-Droid' }
  - { value: '3.0', label: 'version actuelle sur F-Droid' }
links:
  - { label: 'Code source', url: 'https://github.com/MatthieuGrr/quedalle-launcher', kind: code }
  - { label: 'Page F-Droid', url: 'https://f-droid.org/packages/dev.mlg.quedalle/', kind: site }
gallery:
  - { src: ./ecran-accueil-v3.png, alt: 'Écran d’accueil de Quedalle 3.0 : barre de recherche et grille de tuiles texte séparées en trois groupes, quelques tuiles colorées', caption: 'L’écran d’accueil : une grille finie, des tuiles texte' }
  - { src: ./tuiles-info.png, alt: 'Grille de Quedalle avec des tuiles d’information (heure, date, batterie, réveil) et des tuiles-raccourcis vers un contact, une maison connectée et Wikipédia', caption: 'Tuiles d’information et raccourcis, toujours en texte' }
---

## Le besoin

> J’en avais assez des launchers qui ressemblent à un tableau de bord d’avion. J’en voulais un qui lance juste des applis.

*Quedalle*, en argot, c’est « rien du tout ». Quedalle en widgets inutiles, en animations, en menus à rallonge. Quedalle en publicité, en tracking, en compte obligatoire, en permission internet. Juste une grille de tuiles et vos applis.

## Le produit

L’écran d’accueil est volontairement **fini** : il contient ce qui tient dans la grille, rien de plus. Pas de pages, pas de tiroir d’applications, pas de widgets.

- Tuiles d’applications en texte seul, renommables, réorganisables par glisser-déposer
- Tuiles vides colorées et séparateurs pour structurer la grille
- Recherche insensible aux accents, applications masquables, profil professionnel pris en charge
- Sauvegarde et restauration de la disposition en JSON
- Interface en français et en anglais

## La v3 : personnalisable, toujours minimaliste

Six mois d’usage quotidien ont montré ce qui manquait. La règle n’a pas changé : **tout reste du texte dans une grille**. La v3 ajoute de la souplesse sans ajouter de bruit.

<figure>

![Quatre écrans d’accueil Quedalle côte à côte : thème Noir à tuiles arrondies, Papier crème à police serif, Mosaïque bord à bord en capitales, Contour à police monospace](./quatre-themes.png)

<figcaption>Une même grille, quatre thèmes prêts à l’emploi : Noir, Papier, Mosaïque, Contour</figcaption>
</figure>

- **Nouvelles tuiles** : raccourcis vers une app, un contact ou un lien web ; tuiles d’information (heure, date, batterie, prochain réveil), affichées en texte comme le reste
- **Dispositions** : plusieurs grilles (travail, week-end…) entre lesquelles basculer
- **Gestes** configurables : balayage vers le bas, vers le haut, double appui
- **Apparence** : coins, espacement, police, taille et casse du texte, tuiles en contour, fond d’écran, jusqu’à la mosaïque carrée bord à bord
- **Espace privé** d’Android 15 pris en charge

## La vie privée comme ligne directrice

Aucune permission internet, aucun accès aux notifications, aucune statistique. Les seules permissions demandées sont de niveau « normal », accordées sans rien lire. Surtout, chaque version majeure a **retiré** un droit au lieu d’en ajouter :

| Version | Droit retiré |
| --- | --- |
| v1.4 · mai | Accès à la liste complète des applications installées |
| v2.0 · juillet | Écoute des notifications |
| v3.0 · novembre | Service d’accessibilité (le geste de verrouillage de l’écran a été supprimé plutôt que de le garder) |

Renoncer à une fonction pour ne pas demander un droit sensible, c’est un choix produit, pas une contrainte technique.

## La méthode : piloter l’IA

Le code a été écrit en grande partie avec un assistant IA. Je l’assume, parce que c’est justement ce que ce projet m’a appris à faire : utiliser ces outils sans perdre la main sur le résultat.

- **Tenir la vision produit.** L’IA propose volontiers d’ajouter des fonctions ; décider de ce que l’application ne fera *pas* est resté mon travail. La v3 en est l’exemple : beaucoup d’options, mais aucune icône, aucun widget, aucun accès réseau.
- **Spécifier, tester, renvoyer.** Chaque version a été essayée sur téléphone et les défauts renvoyés jusqu’à disparaître. Avant les nouveautés de la v3, un lot de correctifs a réglé ce que l’usage réel avait révélé : tuiles perdues lors d’un réordonnancement quand une app était momentanément indisponible, tuiles fantômes d’apps désinstallées, plantage à l’import d’une sauvegarde contenant des doublons.
- **Garder un code vérifiable.** La logique de la grille, des couleurs, de la recherche et de la sauvegarde est séparée de l’interface et couverte par des tests unitaires, exécutés avec le lint à chaque modification.

## Livrer pour de vrai

| Étape | Ce qui est en place |
| --- | --- |
| Intégration continue | Tests, lint et compilation à chaque modification ; une version publiée sur GitHub à chaque tag |
| F-Droid | Application compilée par F-Droid depuis les sources, mises à jour détectées automatiquement, fiche refaite pour la v3 (captures, bannière, description en deux langues) |
| Open source | GPL-3.0 ; quatre contributions externes relues et intégrées en v2.2 (correctif du volet de notifications, confirmation, traductions) |
| Retours utilisateurs | Les demandes arrivent par les tickets GitHub : la taille du texte des tuiles, demandée par un utilisateur, a été livrée dans la version suivante |

## La suite

Prochaine version : la recherche par nom de paquet ([ticket #16](https://github.com/MatthieuGrr/quedalle-launcher/issues/16)). Beaucoup d’applis s’appellent « Connect », « Control » ou « Banque » ; taper « netatmo » ou « sony » les retrouvera directement.
