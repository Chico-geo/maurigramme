# Guide de Déploiement sur Vercel Postgres

## ✅ Changements effectués

Le projet a été configuré pour utiliser **Vercel Postgres**. Voici ce qui a changé :

1. **Prisma** : Migration de SQLite → PostgreSQL
   - Schéma Prisma mis à jour
   - Adaptateur changé de `@prisma/adapter-better-sqlite3` → `@prisma/adapter-pg`
   - Dépendances mises à jour dans `package.json`

2. **Configuration Vercel** : Fichier `vercel.json` créé avec :
   - Commandes de build et start
   - Configuration des variables d'environnement
   - Timeout API augmenté à 60s

3. **Environnement** : `.env.example` mis à jour

## 🚀 Étapes pour compléter le déploiement

### Étape 1 : Installer les dépendances locales
```bash
npm install
```

Cela installera le nouvel adaptateur PostgreSQL.

### Étape 2 : Configurer la base de données PostgreSQL localement (optionnel)

Pour tester localement avant de déployer sur Vercel :

**Option A : Vercel CLI**
```bash
npm install -g vercel
vercel link  # Connecter au projet Vercel
vercel env pull .env.local  # Récupérer les env vars de Vercel
```

**Option B : PostgreSQL local**
```bash
# Si vous avez PostgreSQL installé localement
# Format: DATABASE_URL="postgresql://user:password@localhost:5432/maurigramme"
# Ajouter à .env.local
```

### Étape 3 : Générer le client Prisma

```bash
npx prisma generate
```

### Étape 4 : Pousser vers GitHub

```bash
git add .
git commit -m "Migrate to PostgreSQL for Vercel Postgres"
git push origin main
```

### Étape 5 : Configurer Vercel Postgres

1. Accédez à **https://vercel.com/dashboard**
2. Sélectionnez le projet MAURIGRAMME
3. Allez à **Storage** → **Postgres**
4. Cliquez sur **"Create Database"**
5. Nommez la base de données (ex: `maurigramme-db`)
6. La variable d'environnement `DATABASE_URL` sera automatiquement créée

### Étape 6 : Exécuter la migration de base de données

Une fois Vercel Postgres activé et `DATABASE_URL` définie, vous avez deux options :

**Option A : Via Vercel CLI (recommandé)**
```bash
vercel env pull .env.local
npx prisma migrate deploy
```

**Option B : Créer un script de déploiement personnalisé**

Créer `scripts/deploy.sh` :
```bash
#!/bin/bash
npx prisma migrate deploy
npx prisma db seed
```

Puis l'exécuter manuellement après le déploiement.

### Étape 7 : Redéployer sur Vercel

1. Vercel redéployera automatiquement après avoir détecté le push GitHub
2. Ou manuellement : `vercel deploy --prod`

## 🔒 Variables d'environnement essentielles

Les variables suivantes doivent être configurées dans Vercel :

1. **DATABASE_URL** - Automatiquement créée par Vercel Postgres
2. **AUTH_SECRET** - Générer avec :
   ```bash
   openssl rand -base64 32
   ```
3. **ADMIN_EMAIL** & **ADMIN_PASSWORD_HASH** - Pour le compte admin initial
4. **NEXT_PUBLIC_SITE_URL** - URL du site (ex: https://maurigramme.com)
5. **NEXT_PUBLIC_WHATSAPP_NUMBER** - Numéro WhatsApp

**Configuration :**
- Vercel Dashboard → Project Settings → Environment Variables
- Ajouter les variables nécessaires pour `Production`

## 📊 Vérifier le déploiement

```bash
# Vérifier la santé
npm run build
npm run test
npm run check  # Vérifie tout : types, lint, tests, build
```

## 🐛 Dépannage

### "DATABASE_URL is not defined"
→ Vérifier que Vercel Postgres est activé et que la base de données est créée

### Erreur de migration
```bash
# Réinitialiser la base de données (LE DOUBLÉ LES DONNÉES!)
npx prisma migrate reset  # Quel à DEV uniquement
```

### Schema mismatch
```bash
npx prisma generate
npx prisma db push
```

## ✨ Prochaines étapes

1. Tester localement avec PostgreSQL
2. Vérifier que `npm run check` passe
3. Pousser le code vers GitHub
4. Configurer Vercel Postgres
5. Vérifier les logs de déploiement sur Vercel Dashboard

---

**Note** : Les données existantes dans SQLite devront être migrées manuellement vers PostgreSQL si nécessaire.
