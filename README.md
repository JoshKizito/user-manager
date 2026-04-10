# User Manager — React + TypeScript + Redux + MUI

Application de gestion d'utilisateurs connectée à mockapi.io.

## 🚀 Démarrage rapide

### 1. Installer les dépendances
```bash
npm install
```

### 2. Configurer l'API ⚠️
Ouvre le fichier `src/services/api.ts` et remplace :
```
https://TON_ID.mockapi.io/api/v1
```
par ton URL mockapi.io.

**Créer un projet mockapi.io :**
1. Va sur https://mockapi.io et crée un compte gratuit
2. Crée un nouveau projet
3. Ajoute une ressource `/users` avec les champs :
   - `name` (String)
   - `email` (String)
   - `avatar` (String)
   - `createdAt` (Date — généré automatiquement)
4. Copie l'URL de base et colle-la dans `api.ts`

### 3. Lancer le projet
```bash
npm run dev
```

L'app sera disponible sur http://localhost:5173

---

## 📦 Stack technique

- React 18 + TypeScript
- Vite
- Redux Toolkit + redux-persist
- Axios
- React Router v6
- Material UI v5

## 📁 Structure

```
src/
├── app/            # Store Redux
├── features/       # Slices Redux (usersSlice)
├── pages/          # UsersList, UserDetails
├── components/     # UserTable, UserModal, Loader, ErrorAlert
├── services/       # API Axios (api.ts)
├── hooks/          # useUsers
├── types/          # Types TypeScript (User)
└── utils/          # formatDate
```

## 🌐 Déploiement

### Vercel
```bash
npm run build
# Puis importer le repo sur vercel.com
```
Le fichier `vercel.json` gère déjà les redirections SPA.

### Netlify
Le fichier `netlify.toml` gère déjà les redirections SPA.
```bash
npm run build
# Déployer le dossier dist/
```
