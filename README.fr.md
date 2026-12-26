[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Русский](README.ru.md)

# Novdora

**Une page de démarrage privée, local-first, et un espace de travail de nouvel onglet.**

Transformez chaque nouvel onglet en une page de signets propre et rapide qui garde vos données sur l'appareil : import et migration de signets, groupes imbriqués illimités, étiquettes, recherche instantanée hors ligne, enregistrement rapide en un clic, ouverture en masse, outils locaux et synchronisation cloud optionnelle avec accès multi-appareils.

![Espace de travail Novdora](https://novdora.uk/lp/media/novdora-app.webp)

> Ce dépôt publie la présentation du produit, les paquets de l'extension pour chaque version et des outils de développement open source (SDK TypeScript/Python, CLI, MCP, exemples d'intégration et OpenAPI). Le code source de l'application web et du serveur de synchronisation Novdora reste privé ; voir [Developer tools](README.md#open-source-developer-tools).

## Pages en ligne

| Entrée | Adresse |
|---|---|
| Application web (nouvel onglet / navigation) | https://novdora.uk/ |
| Page de présentation | https://novdora.uk/lp/ |
| Aide | https://novdora.uk/help/ |
| Politique de confidentialité | https://novdora.uk/privacy/ |
| Politique de remboursement | https://novdora.uk/refund/ |
| Conditions d'utilisation | https://novdora.uk/terms/ |
| Démo de 30 secondes | https://novdora.uk/lp/media/novdora-demo.mp4 |

## Téléchargements de l'extension

Dernière version : **v1.2.15** · toutes les versions précédentes : [Releases](https://github.com/OwenGitHub1/novdora/releases)

| Navigateur | Recommandé | Paquet hors ligne (v1.2.15) |
|---|---|---|
| Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/novdora-%E2%80%94-private-start-p/aahgafdbkfpkcmbgjfpmnlmaomfcapma) | [novdora-chrome-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-chrome-1.2.15.zip) |
| Edge | [Télécharger le paquet Edge](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) | [novdora-edge-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-edge-1.2.15.zip) |
| Firefox | [Télécharger le paquet Firefox](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) | [novdora-firefox-1.2.15.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.15/novdora-firefox-1.2.15.zip) |

> v1.2.9 est la mise à jour de marque Novdora (nav-man devient Novdora ; le site a migré vers novdora.uk).
> Chrome Web Store est en ligne (Novdora — Private Start Page). Si la revue prend du retard sur GitHub Releases, utilisez le paquet hors ligne v1.2.15 ou la page Releases.
> Firefox est aussi sur AMO (fiche existante, actuellement nommée « nav-man — Private Start Page ») : https://addons.mozilla.org/en-US/firefox/addon/nav-man-private-start-page/. La fiche Edge Add-ons n’est pas encore en ligne ; utilisez le paquet GitHub Release en attendant.

### Installer le paquet hors ligne

**Chrome / Edge**

1. Téléchargez et décompressez `novdora-chrome-<version>.zip` ou `novdora-edge-<version>.zip`.
2. Ouvrez `chrome://extensions` (ou `edge://extensions`) et activez le mode développeur.
3. Cliquez sur « Charger l'extension décompressée / Load unpacked » et sélectionnez le dossier décompressé.
4. Ouvrez un nouvel onglet : Novdora le prend en charge.

**Firefox (142 ou plus)**

1. Téléchargez et décompressez `novdora-firefox-<version>.zip`.
2. Ouvrez `about:debugging#/runtime/this-firefox`.
3. Cliquez sur « Charger un add-on temporaire / Load Temporary Add-on » et sélectionnez `manifest.json` dans le dossier décompressé.
4. Un nouvel onglet ouvre Novdora. Les add-ons temporaires sont supprimés au redémarrage ; pour un usage durable, attendez la version signée par l'AMO (ou désactivez la signature sur Developer Edition / Nightly).
5. Le paquet Firefox utilise une page d'événements MV3 (`background.scripts`), version minimale `142.0` ; la déclaration de collecte figure dans « Confidentialité et permissions ».

### Historique des versions

Les artefacts complets se trouvent dans chaque GitHub Release. Les versions antérieures à v1.2.8 ne publiaient que Chrome ; depuis v1.2.8, les trois plateformes (Chrome / Edge / Firefox) sont publiées.

