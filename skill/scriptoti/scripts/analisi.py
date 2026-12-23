#!/usr/bin/env python3
"""Statistiche e struttura di una sceneggiatura Fountain / screenplay statistics.

  python3 analisi.py copione.fountain                 rapporto in Markdown
  python3 analisi.py script.fountain --lang en        report in English
  python3 analisi.py nuova.fountain --confronta vecchia.fountain
  python3 analisi.py copione.fountain --json          tutti i dati

Legge il testo con le stesse regole di ScripToti e impagina sulla stessa
griglia: A4, 60 colonne, 59 righe. Solo libreria standard, nessuna rete.
"""
import argparse, difflib, json, re, sys
from collections import Counter, defaultdict

COLUMNS, LINES = 60, 59
SCENE = re.compile(r'(?:INT\.?\s*/\s*E[XS]T|E[XS]T\.?\s*/\s*INT|I/E|INT|EXT|EST)(?=[. ])', re.I)
TITLE = re.compile(r'(?:Title|Credit|Authors?|Source|Notes|Draft|Draft date|Contact|Right|Copyright):', re.I)
HIDDEN = re.compile(r'/\*[\s\S]*?(?:\*/|$)|\[\[(?:(?!\n\n)[\s\S])*?\]\]')
WORD = re.compile(r"[^\W_]+(?:['’][^\W\d_]+)*")
MARKS = ('***', '**', '*', '_')


def plain(text):
    """Il testo senza i segni di enfasi, come lo mostra la pagina."""
    if not re.search(r'[*_\\]', text):
        return text
    out, i = [], 0
    while i < len(text):
        if text[i] == '\\' and text[i + 1:i + 2] and text[i + 1] in '*_\\~':
            out.append(text[i + 1]); i += 2; continue
        for mark in MARKS:
            n = len(mark)
            if not text.startswith(mark, i) or not text[i + n:i + n + 1] or text[i + n].isspace():
                continue
            close = text.find(mark, i + n)
            while close != -1 and (text[close - 1] == '\\' or text[close - 1].isspace()):
                close = text.find(mark, close + n)
            if close == -1 or '\n\n' in text[i:close]:
                continue
            out.append(plain(text[i + n:close])); i = close + n; break
        else:
            out.append(text[i]); i += 1
    return ''.join(out)


def is_scene(line):
    p = plain(line)
    if p.startswith('.') and p[1:2].isalnum() or SCENE.match(p):
        return True
    if re.match(r'\.[ \t]+', line) and SCENE.match(re.sub(r'^\.[ \t]+', '', p)):
        return True
    p = p.strip()
    return bool(re.match(r'(?:MONTAGE|MONTAGGIO)(?=$|[\s.:,–—-])', p)) and p == p.upper()


