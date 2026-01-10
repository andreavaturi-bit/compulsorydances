# 🎨 Render.com Deployment Guide - 100% Gratis

## ✅ Perché Render?

**Render.com è la soluzione VERAMENTE gratuita** per il tuo progetto:

- ✅ **100% gratis** senza carta di credito
- ✅ Supporta Express server (come Railway)
- ✅ 750 ore/mese free tier (24/7 per 31 giorni)
- ✅ Zero refactoring necessario
- ✅ Auto-deploy da GitHub
- ✅ SSL/HTTPS automatico

**Unico limite**: MySQL non incluso (ma usiamo PlanetScale gratis!)

---

## 📊 Confronto con Alternative

| Piattaforma | Costo | Express | MySQL | Carta richiesta |
|-------------|-------|---------|-------|-----------------|
| **Render** | Gratis | ✅ SI | ❌ Separato | ❌ NO |
| Railway | Gratis ($5/mese) | ✅ SI | ✅ SI | ✅ SI |
| Netlify | Gratis | ❌ NO | ❌ NO | ❌ NO |
| Vercel | Gratis | ❌ NO | ❌ NO | ❌ NO |

---

## 🚀 Setup Completo (15 minuti)

### Part 1: Database MySQL Gratis con PlanetScale

PlanetScale offre MySQL serverless gratuito (5GB storage, 1 billion row reads/mese).

#### Step 1.1: Crea Account PlanetScale

