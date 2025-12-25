# Architecte-IA Africa

Plateforme de visualisation de rénovation d'intérieur par IA, adaptée au marché africain.

## 🎯 Fonctionnalités

- **Génération IA** : Transformation de photos d'intérieur en designs professionnels en 10 secondes
- **Paiement Mobile Money** : Intégration CinetPay et FedaPay (Wave, Orange Money, MTN MoMo, Moov Flooz)
- **Designs HD** : Téléchargement d'images haute définition après paiement (500 FCFA)
- **Dashboard utilisateur** : Gestion de tous vos designs générés
- **Interface moderne** : Design minimaliste et responsive, optimisé pour mobile

## 🚀 Technologies

- **Framework** : Next.js 14 (App Router)
- **Base de données** : Supabase (PostgreSQL)
- **IA** : Replicate (ControlNet Hough)
- **Stockage** : Cloudinary
- **Paiements** : CinetPay, FedaPay
- **UI** : Tailwind CSS, Framer Motion

## 📋 Prérequis

- Node.js 18+ 
- Compte Supabase
- Compte Cloudinary
- Compte Replicate
- Compte CinetPay et/ou FedaPay

## 🔧 Installation

1. **Cloner le projet**
   ```bash
   git clone <repository-url>
   cd Deco
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   
   Créer un fichier `.env.local` à la racine :
   ```env
   # Replicate API
   REPLICATE_API_TOKEN=votre_token_replicate

   # Cloudinary
   CLOUDINARY_CLOUD_NAME=votre_cloud_name
   CLOUDINARY_API_KEY=votre_api_key
   CLOUDINARY_API_SECRET=votre_api_secret

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_anon_key
   SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key

   # Payment Providers
   CINETPAY_SITE_ID=votre_site_id
   CINETPAY_API_KEY=votre_api_key
   FEDAPAY_API_KEY=votre_api_key

   # App URL (for webhooks)
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Configurer Supabase**
   
   - Créer un projet Supabase
   - Exécuter la migration SQL dans `supabase/migrations/001_initial_schema.sql`
   - Configurer l'authentification (Email/Password)

5. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

   Ouvrir [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
├── app/
│   ├── api/              # Routes API
│   │   ├── generate/     # Génération IA
│   │   ├── upload/        # Upload d'images
│   │   ├── payment/       # Paiements
│   │   └── download/      # Téléchargement
│   ├── auth/             # Page d'authentification
│   ├── dashboard/         # Dashboard utilisateur
│   ├── payment/           # Pages de paiement
│   └── page.tsx           # Landing page
├── components/            # Composants React
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── UploadZone.tsx
│   ├── ThemePicker.tsx
│   ├── CompareSlider.tsx
│   └── PaywallModal.tsx
├── lib/                   # Utilitaires
│   ├── supabase/         # Client Supabase
│   ├── cloudinary.ts     # Upload Cloudinary
│   ├── replicate.ts      # API Replicate
│   └── payments/         # Intégrations paiement
└── types/                 # Types TypeScript
```

## 🗄️ Schéma de base de données

### Table `designs`
- `id` (UUID)
- `user_id` (UUID, FK vers auth.users)
- `original_image_url` (TEXT)
- `generated_image_url` (TEXT, nullable)
- `style` (TEXT: moderne, luxe, bureau, afro-chic)
- `room_type` (TEXT: salon, chambre, cuisine)
- `is_unlocked` (BOOLEAN)
- `payment_status` (TEXT: pending, paid, failed)
- `created_at` (TIMESTAMP)

### Table `payments`
- `id` (UUID)
- `design_id` (UUID, FK vers designs)
- `provider` (TEXT: cinetpay, fedapay)
- `transaction_id` (TEXT, unique)
- `amount` (DECIMAL)
- `status` (TEXT: pending, completed, failed)
- `created_at` (TIMESTAMP)

## 🔐 Sécurité

- Row Level Security (RLS) activé sur Supabase
- Authentification requise pour toutes les opérations
- Validation des images (taille, format)
- Webhooks sécurisés pour les paiements

## 📱 Responsive Design

L'application est optimisée pour mobile (90% du trafic en Afrique) avec :
- Design mobile-first
- Touch-friendly interactions
- Images optimisées
- Chargement progressif

## 🚢 Déploiement

### Vercel (Recommandé)

1. Connecter votre repository GitHub à Vercel
2. Configurer les variables d'environnement
3. Déployer

### Configuration des webhooks

- **CinetPay** : `https://votre-domaine.com/api/payment/webhook/cinetpay`
- **FedaPay** : `https://votre-domaine.com/api/payment/webhook/fedapay`

## 📊 KPIs à suivre

- Taux de conversion : Paiements / Générations
- Coût par génération (doit rester < 0.10$)
- Temps de génération moyen
- Taux d'abandon au paiement

## 🐛 Dépannage

### Erreur d'upload Cloudinary
- Vérifier les credentials Cloudinary
- Vérifier la taille maximale (10MB)

### Génération IA échoue
- Vérifier le token Replicate
- Vérifier le format de l'image
- Consulter les logs Replicate

### Paiement ne fonctionne pas
- Vérifier les webhooks configurés
- Vérifier les credentials CinetPay/FedaPay
- Vérifier les logs des webhooks

## 📝 Licence

Propriétaire - Tous droits réservés

## 👥 Support

Pour toute question ou problème, ouvrir une issue sur le repository.

