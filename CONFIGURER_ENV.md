# Configuration des variables d'environnement

## Étape 1 : Créer le fichier .env.local

Créez un fichier `.env.local` à la racine du projet avec le contenu suivant :

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_VSdwAscTBIOyfEYuXcz2YQ_-AewMlFV
SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key_ici

# Replicate API
REPLICATE_API_TOKEN=
REPLICATE_MODEL=jagilley/controlnet-hough:latest

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Payment Providers
CINETPAY_SITE_ID=
CINETPAY_API_KEY=
FEDAPAY_API_KEY=

# App URL (for webhooks)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Étape 2 : Récupérer les valeurs Supabase manquantes

### NEXT_PUBLIC_SUPABASE_URL
1. Allez dans votre projet Supabase
2. Settings > API
3. Copiez la valeur **Project URL** (format: `https://xxxxx.supabase.co`)

### SUPABASE_SERVICE_ROLE_KEY
1. Dans le même écran (Settings > API)
2. Copiez la valeur **service_role** key (⚠️ **SECRÈTE** - ne la partagez jamais publiquement)
3. Cette clé est utilisée pour les opérations serveur (webhooks, migrations, etc.)

## Étape 3 : Vérifier la configuration

Votre clé API publique est déjà configurée :
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_VSdwAscTBIOyfEYuXcz2YQ_-AewMlFV`

Il vous reste à ajouter :
- ⚠️ `NEXT_PUBLIC_SUPABASE_URL` - URL de votre projet
- ⚠️ `SUPABASE_SERVICE_ROLE_KEY` - Clé secrète (service_role)

## Commandes PowerShell pour créer le fichier

```powershell
# Créer le fichier .env.local
@"
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_VSdwAscTBIOyfEYuXcz2YQ_-AewMlFV
SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key_ici

# Replicate API
REPLICATE_API_TOKEN=
REPLICATE_MODEL=jagilley/controlnet-hough:latest

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Payment Providers
CINETPAY_SITE_ID=
CINETPAY_API_KEY=
FEDAPAY_API_KEY=

# App URL (for webhooks)
NEXT_PUBLIC_APP_URL=http://localhost:3000
"@ | Out-File -FilePath .env.local -Encoding utf8
```

## Important

- ⚠️ Le fichier `.env.local` est dans `.gitignore` et ne sera pas commité
- ⚠️ Ne partagez jamais votre `SUPABASE_SERVICE_ROLE_KEY` publiquement
- ⚠️ La clé `NEXT_PUBLIC_SUPABASE_ANON_KEY` peut être publique (elle est dans le code client)

