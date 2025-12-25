# Vérification de la configuration

## ✅ Configuration Supabase

Votre configuration Supabase semble complète :
- URL : `https://ltctiahtrebdxfefhfhe.supabase.co`
- Clé API : Configurée

## 📋 Prochaines étapes

### 1. Exécuter la migration SQL

**Important** : Vous devez exécuter le script SQL dans Supabase pour créer les tables.

1. Allez dans votre projet Supabase : https://ltctiahtrebdxfefhfhe.supabase.co
2. Cliquez sur **SQL Editor** dans le menu de gauche
3. Cliquez sur **New Query**
4. Copiez-collez le contenu du fichier `supabase/migrations/001_initial_schema.sql`
5. Cliquez sur **Run** (ou appuyez sur Ctrl+Enter)

### 2. Vérifier les tables créées

Après avoir exécuté la migration, vous devriez voir :
- ✅ Table `designs`
- ✅ Table `payments`
- ✅ Indexes créés
- ✅ RLS (Row Level Security) activé

### 3. Tester la connexion

Une fois Node.js installé, vous pourrez tester :

```bash
npm install
npm run dev
```

L'application devrait se connecter à Supabase sans erreur.

### 4. Configurer l'authentification

Dans Supabase :
1. Allez dans **Authentication** > **Providers**
2. Activez **Email** provider
3. (Optionnel) Désactivez **Confirm email** pour le développement

## 🔍 Vérification rapide

Pour vérifier que tout fonctionne, vous pouvez :
1. Ouvrir https://ltctiahtrebdxfefhfhe.supabase.co/project/default
2. Aller dans **Table Editor**
3. Vérifier que les tables `designs` et `payments` existent

## ⚠️ Si vous rencontrez des erreurs

- **Erreur "relation does not exist"** : La migration n'a pas été exécutée
- **Erreur "permission denied"** : Vérifiez les RLS policies
- **Erreur de connexion** : Vérifiez les clés API dans `.env.local`

