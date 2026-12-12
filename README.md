# CARE – Maquettes d'écrans

Version du 12/12/2026. En ligne : https://ipamc-pac.github.io/care-mockups/

Ces maquettes sont en HTML et CSS pour aller vite, mais **l'application sera en WPF**.
Tout est fait pour que le passage d'une maquette à son écran WPF soit une simple traduction.
La charte de composants de référence est la page `charter.html` (dossier `guide/`).
Le fichier Figma « CARE – Charte de composants » du 08/12/2026 n'est plus mis à jour : il reste l'origine visuelle du style.

## La règle des noms

Comme dans le dépôt CARE : le code, les noms de fichiers et de dossiers et les commentaires sont en **anglais**.
Seuls les textes affichés à l'écran sont en **français**, pour le client.
Une maquette porte exactement le nom de sa future vue : `views/MemberListView.html` devient `Views/MemberListView.xaml`.

## Ouvrir les maquettes

La page d'entrée `index.html` mène à deux espaces qui ne se mélangent pas : la maquette de l'application (`app.html`) et la charte de composants (`charter.html`).

Le contenu des écrans est chargé par un petit script. Un double-clic sur un fichier ne suffit donc pas.

- En ligne de commande, dans ce dossier : `python -m http.server`, puis ouvrir `http://localhost:8000`.
- Ou par le lien en ligne : https://ipamc-pac.github.io/care-mockups/

## Organisation des dossiers

| Dossier ou fichier | Rôle | Équivalent dans `src/Care.Client` |
| --- | --- | --- |
| `index.html` | La page d'entrée : deux espaces séparés, la maquette et la charte | Aucun |
| `app.html` | La maquette de l'application : la coquille (menu, bandeau, zone de contenu) | `MainWindow.xaml` |
| `charter.html` | La charte de composants, avec son propre menu | Aucun, c'est de la documentation |
| `layout/` | Le style de la coquille et le menu | Le `Grid` de `MainWindow` |
| `styles/colors.css` | Les couleurs, une variable par couleur | Les `SolidColorBrush` (`PrimaryBrush`, etc.) |
| `styles/components.css` | Boutons, champs, tableaux, statuts, messages | Le futur `Styles.xaml` |
| `guide/` | La charte : couleurs, typographie, espacements, boutons, formulaires, tableaux, messages, modale | Aucun, c'est de la documentation |
| `styles/guide.css` | Le style des pages de charte uniquement | Aucun |
| `views/<Name>View.html` | Un fichier par écran | `Views/<Name>View.xaml` |
| `js/navigation.js` | Change l'écran affiché dans la coquille | Le `ContentControl` et `NavigationService` |
| `js/profiles.js` | Les quatre profils et le menu de chacun | Le menu construit par `MainViewModel` selon les droits |

## La charte, à consulter avant chaque écran

La charte (`charter.html`) montre chaque couleur, chaque style de texte et chaque composant.
Sous chaque exemple se trouvent le **code à copier dans la maquette** et son **équivalent en WPF**.

Besoin d'un champ de texte ? Ouvrir « Formulaires », copier le code du champ, changer le libellé. C'est tout.

Le code affiché est lu directement dans l'exemple : il est donc toujours juste.
Les styles WPF cités (`PrimaryButton`, `DangerButton`) arriveront avec `Styles.xaml`.

## Les profils

L'application a quatre profils : présidence, secrétaire, trésorier, vérificateur des comptes. Chacun a son menu.
Dans la maquette, la liste « Maquette : voir comme », en haut du menu, permet de passer de l'un à l'autre.
Cette liste n'existe pas dans l'application : là, le menu dépend du compte connecté.

Un écran prévu mais pas encore dessiné affiche « Écran à venir ».

## Les trois gabarits d'écran

Tous les écrans suivent l'un de ces trois modèles. Pour un nouvel écran, on copie celui qui lui ressemble.

| Gabarit | Composition | Exemple à copier |
| --- | --- | --- |
| Liste | Une recherche, un bouton « Ajouter », un tableau | `views/MemberListView.html` |
| Fiche | Des panneaux l'un sous l'autre, « Annuler » et « Enregistrer » en bas à droite | `views/PersonDetailView.html` |
| Liste avec panneau | Le tableau à gauche, la fiche de la ligne choisie à droite | `views/GameListView.html` |

Certains écrans montrent aussi, sous le titre « Le même écran dans d'autres cas », des états qu'on ne voit pas en même temps dans l'application (une erreur, une variante).

## Ajouter un écran

1. Copier un écran existant dans `views/`, avec un nom anglais en PascalCase terminé par `View` : `MemberDetailView.html`.
2. Garder la première balise `<div data-title="...">` : c'est le titre affiché dans le bandeau (en français).
3. Ajouter l'écran au menu du profil concerné, dans `js/profiles.js` : `{ label: 'Fiche membre', view: 'MemberDetailView' }`.
4. N'utiliser que les classes de `styles/components.css`. Pas de style écrit dans l'écran.

## Les couleurs

Une variable CSS correspond à un pinceau WPF : on ajoute `Brush` au nom.

| Dans la maquette | En WPF |
| --- | --- |
| `var(--primary)` | `{StaticResource PrimaryBrush}` |
| `var(--background)` | `{StaticResource BackgroundBrush}` |
| `var(--surface)` | `{StaticResource SurfaceBrush}` |
| `var(--border)` | `{StaticResource BorderBrush}` |
| `var(--text)` | `{StaticResource TextBrush}` |
| `var(--error)` | `{StaticResource ErrorBrush}` |

Les autres variables de `colors.css` suivent la même règle (`--text-muted` donnera `TextMutedBrush`, etc.).

## Les règles du CSS « bridé »

On s'interdit tout ce qu'un débutant ne saura pas refaire simplement en WPF.

- Autorisé : fond uni, bordure, coins de 4 px, marges, et les mises en page du tableau ci-dessous.
- Interdit : ombres, dégradés, animations, transitions, positions absolues, polices externes, pictogrammes.
- Seule exception : le fond gris derrière la modale, qui imite une fenêtre WPF bloquante.
- Les couleurs s'écrivent toujours par leur nom (`var(--primary)`), jamais par leur code.

| Dans la maquette | En WPF |
| --- | --- |
| `.column` | `StackPanel` vertical |
| `.row` | `StackPanel` horizontal |
| `.row.space-between` | `DockPanel` ou `Grid` à deux colonnes |
| `.grid-2` | `Grid` avec deux colonnes `*` |
| `.grid-list-detail` | `Grid` avec une colonne `*` et une colonne de 360 |
| `.panel` | `Border` |
| `.button`, `.button-primary`, `.button-danger` | `Button` avec le style `PrimaryButton` ou `DangerButton` |
| `.field` avec `input` ou `select` | `TextBox` ou `ComboBox`, précédé d'un `TextBlock` |
| `.checkbox` | `CheckBox` |
| `.table` | `DataGrid` en lecture seule |
| `.status` | `Ellipse` de 8 px suivie d'un `TextBlock` |
| `.message` | `Border` avec un `TextBlock` |
| `.search` | `StackPanel` horizontal avec un `TextBox` et un `Button` |
| `.field` avec `input type="date"` | `DatePicker` |
| `.dialog` | Petite `Window` ouverte avec `ShowDialog()` |

## Données

Toutes les données des maquettes sont fictives. Aucun fichier du client ne doit être placé dans ce dossier.