def parse(source):
    """Lista di elementi: scene, action, speech, dual, transition, centered, lyric, blank, pagebreak."""
    source = source.lstrip('\ufeff').replace('\r\n', '\n').replace('\r', '\n')
    text, holes, last = '', [], 0
    for m in HIDDEN.finditer(source):
        text += source[last:m.start()]; holes.append(len(text)); last = m.end()
    text += source[last:]
    rows, hidden, offset, h = text.split('\n'), [], 0, 0
    for raw in rows:
        offset += len(raw) + 1
        cut = h < len(holes) and holes[h] < offset
        hidden.append(cut and not raw.strip())
        while h < len(holes) and holes[h] < offset:
            h += 1
    i, title, out, sections = 0, False, [], []
    if TITLE.match(rows[0]):
        title = True
        while i < len(rows) and rows[i].strip():
            i += 1
    while i < len(rows):
        raw, line = rows[i], rows[i].strip()
        if not line:
            start, lead = i, not out
            while i < len(rows) and not rows[i].strip():
                i += 1
            j = start
            while j < i:
                if hidden[j]:
                    j += 1; continue
                k = j + 1
                while k < i and not hidden[k]:
                    k += 1
                first = lead and j == start and i < len(rows)
                count = k - j - (0 if first and not title else 1)
                if count > 0:
                    out.append({'type': 'blank', 'count': count})
                j = k
            continue
        if re.fullmatch(r'={3,}', line):
            out.append({'type': 'pagebreak'}); i += 1; continue
        if re.match(r'#|=(?!=)', line):
            if line.startswith('#'):
                sections.append((sum(e['type'] == 'scene' for e in out), len(line) - len(line.lstrip('#')), line.lstrip('#').strip()))
            i += 1; continue
        if is_scene(line):
            number = re.search(r'\s*#([\w.-]+)#\s*$', line)
            body = line[:number.start()] if number else line
            body = plain(body)
            if body.startswith('.'):
                body = body[1:].strip()
            out.append({'type': 'scene', 'text': body, 'number': number.group(1) if number else None, 'row': i + 1}); i += 1; continue
        if len(line) > 1 and line.startswith('>') and line.endswith('<'):
            out.append({'type': 'centered', 'text': line[1:-1].strip()}); i += 1; continue
        after = rows[i + 1] if i + 1 < len(rows) else ''
        if line.startswith('>') or line.endswith('TO:') and line == line.upper() and not raw.endswith(' ') and not after.strip():
            out.append({'type': 'transition', 'text': line.lstrip('>').strip()}); i += 1; continue
        if line.startswith('~'):
            out.append({'type': 'lyric', 'text': line[1:].strip()}); i += 1; continue
        forced = line.startswith('@')
        base = re.sub(r'\([^)]*\)', '', plain(re.sub(r'\s*\^\s*$', '', line.lstrip('@') if forced else line))).strip()
        if forced or not line.startswith('!') and after and sum(c.isalpha() for c in base) >= 2 and base == base.upper():
            dual = line.endswith('^')
            cue = re.sub(r'\s*\^\s*$', '', line[1:] if forced else line).strip()
            speech = {'type': 'speech', 'cue': plain(cue), 'parts': [], 'row': i + 1}
            i += 1
            while i < len(rows) and rows[i] != '':
                t = rows[i].strip()
                if t.startswith('>') and not t.endswith('<'):
                    break
                kind = 'parenthetical' if re.fullmatch(r'\(.*\)', t) else 'lyric' if t.startswith('~') else 'dialogue'
                body = t[1:].strip() if kind == 'lyric' else t
                if speech['parts'] and speech['parts'][-1][0] == kind != 'parenthetical':
                    speech['parts'][-1][1] += '\n' + body
                else:
                    speech['parts'].append([kind, body])
                i += 1
            if dual and out and out[-1]['type'] == 'speech':
                out.append({'type': 'dual', 'left': out.pop(), 'right': speech})
            else:
                out.append(speech)
            continue
        first = i; i += 1
        while i < len(rows) and rows[i].strip() and not is_scene(rows[i].strip()) and rows[i].strip()[0] not in '!@>~#=':
            i += 1
        body = '\n'.join(rows[first:i])
        if line.startswith('!'):
            body = body.replace('!', '', 1)
        out.append({'type': 'action', 'text': body, 'row': first + 1})
    return out, sections


def wrap(text, columns):
    """Quante righe occupa un testo, con gli a capo di ScripToti."""
    text, n = plain(text), 0
    for hard in text.split('\n'):
        start = 0
        while True:
            stop = min(start + columns, len(hard))
            if stop < len(hard):
                space = stop
                while space > start and hard[space] not in ' \t':
                    space -= 1
                if space > start:
                    stop = space + 1
            n += 1; start = stop
            if start >= len(hard):
                break
    return n


def speech_rows(e, dual=False):
    side = int((COLUMNS * 7.2 - 24) / 14.4)
    cue = wrap(e['cue'], max(4, min(22, side - 6)) if dual else min(40, COLUMNS - 20))
    rows = []
    for kind, text in e['parts'] or [['dialogue', '']]:
        width = (min(25, side - 3) if kind == 'parenthetical' else min(28, side)) if dual else 25 if kind == 'parenthetical' else 35
        n = wrap(text, width)
        rows += [(kind, k == 0) for k in range(n)]
    return cue, rows


