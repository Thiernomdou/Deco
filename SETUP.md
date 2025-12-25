# Guide de Configuration - Architecte-IA Africa

## Étape 1: Configuration Supabase

1. Créer un projet sur [Supabase](https://supabase.com)
2. Aller dans SQL Editor
3. Exécuter le script de migration : `supabase/migrations/001_initial_schema.sql`
4. Aller dans Authentication > Settings
5. Activer "Email" comme provider
6. Désactiver "Confirm email" si vous voulez un accès immédiat (pour le développement)

## Étape 2: Configuration Cloudinary

1. Créer un compte sur [Cloudinary](https://cloudinary.com)
2. Aller dans Dashboard > Settings
3. Noter votre `Cloud Name`, `API Key`, et `API Secret`
4. Aller dans Settings > Upload
5. Créer un Upload Preset (unsigned) pour permettre les uploads depuis le client

## Étape 3: Configuration Replicate

1. Créer un compte sur [Replicate](https://replicate.com)
2. Aller dans Account > API Tokens
3. Créer un nouveau token
4. Trouver le modèle ControlNet Hough : rechercher "controlnet-hough" dans l'explorer
5. Noter le nom complet du modèle (ex: `jagilley/controlnet-hough:version-hash`)

## Étape 4: Configuration CinetPay

1. Créer un compte sur [CinetPay](https://cinetpay.com)
2. Aller dans Paramètres > API
3. Noter votre `Site ID` et `API Key`
4. Configurer les webhooks :
   - URL : `https://votre-domaine.com/api/payment/webhook/cinetpay`
   - Méthode : POST

## Étape 5: Configuration FedaPay

1. Créer un compte sur [FedaPay](https://fedapay.com)
2. Aller dans Settings > API Keys
3. Créer une nouvelle clé API
4. Configurer les webhooks :
   - URL : `https://votre-domaine.com/api/payment/webhook/fedapay`
   - Méthode : POST

## Étape 6: Variables d'environnement

Créer un fichier `.env.local` à la racine du projet :

```env
# Replicate API
REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxx
REPLICATE_MODEL=jagilley/controlnet-hough:latest

# Cloudinary
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Payment Providers
CINETPAY_SITE_ID=xxxxx
CINETPAY_API_KEY=xxxxx
FEDAPAY_API_KEY=sk_live_xxxxx

# App URL (for webhooks)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Étape 7: Installation et lancement

```bash
# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build

# Lancer en production
npm start
```

## Étape 8: Test du flux complet

1. Créer un compte utilisateur
2. Uploader une image de pièce
3. Sélectionner le type de pièce et le style
4. Générer le design (peut prendre 1-3 minutes)
5. Tester le paiement (utiliser le mode sandbox/test)
6. Vérifier le déblocage de l'image

## Dépannage

### Erreur "Unauthorized" sur les API routes
- Vérifier que l'utilisateur est bien connecté
- Vérifier les tokens Supabase

### Génération IA échoue
- Vérifier le token Replicate
- Vérifier que le modèle existe et est accessible
- Consulter les logs Replicate dans le dashboard

### Upload Cloudinary échoue
- Vérifier les credentials
- Vérifier que l'Upload Preset est configuré correctement
- Vérifier la taille de l'image (max 10MB)

### Webhooks de paiement ne fonctionnent pas
- Vérifier que l'URL est accessible publiquement
- Utiliser ngrok pour le développement local
- Vérifier les logs dans les dashboards CinetPay/FedaPay

