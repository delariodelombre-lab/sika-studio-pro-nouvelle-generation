# SIKA STUDIO PRO — Nouvelle Génération

## Contenu de cette première base
- Accueil responsive avec présentation des services et de l'écosystème.
- Pages d'inscription et de connexion préparées pour Supabase Auth.
- Premières pages de destination des modules Academy, Missions, Entrepreneurs, Ressources, Services de proximité, Market, Agri Connect et Événements.
- Emplacements pour espace membre et administration.
- Coordonnées officielles et parcours de paiement Moov Money avec vérification manuelle.

## Important : état réel
Cette livraison constitue une **première base front-end**. Les pages de modules sont des pages de présentation, pas encore des applications métier complètes. L'authentification Supabase ne fonctionne qu'après configuration des clés. Les profils, adhésions, demandes de paiement, inscriptions, parrainages et contrôles administrateur doivent être reliés à des tables et politiques RLS vérifiées.

## Configuration Supabase
1. Ouvrir le projet Supabase SIKA STUDIO PRO existant. Ne pas supprimer ni réinitialiser les données.
2. Dans Project Settings / API, récupérer l'URL du projet et la clé **publishable** (ou anon legacy).
3. Ouvrir `assets/js/supabase-config.js` et remplacer :
   - `REMPLACER_PAR_URL_SUPABASE`
   - `REMPLACER_PAR_CLE_PUBLISHABLE`
4. Ne jamais mettre la clé `service_role` dans un fichier HTML/JS public.
5. Dans Authentication / URL Configuration, ajouter l'URL GitHub Pages du nouveau dépôt dans Site URL / Redirect URLs une fois le dépôt publié.
6. Tester l'inscription, l'e-mail de confirmation si activé, puis la connexion.

## Règles fonctionnelles à conserver
- La création d'un compte est gratuite.
- L'adhésion annuelle est facultative : 2 000 FCFA pour 12 mois, activation manuelle après contrôle.
- Moov Money Bénin : +229 01 55 92 15 65.
- Un paiement déclaré n'est pas un paiement confirmé. L'administration vérifie la référence et valide.
- Parrainage : 500 FCFA par parrainage validé ; récompense de 3 000 FCFA à six parrainages validés, sous réserve des conditions et contrôles.
- Ne jamais exposer publiquement l'adresse précise d'un membre.
- Aucun lien, compte, invitation ou dépendance Claude.

## Arborescence
- `index.html` : accueil public
- `inscription.html` / `connexion.html` : authentification
- `espace-membre/` : espace privé à connecter et protéger
- `admin/` : administration à protéger côté base de données
- `academy/`, `missions/`, etc. : modules de l'écosystème
- `assets/` : styles et scripts communs

## Contrôles avant mise en ligne
- Tester tous les liens locaux.
- Vérifier l'affichage mobile.
- Vérifier que les pages privées n'exposent aucune donnée sans session.
- Mettre en place des politiques RLS sur chaque table.
- Contrôler les rôles administrateur côté serveur/base, jamais uniquement dans le navigateur.
- Prévoir une procédure de vérification manuelle des paiements.