def piece(cue, rows, capacity):
    """Quante righe della battuta entrano, e quanto è alta: come in ScripToti."""
    if cue + len(rows) <= capacity:
        return len(rows), cue + len(rows)
    take = len(rows) - 1
    while take > 0 and cue + take + 1 > capacity:
        take -= 1
    while take > 0:
        kind, _ = rows[take - 1]
        spoken = sum(k != 'parenthetical' for k, _ in rows[:take]); left = sum(k != 'parenthetical' for k, _ in rows[take:])
        if kind != 'parenthetical' and not (rows[take][0] == 'parenthetical' and not rows[take][1]) and spoken >= 2 and left >= 2:
            return take, cue + take + 1
        take -= 1
    return None


def paginate(elements):
    """Segna la posizione (in pagine) di ogni elemento; restituisce le pagine totali."""
    page, used, empty = 0, 0, True

    def flush():
        nonlocal page, used, empty
        if not empty:
            page += 1
        used, empty = 0, True

    def fits(index, at):
        for e in elements[index + 1:]:
            if e['type'] == 'pagebreak':
                return at <= LINES
            if e['type'] == 'blank':
                at += e['count']; continue
            room = LINES - at
            if e['type'] == 'speech':
                cue, rows = speech_rows(e)
                return room >= 3 + cue and piece(cue, rows, room - 1) is not None
            if e['type'] == 'dual':
                return room >= 3 and all(piece(*speech_rows(s, True), room - 1) for s in (e['left'], e['right']))
            if room < 3:
                return False
            if e['type'] != 'scene':
                return True
            at += 2 + wrap(e['text'], COLUMNS)
        return at <= LINES

    for index, e in enumerate(elements):
        kind = e['type']
        if kind == 'pagebreak':
            flush(); continue
        if kind == 'blank':
            left = e['count']
            while left:
                if used + 1 > LINES and not empty:
                    flush()
                take = min(left, LINES - used); used += take; left -= take; empty = False
                if left:
                    flush()
            continue
        if kind in ('speech', 'dual'):
            sides = [[*speech_rows(s, kind == 'dual')] for s in ([e] if kind == 'speech' else [e['left'], e['right']])]
            while sides:
                gap = 0 if empty else 1
                got = [piece(c, r, LINES - used - gap) for c, r in sides]
                if None in got:
                    if not empty:
                        flush(); continue
                    got = [g or (len(r), c + len(r)) for g, (c, r) in zip(got, sides)]
                e.setdefault('at', page + (used + gap) / LINES)
                used += gap + max(g[1] for g in got); empty = False
                sides = [[c, r[g[0]:]] for g, (c, r) in zip(got, sides) if g[0] < len(r)]
                if sides:
                    flush()
            continue
        lines = total = wrap(e['text'], COLUMNS)
        if kind == 'scene' and not empty and not fits(index, used + 2 + total):
            flush()
        while lines:
            gap = 0 if empty else 2 if kind == 'scene' and lines == total else 1
            capacity = LINES - used - gap
            if capacity < min(2, lines) and not empty:
                flush(); continue
            take = max(1, min(capacity, lines))
            if lines - take == 1 and take > 2:
                take -= 1
            e.setdefault('at', page + (used + gap) / LINES)
            used += gap + take; empty = False; lines -= take
            if lines:
                flush()
    end = page + used / LINES
    flush()
    return page, end


