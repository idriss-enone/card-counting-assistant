# Blackjack Card Counting — JavaScript Logic Practice

Ce projet est une implémentation simple du **système de comptage de cartes** utilisé dans le jeu de casino Blackjack.
Le but est de suivre si le joueur a un avantage sur la prochaine main en tenant compte du nombre de cartes hautes et basses restantes dans le paquet.
Lorsque le **compte est positif**, davantage de cartes hautes restent à tirer : 
  - **le joueur doit miser haut**
 (Bet).
 Lorsque le **compte est nul ou négatif**, le joueur a moins d’avantage :
  - **le joueur doit miser bas** (Hold).

---

## Description du projet

Ce projet implémente un système simplifié de **comptage de cartes** utilisé dans le jeu de Blackjack.
Le programme analyse chaque carte jouée et ajuste un compteur global afin de déterminer si le joueur a un avantage sur la prochaine main.
Selon la valeur du compteur, la fonction indique si le joueur doit **miser haut (Bet)** ou **miser bas (Hold)**.
Il s’agit d’un excellent exercice pour pratiquer la manipulation de variables globales, la logique conditionnelle et la gestion de valeurs mixtes (nombres et chaînes) en JavaScript.

---

## Objectifs du projet

- Comprendre et utiliser une **variable globale** pour suivre un état.
- Concevoir une fonction JavaScript acceptant différents types de valeurs (numbers et strings).
- Implémenter la logique du **card counting** : 
  - +1 pour les cartes basses (2–6)
  - 0 pour les cartes neutres (7–9)
  - –1 pour les cartes hautes (10, J, Q, K, A)
- Construire une réponse dynamique qui combine le compteur et la décision du joueur.
- Savoir retourner une chaîne formatée selon la logique du jeu : `"count Bet"` ou `"count Hold"`.


---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)


---

## Compétences acquises
  
- Gérer une **variable globale** en JavaScript.
- Utiliser des **conditions multiples**.
- Travailler avec des **valeurs numériques et textuelles** dans une même fonction.
- Construire une **chaîne de retour dynamique**.
- Simuler un mécanisme utilisé dans un vrai jeu de casino.

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/card-counting-assistant.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js
