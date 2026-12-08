---
layout: default
title: Firmware
parent: Conception
nav_order: 3
---

# Firmware

{: .a_supprimer }
> Le **firmware** est le code qui tourne sur la carte électronique (Arduino, ESP32,
> Raspberry Pi Pico…) : il lit les capteurs, pilote les actionneurs, gère les
> communications. Supprimez cette page si votre projet n'en a pas.
> Si le code est conséquent, faites une sous-page par fonction (par exemple
> « Asservissement moteur », « Communication Bluetooth »).
> Voir [Documenter son code et son firmware](https://doc.makerspace-amiens.fr/workshops/methodologie-de-projet/tutorials/documenter-code-firmware/).

## Architecture du code

{: .a_modifier }
>Le programme du projet permet de gérer le fonctionnement général du système. Il récupère les informations provenant des capteurs, traite les données et commande les différents composants selon les besoins du projet.
Le programme fonctionne en boucle afin de vérifier régulièrement les informations et d'effectuer les actions nécessaires

## Environnement

{: .a_modifier }
> Le développement du programme est réalisé sur ordinateur à l'aide du logiciel Visual Studio Code (VSCode) et de l'extension PlatformIO.
Le code est destiné à être téléversé sur une carte électronique qui permet de contrôler les différents composants du projet.
Les bibliothèques nécessaires sont utilisées pour faciliter la communication avec les capteurs et les actionneurs.
[📁 Code du firmware]({{ site.gh_edit_repository }}/tree/main/project/firmware){: .btn }
