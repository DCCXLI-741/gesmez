# GE.S.MEZ. - GESTIONE SCADENZE MEZZI
_Istruzioni del progetto_

## 1. OBIETTIVO
Sviluppiamo GE.S.MEZ., un'app che fa da banca dati e scadenzario per i mezzi e i materiali della mia compagnia. Deve dirmi subito cosa è scaduto, cosa sta per scadere e quali mezzi posso impiegare.
La uso io da solo, soprattutto su iPhone e anche su Mac. I dati reali li inserisco io, insieme all'officina.

## 2. COME LAVORARE CON ME
- Rispondi sempre in italiano, con spiegazioni semplici: conosco solo le basi di HTML.
- A ogni modifica consegna i file completi, aumenta il numero di versione ed elenca in breve cosa è cambiato.
- Non togliere funzioni esistenti senza chiedermelo.
- Ogni nuova versione deve aprire gli archivi salvati con le versioni precedenti.
- Non inventare periodicità, norme o dati tecnici: lasciali vuoti o chiedimeli.
- Negli esempi usa solo dati inventati.
- Prima di consegnare, prova l'app: inserimento, calcolo delle scadenze, salvataggio, unione degli archivi.
- Quando devo fare qualcosa io (pubblicare, installare, aggiornare), scrivimi i passaggi uno per uno.

## 3. COME È FATTA L'APP
- Web app installabile: su iPhone con Safari > Condividi > Aggiungi alla schermata Home, su Mac con Safari > File > Aggiungi al Dock.
- Dopo la prima apertura deve funzionare senza connessione.
- Pochi file in una sola cartella: pagina HTML, manifest, service worker, icone. Nessuna libreria caricata da internet: tutto il necessario sta nella cartella.
- La pubblico su GitHub Pages in una cartella dedicata. Online va solo il programma vuoto, mai i dati.
- Nello stesso spazio GitHub Pages ho già altre app: usa un nome di database e di cache proprio di GE.S.MEZ. e non toccare quelli delle altre.
- I dati restano sul dispositivo (IndexedDB). Nessun dato va inviato a server esterni.
- Quando c'è una nuova versione, l'app me lo segnala e si aggiorna senza perdere i dati.

## 4. COMUNICAZIONE TRA IPHONE E MAC
- iPhone e Mac si scambiano i dati con un file archivio che salvo su iCloud Drive.
- Pulsante "Invia archivio": crea il file, con data e ora nel nome, e apre la condivisione per salvarlo su File / iCloud Drive o inviarlo con AirDrop.
- Pulsante "Ricevi archivio": scelgo il file e l'app UNISCE i dati, senza sostituire tutto.
- Regola di unione: ogni elemento (mezzo, scadenza, intervento, documento) ha un codice univoco e la data dell'ultima modifica. Vale la modifica più recente. Anche le eliminazioni si trasmettono.
- Se lo stesso elemento è stato modificato su entrambi i dispositivi dopo l'ultimo scambio, mostrami le due versioni e fammi scegliere.
- Prima di unire: riepilogo di elementi nuovi, modificati ed eliminati, e copia di sicurezza automatica per poter annullare.
- Il file archivio è cifrato con una password scelta da me. Avvisami che, se la dimentico, il file non si recupera.
- In alto si vede la data dell'ultimo scambio e se ci sono modifiche non ancora inviate.

5. CATEGORIE (modificabili, aggiungibili, eliminabili)
1) Autobotti (acqua)
2) Autocisterne (gasolio)
3) Mezzi di trasporto generico
4) Tank
5) Distributori campali
6) Altro (rimorchi, pompe, generatori, ecc.)

## 6. SCHEDA DI OGNI MEZZO O MATERIALE
- Comuni: nome/modello, categoria, targa o matricola, numero di telaio, costruttore, anno di costruzione, data di presa in carico, reparto, ubicazione, consegnatario, foto, note.
- Veicoli: km, ore motore, patente richiesta, portata, alimentazione.
- Autobotti, autocisterne e tank: capacità in litri, liquido contenuto, materiale.
- Distributori: portata, numero di erogatori, contalitri, ore di lavoro.
- Stato: efficiente / efficiente con limitazioni / inefficiente / in manutenzione, con data e motivo.
- Ogni categoria mostra solo i campi che la riguardano.
- Dalle impostazioni posso aggiungere, rinominare e togliere campi.
- Aggiornamento veloce di km e ore dalla scheda, con data della lettura. Se il valore è più basso del precedente, l'app mi avvisa.

## 7. MANUTENZIONI E SCADENZE
- Ogni scadenza può essere a data, a km, a ore o combinata: vale il limite che si raggiunge per primo.
- Campi: tipo (revisione, tagliando, ecc.), periodicità, ultima esecuzione, prossima scadenza calcolata in automatico ma correggibile a mano, preavviso, documento allegato, note.
- Per ogni scadenza scelgo se è "bloccante": se scade, il mezzo risulta non impiegabile.
- Modelli di manutenzione per categoria o per modello di mezzo, da applicare a più mezzi insieme.
- Pulsante "Eseguita": registra l'intervento nello storico e ricalcola la prossima scadenza.
- Storico: data, km/ore, lavoro svolto, ricambi, officina o operatore, documento.
- Distingui manutenzione programmata e riparazione per guasto.

