---
title: Alidade v2, plateforme clé en main pour un hackathon défense
summary: 'Alidade reconstruit comme robot réel de LUCID au Humanoid Defense Robot Hackathon. Robot, firmware, simulation MuJoCo recalée sur le réel et documentation, livrés prêts à l’emploi : il suffisait d’y brancher la Jetson.'
date: 2026-12-04
category: Robotique
featured: true
order: 1
tags: [Pico 2, C, MuJoCo, Jetson AGX Orin, Onshape, Python, Électronique de puissance]
cover: ./cover.jpg
coverAlt: Alidade v2 sur une table basse, LiDAR sur le dessus, caméra RealSense sur son arceau blanc et pupitre d’arrêt d’urgence à l’arrière
context:
  lieu: Grand Palais, Paris
  equipe: 'PHARE (ENSTA), équipe LUCID'
  role: 'Fournisseur de la plateforme : CAO, fabrication, électronique, firmware, simulation, documentation'
  duree: Novembre 2026
stats:
  - { value: '30 h+', label: 'de fonctionnement continu sans panne pendant le hackathon' }
  - { value: '15 mm', label: 'd’écart après 4 m de carrés, odométrie calibrée au LiDAR' }
  - { value: '0', label: 'réglage à faire côté équipe le jour J' }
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
    - { label: Pupitre de sécurité, detail: 'Arrêt d’urgence, interrupteur, fusible', position: -0.13m 0.164m 0.068m }
    - { label: Batterie 20 V, detail: 'Batterie d’outillage, échangeable à chaud', position: -0.198m 0.11m 0m, normal: -1m 0m 0m }
    - { label: Boîtier électronique, detail: 'Pico 2, driver moteurs, mesure du courant', position: -0.028m 0.06m 0m, normal: 1m 0m 0m }
    - { label: Motorisation, detail: Motoréducteurs planétaires et codeurs, position: 0.025m 0.055m 0.093m, normal: 1m 0m 0m }
---

## Le contexte

Du 2 au 4 décembre 2026, l’Agence de l’innovation de défense et Artefact organisaient au Grand Palais, dans le cadre d’Adopt AI, le **Humanoid Defense Robot Hackathon** : 14 équipes, trois jours, deux épreuves. Sur le track 1, « Navigation et mobilité en terrain hostile », une équipe de **PHARE**, le projet de robot humanoïde du club robotique de l’ENSTA, a présenté **LUCID** (*Latent Unified Contextual Inference for Dynamics*) : une approche par modèles du monde, où le robot imagine les conséquences physiques de ses actions avant de choisir sa trajectoire.

**Alidade est l’un des robots réels de LUCID.** Le hackathon étant réservé aux étudiants, Alidade a été livré avec tout ce qui se trouve sous les algorithmes : robot, bas niveau, simulation et documentation, conçus sur mesure pour l’équipe. Le cahier des charges tenait en une phrase : le jour J, on branche la Jetson AGX Orin, et ça marche. Pari tenu : **plus de 30 heures de fonctionnement continu**, sans une seule panne.

<div class="media-pair portrait">
<figure>
<video src="/videos/alidade-hackathon-roulage.mp4" controls muted loop playsinline preload="metadata"></video>
<figcaption>Au Grand Palais, pendant le hackathon</figcaption>
</figure>
<figure>

![Alidade v2 sur une table basse, LiDAR sur le dessus, caméra RealSense sur son arceau blanc et pupitre d’arrêt d’urgence à l’arrière](./robot.jpg)

<figcaption>Le robot livré à l’équipe</figcaption>
</figure>
</div>

Alidade existait déjà comme plateforme d’apprentissage sous ROS 2 ([premier article](/projets/alidade-robot-ros2/)). Mécanique, motorisation, alimentation et firmware ont été entièrement repris pour cette version.

## Une plateforme sur mesure

Rien à câbler, rien à régler, rien à deviner : l’équipe devait pouvoir se consacrer entièrement à ses algorithmes. Le modèle 3D en tête de page vient directement de la CAO Onshape ; sa vue éclatée montre comment les étages s’empilent.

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

