# 🚀 Netlify Deploy Setup

## ⚠️ PROBLEMA CRITICO: Backend Express

Questo progetto usa un **backend Express con tRPC**, che **NON funziona nativamente su Netlify**.

Netlify è una piattaforma per **siti statici** e **Netlify Functions** (serverless), non supporta server Node.js persistenti.

---

## 📋 Opzioni per Risolvere

### Opzione A: Backend Esterno (✅ Più Veloce)

**Host il backend su piattaforma separata**:

1. **Railway** (consigliato - gratis + MySQL incluso)
   ```bash
   # Deploy Express + MySQL su Railway
   railway init
   railway up
   ```

2. **Render** (free tier disponibile)
   - Deploy backend Express
   - Ottieni URL: `https://your-app.onrender.com`

3. **Fly.io** (ottimo per Node.js apps)

**Poi aggiorna la configurazione**:

1. Modifica `netlify.toml` e `client/public/_redirects`
   ```toml
   [[redirects]]
     from = "/api/*"
     to = "https://your-railway-app.railway.app/api/:splat"
     status = 200
   ```

2. Configura CORS nel backend (`server/_core/index.ts`):
   ```typescript
   import cors from 'cors';

   app.use(cors({
     origin: 'https://compulsorydances.netlify.app',
     credentials: true
   }));
   ```

---

### Opzione B: Convertire a Netlify Functions (⚠️ Refactoring Medio)

**Riscrivere backend come Netlify Functions serverless**:

1. Ogni route tRPC diventa una Netlify Function
2. Database MySQL deve essere hostato esternamente (PlanetScale, Railway)
3. Richiede refactoring significativo di `server/`

**Esempio conversione**:

```typescript
// netlify/functions/trpc.ts
import { createTRPCContext } from '../../server/_core/trpc';
import { appRouter } from '../../server/routers';
import { fetchRequestHandler } from '@trpc/server/adapters/fetch';

export const handler = async (event) => {
  return fetchRequestHandler({
    endpoint: '/api/trpc',
    req: event,
    router: appRouter,
    createContext: createTRPCContext,
  });
};
```

**Effort stimato**: 2-3 giorni

---

### Opzione C: Migrare Tutto a Vercel (✅ Consigliato)

**Vercel supporta backend Node.js out-of-the-box**:

1. Push su GitHub
2. Importa progetto su Vercel
3. Zero configurazione richiesta
4. Build automatico + deploy

**Vantaggi**:
- ✅ Supporta Express nativamente
- ✅ Zero refactoring
- ✅ Deploy in 5 minuti
- ✅ Free tier generoso

**Svantaggi**:
- Database MySQL deve essere esterno

---

## 🔧 Setup Attuale Netlify

### File Creati

1. **`netlify.toml`** - Configurazione build e redirects
2. **`client/public/_redirects`** - Backup redirects per SPA routing

### Cosa Funziona

✅ Build frontend (Vite)
✅ SPA routing (wouter)
✅ Redirects per route client-side

### Cosa NON Funziona

❌ Backend API (`/api/trpc`)
❌ Database queries
❌ Autenticazione OAuth
❌ Qualsiasi logica server-side

---

## 📦 Deploy su Netlify (Solo Frontend)

### 1. Configura Backend Esterno

Scegli una delle opzioni sopra e ottieni un URL backend.

### 2. Aggiorna Configurazioni

**`netlify.toml`** e **`client/public/_redirects`**:
```toml
[[redirects]]
  from = "/api/*"
  to = "https://YOUR_ACTUAL_BACKEND_URL/api/:splat"
  status = 200
  force = true
```

### 3. Configura Environment Variables

Su Netlify Dashboard → Site Settings → Environment Variables:

```
VITE_API_URL=https://your-backend.railway.app
```

Poi usa in `client/src/main.tsx`:
```typescript
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: `${import.meta.env.VITE_API_URL}/api/trpc`,
      // ...
    }),
  ],
});
```

### 4. Deploy

```bash
# Commit configurazioni
git add netlify.toml client/public/_redirects
git commit -m "Add Netlify configuration"
git push

# Netlify auto-deploya da GitHub
```

---

## 🎯 Raccomandazione Finale

Per questo progetto specifico (Express + MySQL + tRPC):

**1° scelta: Railway** 🚂
- Deploy completo (frontend + backend + DB)
- Zero refactoring
- Setup in 10 minuti

**2° scelta: Netlify (frontend) + Railway (backend)**
- Netlify per frontend
- Railway per API + database
- Configurazione CORS richiesta

**3° scelta: Vercel**
- Deploy completo simile a Railway
- Più popolare, documentazione migliore

---

## 🆘 Debug Netlify

Se ottieni ancora 404:

1. **Verifica build logs** su Netlify Dashboard
2. **Controlla directory publish**: deve essere `dist/public`
3. **Testa redirects**: `curl -I https://your-site.netlify.app/dances`
4. **Controlla console browser**: errori API?

### Comandi Utili

```bash
# Build locale per testare
pnpm build

# Verifica output
ls -la dist/public/

# Dovrebbe contenere:
# - index.html
# - assets/
# - _redirects
```

---

## 📚 Risorse

- [Netlify SPA Redirects](https://docs.netlify.com/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)
- [Railway Docs](https://docs.railway.app/)
- [Vercel Node.js](https://vercel.com/docs/functions/serverless-functions/runtimes/node-js)