DAY = {'giorno', 'mattina', 'mattino', 'pomeriggio', 'mezzogiorno', 'day', 'morning', 'afternoon', 'noon', 'midday'}
NIGHT = {'notte', 'sera', 'mezzanotte', 'night', 'evening', 'midnight'}
EDGE = {'alba', 'tramonto', 'crepuscolo', 'dawn', 'dusk', 'sunset', 'sunrise', 'twilight'}
SAME = {'continuo', 'continua', 'stesso', 'poco', 'più', 'dopo', 'continuous', 'later', 'same', 'moments', 'seguito'}
STOP = set('''che chi cui con per del della dei delle degli dello alla allo agli alle dal dalla dallo dai dalle nel nella nello nei nelle sul sulla sullo sui sulle
una uno gli non più come dove quando mentre anche solo ancora poi già tra fra sono era erano essere stato stata hanno aveva avere fare fatto suo sua suoi sue mio mia tuo tua loro lui lei noi voi
questo questa questi queste quello quella quelli quelle tutto tutta tutti tutte altro altra altri altre ogni qui qua lì là verso senza sotto sopra dentro fuori davanti dietro
the and for with from into onto over under his her its their our your you she him they them that this these those then than there here not but are was were has have had been being will would can could
all one out off down back what who when where while just again still about around behind through before after toward towards ora poco molto così perché cosa però quindi dopo prima
dell all nell sull dall un’ non c'è c’è'''.split())
CAMERA = re.compile(r'\b(?:si vede|vediamo|si sente|sentiamo|la camera|la macchina da presa|carrellata|panoramica|primo piano|we see|we hear|the camera|close[- ]up|pan to|dolly|tracking shot|zoom)\b', re.I)
WEAK = re.compile(r"\b(?:inizia(?:no)? a|comincia(?:no)? a|sta(?:nno)? \w+(?:ando|endo)|begins? to|starts? to|(?:is|are) \w+ing)\b", re.I)
ADVERB = re.compile(r'\b\w{3,}mente\b|\b\w{3,}ly\b', re.I)
NOT_ADVERB = {'family', 'only', 'early', 'reply', 'july', 'italy', 'belly', 'bully', 'ugly', 'holy', 'silly', 'lily', 'supply', 'jelly', 'fly', 'rely', 'apply', 'friendly', 'lonely', 'elderly', 'emily', 'sally', 'polly', 'billy'}


def person(cue):
    return re.sub(r'\s+', ' ', re.sub(r'\([^)]*\)', '', cue)).strip().upper()


def heading(text):
    m = SCENE.match(text)
    side = ''
    if m:
        head = m.group(0).upper().replace('EXT', 'EST')
        side = 'INT/EST' if 'I/E' in head or 'INT' in head and 'EST' in head else 'INT' if head.startswith('INT') else 'EST'
    rest = (text[m.end():] if m else text).lstrip('. ').strip()
    bits = re.split(r'\s+[-–—]\s+', rest)
    when, words = '', set(WORD.findall(bits[-1].lower())) if len(bits) > 1 else set()
    for name, group in (('alba/tramonto', EDGE), ('notte', NIGHT), ('giorno', DAY), ('continuo', SAME)):
        if words & group:
            when = name; break
    return side, (' - '.join(bits[:-1]) if when else rest).upper(), when


