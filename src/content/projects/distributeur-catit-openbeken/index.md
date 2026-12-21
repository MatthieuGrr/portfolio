---
title: Distributeur de croquettes libéré du cloud
summary: Rétro-ingénierie du firmware Tuya d'un distributeur Catit, réécriture complète sous OpenBeken, et un bug MQTT trouvé, avec un correctif proposé pour huit familles de puces Wi-Fi.
date: 2026-12-21
category: Logiciel embarqué
tags: [Rétro-ingénierie, Ghidra, OpenBeken, RTL8720CF, MQTT, Home Assistant, lwIP]
cover: ./cover.jpg
coverAlt: Distributeur de croquettes Catit Pixi blanc, gamelle remplie de croquettes
context:
  equipe: Projet personnel
  duree: un week-end
stats:
  - { value: '0', label: 'dépendance au cloud' }
  - { value: '100 %', label: 'des portions comptées juste (1, 2 et 10)' }
  - { value: '8', label: 'familles de puces couvertes par le correctif' }
  - { value: '3', label: 'contributions open source' }
links:
  - { label: 'Article technique (Elektroda)', url: 'https://www.elektroda.com/rtvforum/topic4190006.html', kind: article }
  - { label: 'Correctif MQTT lwIP (PR #2355)', url: 'https://github.com/openshwprojects/OpenBK7231T_App/pull/2355', kind: code }
  - { label: 'Message vide ignoré (PR #2356)', url: 'https://github.com/openshwprojects/OpenBK7231T_App/pull/2356', kind: code }
  - { label: 'Fiche appareil OpenBeken (PR #324)', url: 'https://github.com/OpenBekenIOT/webapp/pull/324', kind: code }
gallery:
  - { src: ./interieur.jpg, alt: 'Intérieur du distributeur ouvert : moteur, tourniquet et carte principale', caption: 'Moteur, tourniquet et carte principale, tout sur connecteurs' }
  - { src: ./carte.jpg, alt: 'Carte principale avec le module Wi-Fi WBR3', caption: 'Carte principale 110022A V0.32 et module Tuya WBR3' }
  - { src: ./wbr3.jpg, alt: 'Gros plan du module WBR3 et de ses broches', caption: 'Le module WBR3 (Realtek RTL8720CF), numéro de série flouté' }
  - { src: ./flash.jpg, alt: 'Module WBR3 dessoudé sur une plaque d’essai, relié à un adaptateur série', caption: 'Sauvegarde et flash du module dessoudé' }
  - { src: ./home-assistant-reglages.png, alt: 'Sous-vue Home Assistant du programme de repas', caption: 'Programme des 4 repas, modifiable depuis Home Assistant' }
---

## Le besoin

Le Catit Pixi est un distributeur de croquettes Wi-Fi vendu en Europe et en Amérique du Nord. Il ne fonctionne qu'avec l'application du fabricant, à travers un cloud Tuya : pas d'intégration locale, et un appareil qui dépend d'un serveur distant pour nourrir mes deux chats.

**Objectif** : un distributeur entièrement local, piloté par Home Assistant, **qui continue de fonctionner sans Wi-Fi ni serveur**, avec un comptage des portions aussi fiable que l'original.

## Rétro-ingénierie du firmware d'origine

Le module Wi-Fi est un **Tuya WBR3** (Realtek RTL8720CF). Ses broches de programmation sont sous le module : je l'ai dessoudé à l'air chaud, j'ai sauvegardé les 2 Mo de flash, puis analysé le firmware dans **Ghidra**.

- Repérage de la partition active à partir du code du bootloader, puis chargement de l'image applicative aux bonnes adresses, validé par les références croisées.
- Les broches sont **codées en dur** dans l'application : j'ai reconstruit le brochage complet (pont en H du moteur, émetteurs infrarouges, capteurs, buzzer, LED, bouton) à partir de la fonction d'initialisation.
- J'ai documenté la logique métier : comptage des portions, gestion des blocages (marche arrière, deux tentatives), test du réservoir toutes les 5 s, distribution de secours toutes les 8 h sans heure valide, et les datapoints Tuya.

