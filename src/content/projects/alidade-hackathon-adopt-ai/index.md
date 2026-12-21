---
title: Alidade v2, plateforme clé en main pour un hackathon défense
summary: J’ai reconstruit Alidade pour qu’une équipe étudiante y branche sa Jetson et teste ses algorithmes au Grand Palais. Robot, firmware, simulation MuJoCo recalée sur le réel et documentation, livrés prêts à l’emploi.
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
  - { label: 'Article de l’ENSTA sur le hackathon', url: 'https://www.ensta.fr/actualites/victoire-dune-equipe-ensta-au-hackathon-robot-humanoide-defense', kind: article }
gallery:
  - { src: ./hackathon-roulage.jpg, alt: 'Alidade roule sur le sol de la salle du hackathon, des équipes travaillent aux tables en arrière-plan', caption: 'Sur place, au Grand Palais' }
  - { src: ./lucid-reel.jpg, alt: 'Image de la vidéo du pitch LUCID : vue caméra d’Alidade devant une valise, trajectoires candidates en bleu et trajectoire choisie en vert', caption: 'Le pitch LUCID : Alidade évite une valise, trajectoires imaginées en bleu' }
  - { src: ./lucid-simulation.jpg, alt: 'Même type de vue en simulation, sur un terrain forestier', caption: 'La même approche en simulation' }
  - { src: ./mujoco-vue.png, alt: 'Rendu du modèle MuJoCo d’Alidade vu de trois quarts', caption: 'Le modèle MuJoCo, généré depuis la CAO Onshape' }
  - { src: ./mujoco-collisions.png, alt: 'Formes de collision et repères des capteurs du modèle MuJoCo', caption: 'Ce que voit le moteur physique : primitives et repères capteurs' }
  - { src: ./mujoco-lidar.png, alt: 'Vue de dessus de l’arène simulée avec les rayons du LiDAR', caption: 'LiDAR simulé, 360 rayons, calé comme le vrai' }
  - { src: ./mujoco-camera.png, alt: 'Image de la caméra embarquée simulée dans l’arène', caption: 'Caméra embarquée simulée' }
---

## Le contexte

Du 2 au 4 décembre 2026, l’Agence de l’innovation de défense et Artefact organisaient au Grand Palais, en marge du salon Adopt AI, le **Humanoid Defense Robot Hackathon** : 14 équipes, trois jours, deux épreuves. L’une d’elles, le track 1 « Navigation et mobilité en terrain hostile », a été relevée par une équipe de **PHARE**, le projet de robot humanoïde du club robotique de l’ENSTA, avec **LUCID** (*Latent Unified Contextual Inference for Dynamics*) : une approche par modèles du monde, où le robot imagine les conséquences physiques de ses actions avant de choisir sa trajectoire.

Le hackathon était réservé aux étudiants. Je ne pouvais pas concourir, mais l’équipe avait besoin d’un robot réel sur lequel valider ce que LUCID apprenait en simulation. J’ai donc pris en charge **tout ce qui se trouve sous leurs algorithmes** : le robot, son bas niveau, sa simulation et sa documentation. L’objectif était simple à énoncer : le jour J, ils branchent leur Jetson AGX Orin, et ça marche.

C’est ce qui s’est passé. D’après l’équipe, Alidade a tourné **plus de 30 heures en continu** pendant l’événement, sans une seule panne.

Alidade existait déjà, comme plateforme d’apprentissage sous ROS 2 ([premier article](/projets/alidade-robot-ros2/)). Pour ce projet, j’en ai refait la mécanique, la motorisation, l’alimentation et le firmware.

## Le robot réel en vidéo

<figure>
<video src="/videos/alidade-hackathon-roulage.mp4" controls muted loop playsinline preload="metadata" width="480"></video>
<figcaption>Alidade sur place, au Grand Palais, pendant le hackathon.</figcaption>
</figure>

<figure>
<video src="/videos/alidade-lucid-reel.mp4" controls muted loop playsinline preload="metadata" width="768"></video>
<figcaption>Extrait du pitch LUCID : Alidade, piloté par l’équipe, contourne une valise. En bleu les trajectoires imaginées, en vert celle retenue.</figcaption>
</figure>

<figure>
<video src="/videos/alidade-lucid-simulation.mp4" controls muted loop playsinline preload="metadata" width="810"></video>
<figcaption>La même approche en simulation.</figcaption>
</figure>

L’algorithme et ces vidéos sont le travail de l’équipe LUCID ; la plateforme qui roule dessous est la mienne.

## Une plateforme sur mesure

L’équipe devait pouvoir se concentrer sur ses algorithmes. Chaque choix allait dans ce sens : rien à câbler, rien à régler, rien à deviner.