1. Vai su [planetscale.com](https://planetscale.com)
2. Click "Get Started" → Sign up con GitHub
3. No carta di credito richiesta

#### Step 1.2: Crea Database

1. Click "Create a database"
2. Nome: `compulsorydances`
3. Region: `AWS us-east-1` (o più vicino a te)
4. Plan: **Hobby** (gratis)
5. Click "Create database"

#### Step 1.3: Ottieni Connection String

1. Nel database → Click "Connect"
2. Seleziona "Node.js" come framework
3. Copia la connection string:
   ```
   mysql://username:password@aws.connect.psdb.cloud/compulsorydances?ssl={"rejectUnauthorized":true}
   ```

⚠️ **Salva questa stringa** - ti servirà per Render!

#### Step 1.4: Inizializza Schema Database

**Opzione A: Via PlanetScale Console** (più semplice)

1. Nel database → Tab "Console"
2. Copia e incolla lo schema SQL da `drizzle/schema.ts`

**Opzione B: Via CLI locale** (più veloce)

```bash
# Install PlanetScale CLI
brew install planetscale/tap/pscale  # macOS
# oppure scoop install pscale         # Windows
# oppure snap install pscale          # Linux

# Login
pscale auth login

# Connect al database
pscale connect compulsorydances main

# In un altro terminale, esegui migrazioni
DATABASE_URL="mysql://127.0.0.1:3306/compulsorydances" pnpm db:push
```

---

### Part 2: Deploy su Render.com

#### Step 2.1: Crea Account Render

1. Vai su [render.com](https://render.com)
2. Click "Get Started" → Sign up con GitHub
3. **NO carta di credito richiesta** ✅

#### Step 2.2: Crea Web Service

**Opzione A: Via Dashboard** (consigliato)

1. Dashboard Render → Click "New +"
2. Seleziona "Web Service"
3. Connect GitHub account (autorizza Render)
4. Seleziona repository: `andreavaturi-bit/compulsorydances`
5. Configurazione:

   ```
   Name: compulsorydances
   Region: Oregon (US West)
   Branch: main (o il branch che preferisci)
   Runtime: Node
   Build Command: pnpm install && pnpm build
   Start Command: pnpm start
   Plan: Free
   ```

6. Click "Create Web Service"

**Opzione B: Via render.yaml** (automatico)

Il file `render.yaml` è già configurato! Render lo legge automaticamente.

1. Dashboard → "New +" → "Blueprint"
2. Seleziona il repository
3. Render auto-rileva `render.yaml` e configura tutto

#### Step 2.3: Configura Environment Variables

Nel progetto Render appena creato:

1. Vai su "Environment" tab (sidebar sinistra)
2. Aggiungi le seguenti variabili:

```bash
# Database (da PlanetScale)
DATABASE_URL=mysql://user:pass@aws.connect.psdb.cloud/compulsorydances?ssl={"rejectUnauthorized":true}

# Auth (genera JWT_SECRET casuale)
JWT_SECRET=your-super-secret-random-32-char-min-key

# OAuth
OAUTH_SERVER_URL=https://oauth.manus.computer
VITE_APP_ID=your-manus-app-id
OWNER_OPEN_ID=your-owner-openid

# Node
NODE_ENV=production
```

**Genera JWT_SECRET sicuro**:

```bash
# Opzione 1: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Opzione 2: OpenSSL
openssl rand -hex 32

# Risultato tipo: a3f9d8c7b2e1f4a6d9c8b7e6f5a4d3c2b1a9f8e7d6c5b4a3f2e1d9c8b7a6f5e4
```

3. Click "Save Changes"
4. Render farà **auto-redeploy** con le nuove variabili

#### Step 2.4: Aspetta il Deploy

- Render builda il progetto (2-5 minuti)
- Vedi logs in tempo reale nella dashboard
- Quando finito, ottieni URL tipo:
  ```
  https://compulsorydances.onrender.com
  ```

---

## 🔧 Troubleshooting

### ❌ Build fallisce: "pnpm: command not found"

**Causa**: Render usa npm di default

**Fix**: Aggiungi file `.npmrc` nella root:

```bash
# .npmrc
package-manager=pnpm
```

Oppure usa build command diverso:

```bash
npm install -g pnpm && pnpm install && pnpm build
```

---

### ❌ App crasha: "Cannot connect to database"

**Causa**: `DATABASE_URL` non configurato o errato

**Fix**:
1. Verifica che PlanetScale database sia attivo
2. Controlla connection string in Environment Variables
3. Assicurati che includa `?ssl={"rejectUnauthorized":true}`

**Test connection string in locale**:

```bash
# Nel tuo progetto
DATABASE_URL="mysql://user:pass@aws.connect.psdb.cloud/db?ssl={...}" node -e "
const mysql = require('mysql2/promise');
mysql.createConnection(process.env.DATABASE_URL)
  .then(() => console.log('✅ Connesso!'))
  .catch(err => console.error('❌ Errore:', err));
"
```

---

### ❌ "Service unavailable" dopo 15 minuti di inattività

**Causa**: Render Free tier mette in "sleep" i servizi inattivi

**Comportamento normale**:
- Dopo 15 min senza richieste → servizio va in sleep
- Prima richiesta successiva → "cold start" di 30-60 secondi
- Poi torna normale

**Fix**:
- **Upgrade a Render Paid** ($7/mese) per keep-alive 24/7
- Oppure usa **cron job** per ping periodico (gratis):

```bash
# Aggiungi su cron-job.org (servizio gratis)
# URL: https://compulsorydances.onrender.com
# Interval: ogni 10 minuti
```

---

### ❌ OAuth redirect non funziona

**Causa**: Redirect URI non aggiornato

**Fix**:
1. Vai su Manus OAuth settings
2. Aggiungi Authorized Redirect URI:
   ```
   https://compulsorydances.onrender.com/api/oauth/callback
   ```

---

## 🎯 Ottimizzazione Database PlanetScale

### Indici per Performance

Dopo aver inizializzato il database, aggiungi indici:

```sql
-- Via PlanetScale Console
ALTER TABLE dances ADD INDEX idx_level (level);
ALTER TABLE dances ADD INDEX idx_rhythm (rhythm);
ALTER TABLE memorablePerformances ADD INDEX idx_dance_id (danceId);
ALTER TABLE performanceLikes ADD INDEX idx_performance_user (performanceId, userId);
```

### Backup Automatici

PlanetScale fa backup automatici, ma puoi creare branch:

1. Nel database → "Branches" tab
2. Click "Create branch"
3. Nome: `backup-2024-01-10`
4. Usa per test senza toccare `main`

---

## 🔐 Security Best Practices

### 1. Proteggi Connection String

❌ **Mai committare nel codice**:
```typescript
// SBAGLIATO
const dbUrl = "mysql://user:pass@host/db";
```

✅ **Usa sempre environment variables**:
```typescript
// CORRETTO
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL not configured");
```

### 2. SSL/TLS per Database

PlanetScale richiede SSL. Assicurati che connection string includa:

```
?ssl={"rejectUnauthorized":true}
```

### 3. Rate Limiting

Render Free tier ha limiti impliciti, ma aggiungi comunque:

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuti
  max: 100, // 100 richieste per IP
});

app.use('/api/', limiter);
```

---

## 📊 Monitoring & Logs

### Visualizza Logs Real-Time

**Via Dashboard**:
1. Progetto → Tab "Logs" (sidebar)
2. Vedi logs in tempo reale

**Via CLI** (opzionale):

```bash
# Install Render CLI
npm install -g render-cli

# Login
render login

