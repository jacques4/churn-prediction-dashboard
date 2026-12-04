# 💻 Customer Intelligence - Dashboard Frontend

Ceci est l'interface utilisateur (Frontend) du projet **Customer Intelligence**. 
Elle permet aux équipes marketing ou aux utilisateurs de saisir les informations d'un client et d'obtenir une prédiction en temps réel sur son risque de départ (Churn) via une IA.

## 🚀 Technologies utilisées

*   **Framework** : Next.js 14 (App Router)
*   **Langage** : TypeScript
*   **Style** : Tailwind CSS (Design sombre et moderne)
*   **Requêtes HTTP** : Axios
*   **Icônes/Emojis** : Emojis natifs pour une légèreté maximale

## ✨ Fonctionnalités

*   **Formulaire intelligent** : Saisie des données clients avec des champs numériques, des menus déroulants (`<select>`) et des infobulles explicatives.
*   **Validation en temps réel** : Les types de données (string, number) sont gérés pour correspondre exactement à ce qu'attend l'API Flask.
*   **Feedback visuel** : 
    *   🔴 Affichage d'une alerte rouge avec une barre de progression si le risque de départ est élevé.
    *   🟢 Affichage d'un message vert si le client est fidèle.
*   **Pédagogie** : Un panneau latéral explique comment fonctionne l'IA (Random Forest, variables, etc.).

## ⚙️ Prérequis

Avant de lancer le frontend, assure-toi que l'API Flask (backend) est **déjà en cours d'exécution** sur `http://127.0.0.1:5000`.

## 🛠️ Installation et Lancement

1. **Se placer dans le dossier du dashboard**
```bash
cd dashboard