def study(source):
    elements, sections = parse(source)
    pages, end = paginate(elements)
    scenes, people, pairs, actions, speeches = [], {}, Counter(), [], []
    vocabulary, spoken, parentheses = Counter(), defaultdict(Counter), Counter()

    def new_scene(e, number):
        side, place, when = heading(e['text'])
        scenes.append({'n': e['number'] or str(number), 'titolo': e['text'].upper(), 'lato': side, 'luogo': place, 'momento': when, 'inizio': e['at'], 'azione': 0, 'dialogo': 0, 'battute': 0, 'chi': []})

    def say(e, at):
        name = person(e['cue'])
        words = [w for kind, t in e['parts'] if kind != 'parenthetical' for w in WORD.findall(plain(t))]
        text = ' '.join(plain(t) for kind, t in e['parts'] if kind != 'parenthetical')
        index = len(scenes) - 1
        p = people.setdefault(name, {'battute': 0, 'parole': 0, 'scene': [], 'prima': at, 'domande': 0, 'esclamazioni': 0, 'sospensioni': 0, 'parentetiche': 0, 'fuori': 0})
        p['battute'] += 1; p['parole'] += len(words); p['ultima'] = at
        p['domande'] += '?' in text; p['esclamazioni'] += '!' in text; p['sospensioni'] += '…' in text or '...' in text
        p['fuori'] += bool(re.search(r'\((?:[^)]*\b)?(?:V\.? ?O|O\.? ?[SC]|F\.? ?C|V\.? ?F\.? ?C)\b', e['cue'], re.I))
        for kind, t in e['parts']:
            if kind == 'parenthetical':
                p['parentetiche'] += 1; parentheses[t.lower()] += 1
        if index >= 0:
            if index not in p['scene']:
                p['scene'].append(index); scenes[index]['chi'].append(name)
            scenes[index]['battute'] += 1; scenes[index]['dialogo'] += len(words)
        lines = len([1 for k, _ in speech_rows(e)[1] if k != 'parenthetical'])
        speeches.append({'chi': name, 'righe': lines, 'parole': len(words), 'scena': scenes[index]['n'] if scenes else '-', 'inizio': text[:60]})
        spoken[name].update(w.lower() for w in words)

    count = 0
    for e in elements:
        if e['type'] == 'scene':
            count += 1; new_scene(e, count)
        elif e['type'] == 'speech':
            say(e, e['at'])
        elif e['type'] == 'dual':
            say(e['left'], e['at']); say(e['right'], e['at'])
        elif e['type'] == 'action':
            text = plain(e['text']); words = WORD.findall(text)
            if scenes:
                scenes[-1]['azione'] += len(words)
            actions.append({'righe': wrap(e['text'], COLUMNS), 'parole': len(words), 'scena': scenes[-1]['n'] if scenes else '-', 'testo': text})
            vocabulary.update(w.lower() for w in words)
    for i, s in enumerate(scenes):
        stop = scenes[i + 1]['inizio'] if i + 1 < len(scenes) else end
        s['lunghezza'] = max(stop - s['inizio'], 0.01)
        for a in range(len(s['chi'])):
            for b in range(a + 1, len(s['chi'])):
                pairs[tuple(sorted((s['chi'][a], s['chi'][b])))] += 1
    return {'pagine': pages, 'fine': end, 'scene': scenes, 'personaggi': people, 'coppie': pairs, 'azioni': actions, 'battute': speeches,
            'vocabolario': vocabulary, 'parlato': spoken, 'parentetiche': parentheses, 'sezioni': sections,
            'transizioni': sum(e['type'] == 'transition' for e in elements)}