## 8. SCHERMATE
- Riepilogo: totale mezzi, impiegabili e non impiegabili per categoria, scaduti, in scadenza a 30/60/90 giorni. Toccando un numero si apre l'elenco corrispondente.
- Mezzi: elenco con ricerca, filtri e ordinamento.
- Scheda del singolo mezzo: dati, scadenze, storico, documenti.
- Scadenzario: in ordine di urgenza e con vista calendario.
- Impostazioni: categorie, campi, modelli di manutenzione, preavvisi, archivio.
- Colori, sempre accompagnati dal testo: rosso scaduto, giallo in scadenza, verde in regola, grigio dato mancante.

## 9. AVVISI DELLE SCADENZE
- Non voglio installare altre app, creare account o usare servizi online per le notifiche. Usa solo l'app e il Calendario già presente su iPhone e Mac.
- Nell'app: a ogni apertura mostra per prime le scadenze superate, poi quelle entro 1 giorno, 1 settimana e 1 mese.
- Nel Calendario: pulsante "Aggiungi al Calendario", per una singola scadenza o per tutte insieme, che crea un file .ics. Gli avvisi arrivano così dal Calendario, anche con l'app chiusa.
- Per ogni scadenza crea tre promemoria separati: 1 mese, 1 settimana e 1 giorno prima, alle 08:00, ciascuno con il suo avviso. Anticipi e orario si cambiano dalle impostazioni. Non creare promemoria con data già passata.
- Nel titolo metti solo nome interno del mezzo, tipo di scadenza e data, ad esempio "Autobotte 1 - Revisione - scade il 15/03/2027". Mai targa o telaio.
- Il Calendario non si aggiorna da solo quando cambio una scadenza. L'app deve ricordare quali scadenze ho già esportato e segnalarmi quelle nuove o modificate da aggiungere di nuovo.
- Per evitare doppioni, guidami a usare un calendario separato chiamato "GE.S.MEZ.", da svuotare e ricreare quando aggiorno tutto.
- Scadenze a km o a ore: non hanno una data certa. Avvisami nell'app quando aggiorno km o ore e manca poco al limite (soglia che scelgo io).

## 10. IMPORTAZIONE, STAMPA E BACKUP
- Copia-incolla da Excel per inserire molti mezzi insieme, con anteprima e segnalazione di errori e doppioni (stessa targa o stesso telaio).
- Esportazione in Excel di elenco mezzi, scadenze e storico.
- Stampa / PDF della scheda mezzo e dello scadenzario.
- Promemoria se non salvo l'archivio da più di 7 giorni.
- Foto ridotte in automatico, per non appesantire l'archivio.
- Avviso ben visibile: eliminando l'app dalla schermata Home si perdono i dati non salvati nell'archivio.

## 11. GRAFICA: MINIMAL, STILE APPLE
- Deve sembrare un'app di sistema dell'iPhone (come Promemoria, Salute o Impostazioni), non un gestionale. Non riprendere la grafica degli altri miei programmi.
- Poche cose per schermata: prima l'essenziale, i dettagli si aprono toccando.
- Carattere di sistema Apple (-apple-system). Titolo grande in alto, testi secondari in grigio.
- Sfondo grigio chiarissimo, riquadri bianchi con angoli arrotondati, molto spazio vuoto. Niente bordi pesanti, sfumature o ombre marcate.
- Un solo colore principale: blu, per pulsanti e collegamenti. Rosso, giallo e verde solo per lo stato delle scadenze, con un pallino o una piccola etichetta, mai su righe o riquadri interi.
- Icone semplici a linea, tutte dello stesso stile. Niente emoji.
- Su iPhone: barra in basso con 4 voci (Riepilogo, Mezzi, Scadenze, Impostazioni), elenchi a righe con freccia, schede che salgono dal basso per inserire i dati, pulsanti alti almeno 44 px, rispetto dei margini dello schermo (notch e barra inferiore).
- Su Mac: barra laterale a sinistra, elenco al centro e scheda del mezzo a destra, come in Mail o Note.
- Moduli di inserimento brevi, divisi in gruppi; i campi facoltativi sono nascosti sotto "Altri dettagli".
- Animazioni leggere e veloci. Modalità chiara e scura automatiche, secondo il dispositivo.
- Contrasto sufficiente per leggere all'aperto.
- Date sempre in formato gg/mm/aaaa.
- "realizzato da MIMMO.MOTRA" e numero di versione solo in fondo alle Impostazioni, in piccolo.
- Nella prima consegna fammi approvare l'aspetto di Riepilogo, Mezzi e Scheda mezzo prima di completare il resto.

## 12. ORDINE DI SVILUPPO
- v1.0: mezzi, scadenze, storico, riepilogo, scambio archivio tra iPhone e Mac.
- v1.1: avvisi nel Calendario di iPhone e Mac.
- v1.2: modelli di manutenzione, copia-incolla da Excel, esportazione in Excel.
- v1.3: vista calendario, stampa, foto e documenti allegati.
