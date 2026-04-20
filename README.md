# 🍹 Gestion de Débit de Boisson

Application de gestion de stock et de ventes pour débits de boisson, développée en Python avec interface graphique Tkinter.

![React](https://img.shields.io/badge/React-19-61DAFB.svg)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 📋 Fonctionnalités

- **Édition Haute Performance :** Intégration complète de Monaco Editor avec coloration syntaxique avancée.
- **Analyse IA en temps réel :** Évaluation de la qualité du code, détection de bugs et suggestions d’optimisation.
- **Score de Qualité :** Système de notation de 0 à 100 basé sur les standards du génie logiciel.
- **Refactorisation Automatique :** L’IA propose une version corrigée et optimisée du code en un clic.
- **Interface Moderne :** Design épuré construit avec React et Tailwind CSS v4.

## 🛠️ Stack Technique

- **Frontend :** React 19 + Vite
- **Style :** Tailwind CSS v4
- **Éditeur :** Monaco Editor
- **Backend :** FastAPI (Python 3.10+)
- **IA :** Compatible avec Google Gemini, DeepSeek et Grok (xAI)

---

## 🚀 Installation

### Prérequis

- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- [Python](https://www.python.org/) (v3.10 ou supérieur)

### 1. Configuration du Frontend

```bash
# Cloner le dépôt (si ce n'est pas déjà fait)
git clone https://github.com/Ymax27/kenetic_editor.git
cd kinetic-editor

# Installer les dépendances frontend
cd frontend
npm install

# Lancer le frontend en mode développement
npm run dev
```

### 2. Configuration du Backend
Ouvrez un nouveau terminal et executez

```bash
# Créer et activer l'environnement virtuel
python -m venv env

# Sur Linux / macOS :
source env/bin/activate

# Sur Windows :
# .\env\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt

# Lancer le serveur
uvicorn main:app --reload
```

## 🔑 Variables d’Environnement
Créez un fichier .env a la racine du dossier :
```env
GEMINI_API_KEY=votre_cle_api_ici
```
> Note : Obtenez une clé gratuite pour Gemini sur [Google AI Studio](https://aistudio.google.com/). Si vous utiliser une clé différente de celle de GEMINI, consultez la documentation pour intégration

## 💻 Utilisation

Après avoir crée votre clé d'api et l'intégré au projet, lancer le serveur de fastAPI, puis le serveur du frontend, Accedez à la page...
De la vous pouvez choisir votre language de programmation, Entrer le code dans l'éditeur, et cliquer sur le bouton "Analyser"

## 📸 Captures d'écran

![Interface principale](docs/screenshots/screen_kinetic.png)


## 🗂️ Structure du projet

```
└── frontend/
    └── src/                  #Code source React (Composants, UI)
    ├── public/               # Assets statiques
    ├── tailwind.config.js    # Configuration Tailwind
    ├── package.json
    │

└── docs/
    └── screenshots/                  
        ├── screen_kinetic.png
        │
    
├── main.py               # API FastAPI + logique IA
├── requirements.txt      # Dépendances Python
├── .env                  # Clés API (non commité)
│
├── README.md
├── .gitignore
└── LICENSE
```

## 🛠️ Technologies utilisées

- **Frontend** : React 19, Vite, Tailwind CSS v4, Monaco Editor
- **Backend** : FastAPI, Python 3.10+
- **IA** : Gemini API


## 📦 Dépendances

Voir le fichier `requirements.txt` pour la liste complète des dépendances.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request


## 👤 Auteur

**Votre Nom**

- GitHub: [@Ymax27](https://github.com/Ymax27)
- Email: lindsellmaxwell@gmail.com

## 🙏 Remerciements

- Merci à la communauté Python et Javascript
- Inspiration : \

## 📞 Support

Pour toute question ou problème, veuillez ouvrir une [issue](https://github.com/Ymax27/kinetic_editor/issues).

---

⭐ Si ce projet vous a été utile, n'hésitez pas à lui donner une étoile !