# 🚀 Deployment Options - Guida alla Scelta

## ⚠️ Problemi con Netlify/Vercel

**Il tuo progetto NON funziona su Netlify/Vercel** perché:

- ❌ Hanno un **backend Express** (server persistente)
- ❌ Netlify/Vercel supportano solo **serverless functions**
- ❌ Servirebbero **2-3 giorni di refactoring** per adattare il codice

---

## ✅ Soluzioni Compatibili

Solo piattaforme che supportano **server Node.js persistenti**:

### 1. 🎨 Render.com (CONSIGLIATO - 100% Gratis)

**✅ Migliore se non vuoi aggiungere carta**

| Caratteristica | Dettaglio |
|----------------|-----------|
| **Costo** | 100% gratis (no carta richiesta) |
| **Express** | ✅ Supporto nativo |
| **MySQL** | ❌ Separato (usa PlanetScale gratis) |
| **Setup** | 15 minuti |
| **Limiti** | Sleep dopo 15min inattività |
| **Free tier** | 750 ore/mese |

**Pro**:
- Veramente gratis senza carta
- Setup semplice
- Auto-deploy da GitHub

**Contro**:
- Cold start di 30-60s dopo inattività
- Database separato (PlanetScale)

**Documentazione**: `RENDER_DEPLOYMENT.md`

---

### 2. 🚂 Railway (Migliore Tecnicamente)

**✅ Migliore se accetti di aggiungere carta (rimane gratis)**

| Caratteristica | Dettaglio |
|----------------|-----------|
| **Costo** | $5 credito/mese gratis |
| **Express** | ✅ Supporto nativo |
| **MySQL** | ✅ Incluso gratis |
| **Setup** | 10 minuti |
| **Limiti** | 500 ore/mese (~20 giorni 24/7) |
| **Carta richiesta** | ✅ SI (ma non viene addebitato nulla) |

**Pro**:
- MySQL integrato
- Nessun cold start
- Setup velocissimo
- Migliore developer experience

**Contro**:
- Richiede carta di credito (⚠️ **questo è il problema che hai avuto**)
- Limiti orari (500h vs 750h Render)

**Documentazione**: `RAILWAY_DEPLOYMENT.md`

**⚠️ Problema che hai incontrato**:
```
"Limited Access - Your account can only deploy databases"
```
Railway ora richiede carta anche per il free tier ($5 gratis comunque).

---

### 3. 🔷 Fly.io (Alternativa Avanzata)

**✅ Per utenti più tecnici**

| Caratteristica | Dettaglio |
|----------------|-----------|
| **Costo** | $5 credito/mese gratis |
| **Express** | ✅ Via Docker |
| **MySQL** | ❌ Separato |
| **Setup** | 20-30 minuti |
| **Limiti** | Basato su risorse |

**Pro**:
- Deploy edge computing (veloce ovunque)
- Controllo totale via Docker

**Contro**:
- Richiede carta
- Setup più complesso (Dockerfile)
- Curva di apprendimento

---

### 4. 🌐 Heroku (Storico, ma Costoso)

| Caratteristica | Dettaglio |
|----------------|-----------|
| **Costo** | $5-7/mese (NO free tier dal 2022) |
| **Express** | ✅ Supporto nativo |
| **MySQL** | ❌ A pagamento ($9+/mese) |

**Non consigliato** - ha eliminato il free tier.

---

## 🎯 Quale Scegliere?

### Flowchart Decisionale

```
Hai una carta di credito da aggiungere?
│
├─ NO → 🎨 Render.com
│       ├─ 100% gratis
│       └─ Database: PlanetScale (anche gratis)
│
└─ SI → Preferisci database integrato?
        │
        ├─ SI → 🚂 Railway
        │       ├─ MySQL incluso
        │       └─ Setup più veloce
        │
        └─ NO → 🎨 Render.com (comunque ottima scelta)
                └─ Database: PlanetScale
```

---

## 📊 Confronto Dettagliato

| Feature | Render | Railway | Fly.io | Netlify/Vercel |
|---------|--------|---------|--------|----------------|
| **Express server** | ✅ | ✅ | ✅ | ❌ |
| **Zero refactoring** | ✅ | ✅ | ⚠️ Docker | ❌ |
| **MySQL incluso** | ❌ | ✅ | ❌ | ❌ |
| **Carta richiesta** | ❌ | ✅ | ✅ | ❌ |
| **Sempre attivo 24/7** | ❌ | ✅ | ✅ | N/A |
| **Setup time** | 15 min | 10 min | 30 min | N/A |
| **Free tier** | 750h/mese | 500h/mese | $5 credit | N/A |
| **Cold start** | 30-60s | Nessuno | Nessuno | N/A |