# Tail logs
render logs --service=compulsorydances --tail
```

### Metriche

Dashboard → "Metrics" mostra:
- Memory usage
- CPU usage
- Request latency
- Response times

### Alerts

Settings → Notifications:
- Deploy success/failure via email
- Service health alerts
- Custom webhooks per Slack/Discord

---

## 💰 Limiti Free Tier

### Render Free Tier

- ✅ 750 ore/mese (sufficiente per 24/7 con un servizio)
- ✅ 512MB RAM
- ✅ 0.1 CPU shared
- ✅ 100GB bandwidth/mese
- ⚠️ Sleep dopo 15 min inattività

**Se superi limiti**:
- Render $7/mese per keep-alive 24/7 + più risorse

### PlanetScale Free Tier

- ✅ 5GB storage
- ✅ 1 billion row reads/mese
- ✅ 10 million row writes/mese
- ✅ 1 database, 1 branch

**Per app piccola-media è sufficiente!**

---

## 🔄 CI/CD Automatico

Dopo setup iniziale, Render auto-deploya ad ogni push:

```bash
# Nel tuo progetto locale
git add .
git commit -m "feat: add new dance category"
git push origin main

# Render rileva push e builda automaticamente
# Ricevi notifica email quando deploy completo
```

**Configurare branch specifico**:

Settings → "Build & Deploy" → Branch: `main` (o altro)

---

## 🌐 Dominio Custom

Render supporta domini custom (anche su free tier!):

1. Settings → "Custom Domain"
2. Aggiungi dominio: `compulsorydances.com`
3. Configura DNS:
   ```
   CNAME record
   Name: @ (o www)
   Value: compulsorydances.onrender.com
   ```
4. Render configura automaticamente SSL (Let's Encrypt)

---

## 🚀 Scaling & Upgrades

Quando la tua app cresce:

### Render Paid Plans

- **Starter** ($7/mese): no sleep, più CPU/RAM
- **Standard** ($25/mese): autoscaling, più storage
- **Pro** ($85/mese): advanced features

### Database Growth

- **PlanetScale Scaler** ($29/mese): 10GB storage, più connessioni
- Oppure migra a Railway MySQL quando aggiungi carta

---

## 📦 Deploy Staging Environment

Crea ambiente di test:

1. Crea branch `staging` su GitHub:
   ```bash
   git checkout -b staging
   git push origin staging
   ```

2. Render → New Web Service
3. Stesso setup ma branch: `staging`
4. URL: `compulsorydances-staging.onrender.com`

---

## ✅ Checklist Deploy

Prima di andare in produzione:

- [ ] ✅ PlanetScale database creato e schema inizializzato
- [ ] ✅ Environment variables configurate su Render
- [ ] ✅ JWT_SECRET generato casualmente (32+ caratteri)
- [ ] ✅ OAuth redirect URI aggiornato
- [ ] ✅ Deploy completato con successo (logs puliti)
- [ ] ✅ Test homepage: `https://your-app.onrender.com/`
- [ ] ✅ Test API: `/dances` mostra danze
- [ ] ✅ Test dettaglio: `/dances/waltz` funziona
- [ ] ✅ Database queries funzionanti (check logs)
- [ ] ✅ HTTPS attivo (lucchetto verde browser)
- [ ] ✅ Rate limiting testato
- [ ] ✅ Error boundary frontend testato

---

## 🆚 Render vs Railway

**Quando usare Render**:
- ✅ Non vuoi aggiungere carta
- ✅ Accetti cold start dopo 15min inattività
- ✅ Ok configurare database separato

**Quando usare Railway**:
- ✅ Vuoi keep-alive 24/7
- ✅ Preferisci database integrato
- ✅ Ok aggiungere carta (pur rimanendo gratis fino $5/mese)

**Entrambi supportano Express senza refactoring** ✅

---

## 🎉 Deploy Completato!

Il tuo progetto è ora **live su Render** con:
- ✅ Backend Express funzionante
- ✅ Database MySQL su PlanetScale
- ✅ HTTPS automatico
- ✅ CI/CD da GitHub
- ✅ 100% gratis senza carta

**URL della tua app**: https://compulsorydances.onrender.com

⚠️ **Nota sul cold start**: Dopo 15 min di inattività, prima richiesta sarà lenta (30-60s). Consideralo trade-off per hosting gratis!

---

## 📞 Support

- 🐛 Problemi Render: [render.com/docs](https://render.com/docs)
- 💬 Community: [community.render.com](https://community.render.com)
- 📖 PlanetScale docs: [planetscale.com/docs](https://planetscale.com/docs)

Buona danza! 💃🕺
