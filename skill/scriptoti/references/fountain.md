# Formato Fountain

Le regole complete sono nel manuale. Qui c'è come lavorare e che cosa cambia fuori da ScripToti.

## Regola

In una richiesta di formato non cambia nessuna parola: solo segni, spazi, maiuscole e a capo. Elenca prima gli interventi (riga, problema, correzione); applicali subito se è stata chiesta la correzione.

## Controllo, in ordine

1. Riga vuota prima di ogni personaggio, nessuna tra nome e battuta.
2. Ogni intestazione ha luogo e momento, scritti sempre allo stesso modo.
3. Intestazioni diverse da INT., EST., EXT., I/E con il punto davanti: `.FLASHBACK`.
4. Transizioni con `>`: `> STACCO SU:`. Da sole, senza `>`, sono riconosciute solo quelle in maiuscolo che finiscono in `TO:`. ScripToti aggiunge il segno mentre si scrive; in un file fatto a mano va messo.
5. Azione tutta maiuscola con `!`, altrimenti diventa un personaggio se la riga dopo non è vuota.
6. Parentetiche su una riga propria, sotto il nome. Accanto al nome solo le estensioni: (V.O.), (O.S.), (F.C.), una sola convenzione per copione.
7. `^` solo sul secondo personaggio del dialogo doppio.
8. Nomi scritti sempre uguali: `NORA` e `NORA ROSSI` sono due personaggi.
9. Asterischi, trattini bassi, cancelletti e tilde che accendono per errore una formattazione: barra rovesciata davanti.
10. Frontespizio all'inizio del file, con le chiavi in inglese (`Title:`, `Credit:`, `Author:`, `Draft date:`, `Contact:`) e i valori nella lingua del copione. Non inventare autori, date o crediti.

Lo script di analisi segnala nomi e luoghi quasi uguali, scene senza momento, blocchi lunghi.

## Differenze tra programmi

- ScripToti riconosce anche `EST.`, `INT./EST.`, `MONTAGE` e `MONTAGGIO` in maiuscolo come intestazioni. Altri programmi possono non riconoscerle: per un file che deve viaggiare, un punto davanti le rende sicure ovunque.
- Commenti, evidenziature, margini e pagine bloccate di ScripToti non sono Fountain: altri programmi non li mostrano. Non cancellare i blocchi che non riconosci.
- Note `[[ ]]`, parti tolte `/* */`, sezioni `#` e sinossi `=` non si stampano.

## Esportare e consegnare

- Da ScripToti: File → Esporta PDF (A4). Per gli Stati Uniti si usa di solito il formato Letter: le pagine cambiano, segnalalo.
- Per Final Draft (`.fdx`) serve un altro programma, per esempio Highland, Better Fountain o `screenplain --format fdx copione.fountain copione.fdx`. Dopo l'importazione rivedi i tipi di riga.
- Non dire che un'esportazione è riuscita senza avere aperto il file.
- Concorsi: formato, pagine, anonimato e nome del file li decide il regolamento. Il copione da proporre va senza numeri di scena.

L'elenco dei controlli parte anche dalle skill `fountain-syntax` e `format-export` di bybren-llc/story-systems-template (licenza MIT), riscritte per ScripToti.
