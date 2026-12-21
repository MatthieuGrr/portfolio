---
title: Alidade v2, plateforme clé en main pour un hackathon défense
summary: 'Alidade reconstruit comme robot réel de LUCID au Humanoid Defense Robot Hackathon. Robot, firmware, simulation MuJoCo recalée sur le réel et documentation, livrés prêts à l’emploi : il suffisait d’y brancher la Jetson.'
date: 2026-12-04
category: Robotique
tags: [Pico 2, C, MuJoCo, Jetson AGX Orin, Onshape, Python, Électronique de puissance]
cover: ./cover.jpg
coverAlt: Alidade v2 sur une table basse, LiDAR sur le dessus, caméra RealSense sur son arceau blanc et pupitre d’arrêt d’urgence à l’arrière
featured: true
context:
  lieu: Grand Palais, Paris
  equipe: 'PHARE (ENSTA), équipe LUCID'
  role: 'Fournisseur de la plateforme : CAO, fabrication, électronique, firmware, simulation, documentation'
  duree: Novembre 2026
stats:
  - { value: '30 h+', label: 'de fonctionnement continu sans panne pendant le hackathon' }
  - { value: '15 mm', label: 'd’écart après 4 m de carrés, odométrie calibrée au LiDAR' }
  - { value: '0', label: 'réglage à faire côté équipe : brancher la Jetson suffisait' }
  - { value: '130+', label: 'tests automatisés du firmware' }
links:
  - { label: 'Firmware Pico 2 (v2.2.1)', url: 'https://github.com/MatthieuGrr/diffdrive_pico_firmware', kind: code }
model3d:
  src: /models/alidade-v2.glb
  alt: Modèle 3D interactif d’Alidade v2, issu de la CAO Onshape
  hotspots:
    - { label: Caméra RealSense D435i, detail: Les yeux de LUCID, position: 0.05m 0.181m 0m, normal: 1m 0m 0m }
    - { label: LiDAR RPLIDAR C1, detail: Juge de l’odométrie, position: -0.099m 0.218m 0m }
    - { label: Jetson AGX Orin, detail: L’ordinateur de l’équipe, position: -0.015m 0.155m 0m }
    - { label: Pupitre de sécurité, detail: 'Arrêt d’urgence, interrupteur, fusible', position: -0.13m 0.164m -0.068m }
    - { label: Batterie 20 V, detail: 'Batterie d’outillage, échangeable à chaud', position: -0.198m 0.11m 0m, normal: -1m 0m 0m }
    - { label: Boîtier électronique, detail: 'Pico 2, driver moteurs, mesure du courant', position: -0.11m 0.06m 0.146m, normal: 0m 0m 1m }
    - { label: Motorisation, detail: Motoréducteurs planétaires et codeurs, position: 0m 0.05m 0.168m, normal: 0m 0m 1m }
gallery:
  - { src: ./cover.jpg, alt: 'Alidade v2 sur une table basse, LiDAR sur le dessus, caméra RealSense sur son arceau blanc et pupitre d’arrêt d’urgence à l’arrière', caption: 'Alidade v2, le robot réel' }
  - { src: ./hackathon-roulage.jpg, alt: 'Alidade roule sur le sol de la salle du hackathon, des équipes travaillent aux tables en arrière-plan', caption: 'Grand Palais, décembre 2026' }
  - { src: ./lucid-reel.jpg, alt: 'Image de la vidéo du pitch LUCID : vue caméra d’Alidade devant une valise, trajectoires candidates en bleu et trajectoire choisie en vert', caption: 'LUCID sur Alidade' }
  - { src: ./lucid-simulation.jpg, alt: 'Même type de vue en simulation, sur un terrain forestier', caption: 'LUCID en simulation' }
  - { src: ./mujoco-vue.png, alt: 'Rendu du modèle MuJoCo d’Alidade vu de trois quarts', caption: 'Le modèle MuJoCo, généré depuis la CAO Onshape' }
  - { src: ./mujoco-collisions.png, alt: 'Formes de collision et repères des capteurs du modèle MuJoCo', caption: 'Collisions et repères capteurs' }
  - { src: ./mujoco-lidar.png, alt: 'Vue de dessus de l’arène simulée avec les rayons du LiDAR', caption: 'LiDAR simulé' }
  - { src: ./mujoco-camera.png, alt: 'Image de la caméra embarquée simulée dans l’arène', caption: 'Caméra embarquée simulée' }
---

## Le contexte

Du 2 au 4 décembre 2026, l’Agence de l’innovation de défense et Artefact organisaient au Grand Palais, dans le cadre d’Adopt AI, le **Humanoid Defense Robot Hackathon** : 14 équipes, trois jours, deux épreuves. Sur le track 1, « Navigation et mobilité en terrain hostile », une équipe de **PHARE**, le projet de robot humanoïde du club robotique de l’ENSTA, a présenté **LUCID** (*Latent Unified Contextual Inference for Dynamics*) : une approche par modèles du monde, où le robot imagine les conséquences physiques de ses actions avant de choisir sa trajectoire.