TEXT = {
    'it': dict(h='Studio di', over='Quadro generale', pages='Pagine (A4, griglia di ScripToti)', scenes='Scene', average='Lunghezza media di una scena', median='mediana', action='Parole di azione', talk='Parole di dialogo', ratio='Dialogo sul totale delle parole', people='Personaggi che parlano', places='Luoghi diversi', trans='Transizioni scritte', eighths='ottavi', page='pag.',
               split='Interni ed esterni, giorno e notte', share='quota', none='non indicato', where='Dove cadono i punti della storia', wherenote='Posizioni sulle pagine, non giudizi: dicono quale scena sta in quel punto.', sections='Sezioni segnate nel file',
               rhythm='Ritmo per quarti', rhead='Quarto|Scene|Pagine per scena|Dialogo|Notte', longest='Scene più lunghe', cast='Personaggi', chead='Personaggio|Battute|Parole|Quota|Parole per battuta|Scene|Prima e ultima pagina|Domande|Esclamazioni|Fuori campo', together='Chi parla nelle stesse scene', never='Tra i cinque che parlano di più, non parlano mai nella stessa scena', placesh='Luoghi più usati', phead='Luogo|Scene|Pagine',
               control='Da controllare', long_a='Blocchi di azione oltre {n} righe', long_s='Battute oltre {n} righe', paren='Battute con parentetica', paren_most='le più usate', camera='Formule da regia o da spettatore («si vede», «la camera»)', weak='Verbi rallentati («inizia a», «sta correndo»)', adverb='Avverbi in -mente nell’azione', repeat='Parole più ripetute nell’azione', notime='Scene senza momento del giorno', mute='Scene senza dialogo', once='Personaggi con una sola battuta', similar='Nomi di personaggi facili da confondere', same='Luoghi scritti in modo quasi uguale', nothing='nessuno', scene='scena', table='Tutte le scene', thead='N.|Intestazione|Pagina|Ottavi|Azione|Dialogo|Chi parla',
               note='I numeri descrivono il testo: soglie e percentuali sono indizi da leggere sulla pagina, non errori.', compare='Confronto', before='Prima', after='Dopo', delta='Differenza', lost='Scene che non ci sono più', new='Scene nuove', lostp='Personaggi che non parlano più', newp='Personaggi nuovi', empty='Nel testo non ci sono scene: controlla le intestazioni (INT., EST.).'),
    'en': dict(h='Study of', over='Overview', pages='Pages (A4, ScripToti’s grid)', scenes='Scenes', average='Average length of a scene', median='median', action='Words of action', talk='Words of dialogue', ratio='Dialogue out of all words', people='Speaking characters', places='Different places', trans='Written transitions', eighths='eighths', page='p.',
               split='Interiors and exteriors, day and night', share='share', none='not given', where='Where the points of the story fall', wherenote='Positions on the pages, not judgements: they tell which scene stands at that point.', sections='Sections marked in the file',
               rhythm='Rhythm by quarter', rhead='Quarter|Scenes|Pages per scene|Dialogue|Night', longest='Longest scenes', cast='Characters', chead='Character|Speeches|Words|Share|Words per speech|Scenes|First and last page|Questions|Exclamations|Off screen', together='Who speaks in the same scenes', never='Among the five who speak most, never speaking in the same scene', placesh='Most used places', phead='Place|Scenes|Pages',
               control='To check', long_a='Action blocks over {n} lines', long_s='Speeches over {n} lines', paren='Speeches with a parenthetical', paren_most='most used', camera='Directing or viewer’s phrases (“we see”, “the camera”)', weak='Slowed-down verbs (“begins to”, “is running”)', adverb='-ly adverbs in the action', repeat='Most repeated words in the action', notime='Scenes with no time of day', mute='Scenes with no dialogue', once='Characters with a single speech', similar='Character names easy to confuse', same='Places written almost alike', nothing='none', scene='scene', table='Every scene', thead='No.|Heading|Page|Eighths|Action|Dialogue|Who speaks',
               note='The numbers describe the text: thresholds and percentages are hints to check on the page, not mistakes.', compare='Comparison', before='Before', after='After', delta='Change', lost='Scenes no longer there', new='New scenes', lostp='Characters who no longer speak', newp='New characters', empty='There are no scenes in the text: check the headings (INT., EXT.).')
}
KINDS = {'en': {'EST': 'EXT', 'INT/EST': 'INT/EXT', 'giorno': 'day', 'notte': 'night', 'alba/tramonto': 'dawn/dusk', 'continuo': 'continuous'}}


def eighths(length):
    return max(1, round(length * 8))


def percent(part, whole):
    return f'{100 * part / whole:.0f}%' if whole else '-'


def table(head, rows):
    head = head.split('|')
    return ['| ' + ' | '.join(head) + ' |', '|' + ' --- |' * len(head)] + ['| ' + ' | '.join(str(c).replace('|', '/') for c in r) + ' |' for r in rows] + ['']


def alike(names):
    out = []
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            digits = re.sub(r'\D', '', a) != re.sub(r'\D', '', b)
            if not digits and (difflib.SequenceMatcher(None, a, b).ratio() >= 0.8 or a[:2] == b[:2] and abs(len(a) - len(b)) <= 1 and len(a) <= 6):
                out.append(f'{a} / {b}')
    return out


