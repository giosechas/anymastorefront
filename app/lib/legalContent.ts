export interface LegalTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LegalSection {
  heading: string;
  body: string;
  tables?: LegalTable[];
}

export interface LegalPolicy {
  slug: string;
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
}

/** Company data as registered, from the visura camerale of 11/12/2026. */
export const SELLER_LINE =
  'ANYMA BEAUTY S.R.L. · Registro Imprese di Bergamo n. 04961940162 · REA BG-502326 · P.IVA 04961940162';

export const SUPPORT_EMAIL = 'assistenza@anyma-beauty.com';
export const PEC_EMAIL = 'anymabeauty@pec.it';

/**
 * Legal texts approved on 11/12/2026 (documents 01-07 drafted for ANYMA
 * BEAUTY S.R.L.). The cookie list departs from the source document on two
 * points, so that it matches what the site really loads: Google Analytics 4
 * is listed (the consent banner loads it) and the consent choice is stored by
 * this storefront in localStorage, not in Shopify's own banner cookie.
 */
export const LEGAL_POLICIES: LegalPolicy[] = [
  {
    slug: 'condizioni-di-vendita',
    title: 'Condizioni generali di vendita',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: '1. Chi vende',
        body: `Il venditore è ANYMA BEAUTY S.R.L., con sede legale in Via Buonarroti 1/O, 24050 Palosco (BG), iscritta al Registro Imprese di Bergamo con numero 04961940162, REA BG-502326, partita IVA 04961940162, PEC ${PEC_EMAIL}, email di assistenza ${SUPPORT_EMAIL}.`,
      },
      {
        heading: '2. A chi si rivolgono',
        body: 'Le presenti condizioni regolano gli acquisti dei consumatori sul sito www.anyma-beauty.com. Vendiamo a persone maggiorenni. Al momento spediamo in Italia.',
      },
      {
        heading: '3. I prodotti',
        body: 'Foto e colori sono indicativi: lo schermo può mostrarli in modo diverso dal reale. Nella scheda di ogni prodotto trovi l’elenco degli ingredienti (INCI), la durata dopo l’apertura (PAO) e le avvertenze. Nel pre-lancio le quantità sono limitate: se un prodotto non è più disponibile, l’ordine non si conclude e ti rimborsiamo quanto hai pagato.',
      },
      {
        heading: '4. Prezzi e costi di spedizione',
        body: 'I prezzi sono in euro e comprendono l’IVA. Le spese di spedizione sono di 3,00 € e le vedi nel carrello e nel riepilogo, prima di pagare. Il costo che vedi al momento dell’ordine è quello che si applica a quell’ordine.',
      },
      {
        heading: '5. Come si conclude il contratto',
        body: 'L’ordine che invii è una proposta di acquisto. Il contratto si conclude quando ti inviamo l’email di conferma, con il riepilogo dell’ordine e le informazioni essenziali. Conserva l’email: contiene anche queste condizioni.',
      },
      {
        heading: '6. Pagamento',
        body: 'Puoi pagare con carta di credito, PayPal e Apple Pay. I dati della carta sono trattati dal gestore del pagamento e non vengono conservati da noi. L’addebito avviene al momento dell’ordine.',
      },
      {
        heading: '7. Spedizione e consegna',
        body: 'Spediamo con un corriere espresso. Affidiamo l’ordine al corriere entro 48 ore lavorative e la consegna in Italia richiede di solito 2-4 giorni lavorativi: sono stime e possono variare per festività, scioperi o cause di forza maggiore. Se non ti indichiamo una data diversa, consegniamo entro 30 giorni dalla conferma dell’ordine. Controlla il pacco alla consegna e, se qualcosa non va, scrivici: segnalarlo subito ci aiuta, ma non limita i tuoi diritti.',
      },
      {
        heading: '8. Diritto di recesso',
        body: `Puoi recedere dall’acquisto, senza dirci il motivo, entro 14 giorni dal giorno in cui ricevi i prodotti.

• Come recedere: scrivi a ${SUPPORT_EMAIL} oppure alla PEC ${PEC_EMAIL}, indicando il numero d’ordine e che vuoi recedere. Puoi usare il modulo tipo, ma non è obbligatorio.
• Restituzione: dopo la tua comunicazione ti scriviamo l’indirizzo a cui spedire i prodotti. Spediscili entro 14 giorni dalla tua comunicazione. Le spese di restituzione sono a tuo carico.
• Rimborso: ti rimborsiamo tutti i pagamenti ricevuti, comprese le spese di spedizione (3,00 €), entro 14 giorni da quando ci informi del recesso, con lo stesso metodo di pagamento che hai usato. Possiamo trattenere il rimborso fino a quando riceviamo i prodotti o ci dimostri di averli spediti.
• Prodotti sigillati: per motivi igienici e di tutela della salute, i prodotti sigillati che hai aperto dopo la consegna non possono essere restituiti. Nella scheda di ogni prodotto indichiamo se è sigillato.
• Diminuzione di valore: rispondi solo se hai usato i prodotti più di quanto serve per capire come sono.

Le stesse informazioni sono nella pagina Resi e rimborsi.`,
      },
      {
        heading: '9. Garanzia legale',
        body: 'I prodotti sono coperti dalla garanzia legale di conformità prevista dal Codice del consumo, che dura 24 mesi dalla consegna. Se un prodotto non è conforme, puoi chiederci riparazione o sostituzione e, nei casi previsti dalla legge, la riduzione del prezzo o il rimborso. Per i prodotti non conformi le spese di restituzione sono a nostro carico.',
      },
      {
        heading: '10. Sicurezza e reazioni ai prodotti',
        body: `Leggi sempre etichetta e avvertenze. Se un prodotto ti provoca una reazione, smetti di usarlo e scrivici a ${SUPPORT_EMAIL}: prendiamo in carico ogni segnalazione.`,
      },
      {
        heading: '11. Comunicazioni e reclami',
        body: `Per informazioni e reclami scrivi a ${SUPPORT_EMAIL}. Le comunicazioni formali puoi inviarle anche alla PEC ${PEC_EMAIL}. Rispondiamo entro 2 giorni lavorativi.`,
      },
      {
        heading: '12. Legge applicabile e foro competente',
        body: 'Si applica la legge italiana. Per le controversie con i consumatori è competente il giudice del luogo di residenza o di domicilio del consumatore.',
      },
    ],
  },
  {
    slug: 'spedizioni',
    title: 'Spedizioni',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: 'Dove spediamo',
        body: 'Al momento spediamo in Italia.',
      },
      {
        heading: 'Quando arriva il tuo ordine',
        body: '• Affidiamo il tuo ordine al corriere entro 48 ore lavorative.\n• La consegna in Italia richiede di solito 2-4 giorni lavorativi. Sono stime: possono variare per zone remote, festività, scioperi o cause di forza maggiore.\n• Se non ti indichiamo una data diversa, ti consegniamo in ogni caso entro 30 giorni dalla conferma dell’ordine.\n• Nel pre-lancio le quantità sono limitate e le spedizioni partono secondo l’ordine di conferma. Ti scriviamo per email le date esatte.',
      },
      {
        heading: 'Costi',
        body: 'Spedizione in Italia: 3,00 €.\n\nI costi li vedi nel carrello e nel riepilogo, prima di pagare. Il costo che vedi al momento dell’ordine è quello che si applica a quell’ordine.',
      },
      {
        heading: 'Corriere e tracciamento',
        body: 'Spediamo con un corriere espresso. Quando il pacco parte ricevi un’email con il link per seguirlo.',
      },
      {
        heading: 'Alla consegna',
        body: `Controlla che la confezione sia integra e che i prodotti siano quelli ordinati. Se qualcosa non va, scrivici a ${SUPPORT_EMAIL} con il numero d’ordine e, se puoi, qualche foto. Le foto ci aiutano, ma non sono una condizione per far valere i tuoi diritti.`,
      },
      {
        heading: 'Se non ci sei',
        body: 'Se non trovi nessuno alla consegna, il corriere ripassa il giorno lavorativo successivo. Se non riusciamo a consegnare, ti contattiamo entro 5 giorni lavorativi per concordare una nuova consegna oppure ti rimborsiamo quanto hai pagato, secondo le regole di legge.',
      },
      {
        heading: 'Se la consegna è in ritardo',
        body: 'Se non consegniamo entro la data indicata o, in mancanza, entro 30 giorni, puoi invitarci a consegnare entro un termine ragionevole. Se non lo rispettiamo, puoi sciogliere il contratto e ottenere il rimborso, nei casi previsti dal Codice del consumo.',
      },
      {
        heading: 'Contatti',
        body: `Scrivici a ${SUPPORT_EMAIL} o alla PEC ${PEC_EMAIL}.`,
      },
    ],
  },
  {
    slug: 'resi-e-rimborsi',
    title: 'Resi e rimborsi',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: 'Hai 14 giorni per ripensarci',
        body: 'Puoi recedere dall’acquisto, senza dirci il motivo, entro 14 giorni dal giorno in cui ricevi i prodotti.',
      },
      {
        heading: 'Come fare',
        body: `Scrivici a ${SUPPORT_EMAIL} oppure alla PEC ${PEC_EMAIL}, indicando il numero d’ordine e che vuoi recedere. Puoi usare il modulo tipo, ma non è obbligatorio: basta una dichiarazione chiara. Ti confermiamo il recesso con un’email.`,
      },
      {
        heading: 'Come restituire i prodotti',
        body: 'Dopo la tua comunicazione ti scriviamo l’indirizzo a cui spedire i prodotti. Spediscili entro 14 giorni da quando ci hai comunicato il recesso: il termine è rispettato se spedisci prima della scadenza. Conserva la prova di spedizione.\n\nLe spese di restituzione sono a tuo carico. Te lo diciamo qui e nelle condizioni di vendita, prima del tuo ordine.\n\nPer proteggere i prodotti, rispediscili nella confezione originale o in una equivalente.',
      },
      {
        heading: 'Quali prodotti puoi restituire',
        body: 'Puoi restituire i prodotti con cui hai fatto solo le prove necessarie a capire come sono. Rispondi di una diminuzione di valore solo se li hai usati più di quanto serve per questo.\n\nProdotti sigillati: per motivi igienici e di tutela della salute, i prodotti sigillati che hai aperto dopo la consegna non possono essere restituiti. Nella scheda di ogni prodotto indichiamo se è sigillato.',
      },
      {
        heading: 'Il rimborso',
        body: '• Ti rimborsiamo tutti i pagamenti ricevuti, comprese le spese di spedizione (3,00 €), entro 14 giorni da quando ci informi del recesso.\n• Rimborsiamo con lo stesso metodo di pagamento che hai usato.\n• Possiamo trattenere il rimborso fino a quando riceviamo i prodotti o ci dimostri di averli spediti.\n• Non facciamo detrazioni fisse dal rimborso.\n• Gli accrediti possono richiedere alcuni giorni, secondo la tua banca o il gestore del pagamento.',
      },
      {
        heading: 'Prodotto difettoso, errato o danneggiato',
        body: `Scrivici a ${SUPPORT_EMAIL} con il numero d’ordine e, se puoi, foto o video e il numero di lotto. I prodotti sono coperti dalla garanzia legale di conformità di 24 mesi: puoi chiederci riparazione o sostituzione e, nei casi previsti dalla legge, la riduzione del prezzo o il rimborso. Per un prodotto non conforme, errato o danneggiato le spese di restituzione sono a nostro carico.`,
      },
      {
        heading: 'Cambi',
        body: 'Al momento non facciamo cambi diretti: restituisci il prodotto e fai un nuovo ordine.',
      },
      {
        heading: 'Annullare un ordine',
        body: `Se vuoi annullare un ordine non ancora spedito, scrivici subito a ${SUPPORT_EMAIL}. Se è già partito, puoi recedere con le regole sopra.`,
      },
      {
        heading: 'Reazioni ai prodotti',
        body: 'Se un prodotto ti provoca una reazione, smetti di usarlo e scrivici. Prendiamo in carico ogni segnalazione.',
      },
    ],
  },
  {
    slug: 'privacy-policy',
    title: 'Informativa sul trattamento dei dati personali',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: '1. Chi è il titolare del trattamento',
        body: `Il titolare è ANYMA BEAUTY S.R.L., iscritta al Registro Imprese di Bergamo con numero 04961940162, REA BG-502326, partita IVA 04961940162, PEC ${PEC_EMAIL}.\n\nPer qualsiasi richiesta sulla privacy puoi scrivere a ${SUPPORT_EMAIL} oppure alla PEC. La presente informativa è resa ai sensi degli artt. 13 e 14 del Regolamento UE 2016/679 (GDPR).`,
      },
      {
        heading: '2. Quali dati trattiamo',
        body: '• Dati di navigazione: indirizzo IP, tipo di dispositivo e di browser, pagine visitate, orari. Alcuni sono necessari al funzionamento del sito.\n• Dati dell’account e dell’ordine: nome e cognome, email, indirizzo di consegna e di fatturazione, telefono se serve al corriere, prodotti ordinati, importo ed esito del pagamento.\n• Dati di pagamento: i dati della carta e dei sistemi di pagamento sono gestiti dal fornitore del pagamento. Noi riceviamo l’esito dell’operazione e i dati necessari a gestire l’ordine; non conserviamo il numero completo della carta.\n• Dati di assistenza: il contenuto dei messaggi che ci invii e le informazioni sull’ordine collegato.\n• Dati di marketing: email, preferenze di iscrizione e interazione con le nostre email, se hai dato il consenso.\n• Cookie e strumenti simili: secondo la scelta che fai nel banner (vedi la cookie policy).\n• Segnalazioni su un prodotto: se ci scrivi di una reazione, possiamo trattare le informazioni sulla tua salute strettamente necessarie (vedi il punto 4).\n\nIl sito non è rivolto a persone minori di 18 anni e non ne raccogliamo i dati. Se scopriamo di aver ricevuto dati di un minore, li cancelliamo.',
      },
      {
        heading: '3. Perché li trattiamo, su quale base e per quanto tempo',
        body: 'Il consenso si può revocare in ogni momento, con la stessa facilità con cui è stato dato, senza effetti sui trattamenti già fatti. Per la newsletter puoi usare il link in ogni email o scriverci.',
        tables: [
          {
            headers: ['Finalità', 'Base giuridica', 'Conservazione'],
            rows: [
              [
                'Gestire ordine, pagamento, spedizione, recesso e garanzia',
                'Contratto (art. 6.1.b GDPR)',
                'Per la durata del rapporto',
              ],
              [
                'Fatture, contabilità e obblighi fiscali',
                'Obbligo di legge (art. 6.1.c)',
                '10 anni',
              ],
              [
                'Assistenza clienti e reclami',
                'Contratto e legittimo interesse (art. 6.1.b e 6.1.f)',
                '24 mesi dall’ultima richiesta',
              ],
              [
                'Difesa dei nostri diritti',
                'Legittimo interesse (art. 6.1.f)',
                'Per la durata del contenzioso e dei termini di legge',
              ],
              [
                'Sicurezza del sito e prevenzione delle frodi',
                'Legittimo interesse (art. 6.1.f)',
                'Per il tempo strettamente necessario',
              ],
              [
                'Newsletter e comunicazioni commerciali',
                'Consenso (art. 6.1.a)',
                'Fino alla revoca',
              ],
              [
                'Email su prodotti simili a quelli acquistati',
                'Legittimo interesse, con diritto di opposizione (art. 130, comma 4, Codice privacy)',
                'Fino all’opposizione',
              ],
              [
                'Statistiche e pubblicità tramite cookie non tecnici',
                'Consenso (art. 122 Codice privacy e art. 6.1.a)',
                'Secondo la cookie policy',
              ],
              [
                'Segnalazioni su reazioni ai prodotti',
                'Obbligo di legge',
                'Per il periodo previsto dalla normativa',
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Dati sulla salute',
        body: 'Non chiediamo dati sulla salute. Se ci segnali una reazione a un prodotto, possiamo trattare le informazioni che ci dai per verificarla, gestire la segnalazione e, quando serve, comunicarla al responsabile della conformità del prodotto e alle autorità competenti. Ti chiediamo di non inviarci informazioni sanitarie non necessarie.',
      },
      {
        heading: '5. Cosa succede se non ci dai i dati',
        body: 'I dati necessari all’ordine sono obbligatori: senza di essi non possiamo concludere il contratto né spedire. Tutti gli altri sono facoltativi e il rifiuto non incide sull’acquisto.',
      },
      {
        heading: '6. Con chi condividiamo i dati',
        body: `Usiamo fornitori che trattano i dati per nostro conto e altri soggetti autonomi:\n\n• la piattaforma e-commerce Shopify;\n• i gestori dei pagamenti (carte, PayPal, Apple Pay);\n• i corrieri e i servizi di spedizione;\n• Klaviyo, per le email e il marketing;\n• Google, per le statistiche di utilizzo del sito, solo se hai dato il consenso ai relativi cookie;\n• Meta e TikTok, solo se hai dato il consenso ai relativi cookie;\n• gli strumenti di assistenza clienti;\n• professionisti: commercialista, consulenti legali e privacy;\n• autorità pubbliche, quando la legge lo richiede.\n\nPuoi chiedere l’elenco aggiornato dei fornitori scrivendo a ${SUPPORT_EMAIL}. I dati non vengono diffusi né venduti.`,
      },
      {
        heading: '7. Trasferimenti fuori dall’Unione europea',
        body: `Alcuni fornitori possono trattare dati in Paesi fuori dallo Spazio economico europeo. In questi casi ci affidiamo a una decisione di adeguatezza della Commissione europea o a clausole contrattuali standard e misure aggiuntive, secondo il capo V del GDPR. Per conoscere i Paesi e le garanzie relative a ciascun fornitore, e per averne copia, scrivi a ${SUPPORT_EMAIL}.`,
      },
      {
        heading: '8. Decisioni automatizzate e profilazione',
        body: 'Non prendiamo decisioni basate unicamente su trattamenti automatizzati che producano effetti giuridici su di te. Se hai dato il consenso ai cookie di pubblicità, i fornitori possono usare i dati di navigazione per mostrarti annunci: la scelta è tua e puoi cambiarla in ogni momento.',
      },
      {
        heading: '9. I tuoi diritti',
        body: `Puoi chiederci accesso, rettifica, cancellazione, limitazione, portabilità e opposizione al trattamento, e revocare il consenso (artt. 15-22 GDPR). Per esercitarli scrivi a ${SUPPORT_EMAIL} o alla PEC ${PEC_EMAIL}. Rispondiamo senza ingiustificato ritardo e, in ogni caso, entro un mese dalla richiesta, termine prorogabile nei casi previsti dalla legge. Per le comunicazioni commerciali puoi opporti in ogni momento.\n\nSe ritieni che il trattamento violi la legge puoi proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it) o rivolgerti all’autorità giudiziaria.`,
      },
      {
        heading: '10. Sicurezza',
        body: 'Applichiamo misure tecniche e organizzative adeguate a proteggere i tuoi dati da accessi non autorizzati, perdita e uso improprio.',
      },
      {
        heading: '11. Cookie e strumenti di tracciamento',
        body: 'Usiamo cookie tecnici necessari al funzionamento del sito. Gli altri (statistica, marketing) si attivano solo dopo il tuo consenso attraverso il banner e puoi cambiare scelta in ogni momento. Dettagli nella cookie policy.',
      },
      {
        heading: '12. Modifiche',
        body: 'Se cambiamo questa informativa aggiorniamo la data e, per le modifiche rilevanti, ti informiamo con un avviso sul sito o via email.',
      },
    ],
  },
  {
    slug: 'cookie-policy',
    title: 'Cookie policy',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: '1. Chi siamo',
        body: `Il titolare del trattamento è ANYMA BEAUTY S.R.L., iscritta al Registro Imprese di Bergamo con numero 04961940162, REA BG-502326, partita IVA 04961940162, PEC ${PEC_EMAIL}. Contatto privacy: ${SUPPORT_EMAIL}.`,
      },
      {
        heading: '2. Cosa sono i cookie e gli strumenti simili',
        body: 'Sono piccoli file di testo o tecnologie simili (pixel, identificatori, memoria locale del browser) che il sito o altri soggetti salvano sul tuo dispositivo o leggono da esso. Servono a far funzionare il sito, a ricordare le tue scelte, a capire come viene usato e, se lo permetti, a misurare e mostrare pubblicità.',
      },
      {
        heading: '3. Che tipi usiamo',
        body: '• Cookie tecnici (sempre attivi). Necessari per far funzionare il sito: per esempio il carrello, il pagamento sicuro, la sicurezza e la memoria delle tue scelte sui cookie. Non richiedono il tuo consenso.\n• Cookie di statistica (solo con il tuo consenso). Ci aiutano a capire come viene usato il sito, per migliorarlo.\n• Cookie di marketing e pubblicità (solo con il tuo consenso). Servono a misurare l’efficacia delle campagne e, se li accetti, a mostrarti pubblicità più pertinente su altre piattaforme.\n• Contenuti di terzi (solo con il tuo consenso). Per esempio video o mappe incorporati, che possono salvare cookie dei fornitori.',
      },
      {
        heading: '4. Il tuo consenso',
        body: 'Quando visiti il sito per la prima volta vedi un banner. Puoi accettare, rifiutare o personalizzare le scelte, con la stessa semplicità. Se rifiuti, il sito funziona comunque con i soli cookie tecnici. Scorrere la pagina o continuare a navigare non è consenso. Ti richiediamo di nuovo la scelta non prima di sei mesi, salvo che cambino gli strumenti usati.',
      },
      {
        heading: '5. Come cambiare idea',
        body: 'In ogni momento puoi aprire “Preferenze cookie” nel piè di pagina per modificare o revocare il consenso. Puoi anche cancellare i cookie dalle impostazioni del browser: consulta la guida del tuo browser.',
      },
      {
        heading: '6. Elenco dei cookie',
        body: 'Questo è l’elenco degli strumenti che possono essere salvati dal sito e dalle pagine di pagamento. La durata è quella indicata dai fornitori e può cambiare. Se aggiungiamo o togliamo strumenti, aggiorniamo l’elenco.',
        tables: [
          {
            caption: 'Tecnici (sempre attivi)',
            headers: ['Nome', 'Fornitore', 'Finalità', 'Durata'],
            rows: [
              [
                'anyma-cookie-consent',
                'ANYMA (memoria locale del browser)',
                'Memorizza le tue scelte sui cookie',
                'Fino alla revoca',
              ],
              [
                '_shopify_essential',
                'Shopify',
                'Sessione, pagamento e protezione dalle manomissioni',
                '1 anno',
              ],
              ['cart', 'Shopify', 'Contenuto del carrello', '91 giorni'],
              [
                'cart_currency',
                'Shopify',
                'Valuta del carrello dopo un acquisto',
                '91 giorni',
              ],
              [
                'localization',
                'Shopify',
                'Adatta il carrello al tuo Paese',
                '1 anno',
              ],
              [
                'discount_code',
                'Shopify',
                'Mantiene un codice sconto fino al pagamento',
                'Sessione',
              ],
              [
                '_shopify_clearance',
                'Shopify',
                'Registra un controllo di sicurezza superato',
                '15 minuti',
              ],
              [
                '_shopify_test',
                'Shopify',
                'Verifica che il browser accetti i cookie',
                '1 minuto',
              ],
            ],
          },
          {
            caption: 'Statistica (solo con consenso)',
            headers: ['Nome', 'Fornitore', 'Finalità', 'Durata'],
            rows: [
              [
                '_ga, _ga_*',
                'Google Analytics',
                'Statistiche su come viene usato il sito',
                '2 anni',
              ],
              [
                '_shopify_analytics',
                'Shopify',
                'Statistiche sulle pagine del sito e del pagamento',
                '1 anno',
              ],
            ],
          },
          {
            caption: 'Marketing (solo con consenso)',
            headers: ['Nome', 'Fornitore', 'Finalità', 'Durata'],
            rows: [
              [
                '_fbp',
                'Meta',
                'Misurazione e pubblicità su Facebook e Instagram',
                '90 giorni',
              ],
              [
                '__kla_id',
                'Klaviyo',
                'Riconosce il visitatore per le email e il marketing',
                'Fino a 2 anni',
              ],
              [
                '_shopify_marketing',
                'Shopify',
                'Dati di marketing sulle pagine del sito e del pagamento',
                '1 anno',
              ],
              [
                '_ttp, ttcsid, ttclid',
                'TikTok',
                'Misurazione e pubblicità su TikTok. Strumento non ancora attivo sul sito',
                '13 mesi dall’ultimo uso',
              ],
            ],
          },
        ],
      },
      {
        heading: '7. Cookie di terze parti',
        body: 'Per i cookie dei fornitori terzi (Google, Meta, TikTok, Klaviyo), questi sono responsabili dei dati raccolti e puoi consultare le loro informative sui rispettivi siti. Alcuni fornitori possono trasferire dati fuori dallo Spazio economico europeo: vedi l’informativa sulla privacy, punto 7.',
      },
      {
        heading: '8. Base normativa',
        body: 'Art. 122 del Codice in materia di protezione dei dati personali, GDPR e linee guida del Garante per la protezione dei dati personali del 10 giugno 2021.',
      },
      {
        heading: '9. Contatti e reclami',
        body: `Per domande scrivi a ${SUPPORT_EMAIL} o alla PEC ${PEC_EMAIL}. Puoi rivolgerti al Garante per la protezione dei dati personali (www.garanteprivacy.it).`,
      },
    ],
  },
  {
    slug: 'contatti',
    title: 'Contatti e dati societari',
    lastUpdated: '11 dicembre 2026',
    sections: [
      {
        heading: 'Come puoi scriverci',
        body: `• Assistenza clienti, resi e reclami: ${SUPPORT_EMAIL}\n• Privacy e richieste sui tuoi dati: ${SUPPORT_EMAIL}\n• PEC per le comunicazioni formali: ${PEC_EMAIL}\n\nRispondiamo entro 2 giorni lavorativi.`,
      },
      {
        heading: 'Dati dell’impresa',
        body: '• Denominazione: ANYMA BEAUTY S.R.L.\n• Sede legale: Via Buonarroti 1/O, 24050 Palosco (BG)\n• Registro Imprese: Bergamo, n. 04961940162\n• REA: BG-502326\n• Partita IVA: 04961940162\n\nNella sede legale non c’è un punto vendita né un punto di ritiro: per qualsiasi richiesta scrivici ai contatti qui sopra.',
      },
    ],
  },
];

export function getLegalPolicy(slug: string): LegalPolicy | undefined {
  return LEGAL_POLICIES.find((policy) => policy.slug === slug);
}

/** Slugs published before 11/12/2026 that no longer exist, and where they go. */
export const LEGAL_REDIRECTS: Record<string, string> = {
  'condizioni-di-uso': 'condizioni-di-vendita',
  'policy-di-reso': 'resi-e-rimborsi',
  'informativa-trattamento-dati': 'privacy-policy',
  accessibilita: 'contatti',
};
