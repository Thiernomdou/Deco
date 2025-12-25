# context.md : Architecte-IA Africa (RoomGPT Clone)

## 1. Vision et Produit
Clone de RoomGPT.io adapté au marché africain pour la redécoration d'intérieur par IA.
- **Problème** : Peur de se tromper dans ses achats de meubles ou de peinture.
- **Solution** : Visualisation instantanée de sa pièce redécorée.
- **Monétisation** : Pay-per-render (500 FCFA / image HD via Mobile Money).

## 2. Stack Technique
- **Framework** : Next.js 14+ (App Router)
- **Design** : Tailwind CSS + Framer Motion (Animations SaaS modernes)
- **Icons** : Lucide React
- **IA Backend** : API Replicate (Modèle : jagilley/controlnet-hough)
- **Stockage** : Cloudinary (pour héberger les photos uploadées)
- **Paiement** : Intégration CinetPay / FedaPay (Wave, Orange, MTN)

## 3. Structure des Fichiers
/app
  /api
    /generate/route.ts   # Handler pour Replicate
    /payment/route.ts    # Initialisation du paiement Mobile Money
  /page.tsx              # Landing Page & Interface principale
/components
  /Navbar.tsx            # Logo & Menu
  /Hero.tsx              # Titre H1 et CTA "Essayer gratuitement"
  /UploadZone.tsx        # Zone d'upload Cloudinary + Drag & Drop
  /ThemePicker.tsx       # Grille de sélection : Moderne, Luxe, Bureau, Afro-Chic
  /CompareSlider.tsx     # Composant avant/après avec slider interactif
  /PaywallModal.tsx      # Modal avec bouton de paiement et filtre flou (blur)

## 4. Workflow de Développement (Instructions pour Cursor)

### Phase 1 : Landing Page (Style RoomGPT)
- Créer une interface épurée avec un fond blanc.
- Utiliser une typographie "Inter" sans-serif.
- Ajouter un slider "Avant/Après" statique en démo.

### Phase 2 : Pipeline IA
- Configurer l'upload d'image vers Cloudinary.
- Créer la route `/api/generate` qui :
  1. Reçoit l'URL de l'image originale.
  2. Envoie à Replicate avec le prompt : "Professional interior design, 8k, photorealistic, [selected_theme] style, cinematic lighting".
  3. Utilise ControlNet (hough) pour respecter la structure des murs originaux.

### Phase 3 : Système de Verrou (Paywall)
- Une fois l'image générée, l'afficher dans le CompareSlider.
- Appliquer un filtre CSS `blur(15px)` sur l'image générée.
- Afficher une popup : "Télécharger votre design sans flou pour 500 FCFA".

### Phase 4 : Paiement
- Intégrer un bouton de paiement déclenchant l'API CinetPay.
- En cas de succès du paiement, retirer le flou et activer le bouton de téléchargement.

## 5. Variables d'Environnement
REPLICATE_API_TOKEN=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_UPLOAD_PRESET=
CINETPAY_SITE_ID=
CINETPAY_API_KEY=