Chaque conclusion est classée **prouvée**, **déduite** ou **supposée**, puis vérifiée sur la carte.

## Réécriture sous OpenBeken

J'ai flashé **OpenBeken**, un firmware libre pour modules IoT, et réécrit toute la logique dans son langage de script :

- **distribution** de N portions, avec arrêt au bon nombre et frein moteur ;
- **anti-blocage** : marche arrière de 2 s, deux tentatives, puis alerte ;
- **programme de 4 repas** exécuté dans le module, sur l'heure NTP avec passage à l'heure d'été : les repas partent même si Home Assistant ou le Wi-Fi tombent ;
- **mode automatique ou manuel**, réglages **mémorisés en flash** et restaurés après une coupure de courant ;
- **sécurité au démarrage** : moteur coupé, bouton et commandes ignorés pendant 10 s.

Le script est **généré par un programme Python** à partir d'une source commentée : le module a une limite d'envoi de ~10 ko, et je pouvais ainsi garder une source lisible et sûre.

## Le capteur qui semblait mort

Premier essai : le moteur tourne, mais le capteur de portion reste à 0. En lecture classique, aucune variation, même pendant la rotation.

En comptant les fronts **par interruption**, j'ai trouvé l'explication : le capteur ne produit que des **impulsions très brèves**, une dizaine groupées par portion, invisibles en lecture de niveau. J'ai réécrit le comptage : une portion = un paquet d'impulsions précédé d'au moins 1,2 s de silence. Avec les mesures (une portion toutes les ~4,5 s), la marge est large des deux côtés.

Résultat validé avec des croquettes : **1, 2 et 10 portions demandées = comptées = distribuées**, et une pesée à **5,7 g par portion**.

## Un bug dans la pile réseau, corrigé et proposé en amont

Pendant l'intégration, chaque modification d'un réglage dans Home Assistant déconnectait le module du serveur MQTT pendant ~15 s.

- **Cause** : la pile réseau **lwIP 2.0.x** des SDK constructeurs vérifie la longueur d'un message entrant contre la mauvaise taille. Un message MQTT **vide**, ce qu'on publie justement pour effacer un message retenu, est pris pour un paquet malformé et la connexion est coupée.
- **Ampleur** : le même bug touche **8 familles de puces** supportées par OpenBeken (Realtek, Winner Micro, Lightning Semi, RDA, XRadio).
- **Correctif** : rétroportage ciblé du correctif officiel de lwIP (2018), appliqué au moment de la compilation, sans changer la version de lwIP : les constructeurs l'ont figée pour leurs bibliothèques Wi-Fi binaires.

Je l'ai testé sur le distributeur (5 cas reproduits avant et après, 0 coupure), puis proposé au projet. Un mainteneur a vérifié la liste des plateformes touchées ; la CI compile les 8 plateformes et passe. Une seconde contribution fait ignorer les messages vides au lieu de remettre un canal à 0, avec un **test unitaire** qui échoue sans le correctif.

## Intégration Home Assistant

![Carte Home Assistant du distributeur : prochain repas, total du jour en grammes, programme automatique et boutons de distribution](./home-assistant.png)

Une carte simple : le prochain repas avec son poids, le total du jour, l'interrupteur du programme automatique, deux boutons de distribution immédiate, et des alertes qui n'apparaissent qu'en cas de blocage ou de réservoir vide. Le détail des 4 repas est sur une sous-vue.

## Bilan et suite

Le distributeur tourne depuis sur ce firmware, quatre repas par jour, sans aucun appel vers l'extérieur.

Le plus long n'a pas été le firmware mais le capteur de portion : j'ai d'abord cherché une soudure ratée ou un connecteur débranché, avant de penser à compter les fronts par interruption. La prochaine fois, je passerai directement un analyseur logique sur la broche au lieu de faire des hypothèses.

Reste à faire :
- suivre la revue des trois contributions envoyées au projet OpenBeken ;
- regarder ce qui est branché sur la broche PA13 : le firmware d’origine la lit sans jamais s’en servir, peut-être un capteur de sortie qui permettrait de vérifier que les croquettes tombent vraiment ;
- une notification sur téléphone en cas de blocage ou de réservoir vide.