---

## 🎨 Setup Render (Consigliato per Te)

Dato il problema con Railway ("Limited Access"), **Render è la tua migliore opzione**:

### Quick Start

1. **Database MySQL** (PlanetScale):
   - Vai su [planetscale.com](https://planetscale.com)
   - Crea account (no carta)
   - Crea database `compulsorydances`
   - Salva connection string

2. **Deploy App** (Render):
   - Vai su [render.com](https://render.com)
   - Sign up con GitHub (no carta)
   - New Web Service → Seleziona repo
   - Build: `pnpm install && pnpm build`
   - Start: `pnpm start`
   - Environment variables: aggiungi `DATABASE_URL` da PlanetScale

3. **Fatto!**
   - URL: `https://compulsorydances.onrender.com`
   - Auto-deploy ad ogni push

**Guida completa**: Leggi `RENDER_DEPLOYMENT.md` per step dettagliati.

---

## 🚂 Risolvi Problema Railway

Se preferisci Railway nonostante il problema:

### Opzione A: Aggiungi Carta

1. Dashboard Railway → "Upgrade plan"
2. Aggiungi carta di credito
3. **Non verrà addebitato nulla** (hai $5 gratis/mese)
4. Servizio si attiva immediatamente

### Opzione B: Contatta Support

Alcuni utenti hanno riportato che il support Railway può attivare il trial:

1. Email: [team@railway.app](mailto:team@railway.app)
2. Spiega che sei studente/hobby project
3. Chiedono di attivare trial senza carta

**Success rate**: ~50% (non garantito)

---

## ⚠️ Perché Netlify/Vercel NON Funzionano

### Architettura Serverless vs Persistent Server

**Il tuo backend**:
```typescript
// server/_core/index.ts
const app = express();
const server = createServer(app);
server.listen(port); // ❌ Persistent server
```

**Netlify/Vercel richiedono**:
```typescript
// netlify/functions/api.ts
export const handler = async (event) => {
  // ✅ Serverless function (una invocazione per richiesta)
};
```

### Refactoring Necessario per Netlify/Vercel

**Effort stimato**: 2-3 giorni

1. Convertire Express routes → Netlify/Vercel Functions
2. Riscrivere tRPC adapter per serverless
3. Gestire connection pooling database
4. Testare cold start performance
5. Debugging edge cases

**Non ne vale la pena** quando Render/Railway funzionano subito!

---

## 💡 Raccomandazione Finale

### Per il TUO caso specifico

**Ora**: 🎨 **Render.com**
- Zero frizioni
- Gratis senza carta
- Setup in 15 minuti

**Se aggiungi carta in futuro**: 🚂 **Railway**
- MySQL integrato più comodo
- Nessun cold start
- Developer experience migliore

---

## 📝 File di Configurazione

Questo repository include configurazioni pronte:

- ✅ `render.yaml` - Configurazione Render
- ✅ `RENDER_DEPLOYMENT.md` - Guida passo-passo Render
- ✅ `railway.toml` + `Procfile` - Configurazione Railway
- ✅ `RAILWAY_DEPLOYMENT.md` - Guida Railway
- ❌ `netlify.toml` - ⚠️ Non funzionante (serve refactoring)

**Usa quello che serve per la piattaforma che scegli.**

---

## 🆘 Hai Ancora Dubbi?

### FAQ

**Q: Posso usare entrambi (Render + Railway)?**
A: Si! Puoi deployare su entrambi e confrontare.

**Q: I dati nel database sono condivisi?**
A: No, ogni deploy ha il suo database. Devi scegliere uno.

**Q: Posso migrare facilmente tra piattaforme?**
A: Si, basta fare backup database e cambiare `DATABASE_URL`.

**Q: Qual è veramente più veloce?**
A: Railway (no cold start) > Render (cold start 30-60s dopo 15min inattività).

**Q: Quali limiti ho realmente?**
A: Render: 750h/mese (= 24/7 per un servizio). Railway: 500h/mese se aggiungi carta.

---

## ✅ Next Steps

Scegli una piattaforma e segui la guida:

1. **Render** → Leggi `RENDER_DEPLOYMENT.md`
2. **Railway** → Aggiungi carta, poi leggi `RAILWAY_DEPLOYMENT.md`

**Tempo totale setup**: 10-15 minuti ⏱️

Buon deploy! 🚀
