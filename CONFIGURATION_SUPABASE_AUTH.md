# Configuration de l'authentification Supabase

## Désactiver la confirmation email

Pour que les utilisateurs soient créés automatiquement sans confirmation email :

1. Allez dans votre projet Supabase : https://ltctiahtrebdxfefhfhe.supabase.co
2. Cliquez sur **Authentication** dans le menu de gauche
3. Allez dans **Providers** > **Email**
4. Désactivez **Confirm email** (décochez la case)
5. Cliquez sur **Save**

## Configuration actuelle de l'application

L'application est maintenant configurée pour :
- ✅ Demander le mot de passe deux fois lors de l'inscription
- ✅ Valider que les mots de passe correspondent
- ✅ Créer le compte automatiquement
- ✅ Connecter l'utilisateur immédiatement après l'inscription
- ✅ Maintenir la session active

## Comportement après configuration

1. **Inscription** :
   - L'utilisateur entre son email
   - L'utilisateur entre son mot de passe
   - L'utilisateur confirme son mot de passe
   - Si les mots de passe correspondent → compte créé et utilisateur connecté automatiquement
   - Redirection vers la page d'accueil

2. **Connexion** :
   - L'utilisateur entre son email et mot de passe
   - Connexion immédiate
   - Redirection vers la page d'accueil

## Important

⚠️ **Sécurité** : Désactiver la confirmation email signifie que n'importe qui peut créer un compte avec n'importe quel email. Assurez-vous que cela correspond à vos besoins de sécurité.

Pour un environnement de production, vous pourriez vouloir :
- Activer la confirmation email
- Ajouter une vérification CAPTCHA
- Ajouter une validation d'email plus stricte

