# Studi statistici e strutturali

Conta sempre con lo script, mai a occhio. Legge il file con le regole di ScripToti e impagina sulla stessa griglia (A4, 59 righe):

```
python3 scripts/analisi.py copione.fountain                 rapporto in italiano
python3 scripts/analisi.py script.fountain --lang en        report in English
python3 scripts/analisi.py nuova.fountain --confronta vecchia.fountain
python3 scripts/analisi.py copione.fountain --json          tutti i dati, scena per scena
python3 scripts/analisi.py copione.fountain --righe-azione 5 --righe-battuta 8
```

Il percorso è relativo alla cartella della skill. Se nell'ambiente non c'è Python, dichiara che i numeri sono stime, oppure non darne.

Per un PDF o un file di Final Draft serve prima un `.fountain`. Un testo estratto da PDF perde spesso i tipi di riga: controlla l'elenco delle scene prima di fidarti dei conteggi.

## Che cosa misura

Pagine, scene e ottavi; interni ed esterni, giorno e notte; azione e dialogo per scena e per quarto; battute, parole, quota, domande ed esclamazioni di ogni personaggio; chi parla nelle stesse scene; luoghi; scena che cade al 10, 25, 50, 75 e 90 per cento; blocchi e battute lunghe; parentetiche; parole ripetute; nomi e luoghi scritti in modo quasi uguale.

## Che cosa non misura

- Chi è in scena e non parla. Per la presenza vera leggi l'azione.
- La durata. Una pagina al minuto è una media: vedi la voce del manuale.
- La qualità. Un personaggio con molte battute non è per questo il protagonista.
- Le pagine esatte se il documento ha margini, interlinea o blocchi di pagina personalizzati: quei dati restano in ScripToti e non nel file.

## Dal numero alla lettura

1. Parti dalla domanda dell'autore. Senza domanda, scegli i tre dati più anomali **rispetto al resto dello stesso copione**: è il confronto più affidabile.
2. Per ogni dato apri le scene interessate e leggile. Riporta numero, prova sulla pagina e lettura, distinguendo le tre cose.
3. Confronti con «i film» solo con una fonte nominata e controllata. Nessuna media a memoria.

Domande utili:

- **Struttura**: che cosa cambia nelle scene al 25, 50 e 75 per cento? Se niente, dov'è la svolta?
- **Ritmo**: quale quarto ha scene più lunghe? È una scelta o un ristagno?
- **Personaggi**: chi sparisce per molte pagine? Chi entra tardi e pesa molto? Quali due personaggi centrali non si parlano mai?
- **Voci**: due personaggi hanno la stessa lunghezza di battuta e la stessa quota di domande? Copri i nomi e prova a distinguerli.
- **Economia**: quali scene ripetono luogo, persone ed esito?
- **Produzione**: quante notti, quanti esterni, quanti luoghi usati una volta sola?

Per lo studio di una struttura elenca le scene con una riga ciascuna: chi vuole che cosa, che cosa cambia, perché porta alla successiva. Le scene senza un «perché» sono il primo posto dove guardare. Per molte scene usa una tabella; per una curva di ritmo, un grafico con gli ottavi per scena.