| | |
|---|---|
| Mécanique | CAO Onshape entièrement reprise, pièces dessinées et imprimées pour l’occasion, arceau de caméra, pupitre de sécurité |
| Motorisation | 2 motoréducteurs planétaires 36-555 (24 V), driver Cytron MDD10A, encodeurs magnétiques |
| Calcul | Jetson AGX Orin de l’équipe, alimentée par un convertisseur Traco 12 V / 144 W |
| Bas niveau | Raspberry Pi Pico 2 (RP2350), firmware C |
| Capteurs | LiDAR RPLIDAR C1, caméra RealSense D435i, IMU BNO055, mesure tension et courant INA226 |
| Énergie | Batterie d’outillage 20 V, diodes idéales vers une alimentation externe |

**Alimentation sans coupure.** Un montage à diodes idéales place la batterie et une alimentation externe en parallèle : on peut travailler sur secteur pendant des heures, puis **changer la batterie à chaud** sans éteindre la Jetson. Indispensable sur un événement où l’on enchaîne les essais sans pouvoir redémarrer à chaque fois.

**Sécurité.** L’arrêt d’urgence coupe la puissance des moteurs en matériel ; le firmware le surveille par un contact auxiliaire, si bien qu’un fil coupé arrête aussi le robot. Le courant et la tension de la batterie sont mesurés en permanence : surintensité et sous-tension freinent les moteurs et restent verrouillées jusqu’à un acquittement explicite.

## Un firmware dont on n’a pas à se soucier

Le Pico 2 ne connaît que des impulsions d’encodeur : toute la cinématique vit côté Jetson. Il parle un protocole série documenté pour quelqu’un qui écrit son propre pilote, avec checksum, compteurs cumulés et chien de garde de 300 ms.

- **Asservissement de vitesse réglé au sol**, robot à son poids : anticipation identifiée roue par roue, modèle de référence pour éviter le dépassement, réponse établie en moins de 0,2 s.
- **Limitation du courant d’appel** d’après la force contre-électromotrice estimée : des échelons à pleine puissance sans jamais déclencher la protection.
- **Seuils de courant pensés pour la Jetson** : le capteur mesure la consommation totale du robot, ordinateur compris. Les protections ont été dimensionnées pour une AGX Orin à pleine charge, et la documentation explique à l’hôte comment surveiller la batterie pour s’éteindre proprement avant la coupure.
- **Plus de 130 tests automatisés** sur PC, une release publiée avec son binaire.

## Mesurer le robot pour que la simulation dise vrai

LUCID s’entraîne en simulation. Plus le modèle ressemble au robot, plus ce qui est appris transfère au réel. J’ai donc mesuré Alidade au sol, avec **le LiDAR comme juge** : ses scans sont recalés entre eux par ICP, et recoupés avec le gyromètre et les codeurs.

- **Lignes droites de 2,4 m** en segments recalés : le robot dérivait d’environ 0,5° par mètre alors que les codeurs ne voyaient presque rien. La roue droite est 0,28 % plus grande que la gauche, un écart invisible sur un mètre.
- **UMBmark** : huit carrés de 1 m, dans les deux sens, et un ajustement sur 64 trajets entre arrêts. Il confirme l’écart de diamètre, mesure l’entraxe et cale le LiDAR à 0,07° près. Avec ces valeurs, le robot revient à **15 mm** de son point de départ après 4 m.
- **Limites dynamiques** : la vitesse maximale réelle est 30 % sous celle de la fiche des moteurs, une roue patine au-delà d’une certaine accélération, et le mouvement n’est régulier qu’au-dessus d’une vitesse plancher.

J’ai reporté dans le modèle **MuJoCo** les valeurs sûres : rayon de chaque roue, vitesse maximale, calage du LiDAR. Les autres (couple, adhérence, temps de réponse, masse) sont documentées comme estimations, à **randomiser pendant l’entraînement** plutôt qu’à croire. Le modèle est généré depuis la CAO Onshape et contrôlé automatiquement à chaque export : appuis au sol, vitesse, voie, sens des capteurs.

## Ce que j’en retiens

Fournir une plateforme à d’autres est un exercice différent de construire son propre robot. La question n’est plus « est-ce que ça marche chez moi ? » mais « est-ce que quelqu’un qui ne l’a jamais vu peut s’en servir sans moi ? ». Cela se joue dans des détails : un seuil de courant qui tient compte de l’ordinateur de l’équipe, une alimentation qui permet de changer la batterie sans tout redémarrer, une documentation qui dit ce que l’hôte doit surveiller, une simulation dont on sait quelles valeurs sont mesurées et lesquelles ne le sont pas.

Trente heures de fonctionnement sans panne, entre les mains d’une équipe que je n’ai pas pu accompagner sur place, c’est le résultat dont je suis le plus fier.