| Version | Artefacts | Nouveautés |
|---|---|---|
| [v1.2.15](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.15) | Chrome / Edge / Firefox | **Corrections popup et connexion** : popup d’action fixée à 360 px, sélecteur de groupes en arbre, fermeture après enregistrement ; la connexion de l’extension réutilise le formulaire intégré avec Google ; la langue du popup suit automatiquement celle du navigateur. |
| [v1.2.14](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.14) | Chrome / Edge / Firefox | **Avis Pro des widgets corrigé** : l’ajout d’un widget sans abonnement affiche désormais un toast léger au-dessus de la fenêtre de réglages au lieu d’une bannière d’erreur rouge. |
| [v1.2.13](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.13) | Chrome / Edge / Firefox | **Plus de fournisseurs IA** (15+ compatibles OpenAI, logos, BYOK). **L’organisation IA et le nettoyage du suivi sont gratuits** (sans Premium). Textes landing/tarifs alignés sur les droits réels ; captures store mises à jour. |
| [v1.2.10](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.10) | Chrome / Edge / Firefox + bureau et mobile | **Page Explore** : collections curatées par métier et intérêt (11 personas, 344 liens, enregistrement en un clic) ; **blog intégré** multilingue ; **clients natifs bureau et mobile** (macOS / Windows / Linux / Android) ; **organisation et renommage par IA** avec votre propre clé API ; **widgets et météo du workspace** (fonction membre) ; calculatrice et outils locaux étendus ; animations d'entrée échelonnées et transitions de menu |
| [v1.2.9](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.9) | Chrome / Edge / Firefox | **Mise à jour de marque Novdora** : nav-man devient Novdora ; l'extension et le site passent sur novdora.uk ; système de design Route sur tout le site ; refonte éditoriale de la landing ; interface en 13 langues, gestion des abonnements et suppression de compte ; refonte de la page de connexion avec correctif Turnstile ; améliorations des réglages |
| [v1.2.8](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.8) | Chrome / Edge / Firefox | Empaquetage et installation Edge / Firefox ; assistant de migration Raindrop HTML/CSV, Pocket CSV et HTML standard ; système d'étiquettes avec recherche `#étiquette` / `tag:` / phrase exacte ; `share_target` PWA mobile et panneau d'ajout rapide ; détection des liens morts avec recherche archive.org ; capacité de synchronisation mesurée (10 Mo ≈ 171 800 signets) ; politique de remboursement, conditions et captures / démo réelles de la landing |
| [v1.2.7](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.7) | Chrome | Frontend à jour avec abonnement / synchronisation ; maintenance de conformité boutique |
| [v1.2.6](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.6) | Chrome | Interface en japonais et coréen — 10 langues au total |
| [v1.2.5](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.5) | Chrome | Trois packs de thèmes membres (Doré / Velours / Porcelaine) |
| [v1.2.4](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.4) | Chrome | Permission `tabs` supprimée ; la popup utilise `activeTab` pour lire uniquement l'onglet actif ; correctif de conformité des permissions |
| [v1.2.3](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.3) | Chrome | Appels d'API de permission directs et porte de conformité d'empaquetage ; dernière interface, marché d'outils, abonnement et synchro auto |
| [v1.2.2](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.2) | Chrome | La recherche utilise le moteur par défaut du navigateur (`chrome.search.query`) quand les liens locaux échouent — aucun moteur figé |
| [v1.2.1](https://github.com/OwenGitHub1/novdora/releases/tag/v1.2.1) | Chrome | Récupération des métadonnées par site en concessions à l'exécution (`optional_host_permissions`) ; flux de connexion amélioré |
| [v1.1.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.1.0) | Chrome | Enregistrement rapide depuis la popup de la barre d'outils et gestion des groupes d'onglets |
| [v1.0.0](https://github.com/OwenGitHub1/novdora/releases/tag/v1.0.0) | Chrome | Première version publique : espace de travail de nouvel onglet, groupes imbriqués, stockage local et recherche de base |

## Apps bureau et mobile

Clients natifs sur runtime nsh partageant stockage, thèmes et synchro cloud avec le web.

| Plateforme | Paquet |
|---|---|
| macOS (Apple silicon) | [Novdora-macos-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-macos-1.2.10.zip) |
| Windows | [Novdora-windows-1.2.10.zip](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-windows-1.2.10.zip) |
| Linux | [Novdora-linux-1.2.10.tar.gz](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-linux-1.2.10.tar.gz) |
| Android | [Novdora-android-1.2.10.apk](https://github.com/OwenGitHub1/novdora/releases/download/v1.2.10/Novdora-android-1.2.10.apk) |

## Fonctionnalités

- **Espace de travail de nouvel onglet** : un nouvel onglet ouvre Novdora directement, hors ligne ; recherche dans l'espace, liens fréquents, groupes et historique d'utilisation récente.
- **Migration de signets** : HTML Chrome / Firefox / Edge, Raindrop HTML / CSV, Pocket CSV et HTML Netscape standard ; la source est détectée automatiquement, la hiérarchie des dossiers et les étiquettes sont conservées, l'import fusionne ou crée un groupe racine séparé.
- **Groupes et étiquettes** : imbrication illimitée, organisation par glisser-déposer, favoris, ouverture en masse et mode masse ; chaque lien peut porter des étiquettes, les cartes affichent `#étiquettes` et l'espace filtre par étiquette en un clic.
- **Recherche** : recherche hors ligne sur titres, URL, groupes et étiquettes ; filtres exacts `#étiquette`, `tag:étiquette`, `tag:"étiquette multi-mots"` et phrases entre guillemets, combinés par ET.
- **Enregistrement rapide** : l'icône de la barre d'outils ouvre un panneau prérempli avec le titre, l'URL et l'icône de l'onglet actif ; les signets existants se mettent à jour. Seul l'onglet actif est lu.
- **Enregistrement mobile** : `share_target` PWA accepte les liens depuis le menu partager ; panneau d'ajout rapide en bas et bouton flottant avec collage du presse-papiers, groupes et étiquettes.
- **Détection des liens morts** : sonde par domaine et rapporte vivant / mort / inconnu ; chaque lien mort offre « Chercher sur archive.org » dans Wayback Machine.
- **Outils locaux** : générateur de QR code, encodage Base64 et plus — les données ne quittent pas l'appareil.
- **Explore** : collections de liens curatées par métier et centre d'intérêt — développeur, design, IA, jeux, recherche et étude, produit et ops, écriture et création, données et finance, droit, créateurs de contenu, vie et divertissement ; enregistrez les liens d'une collection en un clic.
- **Blog** : blog intégré et multilingue — notes produit et sélections de liens (podcasts recommandés, outils de bioinformatique, résumés de papers de segmentation).
- **Apps natives** : clients bureau et mobile (macOS, Windows, Linux, Android) sur runtime nsh ; partagent stockage, thèmes et synchro cloud avec le web.
- **Organiser et renommer avec l'IA** : propose des groupes et nettoie les titres avec votre propre clé API (OpenAI, DeepSeek, Gemini ou tout endpoint compatible OpenAI) ; les requêtes vont uniquement au fournisseur configuré.
- **Thèmes et langues** : clair / sombre / système, plus des packs de thèmes membres ; l'interface prend en charge English, 简体中文, 繁體中文, Español, Français, Deutsch, Português, Русский, العربية, Tiếng Việt, Bahasa Indonesia, 日本語, 한국어.
- **Synchronisation et sauvegardes** : export / restauration JSON et WebDAV ; connectez-vous pour activer Novdora Cloud et les 10 dernières versions cloud.
  - Capacité mesurée (50 000 signets mixtes, ~61 o/entrée gzip) : **10 Mo ≈ 171 800 signets** ; le niveau gratuit 100 Ko ≈ 1 677. Les comptes réels varient selon les titres, URL, descriptions et étiquettes.
- **Abonnement optionnel** : les fonctions de base restent gratuites pour toujours ; les membres débloquent la synchro et l'historique 10 Mo, le proxy de métadonnées, la détection des liens morts, des outils illimités et des packs de thèmes (paiement via Creem, activé après le checkout ; remboursement 14 jours au premier achat).

## Confidentialité et permissions

- **Local-first** : les données de base (signets, groupes, étiquettes, réglages) restent dans le stockage local du navigateur / de l'extension (IndexedDB) ; pas de pub, pas de SDK d'analyse tiers.
- **Compte optionnel** : les données ne partent que quand vous vous connectez, activez la synchro ou configurez WebDAV ; déconnectez-vous, coupez la synchro, exportez le JSON ou supprimez les données locales à tout moment.
- **Permissions minimales de l'extension** :
  - `activeTab` : lit l'onglet actif seulement au clic sur l'icône, pour l'enregistrement rapide ;
  - `clipboardRead` / `clipboardWrite` : seulement au clic sur coller / copier ;
  - `search` : seulement quand la recherche ne trouve pas de liens locaux — appelle le moteur par défaut, sans jamais en figer un ;
  - `host_permissions` uniquement `https://auth.owenonline.uk/*` pour la connexion, la synchro et le proxy de métadonnées ;
  - les détails par site passent par `optional_host_permissions`, demandés par origine au clic ;
  - pas de permissions larges `tabs`, `history` ni `bookmarks` ; pas de scripts de contenu.
- **Déclaration de collecte Firefox** (`data_collection_permissions.required`) :
  - `authenticationInfo` : identifiant de compte et jeton pour la connexion OIDC et la vérification du jeton via auth.owenonline.uk quand vous vous connectez ;
  - `bookmarksInfo` : signets, groupes, étiquettes et réglages compressés envoyés seulement en session avec Novdora Cloud ou WebDAV activé ; local sinon.
  - Pas d'historique de navigation, d'autres onglets, de position ni d'identifiants pub.

## Retours et support

- Problèmes : [Issues](https://github.com/OwenGitHub1/novdora/issues)
- Courriel : support@owenonline.uk
- Licence et distribution : les outils de développement de ce dépôt sont sous licence MIT (voir LICENSE) ; le code de l'application web et du serveur de synchronisation Novdora est maintenu en privé — téléchargez les paquets de l'extension depuis Releases ou les boutiques officielles.