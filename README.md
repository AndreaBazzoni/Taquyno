# 📒 Taquyno

> ⚠️ **Questo è un progetto sperimentale.**
> Taquyno è stato creato esclusivamente come **esperimento per testare [Kiro](https://kiro.dev)**, l'IDE agentico di AWS. L'intera app è stata creata dall'IA presente in Kiro. Utilizzala pure per studiarne le potenzialità (l'app è stata creata in un paio di minuti), ma non affidarle dati importanti.

Taquyno è una semplice app web per prendere appunti, ispirata a Google Keep. Funziona interamente nel browser: non c'è nessun server e nessun account.

## Funzionalità

- Creazione, modifica ed eliminazione di note (titolo e testo)
- Colori per le note
- Note fissate in alto
- Archivio per le note che non servono più
- Ricerca nel titolo e nel contenuto
- Promemoria con data e ora, con notifica del browser e avviso interno all'app
- Tema chiaro e scuro
- Esportazione e importazione delle note in formato JSON (backup)
- Salvataggio automatico e sincronizzazione tra schede aperte

## Come funziona

- **Dati**: le note sono salvate nel `localStorage` del browser. Restano sul dispositivo e nel browser in cui le hai create, quindi non vengono sincronizzate tra dispositivi diversi. Per spostarle usa **Esporta** e poi **Importa**.
- **Promemoria**: l'app controlla le scadenze ogni 10 secondi, ma solo mentre la pagina è aperta (anche in background). Se la pagina è chiusa, il promemoria non scatta. Le notifiche di sistema richiedono il permesso del browser, attivabile dal pulsante **Attiva notifiche**.

## Stack

React 18, TypeScript e Vite.

## Installazione su un altro dispositivo

Requisiti: [Node.js](https://nodejs.org) (versione LTS recente) e Git.

```bash
# 1. Clona il repository
git clone https://github.com/AndreaBazzoni/Taquyno.git
cd Taquyno

# 2. Installa le dipendenze
npm install

# 3. Avvia in modalità sviluppo
npm run dev
```

Vite mostra nel terminale l'indirizzo locale, di solito `http://localhost:5173`. Aprilo nel browser.

### Build di produzione

```bash
npm run build     # controlla i tipi e genera la cartella dist/
npm run preview   # serve la build in locale per provarla
```

La cartella `dist/` contiene file statici, quindi puoi pubblicarla su qualsiasi hosting statico.

## Script disponibili

| Comando | Descrizione |
| --- | --- |
| `npm run dev` | Avvia il server di sviluppo |
| `npm run build` | Controllo TypeScript e build di produzione |
| `npm run preview` | Anteprima locale della build |

## Nota

Il codice è stato generato in gran parte con l'assistenza di Kiro, a scopo di prova. Può contenere errori o scelte non ottimali.