def report(d, name, lang, max_action, max_speech):
    T = TEXT[lang]; kind = lambda k: KINDS.get(lang, {}).get(k, k) or T['none']
    num = (lambda x: f'{x:.1f}'.replace('.', ',')) if lang == 'it' else (lambda x: f'{x:.1f}')
    scenes, people = d['scene'], d['personaggi']
    out = [f"# {T['h']} {name}", '']
    if not scenes:
        return '\n'.join(out + [T['empty'], ''])
    action, talk = sum(a['parole'] for a in d['azioni']), sum(p['parole'] for p in people.values())
    lengths = sorted(s['lunghezza'] for s in scenes); mid = lengths[len(lengths) // 2] if len(lengths) % 2 else sum(lengths[len(lengths) // 2 - 1:len(lengths) // 2 + 1]) / 2
    places = defaultdict(list)
    for s in scenes:
        places[s['luogo']].append(s)
    out += [f"## {T['over']}", '', f"- {T['pages']}: {d['pagine']}", f"- {T['scenes']}: {len(scenes)}", f"- {T['average']}: {num(sum(lengths) / len(lengths))} ({T['median']} {num(mid)}) {T['page']}",
            f"- {T['action']}: {action}", f"- {T['talk']}: {talk}", f"- {T['ratio']}: {percent(talk, action + talk)}", f"- {T['people']}: {len(people)}", f"- {T['places']}: {len(places)}", f"- {T['trans']}: {d['transizioni']}", '']
    out += [f"## {T['split']}", '']
    for key in ('lato', 'momento'):
        group = Counter(s[key] for s in scenes)
        out.append('- ' + ' · '.join(f"{kind(k)} {n} ({percent(n, len(scenes))})" for k, n in group.most_common()))
    out += ['', f"## {T['where']}", '', T['wherenote'], '']
    for at in (10, 25, 50, 75, 90):
        point = d['fine'] * at / 100
        s = [s for s in scenes if s['inizio'] <= point] or scenes[:1]
        out.append(f"- {at}% ({T['page']} {int(point) + 1}): {s[-1]['n']}. {s[-1]['titolo']}")
    if d['sezioni']:
        out += ['', f"{T['sections']}:", ''] + [f"- {'#' * level} {title} ({T['page']} {int(scenes[at]['inizio']) + 1 if at < len(scenes) else d['pagine']})" for at, level, title in d['sezioni']]
    rows = []
    for q in range(4):
        part = [s for s in scenes if d['fine'] * q / 4 <= s['inizio'] < d['fine'] * (q + 1) / 4]
        a, t = sum(s['azione'] for s in part), sum(s['dialogo'] for s in part)
        rows.append([q + 1, len(part), num(sum(s['lunghezza'] for s in part) / len(part)) if part else '-', percent(t, a + t), percent(sum(s['momento'] == 'notte' for s in part), len(part))])
    out += ['', f"## {T['rhythm']}", ''] + table(T['rhead'], rows)
    out += [f"{T['longest']}: " + ' · '.join(f"{s['n']}. {s['titolo']} ({eighths(s['lunghezza'])}/8)" for s in sorted(scenes, key=lambda s: -s['lunghezza'])[:5]), '']
    ranked = sorted(people.items(), key=lambda p: -p[1]['parole'])
    out += [f"## {T['cast']}", ''] + table(T['chead'], [[n, p['battute'], p['parole'], percent(p['parole'], talk), num(p['parole'] / p['battute']), len(p['scene']), f"{int(p['prima']) + 1}-{int(p['ultima']) + 1}", percent(p['domande'], p['battute']), percent(p['esclamazioni'], p['battute']), p['fuori']] for n, p in ranked[:20]])
    if d['coppie']:
        out += [f"{T['together']}: " + ' · '.join(f'{a} + {b} ({n})' for (a, b), n in d['coppie'].most_common(8)), '']
    main = [n for n, _ in ranked[:5]]
    apart = [f'{a} / {b}' for i, a in enumerate(main) for b in main[i + 1:] if not d['coppie'].get(tuple(sorted((a, b))))]
    if apart:
        out += [f"{T['never']}: " + ' · '.join(apart), '']
    out += [f"## {T['placesh']}", ''] + table(T['phead'], [[p, len(l), num(sum(s['lunghezza'] for s in l))] for p, l in sorted(places.items(), key=lambda x: -sum(s['lunghezza'] for s in x[1]))[:12]])
    show = lambda label, items, n=None: out.append(f"- {label}: {n if n is not None else len(items)}" + (' (' + ', '.join(map(str, items[:12])) + (', …' if len(items) > 12 else '') + ')' if items else ''))
    texts = [(a['scena'], a['testo']) for a in d['azioni']]
    find = lambda pattern: [f"{T['scene']} {n}: {m.group(0)}" for n, t in texts for m in pattern.finditer(t)]
    out += [f"## {T['control']}", '', T['note'], '']
    show(T['long_a'].format(n=max_action), [f"{T['scene']} {a['scena']}: {a['righe']}" for a in d['azioni'] if a['righe'] > max_action])
    show(T['long_s'].format(n=max_speech), [f"{s['chi']}, {T['scene']} {s['scena']}: {s['righe']}" for s in d['battute'] if s['righe'] > max_speech])
    count = sum(p['battute'] for p in people.values()); used = sum(d['parentetiche'].values())
    show(T['paren'], [f'{t} {n}' for t, n in d['parentetiche'].most_common(6)], f'{used} / {count}')
    show(T['camera'], find(CAMERA)); show(T['weak'], find(WEAK))
    show(T['adverb'], [x for x in find(ADVERB) if x.split(': ')[1].lower() not in NOT_ADVERB])
    names = {w.lower() for n in people for w in WORD.findall(n)}
    show(T['repeat'], [f'{w} {n}' for w, n in d['vocabolario'].most_common(400) if len(w) > 3 and n > 2 and w not in STOP and w not in names and not w.isdigit()][:12], '')
    show(T['notime'], [s['n'] for s in scenes if s['lato'] and not s['momento']]); show(T['mute'], [s['n'] for s in scenes if not s['battute']])
    show(T['once'], [n for n, p in people.items() if p['battute'] == 1]); show(T['similar'], alike(sorted(people))); show(T['same'], alike(sorted(places)))
    out += ['', f"## {T['table']}", ''] + table(T['thead'], [[s['n'], s['titolo'], int(s['inizio']) + 1, eighths(s['lunghezza']), s['azione'], s['dialogo'], ', '.join(s['chi'])] for s in scenes])
    return '\n'.join(out)


def compare(old, new, lang):
    T = TEXT[lang]
    total = lambda d: {T['pages']: d['pagine'], T['scenes']: len(d['scene']), T['action']: sum(a['parole'] for a in d['azioni']), T['talk']: sum(p['parole'] for p in d['personaggi'].values()), T['people']: len(d['personaggi'])}
    a, b = total(old), total(new)
    out = [f"## {T['compare']}", ''] + table(f"|{T['before']}|{T['after']}|{T['delta']}", [[k, a[k], b[k], f'{b[k] - a[k]:+d}'] for k in a])
    heads = lambda d: Counter(s['titolo'] for s in d['scene'])
    for label, items in ((T['lost'], heads(old) - heads(new)), (T['new'], heads(new) - heads(old)), (T['lostp'], set(old['personaggi']) - set(new['personaggi'])), (T['newp'], set(new['personaggi']) - set(old['personaggi']))):
        out.append(f"- {label}: " + (', '.join(sorted(items)) or T['nothing']))
    return '\n'.join(out + [''])


def read(path):
    data = open(path, 'rb').read()
    try:
        return data.decode('utf-8-sig')
    except UnicodeDecodeError:
        return data.decode('cp1252', 'replace')


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('file'); p.add_argument('--lang', choices=('it', 'en'), default='it'); p.add_argument('--json', action='store_true')
    p.add_argument('--confronta', '--compare', dest='old', metavar='FILE'); p.add_argument('--righe-azione', type=int, default=4); p.add_argument('--righe-battuta', type=int, default=6)
    a = p.parse_args(); d = study(read(a.file))
    if a.json:
        d['coppie'] = [[*k, n] for k, n in d['coppie'].most_common()]
        d['vocabolario'] = d['vocabolario'].most_common(200); d['parlato'] = {k: v.most_common(60) for k, v in d['parlato'].items()}; d['parentetiche'] = d['parentetiche'].most_common()
        print(json.dumps(d, ensure_ascii=False, indent=1)); return
    text = report(d, re.split(r'[\\/]', a.file)[-1], a.lang, a.righe_azione, a.righe_battuta)
    print(text + ('\n' + compare(study(read(a.old)), d, a.lang) if a.old else ''))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