- **Asservissement de vitesse réglé au sol**, robot à son poids : anticipation identifiée roue par roue, modèle de référence contre le dépassement, réponse établie en 0,2 s.
- **Limitation du courant d’appel** d’après la force contre-électromotrice estimée : échelons à pleine puissance sans déclencher la protection.
- **Seuils de courant dimensionnés pour la Jetson** : le capteur mesure la consommation totale, ordinateur compris. La documentation indique à l’hôte comment surveiller la batterie pour s’éteindre proprement avant la coupure.
- **Plus de 130 tests automatisés** sur PC, release publiée avec son binaire.

## Un jumeau numérique MuJoCo

LUCID s’entraîne en simulation : plus le modèle ressemble au robot, mieux l’apprentissage transfère au réel. Le modèle **MuJoCo** d’Alidade est généré depuis la même CAO Onshape et contrôlé automatiquement à chaque export : formes de collision, repères des capteurs, LiDAR et caméra simulés.

<div class="media-grid">
<figure>

![Rendu du modèle MuJoCo d’Alidade vu de trois quarts](./mujoco-vue.png)

<figcaption>Le modèle, généré depuis la CAO</figcaption>
</figure>
<figure>

![Formes de collision et repères des capteurs du modèle MuJoCo](./mujoco-collisions.png)

<figcaption>Collisions et repères capteurs</figcaption>
</figure>
<figure>

![Vue de dessus de l’arène simulée avec les rayons du LiDAR](./mujoco-lidar.png)

<figcaption>LiDAR simulé</figcaption>
</figure>
<figure>

![Image de la caméra embarquée simulée dans l’arène](./mujoco-camera.png)

<figcaption>Caméra embarquée simulée</figcaption>
</figure>
</div>

## Mesurer le robot pour que la simulation dise vrai

Un modèle tiré de la CAO reste théorique. Alidade a donc été mesuré au sol avec **le LiDAR comme juge**, scans recalés entre eux par ICP et recoupés avec le gyromètre et les codeurs.

- **Lignes droites de 2,4 m** en segments recalés : dérive d’environ 0,5° par mètre, presque invisible aux codeurs. La roue droite est 0,28 % plus grande que la gauche, un écart indétectable sur un mètre.
- **UMBmark** : huit carrés de 1 m dans les deux sens, ajustement sur 64 trajets entre arrêts. Écart de diamètre confirmé, entraxe mesuré, LiDAR calé à 0,07° près. Avec ces valeurs, le robot revient à **15 mm** de son point de départ après 4 m.
- **Limites dynamiques** : vitesse maximale réelle près de 30 % sous celle de la fiche des moteurs, seuil de patinage, vitesse plancher.

Le modèle MuJoCo reprend les valeurs sûres : rayon de chaque roue, vitesse maximale, calage du LiDAR. Les autres (couple, adhérence, temps de réponse, masse) sont documentées comme estimations, à **randomiser pendant l’entraînement**.

## De la simulation au réel

Ce que l’équipe en a fait : LUCID planifie ses trajectoires en simulation, puis sur le robot réel. Trajectoires candidates en bleu, trajectoire choisie en vert.

<div class="media-pair">
<figure>
<video src="/videos/alidade-lucid-simulation.mp4" controls muted loop playsinline preload="metadata"></video>
<figcaption>En simulation, sur terrain forestier</figcaption>
</figure>
<figure>
<video src="/videos/alidade-lucid-reel.mp4" controls muted loop playsinline preload="metadata"></video>
<figcaption>Sur Alidade, en réel</figcaption>
</figure>
</div>

## Une plateforme, pas un prototype

Fournir un robot à d’autres change la question : non plus « est-ce que ça marche ? » mais « est-ce que quelqu’un qui ne l’a jamais vu peut s’en servir seul ? ». C’est ce qui a guidé chaque choix de cette version, jusque dans les détails que l’équipe n’a jamais eu à remarquer.
