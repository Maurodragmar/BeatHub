# 🎵 BeatHub

**BeatHub** est une application mobile de blind test musical développée avec **React Native** et **Expo**.

Le principe est simple : écouter des extraits musicaux et retrouver le titre le plus rapidement possible !

## 🎯 Objectif du projet

Développer une application de blind test permettant aux utilisateurs de tester leurs connaissances musicales.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React Native | Développement mobile |
| Expo | Environnement de développement |
| TypeScript | Typage et développement |
| Deezer API | Recherche et récupération des morceaux |
| Git / GitHub | Gestion du code source |

## 🚀 Installation

### Prérequis

- Node.js (version LTS recommandée)
- npm
- Git
- Expo Go pour tester sur mobile

### Récupérer le projet

```bash
git https://github.com/Maurodragmar/BeatHub.git
cd BeatHub
```

### Installer les dépendances

```bash
npm install
```

### Lancer le projet

```bash
npx expo start
```

Scanner le QR code avec Expo Go pour ouvrir l'application sur un téléphone.

## 🎧 API Deezer

BeatHub utilise l'API Deezer pour récupérer les informations des morceaux.

La recherche permet notamment de récupérer :

- L'identifiant du morceau
- Le titre
- Le nom de l'artiste
- La pochette de l'album
- L'URL de préécoute

**État actuel :** la recherche Deezer et la récupération des morceaux fonctionnent sur Expo Go. La compatibilité avec Expo Web reste à résoudre en raison des restrictions CORS.

## 🎮 Déroulement d'une partie

1. L'utilisateur lance une nouvelle partie.
2. Un nombre défini de morceaux sont sélectionnés parmis une playlist choisie.
3. Un extrait musical est joué pendant 15 secondes maximum (peut changer).
4. L'utilisateur renseigne le titre.
5. La bonne réponse est révélée.
6. Le morceau suivant est lancé.
7. À la fin des dix morceaux, le score final est affiché.

## 📌 État du développement

Le projet est actuellement en cours de développement.

Les premières fonctionnalités de récupération des données musicales via Deezer sont opérationnelles. Les interfaces, la mécanique de jeu et les fonctionnalités complémentaires sont encore en développement.