# CAHIER DES CHARGES — PORTFOLIO PERSONNEL

**Version :** 1.1  
**Type de projet :** Site web personnel statique  
**Statut :** Préparation et conception

---

## 1. Présentation du projet

Le projet consiste à développer un portfolio personnel professionnel permettant de présenter le profil, le parcours, les compétences, les services et les réalisations de son propriétaire.

Le site devra permettre aux visiteurs, notamment aux recruteurs, entreprises, clients et collaborateurs potentiels, de découvrir le profil et de consulter les différents projets réalisés.

La première version sera un site web statique, accessible publiquement sur Internet.

## 2. Objectifs du projet

Les principaux objectifs sont :

- Présenter un profil professionnel sur Internet.
- Mettre en valeur les compétences techniques.
- Présenter les projets réalisés.
- Montrer les domaines d'intervention et les services proposés.
- Faciliter la prise de contact.
- Disposer d'une présence professionnelle en ligne.
- Construire une base frontend propre et évolutive.

## 3. Périmètre fonctionnel

Le portfolio comportera les sections suivantes.

### 3.1 Accueil (Home)

Cette section constitue la première interface visible par le visiteur.

Elle présentera :
- Le nom et l'identité professionnelle.
- Une courte présentation.
- Le domaine d'activité.
- Une image ou photographie de profil.
- Un bouton pour découvrir les projets.
- Un bouton pour prendre contact.

### 3.2 À propos (About)

Cette section permettra de présenter :
- Le parcours personnel et professionnel.
- La formation.
- Les expériences pertinentes.
- Les objectifs professionnels.

### 3.3 Compétences (Skills)

Cette section présentera les compétences techniques et professionnelles.

Exemples de catégories :
- Langages de programmation.
- Développement frontend.
- Développement backend.
- Bases de données.
- Outils et environnements de développement.
- Autres compétences informatiques.

Les compétences seront organisées de manière claire et visuelle.

### 3.4 Services (Services)

Cette section présentera les prestations ou domaines d'intervention.

Chaque service pourra comporter :
- Un titre.
- Une courte description.
- Une illustration ou une icône.

### 3.5 Projets (Projects)

Cette section présentera les réalisations.

Chaque projet pourra contenir :
- Un nom.
- Une image ou capture d'écran.
- Une description.
- Les technologies utilisées.
- Un lien vers le dépôt GitHub, lorsqu'il existe.
- Un lien vers une démonstration, lorsqu'elle est disponible.

Les projets seront enregistrés dans des fichiers de données statiques.

### 3.6 Contact (Contact)

Cette section permettra aux visiteurs de prendre contact.

Elle pourra présenter :
- Une adresse e-mail.
- Les liens vers les réseaux sociaux professionnels.
- Le profil GitHub.
- Les autres moyens de contact retenus.

La V1 utilisera des liens de contact directs. Aucun système de traitement de formulaire nécessitant un backend n'est prévu.

## 4. Identité visuelle et design

Le portfolio s'appuiera sur la maquette sélectionnée comme référence.

### Orientation graphique

- Style moderne et professionnel.
- Interface sombre.
- Bleu foncé comme couleur principale.
- Cyan et bleu clair comme couleurs d'accentuation.
- Texte blanc et gris clair.
- Présentation épurée et lisible.
- Animations discrètes, si elles améliorent l'expérience.

Le design devra être cohérent sur toutes les sections.

## 5. Exigences techniques

### Technologies retenues

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages |
| CSS3 | Personnalisation graphique |
| JavaScript | Interactions |
| React | Construction de l'interface |
| Vite | Environnement de développement et compilation |
| Bootstrap 5 | Mise en page et composants responsive |
| Git | Gestion des versions |
| GitHub | Hébergement du dépôt |
| GitHub Pages | Publication du site |

Bootstrap sera installé comme dépendance du projet avec npm.

Le CSS personnalisé sera utilisé pour adapter Bootstrap à l'identité visuelle du portfolio.

### Architecture frontend

L'application devra être organisée en composants réutilisables.

Les principales catégories seront :
- Components : composants communs.
- Pages : pages ou vues principales.
- Data : informations statiques du portfolio.
- Assets : images et ressources graphiques.
- Styles : feuilles de style globales et personnalisées.

## 6. Exigences non fonctionnelles

### Responsive design

Le site devra être utilisable sur :
- Ordinateurs.
- Tablettes.
- Téléphones mobiles.

### Performance

Le site devra :
- Charger rapidement.
- Utiliser des images optimisées.
- Éviter les dépendances inutiles.
- Limiter les animations trop lourdes.
- Charger les images non immédiatement visibles de manière différée lorsque cela est pertinent.

### Accessibilité et ergonomie

- Navigation compréhensible.
- Contrastes suffisants.
- Textes lisibles.
- Images accompagnées de textes alternatifs pertinents.
- Liens et boutons facilement identifiables.

### Référencement

Le site devra disposer :
- D'un titre de page pertinent.
- D'une description SEO.
- D'une structure HTML sémantique.
- De liens et contenus clairement organisés.

## 7. Hébergement et déploiement

Le site sera hébergé gratuitement sur GitHub Pages.

Le processus prévu :

1. Développement local.
2. Vérification dans le navigateur.
3. Enregistrement des modifications avec Git.
4. Envoi du code sur GitHub.
5. Compilation automatique avec GitHub Actions.
6. Publication sur GitHub Pages.

Le projet devra être configuré pour que les chemins de ressources fonctionnent correctement après publication.

## 8. Organisation du dépôt

Structure cible :

```text
Portfolio-Personnel/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── cahier-des-charges.md
│   └── architecture.md
│
└── README.md
```

Cette structure représente l'organisation cible. Elle sera ajustée en fonction des fichiers déjà présents dans le dépôt.

## 9. Fonctionnement et gestion du contenu

Les informations du portfolio seront stockées directement dans les fichiers du projet.

Par exemple :
- Informations personnelles dans un fichier de données.
- Compétences dans un fichier dédié.
- Projets dans un fichier dédié.
- Services dans un fichier dédié.

Pour modifier une information, il faudra modifier le fichier correspondant, puis publier les changements sur GitHub.

## 10. Éléments exclus de la V1

Pour maîtriser le périmètre et éviter une complexité inutile, les éléments suivants ne seront pas développés dans la première version :

- Backend.
- Base de données.
- Espace administrateur.
- Authentification.
- Tableau de bord de gestion.
- API.
- Gestion dynamique des projets depuis une interface.
- Application mobile.

Ces éléments ne font pas partie des objectifs de la première version.

## 11. Évolutivité

L'architecture devra faciliter l'ajout futur de nouvelles sections, pages et fonctionnalités frontend.

Une évolution vers une gestion dynamique du contenu pourra être étudiée ultérieurement, mais elle ne devra pas compliquer inutilement la V1.

## 12. Critères de validation

La première version sera considérée comme terminée lorsque :

- Toutes les sections prévues seront intégrées.
- Le design sera cohérent avec la maquette choisie.
- Le site sera responsive.
- Les liens de navigation fonctionneront.
- Les projets seront correctement présentés.
- Les moyens de contact seront accessibles.
- Le site sera testé sur plusieurs tailles d'écran.
- Le chargement sera suffisamment optimisé.
- Le site sera publié et accessible sur GitHub Pages.

---

**Fin du cahier des charges — Version 1.1**
