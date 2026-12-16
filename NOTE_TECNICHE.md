# Note tecniche GE.S.MEZ.

- File dell'app (tutti in `docs/`): `index.html` (pagina, stile e programma), `sw.js`
  (funzionamento senza connessione), `manifest.webmanifest`, icone `icona-*.png`.
- Database sul dispositivo: IndexedDB `gesmez-db` (archivi: categorie, campi, mezzi,
  scadenze, interventi, letture, meta, copie). Cache: `gesmez-cache-<versione>`;
  il service worker cancella solo le cache che iniziano con `gesmez-cache-`.
- A ogni nuova versione: aggiornare `VERSIONE` sia in `index.html` sia in `sw.js`
  (così l'app mostra «È disponibile una nuova versione»).
- Ogni elemento ha `id` univoco, `upd` (ultima modifica, ms) e `base` (valore di `upd`
  all'ultimo scambio). Le eliminazioni restano come `{id, deleted:true}`.
  Unione: vale la modifica più recente; se l'elemento è cambiato su entrambi i
  dispositivi dopo l'ultimo scambio (`upd > base` da tutte e due le parti) l'utente sceglie.
- Categorie e campi iniziali hanno codici fissi (`cat-…`, `campo-…`) uguali su ogni
  dispositivo, così l'unione non crea doppioni.
- File archivio `.gesmez`: JSON con `app`, `formato`, `cifratura` (AES-GCM, chiave da
  password con PBKDF2-SHA256) e `dati` cifrati. `FORMATO_ARCHIVIO` = 1 (v1.0).
  Se cambia la struttura, aumentare il formato e convertire i vecchi archivi in
  `migraArchivio()`: ogni versione deve aprire gli archivi delle precedenti.
- Per le prove: `window.__oggi = 'AAAA-MM-GG'` forza la data di oggi;
  `window.__nonAvvisare = true` non mostra gli avvisi all'apertura.