**Alidade est l’un des robots réels de LUCID.** Le hackathon étant réservé aux étudiants, Alidade a été livré avec tout ce qui se trouve sous les algorithmes : robot, bas niveau, simulation et documentation, conçus sur mesure pour l’équipe. Le cahier des charges tenait en une phrase : le jour J, on branche la Jetson AGX Orin, et ça marche.

Résultat : **plus de 30 heures de fonctionnement continu** pendant l’événement, sans une seule panne.

Alidade existait déjà comme plateforme d’apprentissage sous ROS 2 ([premier article](/projets/alidade-robot-ros2/)). Mécanique, motorisation, alimentation et firmware ont été entièrement repris pour cette version.

## En vidéo

<video src="/videos/alidade-hackathon-roulage.mp4" controls muted loop playsinline preload="metadata" style="width:100%;height:auto"></video>

<video src="/videos/alidade-lucid-reel.mp4" controls muted loop playsinline preload="metadata" style="width:100%;height:auto"></video>

<video src="/videos/alidade-lucid-simulation.mp4" controls muted loop playsinline preload="metadata" style="width:100%;height:auto"></video>

## Une plateforme sur mesure

Rien à câbler, rien à régler, rien à deviner : l’équipe devait pouvoir se consacrer entièrement à ses algorithmes. Le modèle 3D en tête de page vient directement de la CAO Onshape ; le bouton « Vue éclatée » montre comment les étages s’empilent.

| | |
|---|---|
| Mécanique | CAO Onshape entièrement reprise, nouvelles pièces imprimées, arceau de caméra, pupitre de sécurité |
| Motorisation | 2 motoréducteurs planétaires 36-555 (24 V), driver Cytron MDD10A, encodeurs magnétiques |
| Calcul | Jetson AGX Orin de l’équipe, alimentée par un convertisseur Traco 12&nbsp;V / 144&nbsp;W |
| Bas niveau | Raspberry Pi Pico 2 (RP2350), firmware C |
| Capteurs | LiDAR RPLIDAR C1, caméra RealSense D435i, IMU BNO055, mesure tension et courant INA226 |
| Énergie | Batterie d’outillage 20 V, diodes idéales vers une alimentation externe |

**Alimentation sans coupure.** Des diodes idéales mettent la batterie et une alimentation externe en parallèle : travail sur secteur pendant des heures, puis **changement de batterie à chaud** sans éteindre la Jetson.

**Sécurité.** L’arrêt d’urgence coupe la puissance des moteurs en matériel et le firmware le surveille par un contact auxiliaire : un fil coupé arrête aussi le robot. Courant et tension de la batterie sont mesurés en permanence ; surintensité et sous-tension freinent les moteurs et restent verrouillées jusqu’à un acquittement explicite.

## Firmware

Le Pico 2 ne connaît que des impulsions d’encodeur, toute la cinématique vit côté Jetson. Protocole série documenté pour écrire son propre pilote : checksum, compteurs cumulés, chien de garde de 300 ms.

- **Asservissement de vitesse réglé au sol**, robot à son poids : anticipation identifiée roue par roue, modèle de référence contre le dépassement, réponse établie en moins de 0,2 s.
- **Limitation du courant d’appel** d’après la force contre-électromotrice estimée : échelons à pleine puissance sans déclencher la protection.
- **Seuils de courant dimensionnés pour la Jetson** : le capteur mesure la consommation totale, ordinateur compris. La documentation indique à l’hôte comment surveiller la batterie pour s’éteindre proprement avant la coupure.
- **Plus de 130 tests automatisés** sur PC, release publiée avec son binaire.

## Mesurer le robot pour que la simulation dise vrai

LUCID s’entraîne en simulation : plus le modèle ressemble au robot, mieux l’apprentissage transfère au réel. Alidade a donc été mesuré au sol avec **le LiDAR comme juge**, scans recalés entre eux par ICP et recoupés avec le gyromètre et les codeurs.

- **Lignes droites de 2,4 m** en segments recalés : dérive d’environ 0,5° par mètre, presque invisible aux codeurs. La roue droite est 0,28 % plus grande que la gauche, un écart indétectable sur un mètre.
- **UMBmark** : huit carrés de 1 m dans les deux sens, ajustement sur 64 trajets entre arrêts. Écart de diamètre confirmé, entraxe mesuré, LiDAR calé à 0,07° près. Avec ces valeurs, le robot revient à **15 mm** de son point de départ après 4 m.
- **Limites dynamiques** : vitesse maximale réelle 30 % sous celle de la fiche des moteurs, seuil de patinage, vitesse plancher.

Le modèle **MuJoCo**, généré depuis la CAO Onshape et contrôlé automatiquement à chaque export, reprend les valeurs sûres : rayon de chaque roue, vitesse maximale, calage du LiDAR. Les autres (couple, adhérence, temps de réponse, masse) sont documentées comme estimations, à **randomiser pendant l’entraînement**.

## Une plateforme, pas un prototype

Fournir un robot à d’autres change la question : non plus « est-ce que ça marche ? » mais « est-ce que quelqu’un qui ne l’a jamais vu peut s’en servir seul ? ». La réponse tient dans les détails : un seuil de courant qui tient compte de l’ordinateur de l’équipe, une batterie qu’on change sans tout redémarrer, une documentation qui dit ce que l’hôte doit surveiller, une simulation dont on sait quelles valeurs sont mesurées.
