# Hello English

Appli pour apprendre l'anglais (interface en français), sur le modèle de Sawatdee Thaï.
100 % autonome : pas de serveur, pas d'IA, pas de compte. Tout marche hors ligne.

## Contenu

- **4 niveaux** : Débutant (A1), Élémentaire (A2), Intermédiaire (B1), Avancé (B2).
- **19 unités**, chacune avec 6 leçons : Vocabulaire 1, Vocabulaire 2, Grammaire, Orthographe, Phrases, Défi.
- **228 mots** avec traduction, exemple et remarques (faux amis, pluriels irréguliers…).
- **19 fiches de grammaire**, qui couvrent tous les temps : to be, possessifs, have/has, a/an/some/any,
  présent simple, there is/are, présent continu, prétérit, present perfect, should/must/have to, comparatifs,
  futur (will / going to), prétérit continu et used to, plus-que-parfait (simple et continu),
  present perfect continu, conditionnel et « if », conditionnel passé et « I wish »,
  futur continu et futur antérieur, voix passive.
- **Tableau de tous les temps** (onglet Grammaire) : 17 temps et formes avec le verbe work, à écouter.
- **100 verbes irréguliers** (onglet Grammaire) : la liste complète à écouter et à chercher, 10 groupes
  à travailler (prétérit et participe passé, à choisir ou à écrire) et un test de 20 verbes.
  Chaque Défi du parcours contient aussi 2 questions sur les verbes irréguliers.
- **19 règles d'orthographe** : majuscules, pluriels, nombres, lettres doubles, -s de la 3e personne,
  britannique/américain, -ing, -ed, homophones (their/there/they're…), lettres muettes, ie/ei,
  pièges des francophones (environment, language, address…), participes en -en, -ful/-less, -ly,
  -able/-ible, mots qu'on confond (lose/loose, affect/effect…), -tion/-sion, mots difficiles (necessary…).
- **Exercices** : choix multiples, écoute, écriture, paires à associer, phrases à remettre dans l'ordre,
  phrases à trous, dictée, lettres manquantes. Une erreur fait revenir l'exercice en fin de leçon.
- **Révision espacée** : les mots reviennent juste avant d'être oubliés (onglet Révision).
- XP, série de jours, objectif quotidien, Toby le renard (mascotte), mode sombre.
- **Voix enregistrée** : tous les mots, phrases et verbes (1 376 sons) sont enregistrés avec une voix britannique
  de synthèse moderne (Jenny, logiciel libre Piper). C'est la même voix sur tous les téléphones, sans rien installer.
  L'accent américain utilise la voix du téléphone.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page et le style |
| `app.js` | Le fonctionnement de l'appli |
| `content.js` | **Tout le contenu des cours** : mots, fiches, règles, verbes irréguliers et tableau des temps |
| `audio/voice.js` | Les 1 376 sons enregistrés (voix britannique Jenny), dans un seul fichier |
| `outils/enregistrer.py` | Le programme qui fabrique ces sons (voir plus bas) |
| `manifest.json`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | Installation sur l'écran d'accueil et fonctionnement hors ligne |

## Mettre l'appli sur ton iPhone (gratuit)

L'appli doit être en ligne une fois pour s'installer. Le plus simple, avec GitHub (tu as déjà un compte) :

1. Crée un dépôt **public** nommé `hello-english` et envoie-y le contenu de ce dossier.
2. Dans le dépôt : **Settings › Pages › Branch : main › Save**. Attends 1 à 2 minutes.
3. Sur l'iPhone, ouvre dans **Safari** l'adresse `https://<ton-nom>.github.io/hello-english/`.
4. Touche **Partager** › **Sur l'écran d'accueil** › **Ajouter**.

L'icône de Toby apparaît sur l'écran d'accueil ; l'appli s'ouvre en plein écran et marche ensuite sans connexion.
La progression est enregistrée sur le téléphone (Réglages › Copier ma progression pour la transférer).

## Pour une voix anglaise plus naturelle

iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › Anglais › choisis une voix « améliorée » et télécharge-la.

## Pour aller sur l'App Store plus tard

Il faudra installer **Xcode** (gratuit, sur le Mac App Store) et un compte Apple Developer (99 $/an).
L'appli pourra alors être emballée telle quelle (avec Capacitor, comme la version Android de Sawatdee Thaï).

## Mettre à jour l'appli déjà installée

Remplace les fichiers dans ton dépôt GitHub (Add file › Upload files, puis Commit changes).
Sur l'iPhone, ouvre l'appli avec Internet : la nouvelle version se charge toute seule, la progression est gardée.

## La prononciation

Chaque son a été vérifié en phonétique avant l'enregistrement. Quelques mots sont mal lus par toutes les voix de
synthèse et sont corrigés dans `outils/enregistrer.py` (liste `SUBS`) et dans `app.js` (liste `VPRON`) :
*read* au passé (dit « red »), *tear* (déchirer), *dreamt*, *Close the door*, *used to*, *lives in*, et les années
(1450 → « fourteen fifty »).

## Si tu ajoutes des mots ou des phrases dans content.js

Les nouveaux textes seront lus par la voix du téléphone tant qu'ils ne sont pas enregistrés.
Pour les enregistrer, demande à Claude de relancer `outils/enregistrer.py` avec Piper : il refait `audio/voice.js`,
qu'il suffit ensuite d'envoyer sur GitHub.
