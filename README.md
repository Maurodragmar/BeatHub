# 🎵 BeatHub

**BeatHub** est une application mobile de blind test musical développée avec **React Native** et **Expo**.

Le principe est simple : écouter des extraits musicaux proposés par Deezer, sélectionner le bon morceau et accumuler le meilleur score.

## 🎯 Objectif du projet

Développer une application de blind test permettant aux utilisateurs de tester leurs connaissances musicales.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React Native | Développement mobile |
| Expo SDK 58 | Environnement de développement |
| Expo Router | Navigation entre les écrans |
| Expo Audio | Lecture des extraits Deezer |
| AsyncStorage | Sauvegarde locale de l'historique |
| TypeScript | Typage des données et des composants |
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
git clone https://github.com/Maurodragmar/BeatHub.git
cd BeatHub
```

### Installer les dépendances

```bash
npm install
```

### Lancer le projet

```bash
npm expo start
```

Scanner le QR code avec Expo Go pour ouvrir l'application sur un téléphone.

## 🎧 API Deezer

BeatHub utilise l'API Deezer pour récupérer les informations des morceaux.

L'application prend en charge :

- les playlists publiques renseignées par lien Deezer ou identifiant ;
- les liens courts Deezer ;
- quatre modes prédéfinis : Disney, Rap, Pop et Rock ;
- la recherche interactive de titres et d'artistes ;
- les titres, artistes, pochettes d'album et URL de préécoute ;
- la sélection aléatoire de 25 morceaux jouables par partie.

Seuls les morceaux disposant d'une URL de préécoute Deezer sont ajoutés à la partie.

## 🎮 Déroulement d'une partie

1. L'utilisateur choisit un mode prédéfini ou colle le lien d'une playlist Deezer.
2. Une partie contient jusqu'à 25 morceaux jouables sélectionnés aléatoirement.
3. Le lecteur lance automatiquement un extrait à chaque question.
4. L'utilisateur dispose de 30 secondes pour rechercher et sélectionner une réponse.
5. Il peut réécouter l'extrait ou passer la question.
6. La pochette, le titre et l'artiste sont affichés avec le verdict.
7. À la fin de la partie, le score final est enregistré localement.

## 🏆 Score et classement

- Bonne réponse : +100 points.
- Bonus de combo : +10 points supplémentaires dès le deuxième coup, puis +10 points par niveau de combo.
- Mauvaise réponse ou temps écoulé : aucun point et remise du combo à zéro.
- L'historique des parties est sauvegardé avec la playlist, la date et le score.
- L'écran Classement trie les parties du meilleur score au moins bon.

## 📱 Fonctionnalités principales

- accueil avec accès rapide au jeu et à l'historique ;
- sélection d'une playlist personnelle ou d'un mode prédéfini ;
- lecture automatique des extraits avec Expo Audio ;
- barre de temps limitée à 30 secondes ;
- recherche Deezer avec résultats et pochettes ;
- vérification par identifiant ou par titre et artiste ;
- affichage détaillé de la réponse attendue ;
- rejouer une partie ;
- classement local persistant.

## 📌 État du développement

Le cœur du jeu est fonctionnel : chargement des playlists, lecture des extraits, sélection des réponses, calcul du score, rejouer et classement local sont implémentés.
