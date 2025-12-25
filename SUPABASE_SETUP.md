# Guide d'installation et configuration Supabase

## Option 1 : Utiliser Supabase Cloud (Recommandé pour le développement)

### Étape 1 : Créer un compte Supabase
1. Allez sur https://supabase.com
2. Créez un compte gratuit
3. Créez un nouveau projet

### Étape 2 : Configurer la base de données
1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Cliquez sur **New Query**
3. Copiez-collez le contenu du fichier `supabase/migrations/001_initial_schema.sql`
4. Exécutez la requête (bouton Run)

### Étape 3 : Récupérer les credentials
1. Allez dans **Settings** > **API**
2. Copiez :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

### Étape 4 : Configurer l'authentification
1. Allez dans **Authentication** > **Providers**
2. Activez **Email** provider
3. (Optionnel) Désactivez **Confirm email** pour le développement

## Option 2 : Installation locale avec Supabase CLI

### Prérequis
- Node.js 18+ installé
- Docker Desktop installé et démarré

### Installation du CLI Supabase

```bash
# Installer le CLI globalement
npm install -g supabase

# Vérifier l'installation
supabase --version
```

### Initialisation du projet local

```bash
# Initialiser Supabase dans le projet
supabase init

# Démarrer Supabase localement (nécessite Docker)
supabase start

# Appliquer les migrations
supabase db reset
```

### Lier à un projet Supabase Cloud

```bash
# Se connecter à Supabase
supabase login

# Lier le projet local au projet cloud
supabase link --project-ref votre-project-ref
```

## Configuration des variables d'environnement

Ajoutez ces variables dans votre fichier `.env.local` :

```env
# Supabase (Cloud)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Ou pour Supabase local
# NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
# SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Commandes utiles Supabase CLI

```bash
# Voir le statut de Supabase local
supabase status

# Arrêter Supabase local
supabase stop

# Créer une nouvelle migration
supabase migration new nom_de_la_migration

# Appliquer les migrations
supabase db reset

# Ouvrir le dashboard local
supabase studio
```

## Vérification de la connexion

Une fois configuré, vous pouvez tester la connexion en lançant l'application :

```bash
npm run dev
```

L'application devrait se connecter à Supabase sans erreur.

## Dépannage

### Erreur "Failed to fetch"
- Vérifiez que les URLs Supabase sont correctes
- Vérifiez que le projet Supabase est actif
- Vérifiez les règles RLS (Row Level Security)

### Erreur d'authentification
- Vérifiez que l'Email provider est activé
- Vérifiez les clés API dans `.env.local`

### Erreur de migration
- Vérifiez que vous avez exécuté le script SQL
- Vérifiez les logs dans le SQL Editor de Supabase

