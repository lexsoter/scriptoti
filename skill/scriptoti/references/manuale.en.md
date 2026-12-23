# ScripToti manual (0.50.0)

Generated from the manual in the program: do not edit by hand. Read “Mod” as Cmd on a Mac, Ctrl elsewhere.

## Getting started

### Dictation

Tap the microphone (on a phone the round button at the bottom, on a computer the one in the toolbar) and speak: the text goes in where the cursor is. You can also say commands such as “new line”, “character Marta”, “new scene interior kitchen night”.

Tap the **microphone**: on a phone the round button at the bottom right, on a computer the one next to Share in the toolbar. Speak normally: the text appears in grey while you talk and goes into the document at the cursor as soon as you pause. On a phone the keyboard stays closed, so you can see the text. When dictation starts, the view brings the caret above the panel, before the first phrase arrives.

The language is the one set in **Spellcheck** (Italian or English). Recognition is the browser’s: Apple on iPhone and Safari, Google in Chrome. It needs an internet connection and permission to use the microphone; Firefox has no dictation.

**Commands**

- “**new line**”: a new paragraph.
- “**new scene** interior kitchen night”: becomes `INT. KITCHEN - NIGHT`. “Exterior” (EXT.) and times of day work too: day, night, morning, evening, dawn…
- “**character** Marta”: the name becomes a character cue and what you say next is the line. If recognition mangles the name, ScripToti uses the matching character of the document.
- “**parenthetical** quietly”: a parenthetical in the speech. It ends at the first pause, or when you say “close parenthesis”.
- “**cut to**”, “dissolve to”, “fade out”: a transition.
- “**undo**” said on its own: takes back the last step. “**stop dictation**”: stops listening.

In Italian: «a capo», «nuova scena interno cucina notte», «personaggio Marta», «parentesi», «stacco», «annulla», «stop dettatura».

The panel has **Type ⇥** (like Tab), **New paragraph**, **Backspace**, **Delete** (forward) and **Undo**. Hold Backspace or Delete to keep deleting: on your phone the keyboard stays closed. **Keyboard** stops dictation and opens the keyboard; **Done** closes the panel. The final phrase can still arrive before the microphone stops. Switching documents closes dictation and discards late phrases.

### On your phone

On your phone, writing fills the screen. The top bar shows pages and words. The side menu holds commands and settings.

On your phone, text wraps to fit the screen, without page dividers. Fountain types and bold, italic and underline stay visible. Formatting symbols stay hidden. When you scroll to reread, the view stays where you leave it. It returns to the caret when you start typing or editing again.

The top bar shows the menu, file name, visible page, total pages and document word count. As you scroll, the page follows the first visible line below the bars. When you start typing again, it follows the caret. Labels match the printed pages, including 12A. You also have Go to, Undo, Redo and Preview. A shared document has a dot beside the name, with the same green, yellow and red states as on the computer. Tap it to open Sharing.

While you type, **SmartTab**, with the ⇥ symbol, sits right under the top bar. Tap to change type, or press and hold to choose from the list. At the end of a character cue or dialogue line, **( )** adds a parenthetical within the same speech. After a speech, SmartTab cycles through Action, Character, Transition, Scene heading and back to Action. Next are B, I, U and Aa for bold, italic, underline and uppercase/lowercase, then a comment button and the magnifying glass for find and replace. Scene and character suggestions replace the buttons after SmartTab while you can choose one. Tap a suggestion to accept it. The strip disappears when you close the keyboard.

Tap **☰**: the menu slides in **from the left**. It has Dark theme, Scene numbers and Revision highlights switches that show their actual state, followed by Text size and Lingua / Language. Below are New document, Open another document, Title page, Show only…, Find and replace, Comments, Highlighter, Eraser, Sharing, Syntax check, Ask ScripToti, and Manual. With Highlighter or Eraser, move your finger sideways over the text. Tap outside the panel or **swipe left** to close it. Text size, from 14 to 26 px, is remembered on this device and does not change the PDF.

**Go to** lists Scenes, Pages and Characters. Type `page 12A`, `scene 7` or a word, then press Enter. Start, Last edit and End take you to useful places in the document. Page labels still match the printed pages, even though the writing view has no dividers.

**Preview** shows the actual printed pages and does not let you edit text. Scroll between pages and pinch with two fingers to zoom. The magnifying glass searches without replacing. **Go to** lists pages and offers Start and End. The X, “Close preview”, returns to writing. The standard share icon, an arrow leaving a box, opens Export PDF (print or save) and Send file. Sending prepares a Fountain copy with the document information. It uses your device’s share sheet, or downloads the copy if sharing is unavailable.

**Title page** opens a full-screen form with title, credit, author, draft, date and contact fields. Save to apply the fields and return to the document. Writing, autosave, comments and sharing use the same commands as on the computer.

**Export PDF** lets you include or leave out the title page and scene numbers, and choose all pages or a range, using the actual labels, such as 12A. If there are revisions, you can choose marked pages only. These options also work on the computer and with Mod+P. Tablets keep the computer’s page view.

### What is ScripToti?

ScripToti is a screenplay editor: you write plain text, and it formats it as a screenplay using the rules of Fountain.

ScripToti is a screenplay editor that runs in your browser. You can also install it as an app. Write plain text: ScripToti recognizes scene headings, character cues, dialogue, and transitions, and formats them automatically on A4 pages, ready to export as a PDF.

The file you save is an ordinary `.fountain` file: text you can read in any program, with comments, revisions, and settings stored in a hidden block at the end.

You can also use it for synopses and treatments: text that is not a scene heading or dialogue is Action. You can justify, center, or indent it, and use 1.5 line spacing.

**Where to start**

- Open **Help → Fountain guide** to see how to write each type of text.
- Press Tab to change the type of the current paragraph.
- Turn on **Edit → Syntax check** to get suggestions as you write.
- Ask any question in **Help → Ask ScripToti**. On a computer or tablet, drag the title bar to move the window. Double-click the bar to return it to the bottom centre.

### New document, Open, and tabs

The + after the last tab, or File → New document, creates an empty document; File → Open… (Mod+O) opens a .fountain file. Each project has its own tab below the menus; × closes it.

**File → New document**, or the **+** right after the last tab, creates an empty document. **File → Open…** (Mod+O) opens a `.fountain` or `.txt` file from your computer.

Each open document has a tab below the menu bar. Click a tab to switch projects. Each tab keeps its own text, cursor position, undo history, search, and comments.

**File → Close project** (Alt+Shift+W) or the × on the tab closes the document. If you have unsaved changes, ScripToti asks you to choose Save, Don't Save, or Cancel.

**File → Open recent…** shows your last 20 documents. “Open file” reads the original file again; “Open copy” opens the copy stored in your browser.

Projects you leave open return when you reopen the app. Projects you close do not.

### Renaming a file

Click the file name at the top center, enter a new name, and press Enter (Esc cancels). You can also use File → Rename….

As in Google Docs, click the **file name at the top center**, enter a new name, and press **Enter**. **Esc** leaves the name unchanged. You can also use **File → Rename…**.

If the file is on your computer (or in a synced folder such as Google Drive), it is renamed **where it is**, as if you renamed it in the Finder: no copy is made, and the document keeps saving to the same file. Your browser may ask for permission to edit it: allow it. This needs Chrome or Edge; in other browsers, use **File → Save As…**.

A name already used by another open or recent document is refused, and the browser itself refuses a name that already belongs to another file in the folder: ScripToti never overwrites another file. In that case you see “A file or folder with this name already exists” and the name stays as it was.

### Installing ScripToti as an app

In Chrome or Edge, use File → Install ScripToti. You get an app icon and a separate window. It also works offline and opens .fountain files with a double click.

In **Chrome or Edge** on a computer, choose **File → Install ScripToti**, or click the install icon at the end of the address bar. Once installed, ScripToti has its own icon and window, and works without an internet connection.

- In **Safari on a Mac** (macOS Sonoma or later): Share → **Add to Dock**.
- On **iPhone and iPad**: Share → **Add to Home Screen**.
- On **Android**, in Chrome: the menu with the three dots → **Install app** or **Add to Home screen**.

When a new version is available, a bar appears saying “A new version of ScripToti is available,” with an **Update** button. Updating keeps your open projects. You can check at any time with **File → Check for updates**. This is useful if you leave the installed app open for a long time.

Do not clear the browser's site data to update the app: that is where your recovery copies are stored.

## Writing in Fountain

### How Fountain works

Fountain recognizes text types from how you write them: INT./EXT. for scenes, a name in UPPERCASE for a character cue, and (text in parentheses) below the name for a parenthetical. Use Tab or a leading symbol to force a type.

Fountain is a plain-text format for screenplays. You do not need to choose styles from a menu: ScripToti recognizes each paragraph's type from how it is written.

- A line starting with `INT.`, `EST.`, `EXT.`, or `I/E` is a **scene heading**; so are `MONTAGE` and the Italian form `MONTAGGIO`. ScripToti also recognizes the Italian exterior prefix EST.
- A name in **UPPERCASE** followed by a line of text is a **character cue** with its **dialogue**.
- A line in parentheses below the name is a **parenthetical**.
- An uppercase line ending in `TO:` is a **transition**.
- Everything else is **Action**.

Separate paragraphs with a blank line (ScripToti inserts it when you press Enter).

If automatic recognition is not enough, force the type with Tab or a symbol at the start of the line. See “Forcing a text type.”

### Fountain guide

Every kind of text in one table: how to write it, and an example.

- **Scene heading**: a line starting with INT., EXT., EST. or I/E, with MONTAGE, or with a period in front → `INT. KITCHEN - NIGHT`
- **Action**: plain text; put “!” in front to force it → `Anna opens the window.`
- **Character**: the name in CAPITALS on its own line, then Invio; put “@” in front to force it → `MARCO`
- **Parenthetical**: type “(” under the name: the closing one appears by itself and Invio returns to the dialogue → `(under his breath)`
- **Dialogue**: under the name or the parenthetical; press Invio twice to leave it → `I don’t have time.`
- **Extension**: next to the name: (V.O.) a voice from elsewhere, (O.S.) present but not on screen → `MARCO (V.O.)`
- **Transition**: on its own line, lowercase too, then Invio; or put “>” in front → `CUT TO:`
- **Shot**: an action line starting with ANGLE ON or CLOSE ON; Invio capitalizes the keyword → `ANGLE ON Tim`
- **Centered text**: between “>” and “<” → `> THE END <`
- **Dual dialogue**: “^” after the second name → `MARCO ^`
- **Lyrics**: “~” at the start of the line → `~Row, row, row your boat`
- **Hidden note**: between double square brackets: it stays in the file and is never printed → `[[to check]]`
- **New page**: three equals signs on a line, or Mod+Invio → `===`
- **Bold, italic, underlined**: two asterisks, one asterisk, one underscore before and after; or Mod+B, Mod+I, Mod+U → `**BANG** *maybe* _never_`

Tab changes the kind of paragraph and offers the most likely one first; Shift+Tab goes back. The signs at the start of a line stay in the file but do not show on the page.

### Scene heading (slugline)

Write INT. or EXT., the location, and the time of day separated by a dash: “INT. KITCHEN - NIGHT”. ScripToti recognizes the heading and makes it uppercase. A change of location or time starts a new scene. The Italian exterior prefix EST. is also recognized.

A scene heading tells you where and when the scene takes place:

```fountain
INT. ANNA'S KITCHEN - NIGHT
```

- **INT.** means interior, **EXT.** means exterior, and **INT./EXT.** or **I/E** means both. ScripToti also recognizes the Italian forms **EST.**, INT./EST., INT/EST. and EST./INT.
- Next comes the **location**, from general to specific: `EXT. ROSSI VILLA - GARDEN`.
- After a dash, add the **time**: DAY, NIGHT, DAWN, SUNSET, CONTINUOUS, LATER. Suggestions follow the document's language: GIORNO/NOTTE for Italian scene headings, DAY/NIGHT for English ones. When neither language predominates in the headings, times follow the language selected under **View → Spelling**. If this is unset, they follow the interface language.

Just type `int.` at the start of a line: ScripToti recognizes it and makes it uppercase. Both the Italian `MONTAGGIO` and English `MONTAGE` are treated as scene headings because they mark a change of situation. When you press Enter, ScripToti adds the hidden period automatically (`.MONTAGGIO` for the Italian form), so other Fountain programs also read it as a scene heading. Shots such as `ANGLE ON` or the Italian `SU MARTA` do not start new scenes: see **Shots**. For a different heading, such as “ANNA'S DREAM,” put a period in front: `.ANNA'S DREAM`. If you type a space after the period (`. EXT. CITY`), ScripToti removes it; in files from other programs the line stays as it is but still appears as a scene heading, in the PDF too.

**When to start a new scene**

Every change of **location** or **time** (the next day, later, that same evening) needs a new heading. Writing “The next day” inside Action instead is a common mistake. Syntax check flags it. A heading is never left as the last line on a page: if at least the start of what follows does not fit below it, they move to the next page together.

**Scene numbers**

**View → Scene numbers** (Alt+Shift+N) shows them in the margins. To set a number yourself, put it between `#` signs at the end: `INT. KITCHEN - NIGHT #12A#`. The space before the first `#` is optional: `INT. CAR - SUNSET#12#` also has number 12.

As you type, ScripToti suggests locations already used in the document. Press Tab or click to accept a suggestion; press Esc to close the list.

### Action

Action is ordinary text describing what you can see and hear, in the present tense. Separate paragraphs with a blank line. If an uppercase line is mistaken for a character cue, put “!” in front of it.

Action describes what you can see and hear, in the present tense: places, movements, and sounds. It is any text that is not a scene heading, character cue, dialogue, or transition.

```fountain
Anna opens the window. Traffic noise fills the room.
```

Keep paragraphs short: in a screenplay, a paragraph roughly corresponds to a shot.

ScripToti capitalizes the first letter of an Action paragraph and of a line of dialogue. It also capitalizes after a full stop, `?`, `!`, `…` or `...` followed by a space. Abbreviations such as “Mr.” and “Dr.” are exceptions. Press Mod+Z immediately to restore the lowercase letter. This also works on your phone. In Italian text, a standalone “E’” becomes “È”.

A line starting with an uppercase name, parentheses, and then lowercase text (“FABIO (36) wrestles with the dog.”) is Action. The text stays as you type it.

An Action line written entirely in uppercase, such as a sign, can be mistaken for a character cue. Put `!` in front to force it to be Action.

Only Action can be justified, centered, aligned right, or indented (Format menu).

### Character cues and dialogue

Write the name in UPPERCASE on its own line, press Enter, and write the dialogue. Enter ends the speech and switches to Action. At the end of a line, Shift+Enter opens a parenthetical. In the middle of a line, it adds a plain line break. If the name is not recognized, press Tab or put “@” in front.

Write the character's name in **UPPERCASE** on its own line, press Enter, and write the dialogue:

```fountain
MARCO
I don't have time for this.
```

- Enter in dialogue ends the speech and switches to **Action**. In the middle of a line, the text after the cursor becomes Action.
- Shift+Enter **at the end of a dialogue line** opens a parenthetical `()` with the caret inside. Enter returns to dialogue. **In the middle of a line**, it adds a plain line break within the same speech.
- Enter at the end of the name moves to dialogue, even with suggestions open: the name stays as typed. **In the middle of a character cue**, it splits the line: the text on the right moves below, even if the name is new. At the start of the name, it leaves room above. If you leave a name without dialogue and move the cursor elsewhere, ScripToti puts an `@` in front of it, which does not show on the page: the name stays a character cue when you edit other lines and when you reopen the file. This applies to names after which you pressed Enter, names already used as characters, and names with an extension; uppercase Action such as `BOOM!` stays Action. If you delete the name, the `@` goes with it.
- Backspace at the start of an Action paragraph below an uppercase name joins it to the name as dialogue.
- A name with only one uppercase letter stays Action: it needs at least two letters.
- If a name is not recognized, for example because it contains numbers or is lowercase, press Tab until you reach “Character” or put `@` in front: `@McQueen`.

As you type a name, ScripToti suggests characters already in the document and flags possible typos. For someone absent for at least three scenes, it shows the last appearance, for example “Last seen on page 3, scene 2”. If the character only appears later, it says so. Location references work differently: they always show the first scene heading. Tab accepts the suggestion; Enter keeps the name as typed and moves to dialogue. After the parenthesis beside the name, extensions (V.O., O.S.…) are suggested.

When a character speaks again after an Action paragraph, ScripToti adds (CONT’D) automatically. When dialogue continues onto the next page, it adds (MORE) and (CONT’D).

**When a cue becomes Action**

If a period, `!` or `?` is followed by a space and another word, forced capitals stop: `BOOM. A helicopter explodes.` becomes Action. The same applies to a comma followed by text (`GIULIO, 40, walks in.`) or a nontechnical parenthesis followed by text (`MR. SMITH (29) walks in.`). Text already written keeps its case.

Names with more than one word, such as `RED FOX` or `MARIA GRAZIA`, stay character cues. So do technical extensions such as `(V.O.)`, `(O.S.)`, `(O.C.)`, `(CONT'D)` and the Italian `(FUORI CAMPO)`. The `^` marker still indicates dual dialogue.

Periods in abbreviated titles do not switch to Action: `MR.`, `MRS.`, `MS.`, `DR.`, `ST.`, `JR.`, `SIG.`, `SIG.RA`, `DOTT.`, `PROF.`, `AVV.`, `ING.`. A name containing a period also stays a cue if it is already used as a character in the document.

**Immediately after the switch**, one Mod+Z restores the character cue and keeps the letter you just typed. A leading `@` always forces a character cue and capitals, even with punctuation or parentheses. The rules are the same on a computer and phone.

### Parenthetical

A parenthetical is a short direction on its own line within a speech. At the end of a dialogue line, press Shift+Enter to create () with the caret inside. Enter returns to dialogue. On a phone, use ( ). Only extensions such as (V.O.) and (O.S.) go beside the name.

A parenthetical is a short direction about how a line is delivered. It goes on its own line, **below the name** or between dialogue lines:

```fountain
MARCO
(quietly)
Don't wake her.
```

- Keep it **short**: just a few words. Write longer movements as Action, interrupting the dialogue.
- It **never ends** a speech: if the character does something after speaking, that belongs in Action.
- It **does not go beside the name**: that space is only for technical extensions such as (V.O.) and (O.S.). “MARCO (quietly)” is a common mistake. Syntax check can fix it with one click.

After the name, press Enter and type `(`. The closing parenthesis appears too, with the caret between them. Or use Tab to alternate Dialogue and Parenthetical. Typing `)` skips past the one already there. Enter returns to dialogue. Backspace removes an empty parenthetical.

To add one **within a speech**, go to the end of a dialogue line and press Shift+Enter. It creates `()` on the next line, without a blank line. Write the direction and press Enter to continue the dialogue. On a phone, **( )** does the same, both after a character cue and at the end of a dialogue line.

```fountain
GIULIO
I’m tired.
(to Lia)
Let’s go.
```

If you have already pressed Enter after a speech and are on empty Action, type `(` as the first character. ScripToti removes the blank line and joins `()` to the speech above. One Mod+Z undoes this inference and leaves Action starting with `(`. You can also type `!` before the parenthesis to force Action from the start.

For a plain line break within the same speech, use Shift+Enter **in the middle of a line**, not at the end. Text after the caret moves to the next line.

### V.O., O.S., and other extensions

(V.O.) means the voice comes from outside the scene's location: narration, thoughts, phone calls, or recordings. (O.S.) means the character is at the location but out of view, for example in the next room. Write the extension beside the name: “MARCO (V.O.)”.

Write extensions **beside the name**, on the same line: As soon as you type the parenthesis, ScripToti suggests extensions: Tab accepts and closes the parenthesis.

```fountain
MARCO (V.O.)
That summer changed everything.
```

- **(V.O.)** means voice-over: the voice **comes from outside the location** of the scene. Use it for narration, thoughts, memories, voices on the phone or radio, and recorded messages.
- **(O.S.)** means off-screen: the character **is at the location** but not in the shot. They might be speaking from the next room or behind a door.
- **(O.C.)** means off-camera: another term for O.S., used in television.
- In Italian documents, you may also see **(F.C.)**, fuori campo (= O.S.), and **(V.F.C.)**, voce fuori campo (= V.O.).

**A quick way to choose**

Ask yourself: **could they enter the shot?** If yes (they are there, behind the door), use O.S. If not (they are elsewhere, it is a thought, or they are on the phone), use V.O.

**Automatic additions**

Do not type (CONT’D) or (MORE) yourself. ScripToti adds them when a character speaks again after Action or when dialogue continues onto the next page.

### Transitions

Write the transition on its own line, even in lowercase (“cut to:”, “dissolve to:”), and press Enter. ScripToti makes it uppercase and aligns it right. FADE IN: and END FLASHBACK stay on the left.

Transitions describe the move from one scene to another. They are aligned to the **right** of the page.

- Write the transition on its own line, even in lowercase, and press Enter. ScripToti makes it uppercase, adds a colon or a final period, and aligns it right. It puts `>` at the start in the file, the Fountain marker for transitions, so other programs read it the same way.

```fountain
cut to:
dissolve to:
fade out
```

- Recognized English forms: CUT TO:, SMASH CUT TO:, MATCH CUT TO:, JUMP CUT TO:, DISSOLVE TO:, FADE TO:, FADE OUT., and FADE TO BLACK. ScripToti also recognizes these Italian forms: STACCO SU:, STACCO NETTO:, TAGLIO SU:, DISSOLVENZA A:, DISSOLVENZA INCROCIATA:, DISSOLVENZA IN NERO., DISSOLVENZA IN CHIUSURA., and CHIUSURA IN NERO.
- For a different transition, put `>` in front yourself: `> FADE TO WHITE:`. A line starting with `>` right below a line of dialogue, with no blank line, ends the speech and becomes a transition.
- ScripToti leaves a blank line after the transition. If other text follows immediately, the transition is mistaken for a character cue.
- `FADE IN:` (or the Italian `DISSOLVENZA IN APERTURA:`) at the start of the document and `FINE FLASHBACK` (Italian for `END FLASHBACK`, also recognized as `TORNA AL PRESENTE`) are not transitions. They stay on the **left**, as Action. Pressing Enter makes these uppercase automatically too.

Use transitions sparingly: a cut between scenes is implied.

Syntax check recognizes transitions written without `>` and can fix them with one click.

### Shots (ANGLE ON, SU…)

A shot (ANGLE ON, CLOSE ON, or the Italian SU MARTA) does not start a new scene. It is Action within the current scene. Press Enter at the end of the line, and ScripToti capitalizes the keyword.

A shot shifts the view **within the same scene**. It has no scene number and uses the location and time from the last scene heading. In standard screenplay format and Fountain, it is **Action**.

```fountain
angle on Tim reading a book
```

Press Enter at the end of the line to turn it into `ANGLE ON Tim reading a book`: only the keyword becomes uppercase. This works for ANGLE ON, CLOSE ON, WIDE ON, INSERT, and POV.

- ScripToti also recognizes the Italian **SU**, which is a common word meaning “on” (“su un tavolo…” means “on a table…”). It becomes a shot only when followed by a character from the document. “su marta” becomes `SU MARTA`.
- The standard form is an uppercase shot heading with the description below. When the whole line is uppercase, ScripToti puts `!` in front (hidden on the page). Otherwise, text immediately below would make it read as a character cue.

```fountain
ANGLE ON TIM

Tim reads a book.
```

- Syntax check flags shots read as character cues and can fix them with one click.

If scene numbers are locked and the document previously used ANGLE ON as a scene heading, that scene is now marked **omitted**. The other scenes keep their numbers.

### Centered text, lyrics, dual dialogue, and notes

Centered text: > TEXT <. Lyrics: start with ~. Dual dialogue: ^ after the second name. Hidden notes: nota. New page: === on its own line.

- **Centered text**: `> THE END <`. For titles and subtitles within the document, you can also use Format → Center on Action, together with bold. Some programs break a line inside centered text by filling it with spaces: ScripToti shows three or more spaces in a row as a line break, without changing the file.
- **Lyrics, songs**: put `~` at the start of each line; the text appears in italics.
- **Dual dialogue** (two characters speaking at the same time): write the speeches one after the other and put `^` after the second name:

```fountain
ANNA
Yes!

MARCO ^
No!
```

- **A note that does not print**: `[[da controllare]]`. It takes no space on the page, even alone on a line.
- **Excluded text** (boneyard): anything between `/*` and `*/` stays in the file but does not appear on the page.
- **Page break**: `===` on its own line.
- Lines starting with `#` (sections) or `=` (synopses) help you organize the document and are not printed.

### Forcing a text type (Tab and symbols)

Tab changes the paragraph type. After action, it offers a character cue. On empty Action after a speech, the cycle is Action → Character → Transition → Scene heading → Action. Under a character cue and within a speech, it alternates Dialogue and Parenthetical. Shift+Tab goes back. You can also use a leading symbol: . scene heading, ! action, @ character cue, > transition, ~ lyrics.

Tab changes the type of the paragraph containing the cursor and follows the context:

- on an action, or an empty line after an action: **Character → Scene heading → Transition → Action**;
- on empty Action after a speech: **Action → Character → Transition → Scene heading → Action**, without returning to the previous speech’s parenthetical;
- under a character and inside dialogue: **Parenthetical ↔ Dialogue**. Dialogue and parenthetical never appear without a character above.

Shift+Tab goes round the same cycle backwards. The new type's name appears briefly in the paragraph.

Hold Tab for a moment to see the types beside the caret, in the same order. Choose with the arrows and Enter (or a click), Esc to close. On a phone, hold SmartTab in the strip below the top bar.

You can also type a symbol at the start of the line. The symbol stays in the file but is hidden on the page:

- `.` scene heading: `.ANNA'S DREAM`
- `!` action: `!BOOM.`
- `@` character cue: `@McQueen`
- `>` transition: `> CUT TO:`
- `> text <` centered text
- `~` lyrics

Typing `!` at the start of a forced character cue or scene heading changes it to Action.

### Bold, italic, underline, and capitalization

Mod+B for bold, Mod+I for italic, Mod+U for underline. Mod+Shift+K switches between UPPERCASE and lowercase while preserving proper names. In the file, these become **text**, *text*, _text_.

- Mod+B **bold**, Mod+I italic, Mod+U underline: apply them to selected text or to the text you type next.
- Mod+Shift+K switches between UPPERCASE and smart lowercase. It respects character names, proper names already in the document, sentence capitals, and some acronyms.

In a Fountain file, emphasis uses symbols: `**bold**`, `*italic*`, `_underline_`. To type a literal asterisk, use `\*`.

## Formatting and page setup

### Alignment, justification, indentation, and line spacing

Format → Justify (Alt+Shift+J), Center (Alt+Shift+E), and Align left (Alt+Shift+L) apply only to Action. First-line indent (Alt+Shift+I) applies across the document. Choose line spacing in the toolbar: 1, 1.5, or Auto.

Alignment and justification apply **only to Action**. Character cues, dialogue, scene headings, and transitions keep their screenplay formatting.

- Alt+Shift+L for left alignment, Alt+Shift+E for centered text, Alt+Shift+J for justified text. Choose “Align right” from the menu.
- Alt+Shift+I automatically adds a **first-line indent** to every Action paragraph (10.8 pt), as in articles and essays.
- Choose **Line spacing** in the toolbar: **1** for screenplays, **1.5** for synopses and treatments, or **Auto** (automatic: 1 if the text contains scenes and dialogue, otherwise 1.5). If you select text first, the setting applies only to those paragraphs; if they have different spacings, **Mix** appears.

### Title page

Format → Edit title page… opens the fields for title, author, contact details, and more. Format → Show/Hide title page shows or hides it without deleting the fields. The same commands are in the View menu.

**Format → Edit title page…** opens a form with fields for the title, credit (“Written by”), authors, original story, version, date, contact details, notes, and copyright. Empty fields are not printed.

**Format → Show/Hide title page**, or the **View → Title page** switch, shows or hides it. Hiding it keeps all the fields. In new documents, it is hidden by default.

You can also write it directly at the start of the file in Fountain format: `Title: My Film` and `Author: …`, followed by a blank line.

### Page setup and margins

Format → Page setup… lets you change all four margins in centimeters. The standard setting leaves more space on the left for binding. “Equal left and right margins” centers the text while keeping 60 characters per line.

**Format → Page setup…** lets you change all four margins (from 1 to 8 cm). The preview shows how many characters fit on an Action line and how many lines fit on a page.

- **Screenplay standard**: more space on the left (3.53 cm) for binding, 60 characters per line, and 59 lines per page.
- **Equal left and right margins**: the same space on both sides, with the same text width.

The editor and PDF use the same margins, saved in the file. You cannot change them while pages and scene numbers are locked for revisions. First open the lock (Revisions → Lock pages and scenes).

### Zoom, dark theme, spellcheck, and counts

Use the zoom control at the bottom right, Mod++ and Mod+- (Mod+0 resets to 100%), or pinch on your trackpad. Only the pages zoom, keeping your writing position in place. Use View → Dark theme (Alt+Shift+D) and View → Spellcheck (Italian/English). At the bottom left, you see the current page and total pages, word and character counts, or counts for your selection.

- **Zoom** is at the bottom right, from 50% to 200%. Text, comments and revision bands scale with the page. On a tablet, pinch with two fingers to adjust the zoom.
- **View → Dark theme** (Alt+Shift+D). The PDF always has a white background.
- **View → Spellcheck** sets the browser's spellcheck language (Italian or English).
- **View → Lingua / Language**: the language of the program, Italian or English. By default it follows your browser's language. It changes only menus, messages and the manual: your document stays as it is.
- At the bottom left, the **page** you are viewing and total pages appear (“Page 3 of 12,” or “Title page” on the title page). Click the indicator, enter a page number, and press Enter to go there. If the page does not exist, you see “Page not found.” Next are the document's **word and character counts**. Select some text to see “Selection,” with counts for that selection only.
- In a narrow window the **toolbar** adapts: first the group labels disappear, then the four alignment buttons fold into one, and finally the tools that do not fit move into the **More tools** menu (the three dots). Share always stays last on the right.

## Revisions and production

### Revisions: lock, highlighter and eraser

The lock in the toolbar (Alt+Shift+R) locks pages and scenes and marks the lines you change in gray; if a line goes back to how it was, the band disappears. Highlighter and eraser are tools: choose one, then drag over the text. Hold Alt to switch from one to the other. The icon with the X removes all highlights.

The **lock** in the toolbar (also **Revisions → Lock pages and scenes**, Alt+Shift+R) does two things at once: it locks page and scene numbers (see the next topic) and marks the lines you change in gray, on screen and in the PDF. Use this to show actors what has changed.

- **Automatic marks**: ScripToti compares the text with how it was when you closed the lock. If a line becomes identical again (deleting by hand, with Mod+Z or by retyping the same words), its band disappears by itself. This way **Marked pages only**, in the Export PDF window, prints only the pages that really changed.
- **Highlighter** (Alt+Shift+H): press it, then drag over the text to mark; the pointer takes the shape of the highlighter. Text you had already selected is marked at once. Bands added by hand stay even if the text goes back to how it was.
- **Eraser** (Alt+Shift+G): press it, then drag over the bands to remove, added by hand or automatically.
- Hold Alt (Option on a Mac) and the highlighter becomes the eraser and the eraser the highlighter: the pointer and the icon change. The tool stays on until you press it again, press Esc or start typing. Highlighter and eraser also work with the lock open. **On phones and tablets**, move your finger sideways over the text; up and down, the page scrolls. A small box at the bottom switches between highlighter and eraser and, with ×, closes the tool.
- **Show highlights** (Alt+Shift+V) hides or shows the marks without deleting them, so you can export a clean copy.
- **Remove all revision highlights** (the icon with the X in the toolbar, also in the Revisions menu) deletes every band. With the lock closed, pages and scenes stay locked and a new pass begins: the text at that moment becomes the starting point. With the lock open, pages and scenes are free and are renumbered. Mod+Z puts everything back.
- **File → Export PDF… → Marked pages only** prints only pages with changes.

In the toolbar, the magnifying glass (Find and replace), the funnel (Show only…), the person with a pencil (Change character name) and the syntax check sit together, outside the revision box. A command that is also in the toolbar has the same icon in the menu. In shared documents the highlighter and eraser work for everyone; the lock is not available yet.

### Locking pages and scene numbers (1A, 2B…)

With the lock closed, page and scene numbers stay fixed: extra text goes onto pages 1A, 1B…, emptied pages are combined with the page before (“2-5”), new scenes get numbers such as 12A and a cut scene shows as “34 OMITTED”. “Numbering locked” appears at the bottom left: select it, or open the lock, to unlock numbering and keep your highlights.

In production, page and scene numbers must not change after edits. The **lock** in the toolbar fixes them:

- text that no longer fits on a page goes onto added pages, **1A, 1B…**. These are filled before more are created;
- if you delete all the text on a page, its number is combined with the page before: deleting the text on pages 3, 4 and 5 leaves page **2-5**, and Backspace still moves up into the text above;
- new scenes get letter suffixes: between 34 and 35 comes **34A**;
- a deleted scene leaves a line with its number and **OMITTED** (for example “34 OMITTED”), on screen and in the PDF, as in production scripts. The line is not part of the Fountain text and disappears if you unlock numbering.

While numbering is locked, **Numbering locked** appears at the bottom left. To unlock, select it or open the lock: ScripToti asks for confirmation (tick **Do not show this message again** to skip it from then on, on this device), the highlights stay, pages and scenes are renumbered from the start and changed lines are no longer marked automatically. Mod+Z locks again.

### Actor copies (highlighted dialogue)

Revisions → Highlight dialogue by actor… (Alt+Shift+A): choose characters and a color. Their dialogue is highlighted in the PDF too. The same command is in the View menu.

**Revisions → Highlight dialogue by actor…** (Alt+Shift+A) opens the character list. Check the characters you want to highlight and choose a color. Their dialogue is highlighted on screen and in the PDF, so you can prepare a copy for each actor. The same command is also in the **View** menu. In the Export PDF window you can leave the colors out of a single PDF.

## Comments, search, and tools

### Comments

Select text and choose Comments → Add comment (Mod+Alt+M). Comments → Show (Alt+Shift+C) opens the column: open a comment to edit it, reply, resolve it, or delete it.

Select text and choose **Comments → Add comment** (Mod+Alt+M). The commented text is underlined. A small icon appears at the top right of the commented text: click it to open the comment over the text, with the same actions as in the column, while the same comment is highlighted in the column.

**Comments → Show comments** (Alt+Shift+C) opens the comments column. Click a comment to open it: you can read it, **edit** it (Edit below the text), reply, **resolve** or reopen it, and **delete** it. ScripToti asks before deleting; right after, **Undo** at the bottom brings it back. At the top right of the open comment, **×** closes it and the arrow takes you to the commented text: the page scrolls there and the text is selected.

Comments stay in the file and are not printed. In shared documents, everyone can see them with the author's name. To widen or narrow the column, drag the edge between the page and the column: ScripToti remembers the width. On a phone, the column works as before.

### Find and replace

Mod+F finds text; Mod+Alt+F finds and replaces it. You can match case and search for whole words. Replacement text in character cues stays uppercase.

- Mod+F opens **Find**. Enter and Shift+Enter move to the next and previous results.
- Mod+Alt+F opens **Find and replace**, with “Replace” and “Replace all.” In the toolbar it is the magnifying glass.
- Options: match case, whole words.

Replacement follows the capitalization at each match. If you replace “giraffe” with “elephant,” “Giraffe” at the start of a sentence becomes “Elephant,” and “GIRAFFE” becomes “ELEPHANT.”

In character cues, scene headings, and transitions, replacement text stays uppercase. To rename a character throughout the document, use “Change character name” instead.

### Show only… (filter)

Click the funnel in the toolbar, or choose View → Show only…, to open the left panel. On a phone, choose Show only… from the menu. The numbers in parentheses show how many blocks you’ll see when you add a choice.

On a computer, click the **funnel** in the toolbar, or choose **View → Show only…**, to open the panel on the left. You can read and write on the right while the panel stays open. On a phone, choose **Show only…** from the menu to open it full screen.

- In **Elements**, choose scene headings, Action or all dialogue. In **Characters**, choose one or more names to see their lines.
- In **Location**, choose interiors or exteriors. `INT./EXT.` and `INT./EST.` count as both. In **Time of day**, choose Day, Night or Other times, such as dawn, dusk and evening. In **Revisions**, **Highlighted parts** shows only the blocks with at least one marked line, by hand or by the lock.

You can combine criteria, for example to reread Marta’s lines in exterior night scenes, or only the lines of hers that changed in this round. `ANGLE ON`, `CLOSE ON` and `SU MARTA` follow the location and time of the current scene. `MONTAGE` and `MONTAGGIO` are scene headings.

The number in parentheses shows how many blocks you’ll see if you also select that choice. Options with (0) are dimmed and you can still select them. The counts update as you change your choices or edit the text.

Each block shows its scene and page in the full document, including locked labels such as 12A. You can edit one visible block at a time. In Action and Dialogue, Enter opens a temporary line when it’s empty. It becomes part of the document when you type, and Backspace closes it while it’s empty. Temporary lines leave the page numbers in place. Undo, Redo, revisions and comments are available.

Click the funnel or **Close** to close the panel and keep the filter. Select **Clear filter** or press Esc in the panel to return to the full view.

With a filter active, **File → Export PDF…** starts from **Only what the filter shows**: it prints the visible blocks with the criteria at the top and the scene and page for each block. A notice reminds you that it is only a part: **Export the whole script** returns to the full document.

### Renaming a character

Edit → Change character name… (in the toolbar, the person with a pencil): choose the character and the new name. ScripToti shows each occurrence for you to approve. If you want, it also suggests gender changes such as he/she.

**Edit → Change character name…**, or the person with a pencil in the toolbar, lists every occurrence of the name in dialogue and action, with its context. You can exclude occurrences or edit them individually.

If the old name has an article before it, the article is removed: “the fisherman” becomes “Giorgio,” not “the Giorgio.” In Italian, combined prepositions and articles are adjusted too: “del pescatore” becomes “di Giorgio,” and “al pescatore” becomes “a Giorgio.” These occurrences are flagged for review. Other articles in the sentence stay where they are.

If you specify the current and new gender, ScripToti also suggests words to change, such as he/she or boy/girl. You always approve these changes manually.

### Location and character suggestions

ScripToti suggests only locations and characters in your document, and extensions after the parenthesis beside a name. Every location shows its first page and scene; characters who have been away show their last appearance. Tab or a click accepts; Esc closes the list; Enter starts a new line and keeps the text as typed.

As you type a scene heading, ScripToti suggests **locations** already used, then the **time of day** in the document’s language: DAY, NIGHT… or GIORNO, NOTTE… in Italian. Times have no page or scene reference. When neither language predominates in the headings, times follow the language selected under **View → Spelling**. If this is unset, they follow the interface language.

Every location always shows **page X scene Y** from the first scene heading that contains it, excluding the heading you are writing. For a sublocation such as `HOUSE - KITCHEN`, the first heading with that combination counts. References use the printed labels, including locked pages and scenes such as **12A**, and follow your edits. If the first mention is later in the document, you see “Appears later on page X scene Y”.

On a phone, the same references appear below names in the keyboard strip. A location found only in the heading you are writing is not suggested.

As you type an uppercase name, ScripToti suggests **characters** from the document and flags possible typos (RUTA → RITA). For someone absent for at least three scenes, it recalls the last appearance, for example “Last seen on page 3, scene 2”. Nearby characters have no reminder. If a character only appears later, it says so. As soon as you type the parenthesis beside a name (`MARCO (`), **extensions** appear: first those already used for that character, then V.O. and O.S. with a short explanation, then O.C. (with the Italian interface also F.C. and V.F.C.), and finally the others already in the document. The list narrows as you type (`MARCO (V`); Tab accepts and closes the parenthesis: `MARCO (V.O.)`. (CONT’D) is never suggested, because ScripToti adds it.

- ↑ ↓ to choose, Tab or a click to accept, Esc to close the list. Enter never accepts: it does what it does without suggestions and keeps the name as typed, so you can write KID even if KID WITH CAP already exists. With the list open, close it with Esc before using Tab to change the line type. On a phone, tap the suggestion or SmartTab; the keyboard’s Enter does not accept it.
- You can keep a similar name as a separate character if you meant it.

Nothing is invented: suggestions come only from the open document.

## Files, saving, and PDF

### Saving: files, autosave, and recovery

Open or save your document as a file. In Chrome/Edge, ScripToti then updates it automatically (autosave) and with Mod+S. File → Recovery… keeps earlier versions in your browser. In Safari and on iPhone, Save downloads a copy.

In **Chrome and Edge**, a file opened with **File → Open…** stays linked. ScripToti updates it automatically after a few seconds and with Mod+S. Mod+Shift+S is **Save As** (the `.fountain` extension is added automatically).

Your browser may ask for permission to change the file. If it does, click Save and allow access. The save status is at the top right.

In **Safari, Firefox, and on iPhone**, the browser does not allow updates to the file. Save **downloads** a copy.

**Recovery**

Besides the file, ScripToti keeps working copies in your browser. **File → Recovery…** lists them. “Open copy” opens one as a separate document. Recovery copies are stored in the browser on that computer: they are not a cloud backup.

### Working on Google Drive

File → Open from Google Drive… opens a script stored on Drive; Save → To Google Drive creates a new one in a folder. From then on ScripToti updates it by itself, like a file on your computer.

**File → Open from Google Drive…** shows your Drive files: choose a `.fountain` file. The first time, Google asks you to sign in and to let ScripToti use **only the files you open or create with ScripToti**. The rest of your Drive stays hidden.

To save a new script on Drive: **Save** (or **Save As…**) → **To Google Drive**, then choose the folder.

From then on ScripToti updates the file on Drive by itself after a few seconds, like a file on your computer. Drive also keeps the earlier versions (in Drive: right-click → Manage versions).

**From drive.google.com**

When ScripToti is connected to your Drive, on drive.google.com you can open a file with **right-click → Open with → ScripToti**, or create one with **New → More → ScripToti**. If you select several files together, each one opens in its own tab.

**Expired access**

For safety, Google grants access for about an hour at a time. ScripToti renews it when you click. If it expires while you type, your text stays safe in the browser and the top bar shows “Drive · click or press Save to reconnect.”

**With other people**

A file opened from Drive is shared like any other with **Share**: what the others write reaches the Drive file through your window. To write together, use the share link. If two people open the same file without sharing it, ScripToti stops with “File conflict” and overwrites nothing.

### Exporting to PDF

File → Export PDF… (Mod+P): choose what to include (title page, scene numbers, highlights) and which pages; it starts from what the View menu shows. Then your browser's print dialog opens: choose “Save as PDF.” The suggested name is “Title - vN - date.”

**File → Export PDF…** (Mod+P) opens a window that always starts from what the **View** menu shows: title page, scene numbers, revision highlights and dialogue colors. What you change there applies to that PDF only and leaves the editor as it is. Then your browser's print dialog opens: choose **Save as PDF** as the destination. Margins and line spacing appear as they do in the editor; the paper is always white.

The suggested name includes the title, version, and date, for example “My Film - v2 - 25-10-26.”

**Marked pages only** prints only pages with revisions: lines back to how they were at the start of the pass do not count. The “OMITTED” lines of deleted scenes are printed in the PDF too.

### File conflicts

“File conflict” means another program changed the file while it was open. ScripToti does not overwrite anything. File → Compare versions… shows both versions so you can choose which to keep.

If another program or window changes the file while it is open, ScripToti stops and shows **File conflict**. It never overwrites the version on disk.

**File → Compare versions…** shows the versions side by side. Choose “Continue with the local copy” or “Open the file version.” Both stay in Recovery.

For shared documents stored in a shared Drive folder, this conflict does not appear. Copies belonging to the same sharing session are merged automatically.

## Writing together

### Sharing a document

To join a shared document, open the link or the sharing file you received. To invite others yourself, choose File → Share… and click “Start sharing”.

**Joining a shared document**

Open the link you received or open the sharing file with **File → Open…**. If ScripToti is still opening or saving a file, wait for it to finish. If it asks you to close a dialog, close it and the shared document will open automatically.

If you already have an ordinary copy of the same document, the shared version opens in its own tab. Continue writing in the shared tab.

If you see **Incomplete sharing link**, ask the sender for the sharing file or a new link.

**Inviting other people**

Choose **File → Share…** (or the share icon on the right of the toolbar), enter your name and click **Start sharing**.

- **Download the file for collaborators** and send it by email, WhatsApp, or a Drive folder. Each person saves it wherever they like and opens it in ScripToti. Their file updates as you work, even if they reopen it years later.
- **Copy link** to open it quickly in a browser.

The status bar and the **Shared document** dialog show who started sharing, for example “Shared · started by Anna”. The name appears for documents shared from 0.40 onward.

If you open the same file from disk in two browser tabs, the second says “File already open in another tab”. Changes there are kept in the browser copy. Use **Save As…** to save them in a separate file. When you close the first tab, the copy links to the file again by itself and the message goes away. If the copy and the file differ, ScripToti writes nothing: open **File → Compare versions…** and choose which one to keep.

As you write, you see each other's cursors and names. Comments show who wrote them. Mod+Z undoes only your own changes. To change your name, use **Save name** in the same dialog.

The text is encrypted in transit. Without the file or link, no one can read it, not even the server. Anyone with the file can edit. **Disconnect this file** turns your copy into an ordinary file.

Comments, replies, edited comments and highlights reach everyone, as long as everyone uses version 0.47 or later. Locked pages and scenes are not available in shared documents yet: open the lock before sharing.

### The sharing status light and VPNs

Green: online. Yellow: connecting or an unstable connection. Red: offline; changes stay queued and are sent automatically. Some VPNs are blocked by the site's firewall. Turn off the VPN or exclude the site from it.

In shared documents, look at the top right:

- **green**: online;
- **yellow**: connecting, or the connection has been unstable in the last 30 seconds;
- **red**: offline. You can keep writing. Changes stay queued, including in the file, and are sent when the connection returns.

If the light says “the site is blocking this network (VPN?),” the hosting firewall is rejecting the VPN's address. Turn off the VPN while you write together, switch VPN servers, or exclude scriptoti.salvatorefrisina.com from the VPN.

Click the light to open the Share dialog.

### Shared Drive folders

Yes. Keep the shared document in a shared Drive folder and open it from there. ScripToti recognizes copies belonging to the same sharing session and merges them without conflicts. Set the folder to “Available offline.”

A shared document can be stored in a shared Drive or Dropbox folder. Everyone opens the same file with **File → Open…**.

- ScripToti recognizes copies belonging to the same sharing session and does not stop with a “File conflict.”
- Changes reach others through ScripToti. Drive delivers the updated file to each person.
- If someone edits the file in another program, the shared version takes precedence. The other version stays in Recovery.

In Drive for desktop, set the folder to **Available offline**.

## Help and syntax check

### The manual and “Ask ScripToti”

The manual is a page of its own and opens in another browser tab. For a quick question while you write there is **Help → Ask ScripToti** (F1).

**Help → Manual** opens the page in a new tab: your script stays where it is. After that ScripToti uses the same tab again. **Back to ScripToti**, at the top of the manual, closes it.

- The **contents** list the chapters in two parts: using the program, and the guide to screenwriting. On a phone, open them with **Contents**.
- **Search the manual** finds entries in your own words too. The `/` key takes you straight to the search.
- Every entry has an address: click its title and copy the one in the browser to send it to someone.

**Help → Ask ScripToti** (F1) answers without leaving the page: **Read it all** opens the whole entry in the window, **Open in the manual** shows it on its own page.

Both work offline too.

### Syntax check

Edit → Syntax check flags only actual formatting errors, such as a parenthetical beside a name, an unrecognized transition, or INTERIOR written out in full. It underlines them, and the Suggestions panel explains them with Go to, Fix, and Ignore. Correct text is not flagged.

**Edit → Syntax check** flags only **actual errors**: text that Fountain reads or prints incorrectly, or that breaks a clear screenplay rule. Correct text is never flagged, even if ScripToti would write it differently.

- a parenthetical beside the name instead of below it;
- (V.O.) or (O.S.) on a separate line, as though it were a parenthetical;
- a parenthetical at the end of a speech;
- transitions that are not aligned right (for example, Italian transitions without `>`) or that are read as character cues;
- headings written out in full (“INTERIOR,” “EXTERIOR”), which are read as Action;
- a paragraph starting with “The next day,” “Later,” or “Meanwhile” inside a scene already in progress: it usually needs a new heading;
- (MORE) typed manually; dual dialogue (^) with no preceding speech.

These are not flagged because they are valid: manually typed (CONT’D), alternative extension spellings ((VO), the Italian (voce fuori campo), (F.C.), and so on, headings without a time of day or INT./EXT. (INT./EST. in Italian), consecutive headings, long parentheticals, and V.O. for a character present in the scene.

The affected text is underlined. The **Syntax warnings** window (Edit menu, or its toolbar button) can be moved by its title bar and explains each issue. **Go to** takes you to it; **Fix** applies the correction (undo it with Mod+Z); **Ignore** hides it for this document. When you point at underlined text, the pointer changes: **right-click** it to open a small box with the explanation and the same buttons (Fix, Ignore, Explanation). Anywhere else, right-click opens the browser’s usual menu.

### Reporting a problem or suggestion

Help → Report a problem…: describe what happened. Your email is optional; include it only if you want a reply. Every report is read and considered.

**Help → Report a problem…** opens a short form. Choose whether you are reporting a problem, making a suggestion, or asking a question. Describe what happened, what you expected, and, if possible, the steps to reproduce it.

- Your **email is optional**. Include it only if you want to be contacted for more details or a reply.
- If you choose, the report includes **technical details** (version, browser, and system). Your document text is never sent.
- If you are offline, the report is saved and sent automatically when possible.

Reports go to the salvatorefrisina.com server and are not shared with anyone else.

### Keyboard shortcuts

The main shortcuts: Mod+S to Save, Mod+Z to Undo, Mod+F to Find, Mod+B/Mod+I/Mod+U for emphasis, Tab to change text type, and Mod+P for PDF. This help topic has the full list.

**File**

- Mod+O Open · Mod+S Save · Mod+Shift+S Save As · Alt+Shift+W Close project · Mod+P Export PDF

**Writing**

- Tab / Shift+Tab change text type; with suggestions open, Tab accepts the highlighted one (Esc closes the list) · Enter new paragraph · Shift+Enter line break within the same paragraph, or a parenthetical at the end of a dialogue line · Mod+Enter new page
- Mod+Z Undo · Mod+Shift+Z Redo
- Mod+B bold · Mod+I italic · Mod+U underline · Mod+Shift+K uppercase/lowercase
- Mod+F Find · Mod+Alt+F Find and replace

**Format**

- Alt+Shift+L align left · Alt+Shift+E center · Alt+Shift+J justify · Alt+Shift+I indent

**Revisions**

- Alt+Shift+R lock pages and scenes · Alt+Shift+V show highlights · Alt+Shift+H highlighter · Alt+Shift+G eraser (hold Alt to switch between them) · Esc closes the tool · Alt+Shift+A actor copies

**Comments and view**

- Mod+Alt+M add comment · Alt+Shift+C comments · Alt+Shift+N scene numbers · Alt+Shift+D dark theme

**Help**

- F1 Ask ScripToti

## Common problems

### The character name is not recognized

The name must be in UPPERCASE (at least two letters), followed by dialogue on a new line. If it still does not work, press Tab until you reach “Character” or put “@” before the name.

- Write the name **entirely in uppercase**, with at least two letters, and press Enter. The next line is for dialogue.
- The name must be on a line **by itself**, preceded by a blank line.
- For names with numbers, special characters, or lowercase letters, press Tab until you reach “Character,” or put `@` in front (`@Dr. House`).

See also “Character cues and dialogue.”

### I cannot leave dialogue

Enter ends the speech and switches to Action. From there, Tab offers a new character cue. Shift+Enter at the end of a line opens a parenthetical. In the middle of a line, it adds a plain line break within the same speech.

At the end of a speech, press Enter to end dialogue and move the caret to **Action**. On that empty Action, Tab offers a new Character, then Transition, Scene heading and Action. To add a parenthetical within the same speech, press Shift+Enter at the end of a line. In the middle of a line, Shift+Enter still adds a plain line break.

### The scene heading is not recognized

Start with “INT.” or “EXT.” (lowercase “int.” works too). Put the heading on its own line, preceded by a blank line. ScripToti also recognizes the Italian “EST.” prefix. Writing “INTERIOR” in full is not recognized; Syntax check can fix it.

- Start the line with `INT.`, the Italian `EST.`, `EXT.`, the Italian `INT./EST.`, or `I/E`. Lowercase works too: ScripToti makes it uppercase automatically.
- Put it on its own line, with a blank line before it.
- The full words “INTERIOR” and “EXTERIOR” are not recognized. Use abbreviations, or put a period in front (`.INTERIOR HOUSE`).
- You can always force it by pressing Tab until you reach “Scene heading.”

### The transition is not aligned right

Write the transition on its own line and press Enter. ScripToti recognizes it, even in lowercase, and aligns it right. For a transition it does not recognize, put “>” in front: “> FADE TO WHITE:”.

Common transitions (CUT TO:, FADE OUT., the Italian forms DISSOLVENZA A: and STACCO SU:, and the others listed under **Transitions**) are recognized when you press Enter at the end of the line, even if you typed them in lowercase. For a line that was already there, move to the end and press Enter, or use Syntax check. For a different transition, put `>` in front: `> FADE TO WHITE:`.

Without a blank line after the transition, it is mistaken for a character cue. Syntax check can fix both cases.

### A symbol (! @ > .) is visible in the text

Fountain symbols are hidden only at the start of a line. If you can see them, they are inside the text or combined, such as “@!”. Delete them and use Tab to change the type.

`!`, `@`, `.`, `>`, and `~` are hidden only as the **first character** of a line. If you see one, it is probably inside the text or next to another marker. Delete it and use Tab to choose the type.

Typing `!` at the start of a forced character cue or scene heading changes it to Action without leaving visible symbols.

### Empty pages, “1A” pages or “2-5” pages

Empty pages come from blank lines: delete them with Backspace. Pages 1A, 1B… and pages such as “2-5” come from locked numbering: if you do not need it, select “Numbering locked” at the bottom left and unlock it.

- An empty page holds blank lines: move above them and delete them with Backspace or Delete; the page disappears by itself.
- With **locked numbering** (Revisions) numbers stay fixed: emptied pages are combined with the page before (“2-5”) and extra text goes onto pages 1A, 1B… If you are not preparing a production revision, select **Numbering locked** at the bottom left, or choose Revisions → Unlock numbering: highlights stay.

### Saving asks for permission or fails

Allow your browser to change the file when it asks. Choose “Allow on every visit” if available. The file reconnects automatically when you reopen the app. If permission is needed, the browser asks when you first type or click. Meanwhile, your text is kept in browser recovery.

For safety, your browser asks for permission to change a file. If you choose **Allow on every visit** in Chrome's prompt, files reconnect automatically when you reopen ScripToti, without further prompts.

If permission has expired, the browser asks when you first type or click in the document. Choose **Allow**. You can also click **Save** (Mod+S) when the top-right status says “press Save to grant access” or “needs reconnecting.”

Your text is not lost: it is kept in browser recovery while you wait (File → Recovery…).

### The yellow browser recovery warning

Click the yellow ! next to File for details. If space for emergency copies is full, close the documents you’ve finished working on and select Retry recovery.

The yellow **!** next to **File** signals a problem with a browser copy. Click it for details. You can check the file’s save status in the toolbar.

When space for emergency copies is full, the document can still save to its linked file and to **File → Recovery…**. Close the documents you’ve finished working on. ScripToti frees space when Recovery already has an equally recent or newer copy of a closed document. Then select **Retry recovery**.

If storage is still full, use **File → Save As…** to save the document to a file. **File → Recovery…** lists the browser copies you can open.

### Sharing will not connect

If the status light is red, check your connection or VPN. You need internet the first time you open the shared document. If it says “no longer available,” the sharing session has been deleted.

- **Red, offline**: there is no connection. Changes will be sent automatically.
- **“the site is blocking this network (VPN?)”**: turn off the VPN or exclude the site from it.
- **“connecting…”** for a long time: the first time you open a shared document on a computer, you need internet.
- **“Sharing no longer available”**: the document is no longer shared on the server. Your file remains an ordinary copy.

## Guide: writing the scene

### Rule, habit, exception: how to read this guide

Almost no screenplay rule is law: a few let everyone do their job, many are habits of a country or an era. This guide tells you which is which.

The entries in this part use three words in a precise way:

- **Rule**: ignore it and readers or crew cannot work properly. Example: every change of place or time gets its own heading.
- **Habit**: almost everyone does it, but there are accepted alternatives. Example: bold scene headings.
- **Exception**, or license: you may break the habit when the reader understands at once and the story gains from it.

A license works when it is **clear**, **consistent** through the script and **rare**. If you have to explain it, it is not working.

When you enter a contest or apply for funding, follow its own rules, even where they contradict this guide. Rules, fees and deadlines change: where they matter, you will find the date they were checked.

Percentages come from an analysis of about a thousand feature and series scripts, nearly all in English: they describe usage, not an obligation.

### Phone calls and INTERCUT

If we see one side only, the person at the other end is (V.O.). If we see both places, introduce each with its heading, then write INTERCUT: from there dialogue runs without repeating headings.

First decide **what the audience sees**. There are three cases.

- **One side, and we do not hear the other**: write only the lines of the person in the scene, with the pauses in Action.
- **One side, but we hear the other**: the person at the other end is **(V.O.)**, because they are not in the scene’s location.

```fountain
INT. NORA'S KITCHEN - NIGHT

Nora picks up on the third ring.

DARIO (V.O.)
Are you alone?
```

- **Both sides**: open the first place, open the second, then declare the alternation.

```fountain
EXT. PHONE BOOTH ON THE PIER - NIGHT

Dario cups his hand over the receiver.

INTERCUT - NORA'S KITCHEN / PHONE BOOTH

NORA
Where are you?

DARIO
Where you left me.
```

**Rule**: both places must already have their own heading, because both have to be filmed. **Habit**: once in INTERCUT, the (V.O.) extensions disappear. A new heading ends it, or `END INTERCUT`.

**Exception**: when the alternation needs an exact rhythm (one face on one particular line), go back to full headings for that moment. Video calls follow the same logic: if the face appears on a screen, say so in Action and add “(on screen)” next to the name.

### Text messages, chats and emails

There is no single standard. A lone message sits in Action, in quotation marks. A long exchange is laid out like dialogue. Pick one way and keep it to the end.

**A single message** goes in Action, in quotation marks:

```fountain
Ida's phone buzzes. A text from Teo: "Don't come up."
```

**An exchange** reads better as dialogue, with a note next to the name:

```fountain
TEO (TEXT)
Don't come up.

IDA (TEXT)
I'm already at the door.
```

**Rule**: say once **how the audience sees it**: on the phone’s screen (an insert to be shot) or floating next to the character (a graphic). It changes the work on set and in post.

**Habit**: cut whatever is not needed, such as date, time and greetings. The audience has a few seconds to read: two short lines are already a lot.

**Exception**: if the character reads aloud, it is ordinary dialogue. If we hear the sender’s voice, it is (V.O.).

### Text on screen: SUPER, title cards, inserts

Text laid over the picture is introduced with SUPER:. A title card is text on a plain background. An insert is a real object, shot in close-up.

- **SUPER:** the text sits over the picture. It is added in post.

```fountain
A harbor under snow.

SUPER: "Trieste, January 1954"
```

- **TITLE CARD:** (or `CARD:`) text on black or on a plain background, with no picture underneath.
- **INSERT**: a letter, a newspaper, a sign. It exists in front of the camera, so someone has to make it.

```fountain
INSERT - THE LETTER

"Come back before the frost."

Marta folds it in four.
```

**Rule**: give the **exact** wording, in quotation marks. Whoever prepares the graphic or the prop copies it from there.

**Habit**: put date and place on screen only when the audience cannot work them out otherwise. A scene heading is not visible: if you write `DAY (1954)`, viewers do not know until you show them.

In television you will also find **CHYRON**, from the name of a titling machine: it means the same as SUPER.

### Foreign languages and subtitles

Write the line in the script’s language and note outside it that another language is spoken: “(in German; subtitled)”. Use the original words only when their sound matters or they are very short.

There is one question to settle: **does the audience have to understand the words?**

- **They do**: write the line in the script’s language, with a parenthetical.

```fountain
GRETA
(in German; subtitled)
The bridge won't hold.
```

- **They do not**: write the foreign phrase, or describe it in Action: “Greta shouts something in German. Nobody understands.”
- **The whole scene is in another language**: say it once in Action, “German dialogue is subtitled”, and do not repeat it.

**Dialects and accents**: give the origin when you introduce the character, choose a few real words and keep the rest readable. Spelling every line phonetically is tiring and often sounds like caricature.

**Sign language** is written as dialogue, with the parenthetical “(in sign language)” and a note about subtitles.

**Where it applies**: many European co-productions also ask for a complete English version of the script. That is a separate translation, not a bilingual text.

### Flashbacks and time jumps

Declare the jump in the heading, “INT. SCHOOL - DAY (FLASHBACK)”, and close it with “END FLASHBACK” or with a clear new heading. If the film alternates two eras, the year in the heading is enough.

```fountain
INT. SCHOOL - DAY (FLASHBACK)

Vera, seven, hides a notebook under her desk.

END FLASHBACK

INT. COURTROOM - DAY

Vera, grown up, grips the same notebook.
```

**Rule**: the reader must know **when it starts and when it ends**. How you say it is a habit: in brackets in the heading, or on a line of its own.

- **Several scenes in a row in the past**: `BEGIN FLASHBACK` before the first, `END FLASHBACK` after the last. The headings in between stay normal.
- **Two eras through the whole film**: give the year, `INT. SCHOOL - DAY (1987)`. They are not flashbacks but two storylines.
- **A flash of a few seconds**: one line of Action, “FLASH: the notebook burning”, with no new scene, if it is footage we have seen or a single image.

**When to use it**: when it shows something that changes the present. If it only explains the past, first try to bring it out through conflict in the scene.

In ScripToti `END FLASHBACK` and `BACK TO PRESENT` stay on the left, as Action: see “Transitions”.

### Dreams, visions and fantasies

If the audience should know at once, say so in the heading: “(DREAM)”. If they should find out later, write the scene as real and reveal it at the exact point where the audience understands.

**Rule**: a script gives readers information in the **same order** the audience gets it. That includes deceptions.

- **Declared dream**:

```fountain
INT. AQUARIUM - NIGHT (DREAM)

The fish swim outside the tanks.
```

- **Surprise dream**: a normal heading, then the reveal on waking.
- **A vision inside a real scene** stays in Action. Say who sees it: “Only Bruno sees the water rising.”

**Exception**: in a production script each department must know what it is preparing. When the text goes into production, the (DREAM) label is added even if the reading draft left it out.

**Common risk**: a dream that cancels what we have just watched. It works if it leaves a consequence in the character or in the story.

### Montage and series of shots

A MONTAGE joins images from different times or places to compress a process. A SERIES OF SHOTS shows several details of one moment. List the images, one per line, and mark the end.

```fountain
MONTAGE - ELSA LEARNS TO DRIVE

- The car stalls at the lights. Horns.
- Elsa parks between two bins. She flattens one.
- Motorway. Elsa sings.

END MONTAGE
```

**Montage or series of shots?** The classic distinction: a montage covers a **span of time**, a series of shots stays **inside one action**. In practice the two terms are often swapped: what matters is that the images are clear.

**Rule**: every image in a different place still has to be filmed. In production the places become scenes with their own numbers.

**Habit**: three to seven images, each with a small change. If nothing is missing when you take one out, take it out.

**Exception**: you can avoid the word MONTAGE and write a run of short headings. That is the best choice when there is dialogue in between.

In ScripToti `MONTAGE` and `MONTAGGIO` in capitals open a scene: see “Scene heading (slugline)”.

### CONTINUOUS, LATER, SAME TIME

CONTINUOUS means the action flows from one scene into the next without a break. LATER: same place, time has passed. SAME TIME: elsewhere, at the same instant. Otherwise DAY or NIGHT is enough.

**Rule**: DAY and NIGHT are for whoever schedules the shoot and the light. The other terms are for the reader.

- **CONTINUOUS**: Lea leaves the kitchen and we follow her into the hallway, without a second’s break.

```fountain
INT. HALLWAY - CONTINUOUS

Lea kicks off her shoes and runs.
```

- **LATER**, `MOMENTS LATER`: same place, time has passed.
- **SAME TIME**: another place, while the previous scene is happening.
- **DAWN, DUSK, EVENING**: only if the light really matters. Dawn and dusk last minutes and cost money: each one is a request to production.

**How common it is**: in the scripts analyzed, about four in ten use CONTINUOUS at least once, and almost one heading in five gives no time of day at all.

**Exception**: when the time is obvious from the scene before, many recent scripts leave it out. In production it must be there: whoever builds the schedule reads headings one by one, out of order. Some productions write `DAY (CONTINUOUS)` for this very reason.

### Cars, thresholds and INT./EXT.

Use INT./EXT. when the camera is both inside and outside, as in a moving car. If we stay in the cabin it is INT. CAR, even with the road going by.

```fountain
INT./EXT. PIERO'S CAR - NIGHT

Piero drives with the lights off. Outside, the road is empty.
```

- **Always inside**: `INT. PIERO’S CAR - NIGHT`. Add “moving” in Action, or in the heading if it changes how the scene is shot.
- **Inside and outside**: `INT./EXT.` (or `I/E`).
- **At a window**: what counts is where the camera is. If we look out with Ada from the room it is INT.; if we spy on her from the street it is EXT.
- **On a doorstep**, with half the scene on each side: INT./EXT. avoids chopping the dialogue.

**Rule**: if the character gets out and the scene goes on in the street, you need a new heading.

**Place within a place**: from general to specific, always in the same order: `INT. FERRY - CABIN 12 - NIGHT`. Keep the same name throughout: “PIERO’S HOUSE” and “PIERO’S PLACE” become two locations in the breakdown.

### Introducing a character

On first appearance the name goes in CAPITALS in Action, with an age and one trait that can be seen or acted. After that, the name is written normally.

```fountain
A woman counts coins on the counter: OLGA FERRI, 60, good coat, broken shoes.
```

**Rule**: describe what **can be seen or read in behavior**. “She lost her son two years ago” cannot be filmed.

- **Age**: exact (`34`) or a range (`30s`). Casting needs it.
- **One telling detail** is worth more than height and eye color, which tie down the casting.
- **Small parts**: a role and one trait are enough: “a BARTENDER who never looks up”.

**Exception**: an unfilmable phrase is fine if it gives the actor a direction in a few words: “Olga, 60, done apologizing”. One per character, no more.

**Where it applies**: capitals on first appearance are an American practice that became international. Older Italian scripts often lack them. If a character is heard before being seen, the capitals go to the first time they are **seen**.

### Capitals, bold and underlining in action

Capitals are required only for headings, names above dialogue and transitions. In action they mark a character’s first appearance and, sparingly, a decisive sound or object.

- **Always**: scene headings, the name above a line, transitions.
- **Usually**: a character’s first appearance in Action.
- **Optional**: a sound, an effect, an object the audience must notice.

```fountain
Darkness. Then a THUD, from upstairs.
```

**Historical variation**: American studio shooting scripts capitalized every sound, prop and camera move so each department could find its own. The breakdown does that job today, and a reading draft no longer needs it.

**Exception**: some writers use capitals and bold as rhythm, above all in action scenes. It is an accepted choice of style, as long as a page has no more than two or three.

**Multi-camera sitcoms**: all Action is in capitals, as a rule of that format. See “Sitcoms: single camera or multi-camera”.

### Camera moves: should you write them?

Usually not: in a reading draft, suggest the shot through the writing. A single detail on its own line already reads as a close-up. Use the technical term only if the story is unclear without it.

Compare:

```fountain
CLOSE UP on Rita's hand. PAN to the key.
```

```fountain
Rita's hand shakes.

Under her fingers, a key.
```

Two separate lines make us see two shots, and how to film them stays open.

- **One paragraph, one image**: a new paragraph works like a cut.
- **Word order** is the order of the gaze: what you name first is seen first.

**Exception**: write the move when it is **storytelling**: “The camera pulls back and we discover the room is on a stage.”

**“We see”, “we discover”** are not forbidden. Use them to reveal something, not to open every sentence.

**Where it applies**: American studio scripts up to the 1950s, and the Italian “technical script”, listed every shot. Today the director adds them, in a separate document. People who write and direct their own film can take more liberties.

### Point of view (POV) shots

A POV shot shows what a character sees, from their exact position. Declare it with …’S POV, describe it, and close it by returning to the scene.

```fountain
Irma puts her eye to the peephole.

IRMA'S POV

The landing, distorted. Nobody. Then a glove covers the lens.

BACK TO IRMA

stepping away.
```

**Rule**: it stays in the same scene, so it is not a new heading. The exception is a different place, such as the house opposite seen through binoculars: if it is shot separately, it will get its own number in production.

**When you need it**: only if it matters that the gaze is **that character’s**. Otherwise “Irma sees a glove” is enough.

**Narrative point of view** is something else: it means we know only what that character knows. You get it by choosing scenes, without writing POV.

If ScripToti reads the all-capitals line as a character name, press Tab until you reach Action or put `!` in front.

### Sounds, music and songs

Sounds go in Action, only when they tell us something. Mention music if the characters hear it or the scene depends on it. Naming a real track does not give you the right to use it.

- **A sound that tells a story**: “A dog barks. Then stops dead.” You do not need to write background traffic.
- **Music in the scene** (diegetic): it comes from a radio, a band, a neighbor. Write it, because the characters react to it.
- **Score** (non-diegetic): normally left out. The editor and the composer choose it.

```fountain
On the radio, a crackling waltz. Celso turns it down.

CELSO
~One more day, and then the snow
```

**Existing tracks**: you may name them, but using them in the film needs the rights to both the composition and the recording. Describe the kind of track, “a slow Sixties ballad”, unless that title is essential. Do not copy the lyrics of a protected song.

**Musicals**: sung lines are laid out as dialogue, often in italics or capitals. In ScripToti start each line with `~`.

**Silence** is a sound too. “Silence. Only the fridge.” works better than “nothing can be heard”.

### Beat: a pause and a dramatic unit

Beat has two meanings. On the page it is a short pause: “(beat)” or a gesture in Action. In structure it is the smallest unit of story, the point where something changes.

**1. The pause**

```fountain
SAVERIO
Of course I believe you.
(beat)
Why wouldn't I?
```

You will see `(beat)`, `(pause)` or `(then)`. A gesture often says more: “Saverio stirs his cup. It is empty.”

**2. The dramatic unit**. Within a scene the beat changes when a character changes tactics: first they ask, then they plead, then they threaten.

**3. The beat sheet** lists the turning points of the whole story, one line each. It comes before the outline.

**Habit**: few written pauses. If every line has one, actors stop reading them.

### MOS and scenes without sound

MOS means filmed without synchronized sound: we see characters talking but cannot hear them. In a reading draft, plain words are clearer.

MOS is an American set term. In a script it says the voices are not heard:

```fountain
Behind the glass, Tullio and the lawyer argue. We can't hear them.
```

**Origin**: uncertain. The story of the German director who said “mit out sound” is often repeated but undocumented. One technical explanation is “motor only sync”.

**Where it applies**: the United States and international sets. In Italy crews say “ripresa muta”.

**Do not confuse** MOS with a scene without dialogue: there we hear sounds, but nobody speaks.

### How much action to write: paragraphs and white space

Present tense, only what can be seen and heard, in paragraphs of 3 or 4 lines at most. Each time the eye moves to something else, start a new paragraph.

**Rule**: present tense, third person, only things that can be filmed or recorded.

**Habit**: three or four lines per paragraph. Fast readers skip a ten-line block, and people who select scripts read fast.

- **Before**: “As it is beginning to rain outside, Livio, who is very tired, is slowly walking towards the table.”
- **After**: “Rain. Livio drags himself to the table.”

Look for the **exact verb** instead of a verb plus an adverb: drags, slinks, bursts in.

**Exception**: a dense page can be deliberate, to give the weight or slowness of a place. One page, not twenty.

**Where it applies**: lean writing is today’s American practice. In France and Italy a more descriptive page is accepted, above all in auteur cinema. Studio scripts of the 1940s were far more detailed.

On average, a little over half the lines in the scripts analyzed are dialogue.

### How many parentheticals to use

As few as possible: only when the line would be misread without it, or to say who is being addressed. If it describes a longer action, move it to Action.

**You need one** in three cases: the tone is the opposite of the words, the person being addressed changes, there is a small gesture inside the line.

```fountain
MIRTA
(smiling at the customer, hissing to Pino)
Shut that door.
```

**You do not** when it repeats the line: “(angrily) I hate you!”.

**Test**: take it out. If the meaning holds, leave it out.

**Habit**: one short line, lower case, no full stop. Never at the end of a speech in American feature scripts.

**Exception**: animation and television use more of them, because voices are often recorded one at a time and the actor does not have the scene in front of them.

### A character with several ages or names

One actor, one name. If different people play the ages, tell them apart: “YOUNG EMMA”. If the name is discovered later, mark the change once and then use only the real one.

**Rule**: the name above a line tells us **who performs it**. Two performers, two names.

- **Different ages**: `EMMA` for the main age, `YOUNG EMMA` or `EMMA (AGE 10)` for the others.
- **A name learned later**: call him `MAN IN THE HAT` while the audience knows nothing more, then:

```fountain
The man in the hat shows a badge. He is INSPECTOR GALLO.

INSPECTOR GALLO
Take a seat.
```

- **Secret identity**: if the audience already knows it, always use the same name. If it is a surprise, keep the two names apart until the reveal.

**Exception**: when the twist is delicate and the script goes to many people, some writers keep one neutral name to the end.

In ScripToti filters, actor colors and suggestions work on the name: two spellings are two characters. To merge them, see “Renaming a character”.

### Crowds, groups and overlapping voices

If the words matter, give the line to a character, even without a proper name: “WOMAN IN LINE”. If only the noise matters, Action is enough: “The crowd protests”.

- **Background noise** stays in Action. It is recorded separately.
- **A voice that stands out**: `VOICE FROM THE CROWD`, `WOMAN IN LINE`, `OFFICER 2`. Anyone with a line is a part, not an extra, and the difference costs money.
- **All together**: `CROWD` or `ALL` above the line.
- **Two people at once**: dual dialogue, side by side on the page.

```fountain
LUPO
You broke it!

SARA ^
It was already broken!
```

- **They interrupt each other**: end the broken line with a dash and start the next. An ellipsis means a voice trailing off instead.

**Ad lib** goes in Action, “ad-lib greetings”. Use it for filler, never for something the story needs.

A whole page of dual dialogue is hard to read: use it at the point of collision, then return to ordinary dialogue.

### Scenes without dialogue

Write a chain of actions, each caused by the one before, in short paragraphs. If the reader can say what the character wants without anyone speaking, the scene works.

```fountain
INT. NILDE'S BEDROOM - MORNING

Nilde makes the bed. Only her side.

She smooths the other pillow. Stops.

She puts it in the wardrobe.
```

Three actions, one change, no explanation.

**Practical rule**: **objects** carry the meaning. A pillow, a key, an extra plate on the table say what the character does not.

**Length**: in these scenes “one page, one minute” easily breaks down. “She waits for dawn” is one line and can last a minute. If duration matters, make it felt with paragraph breaks.

**Exception**: if a whole sequence is silent by choice, say so once at the start, “The entire sequence is without dialogue”: readers will not think you forgot.

### When to write transitions

Almost never: a new heading is already a cut. Write a transition when the way we pass from one scene to the next tells us something.

- **CUT TO:** the cut is implied, so you can always take it out.
- **SMASH CUT TO:** a sudden jolt: from silence to uproar, from a promise to its denial.
- **MATCH CUT TO:** two images joined by a shape, a gesture or a sound. Describe both images, or the link is lost.
- **JUMP CUT TO:** a leap forward within the same framing.
- **DISSOLVE TO:** one scene melts into the next: time passing.
- **FADE OUT.** closes an important block, or the film.

```fountain
Ugo flips the coin into the air.

> MATCH CUT TO:

EXT. FIELD - NIGHT

The full moon.
```

**Historical variation**: until the 1960s CUT TO: or DISSOLVE TO: closed almost every scene. Today a page with three transitions looks dated.

**Habit**: `FADE IN:` at the start and `FADE OUT.` at the end are still common, but not mandatory.

### Split screen and simultaneous action

Declare a split screen and describe it side by side. Two simultaneous actions in different places are usually written as short alternating scenes: the reader takes them in together.

```fountain
SPLIT SCREEN

LEFT: Agata packs a suitcase.

RIGHT: Renzo lays the table for two.

END SPLIT SCREEN
```

- **Parallel action**: short alternating scenes, each with its heading. Make them shorter as tension grows.
- **INTERCUT**: when there are two places and the exchange is rapid. See “Phone calls and INTERCUT”.
- **In the same place**: one action in the foreground, one behind. The usual abbreviations are `f.g.` and `b.g.`, but “in the background” is clearer.

**Rule**: even in a split screen each side has to be filmed, so both places must be identifiable.

### Opening titles, end credits and scenes within them

Normally you leave them out: where titles fall is decided in the edit. Mark them only if the images under the titles are part of the story, with BEGIN TITLES and END TITLES.

```fountain
BEGIN OPENING TITLES

EXT. RAILWAY - DAWN

A riderless bicycle rolls down the embankment.

END OPENING TITLES
```

- **The film’s title** at an exact point: `OVER BLACK, THE TITLE: …`, in Action. It helps when the title lands like a line of dialogue.
- **A scene during or after the end credits**: write it after the ending and say where it falls.
- **Series**: mark the title sequence with one line, `MAIN TITLES`, after the opening scene.

**Do not confuse** film titles with the script’s own title page, which gives title, authors, draft and contacts: see “Title page”.

### Chases, fights and action scenes

Tell the turns, not the blows. Short sentences, one per image, and in every paragraph the situation changes: who is ahead, what has broken, what is left to lose.

```fountain
The van cuts the corner. Bice goes wide.

She skids. The wall. The mirror flies off.

Ahead, the level crossing starts to come down.
```

**Rule**: clear geography. Before you start, say in one line where everyone is and what the way out is.

- **A simple goal** (reach the train) makes any chaos readable.
- **Different places**: short headings, even without the time of day if it stays the same.
- **Fights**: three or four decisive moments. The stunt team does the choreography.

**Careful**: “The two armies clash” is one line and ten minutes of film. If the script is used for a budget, give the scale: how many people, which vehicles.

**Exception**: in action films some writers use one-word lines and capitals for rhythm. It works as long as we know where we are.

### What makes a scene work

Someone wants something, something stands in the way, and by the end the situation is different. If nothing changes, the scene can be cut or merged with another.

Four questions to ask of every scene:

- **Who wants what**, here and now?
- **What is in the way**: a person, a place, themselves?
- **What is different** at the end from the beginning?
- **What would happen without it?** If the answer is “nothing”, take it out.

**Enter late, leave early**: start at the moment closest to the conflict and end before the tension dissolves. Greetings, coffee and “may I come in?” usually stay out.

**Exception**: there are scenes of rest, mood or mourning. They change little in the plot and a lot in the viewer. They earn their place if they come **after** something.

**Where it applies**: the idea that conflict is always the engine is strong in American manuals. Other traditions rely more on observation, waiting and contrast: see “Story structures”.

These are tools for rereading, not a recipe: use them when a scene does not work.

### Tension, suspense and surprise

Suspense comes from what the audience knows and the character does not. Surprise comes from what nobody knows. To tighten a scene, give the audience the information first, then make them wait.

- **Suspense**: we see the suitcase under the table; the diners do not. Every trivial remark becomes dangerous.
- **Surprise**: the suitcase explodes and nobody knew. It lasts a moment.
- **Mystery**: the character knows more than we do.

**To tighten an existing scene**: set a deadline; remove a way out; give the character something to hide; stretch the wait before the act, not after it.

```fountain
Lena smiles at the policeman.

Behind her, a corner of the envelope sticks out of the bag.

POLICEMAN
Lovely day.
```

**Setup and payoff**: a twist holds if, looking back, the clues were there. Show the element twice before using it, the first time under another pretext.

**Exception**: in comedy the same mechanism gets laughs. Only the stakes change.

### Dialogue: subtext, voice and information

Characters speak to get something, not to inform the audience. What they really want stays under the words. Cover the names: if you cannot tell who is speaking, the voices are too alike.

**Subtext**: what is said differs from what is meant.

```fountain
GINO
You changed the curtains.

PIA
The old ones smelled of smoke.

GINO
I quit.
```

They talk about curtains. They are talking about getting back together.

- **Information**: pass it through a quarrel, a request, a lie. “As you know, you are my brother” is only ever said by the writer.
- **Length**: in the scripts analyzed, a speech usually takes about two lines.
- **A voice of one’s own**: rhythm, words avoided, a habit of answering or dodging. Not everyone needs a tic.
- **Monologue**: it works if the speaker changes their mind or discovers something while speaking. Break it up with the others’ reactions.

**Test**: read aloud. Where you stumble, the actor will stumble.

**Exception**: in some comedies, filmed plays and series, characters say everything openly, and the pleasure is in the speed.

### Story structures

The most widely used has three acts: setup, confrontation, resolution, roughly a quarter, a half, a quarter. It is a tool for finding your way, not an obligation: there are sequence, episodic, ensemble and circular structures.

- **Act one** (about a quarter): the world, who lives in it, the **inciting incident** that breaks the balance.
- **Act two** (about half): attempts and growing obstacles. Around the middle, a turn often changes the question.
- **Act three** (about a quarter): the hardest choice, the **climax**, the consequences.

**Other structures**

- **Sequences**: eight blocks of 10-15 minutes, each with its own goal. It helps when act two sags.
- **Four parts** (the Japanese kishōtenketsu): introduction, development, unexpected turn, reconciliation. It does not need an antagonist.
- **Episodic, ensemble, circular, in reverse**: common in European, Asian and Latin American cinema.

**Historical variation**: the three-act division of screenwriting manuals spread from the late 1970s. Many earlier films fit it only in hindsight.

**Where it applies**: American readers and producers often think in acts and pages. In Europe the talk is more about characters and point of view. Knowing the three acts helps even those who do not use them.

## Guide: documents, production and rights

### Logline and pitch

One or two sentences saying who the protagonist is, what they must achieve, what stands in the way and what they risk. No proper names and no ending.

Starting pattern: **when** (event), **a** (protagonist with a trait that matters) **must** (goal) **before / despite** (obstacle and stakes).

**Example**: “When the river floods the town archive, a notary who once forged a will must recover a single file before the rescuers do.”

- **The trait** should pull against the goal.
- **The irony** of the reversal is what makes the idea stick.
- **The ending** is not revealed in a logline. In a synopsis it is.

A **tagline** is something else: the slogan on the poster, “Water gives everything back”.

A **pitch** is the spoken or written presentation: logline, why this story, why you, tone and references.

**Exception**: for an ensemble film or one without a single goal, the logline describes the situation and the question that holds it together.

### Story, synopsis, outline, treatment

A synopsis sums up the story, ending included. An outline breaks it into scenes. A treatment tells it in full, almost without dialogue. Then comes the screenplay. In Italy a short prose version, the soggetto, comes first.

- **Soggetto** (Italy): the whole story in prose, in the present tense. From a few pages to about twenty, depending on who asks.
- **Synopsis**: half a page or a page, **including the ending**.
- **Outline**, or step outline: the list of scenes in order, one or two lines each. It lets you move and cut without pain.
- **Treatment**: the story scene by scene in prose, with mood, action and very little dialogue. Often 20-40 pages.
- **Screenplay**: complete scenes, action and dialogue.

**Length unit**: Italian rules count in “cartelle”, 1,800 characters including spaces (30 lines of 60), not in pages.

**Differences between countries**: in Italy the soggetto is a recognized work, with its own author in the credits and in law. In the United States the nearest thing is the `story`, and `treatment` covers texts of very different lengths, even two pages. If someone asks for a treatment, ask how many pages.

**Example** (December 2026): Italy’s Solinas Prize asks its finalists for an outline of at least 40 points. Lengths change with each edition: always read the rules.

### How many pages a script should have

For a feature, usually 90-120 pages: comedy and horror nearer 90-100, drama nearer 110-120. Above 120, readers start out wary, above all if they do not know you.

**In the scripts analyzed** the middle half falls between 94 and 126 pages, centerd on 109. Scenes usually number between 75 and 163, centerd on 120. Many are production scripts of films already financed: a newcomer has less room.

- **Feature**: 90-120 pages.
- **One-hour episode**: 45-63. **Half-hour comedy**: 22-35. See “TV series: acts, teaser, tag”.
- **Short film**: as many as it needs, preferably under 15.

**Where it applies**: page count only means something with standard layout. ScripToti uses A4, which holds a few more lines than US Letter: the same text comes out slightly longer in the United States.

**Exception**: reputation and genre count. A historical epic often passes 130 pages; an almost silent film may have 60.

**Contests**: the limit is in the rules. For example, the 2024 rules of the Academy’s Nicholl Fellowship accepted 70 to 160 pages.

### Is one page one minute?

It is a useful average over a whole script, and wrong for any single page. Fast dialogue runs under a minute a page; action described in a few words runs much longer.

**Where it comes from**: American layout, with a fixed-width font and fixed margins. That is why changing font or margins makes the count useless.

- **Rapid dialogue**: as little as 40 seconds a page.
- **Action, battles, landscapes**: one line can be worth minutes.
- **Television animation**: often close to two pages per finished minute.

**For a real estimate**: read the script aloud with a stopwatch, acting the pauses and imagining the action. On a production the script supervisor does this: it is called timing the script.

**Where it applies**: with the two-column layout the ratio is different. In Japan, where scripts are written on squared paper, people count characters: usually about 400 to a minute.

### Spec script, reading draft and shooting script

A spec script is written on your own initiative to be read and sold: no scene numbers, no technicalities. A shooting script is the same text approved and locked for filming, with numbers, revisions and added pages.

- **Spec script**: nobody commissioned it. It must flow. No scene numbers, no (CONTINUED), very few transitions.
- **Commissioned script**: same look, but with drafts and deadlines set by contract.
- **Shooting script**: numbered scenes, locked pages and scenes, marked changes. It is a working document for every department.

**Common trap**: scripts found online are almost always production drafts or transcripts. Copying their numbers and abbreviations in a first draft is a beginner’s mistake. Of those analyzed, about three in ten have numbered scenes.

**In television** “spec” can also mean a sample episode written for an existing series.

**Where it applies**: the spec market is mainly American. In Italy and much of Europe people more often start from a short prose story, and the script is written after an option or with development funding.

In ScripToti you move into production by closing the padlock: see “Locking pages and scene numbers (1A, 2B…)”.

### When to number scenes

Not in a reading draft. Scenes are numbered when the script goes into production, and from then on the numbers never change: added scenes take a letter.

**Why wait**: a number serves the schedule, costumes, sound, the edit. While you are still moving scenes, a changing number only causes confusion.

**Why it never changes again**: if scene 40 becomes 41, every sheet already printed is wrong. So between 40 and 41 comes **40A**, and a scene that is removed leaves its place empty.

**Where it applies**: this is American practice. In Italy and France scenes are often numbered from the first drafts, because people refer to them by number in meetings. In the United States numbers look out of place in a spec script.

**Exception**: if you are producing your own film, number whenever you like, as long as you lock the numbers before giving the script to the crew.

In ScripToti Alt+Shift+N shows or hides the numbers without touching the text. The padlock locks them.

### Revision colors and A pages

After the lock, each round of changes is issued on a different color of paper: white, blue, pink, yellow, green, goldenrod, buff, salmon, cherry. Only the changed pages are handed out.

**Most common order in the United States**: white, blue, pink, yellow, green, goldenrod, buff, salmon, cherry. Then it starts again: second blue, second pink…

**What it is for**: anyone holding the script sees at once whether it is the latest version. An asterisk in the margin marks the changed line.

**A pages**: if page 12 grows, the extra text goes on 12A, so page 13 is still page 13.

**Where it applies**: the United States and international productions. Some series use their own order, and in the United Kingdom the sequence may differ. In Italy draft and date are often enough. The right order is the one the production sets.

**Today** scripts travel as PDFs: the color goes in the header or as a background, but the principle stands.

In ScripToti changed lines carry a **gray band** instead of an asterisk, and you can export **marked pages only**. Paper color is not handled: choose it when printing. See “Revisions: lock, highlighter and eraser”.

### OMITTED and moved scenes

OMITTED holds the place of a scene that was removed once the numbers are locked. That way nobody looks for it, thinking of a printing error.

**Rule**: the number of a removed scene is **never reused** in that script. If it came back on a different scene, the breakdown and the footage would get mixed up.

**Moved scene**: the safest practice is to mark the old one as omitted and give the new position a new number with a letter.

**Restored scene**: it takes back its former number.

**Before the lock** you need none of this: just delete the scene.

In ScripToti, with the padlock closed, a line with the number and “OMITTED” appears by itself where the scene was, on screen and in the PDF.

### Why Courier 12, margins, A4 and Letter

In Courier 12 every character has the same width: ten to the inch, like a typewriter. It makes pages comparable with one another. Europe uses A4 paper, the United States uses Letter.

**Rule** when submitting a script: Courier (or a sibling such as Courier Prime), 12 point. Many contests ask for it, including the Nicholl Fellowship.

- **Wider left margin**: about 1.5 inches (3.8 cm) in the American standard, to leave room for the brads.
- **Dialogue**: a narrow central column of about 35 characters.
- **Letter** (8.5 × 11 in) is wider and shorter than **A4** (21 × 29.7 cm). An A4 PDF read in the United States is no problem; printed, it may be scaled down.

**Never** squeeze margins, line spacing or font to save pages: script readers notice at once.

**Exception**: synopses, treatments and series bibles can use any readable font.

ScripToti already uses a fixed-width font, A4 paper and standard margins: see “Page setup and margins”. Letter size is not available today.

### Delivering a script

One PDF, a title page with title, authors, contacts and draft date, no scene numbers for a first read. Then one more read for typos only.

- **PDF**, never an editable file, unless they ask.
- A clear **file name**: `Title - Surname - 2026-12.pdf`.
- **Title page**: title, “Written by”, authors, source work if any, contacts. No pictures, quotations or registration numbers unless requested.
- **Anonymous contests**: take names off the title page **and out of the file name**.

**Final read**

- names always spelled the same way, places included;
- every change of place or time with its heading;
- the first ten pages without a typo: they decide whether people read on;
- working comments and highlights kept out of the PDF.

In ScripToti, **Edit → Syntax check**, **View → Spellcheck** and **File → Export PDF** can help.

### Breakdown, page eighths and hidden costs

A breakdown lists, scene by scene, everything needed: characters, extras, props, vehicles, effects. Scene length is measured in eighths of a page, to estimate how much can be shot in a day.

**Eighths**: the page is divided into eight imaginary strips of about an inch. A half-page scene is 4/8; a tiny one still counts as 1/8.

**What weighs most**: night exteriors, children and animals, crowds, water, moving vehicles, period settings, and every **change of location**.

**How to lighten it without changing the story**

- merge two places that do the same job;
- ask whether it has to be night;
- move a big event off screen, and show the reaction;
- give a minor part’s line to a character who is already there.

**When to think about it**: not in the first draft, unless you are writing for a stated budget. In rewriting, always.

**Rule**: one name for each place and each important object. A breakdown is made by searching for words.

### Series bible, concept and pilot

The bible explains how the series works: world, tone, characters, the engine of the episodes, the season’s arc. The pilot is the first episode written in full, and proves that it works.

**What it usually contains**

- logline and concept on one page;
- tone, genre, format (how many episodes, how long);
- characters: what they want, what they hide, how they are connected;
- the **engine**: why there can be one episode after another;
- short episode stories and the season’s arc; an idea for later seasons.

**Length**: 5 to 30 pages. For a first approach, keep it short.

**Where it applies**: in Italy and Europe the bible is often delivered **before** the scripts, to obtain development. In the United States the written pilot weighs more, with a `pitch deck`; “series bible” also means the internal document that keeps a running series consistent.

**Common mistake**: telling only the past of the world. Readers want to know what happens **every week**.

### Getting read: agents, producers, contests

First you need a finished, rewritten script, preferably two. Then a short email to people who have already made similar work. Contests, labs and short films you have shot open more doors than a hundred cold emails.

- **A script that is ready**: after a yes, the most common request is “what else do you have?”.
- **The email**: who you are in one line, logline, why them, an offer to send the text. No unrequested attachments: many companies delete them unopened, partly to avoid plagiarism claims.
- **Who to**: read the end credits of films close to yours and note production companies, executives and writers.
- **Contests and labs**: the ones that count have a recognizable jury and meetings with producers. Be wary of high fees and promises of “important” readers without names.

**Where it applies**: in the United States an `agent` and a `manager` are different, the first negotiates contracts, the second looks after the career, and many companies read only scripts sent by them. In Italy there are fewer agencies and direct contact with producers is more common.

**Rule**: a representative earns a percentage of your fees, usually 10 percent. If they ask for money up front to read or represent you, walk away.

Before signing an option or a transfer of rights, have the contract read by someone who knows copyright law: length, payment, what happens if the film is not made.

### Credits: story by, screenplay by, written by

“Written by” joins story and screenplay. If different people wrote them, the credits are separate: “Story by”, “Screenplay by”. In American credits “&” means a team writing together, “and” means people who worked at different times.

- **Written by**: the same credit for story and screenplay.
- **Story by** and **Screenplay by**: separate credits.
- **Based on**: the source work, with title and author.

**United States**: on films under a WGA contract the guild decides the final credit, by its own rules. “Anna Rossi **&** Ugo Bianchi” are a team; “Anna Rossi **and** Ugo Bianchi” wrote separately.

**Italy**: copyright law (633/1941, article 44) treats as co-authors of a film the writers of the story and of the screenplay, the composer of the music and the director. The difference between “&” and “and” has no codified meaning.

**Practical advice**: if two of you write, put your shares in writing **beforehand**, and what happens if one leaves. A contract needs someone who works in copyright law: this entry is only for orientation.

### Protecting your work: registration and deposit

Copyright exists as soon as you write, with nothing to register. A deposit proves the work existed on a given date. In Italy the usual one is SIAE’s service for unpublished works, valid for five years and renewable.

**SIAE, unpublished works**: open to non-members too. In December 2026 its official page lists €72 for members, €144 for others, €288 for companies. It lasts five years. Check `siae.it` before paying: fees and procedures change.

**What it proves**: that the text existed on that date. By itself it does not prove who wrote it or how original it is.

**Other ways to get a certain date**: a digital timestamp, a certified email sent to yourself, private deposit services. Italy’s General Public Register, kept by the Ministry of Culture, has its own rules and is meant for published works.

**United States**: the `Copyright Office` is the registration that counts in court; the WGA registry only proves a date.

**Ideas are not protected**, their expression is: the more developed the text, the easier to defend.

**Useful habit**: keep dated drafts and the emails you sent them with. In a dispute they count as much as a deposit.

This entry gives orientation, not legal advice.

### Funds and calls for screenwriting

The call matters more than any manual: follow lengths, documents and declarations to the letter. In Italy the national reference is the Ministry of Culture’s selective contributions, writing strand.

**Italian Ministry of Culture, selective contributions 2026, writing** (checked in December 2026): €10,000 to €20,000 for original projects or adaptations in Italian, for works over 52 minutes. Two windows a year, June and October. Official text at `cinema.cultura.gov.it`.

**Careful with AI**: the 2026 call excludes writing projects made with artificial intelligence systems and asks for a declaration. Read that point before using any assistant on the text.

**Other routes**: regional film commissions, prizes (such as Italy’s Solinas), European development funds, usually requested by a production company.

**France**: the CNC supports writing, on a synopsis or treatment, and rewriting, on a complete script in French.

**How to build a solid application**

- the author’s note says **why this story and why you**; it does not sum up the plot;
- all documents tell the **same** film: same names, same ending, same tone;
- respect the page limit: one page too many can disqualify you;
- have everything ready a week early: portals slow down in the last hours.

### Artificial intelligence and screenwriting

It depends on who receives the text. Funds, contests and contracts may ban it or ask for a declaration. In general an AI system cannot be credited as an author. Ask before you deliver.

**United States**: the WGA contract since 2023, confirmed in the 2026-2030 renewal, says AI cannot be considered a writer and that a company must disclose any generated material it gives you. Writers may use it only with the company’s consent, and cannot be required to.

**Italy**: the Ministry of Culture’s 2026 call excludes writing projects made with AI. Prize rules vary.

**A useful distinction**, though each set of rules may draw it elsewhere: fixing typos, looking up information or checking consistency is different from having scenes and lines generated.

**Three precautions**

- keep dated drafts: they show your work;
- do not paste other people’s texts, or texts under contract, into outside services without permission;
- if in doubt, declare it: a false declaration costs more than the doubt.

“Ask ScripToti” **does not use artificial intelligence**: it searches the manual on your device and sends neither your question nor your script to anyone.

## Guide: formats, history and countries

### The United States and the rest of the world

American layout is now the most widely used almost everywhere, Italy included. What changes is mainly the documents that come before the script, scene numbers, paper size and the weight given to the written page.

**The same almost everywhere**: a heading with interior or exterior, place and time; action in the present tense; dialogue in a central column.

**What changes**

- **The starting point**: in the United States often a finished script; in Italy and Europe a short prose story or a treatment, with public funds and co-productions.
- **Scene numbers**: only in production in the United States; often from the start in Italy and France.
- **Paper**: Letter in the United States and Canada, A4 almost everywhere else.
- **Description**: leaner in the United States, freer in European auteur cinema.
- **The director’s hand**: in Europe directors often take part in the writing, and the page may hold more directions.

**Abbreviations elsewhere**: France `INT. / EXT.` with `JOUR / NUIT`; Spain `INT. / EXT.` with `DÍA / NOCHE`; Germany `INNEN / AUSSEN` with `TAG / NACHT`; Italy `INT. / EST.` with `GIORNO / NOTTE`.

**Japan** has a different tradition: vertical text on squared paper, a line giving the place, indented action and names above the lines.

**Which to use**: the language and abbreviations of whoever will read it. Do not mix `EXT.` and `GIORNO` in the same script unless the production does.

### Italian, French and American layouts

Italian style: two columns, what we see on the left, what we hear on the right. French style: full-width action, dialogue on the right. American style: full-width action, dialogue in the center. Today almost only the last is used.

**Italian style**: the page is split in half. Places and action on the left; dialogue, noises and music on the right. Traditionally each scene starts on a new page.

```fountain
INT. HOUSE - DAY   |
                   |
Rosa opens         | Bells.
the window.        |
                   | ROSA
                   | One already.
```

**French style**: full-width description, dialogue in a column shifted to the right. Sources do not all describe it the same way.

**American style**: the one ScripToti and almost every program use.

**Why two columns disappeared**: they use a lot of paper, the eye has to jump, and they lose the page-per-minute match. They do have one merit: picture and sound are seen together.

**Where they survive**: advertising, corporate video, documentaries and television reports, under the name **A/V script**.

ScripToti does not lay out two columns: for an A/V script use a table in a word processor.

### United Kingdom

Film and TV drama use American layout on A4 paper. Studio sitcoms and radio have formats of their own. Readers are relaxed about format, much less so about clarity.

- **Drama and film**: same look as an American script, British spelling.
- **Story days**: in television the time of day is often followed by a number, `DAY 1`, `NIGHT 3`: it says which day of the story it is, and helps costume and make-up. It is useful anywhere once you are in production.

```fountain
INT. BAKERY - DAY 2
```

- **Acts**: public-service episodes have no advertising breaks, so acts are often not marked.
- **Studio sitcoms**: a roomier format, with space for camera notes. See “Sitcoms: single camera or multi-camera”.
- **Radio**: an entirely different layout. See “Radio and podcasts”.

**Submitting**: BBC Writers accepts scripts only during announced windows, with a minimum page count and its own rules. Check the site before preparing the file.

### France

A complete screenplay is called a continuité dialoguée, and scenes, often called “séquences”, are usually numbered from the start. It looks close to the American page, with freer writing.

```fountain
12. INT. CUISINE - NUIT

Odile rince un seul verre.
```

- **Synopsis, traitement, scénario**: the same stages as elsewhere, with similar names and different uses.
- **Séquence**: here it often means a single scene, while in English and Italian a sequence is a group of scenes. In a co-production, settle this at once.
- **Note d’intention**: the author’s statement carries real weight in applications.

**Funds**: the CNC separates support for writing (synopsis, extended synopsis or treatment) from support for rewriting (a complete script). The text must be in French.

In ScripToti the number goes at the end, between `#`: `INT. CUISINE - NUIT #12#`.

### How scripts have changed: from the 1910s to today

In silent film the script was a numbered list of shots. In the 1930s and 40s the studios added dialogue and kept the technical detail. From the 1960s today’s page took hold: organized by scene, without shot directions.

- **1900-1910**: scenarios of a few lines, one per tableau.
- **1910s and 20s**: the **continuity script**, linked to the producer Thomas Ince. Every shot numbered, with intertitles and notes for the set. Its purpose is planning and cost control.
- **From 1927**: sound arrives. For a few years different layouts coexist, some in columns, others taken from the theater.
- **1930s-50s**: American studios use both scene-based scripts and scripts with shots: `MED. SHOT`, `CLOSEUP`, `DISSOLVE TO:` at almost every change.

```fountain
47   MED. SHOT - AT THE BAR

     Harriet slides the glass back.
```

- **After the studios**: the script has to win over financiers and actors, so it becomes more readable. **Master scene** format takes hold: one scene, one heading, no shots. Historians do not agree on an exact date.
- **From the 1980s**: writing software fixes margins and styles. Fountain, the format ScripToti uses, dates from 2012.

**In Italy** the two-column script stays common for decades, alongside drafts written by many hands, until American layout prevails.

**If you write today**, take the drama from period scripts, not the graphics.

### TV series: acts, teaser, tag

In American television with commercials, an episode is divided into a teaser, 4 or 5 acts and a tag, written at the center of the page. In streaming and much of Europe acts are often not marked, but the turning points remain.

```fountain
> **TEASER** <

INT. EMERGENCY ROOM - NIGHT

A stretcher with no patient.

> **END OF TEASER** <

===

> **ACT ONE** <
```

- **Teaser** or cold open: 2-4 pages before the title sequence. It raises the episode’s question.
- **Acts**: each ends on a turn that brings viewers back after the commercials. Each act starts on a new page.
- **Tag**: one or two pages after the ending.

**Rough lengths**: one hour, 45-63 pages; half an hour, 22-35. Television with commercials sits at the lower end, streaming at the upper.

**Where it applies**: in Italy a prime-time episode may run 50 minutes or reach 100; always ask the production for running time and page count.

**Title**: the title page carries the series name, the episode title and its number: `Episode 103` means season one, episode three.

In ScripToti acts are written between `>` and `<`, and `===` starts a new page.

### Sitcoms: single camera or multi-camera

A sitcom shot like a film (single camera) uses the normal format. One shot in a studio with several cameras has its own: action all in capitals, double-spaced dialogue, underlined entrances and exits, and almost twice the pages.

**Several cameras** (multi-camera)

- action in **CAPITALS**, so it stands apart from dialogue at once;
- **double-spaced** dialogue, to note changes during rehearsals;
- entrances, exits and big moves **underlined**;
- often, under the heading, a list of the characters present;
- few fixed sets, long scenes, scenes identified by a letter.

```fountain
INT. LIVING ROOM - EVENING

!NANDO ENTERS WITH A CAKE. HE HIDES IT BEHIND HIS BACK.

NANDO
There is nothing behind my back.
```

**Length**: 40-60 pages for the time a single-camera script covers in 22-35.

**Habit**: every series has its own template. If you write for an existing one, get a real script and copy that.

ScripToti lays out in film format: double spacing for dialogue only is not available. For action in capitals put `!` in front, so it is not taken for a character.

### Animation

The format is the same, but you describe more: nothing exists until someone draws it. Expressions, gags and gestures must be written. In television series a page is often worth about half a minute.

- **More visual action**: in live action an actor fills the silence; here it has to be designed.
- **Precise gags**: setup, wait, outcome. The comic timing is on the page.
- **Vocal noises and reactions** (sighs, efforts, laughs) are written, because they must be recorded.
- **Voices recorded first**: lines that are clear out of context, with a parenthetical when needed.

```fountain
EXT. ROOF - NIGHT

A snail with a backpack paces out the gutter. Three steps forward. One slide as long as all three.

SNAIL
(effort)
Nngh!
```

**Length**: features usually stay close to a page a minute, often with shorter scripts than live action. For series, sources give different figures, between one and a half and two pages a minute: measure an existing episode.

**Process**: after the script come storyboards and the animatic, and a lot of rewriting happens there. Some studios start from the storyboard and the script comes later.

### Short film

One idea, one or two characters, a single change. Preferably under 10-15 pages: festivals set running-time limits, and a brief short is easier to program.

- **Start late**: the situation must be clear on page one.
- **One reversal**: the ending does not have to surprise; it has to change the meaning of what we saw.
- **A limit as an engine**: one place, one object, one precise hour. It helps the story and the budget.
- **Little dialogue**: it travels well to festivals in other countries.

**Running time**: many festivals set the maximum at 15, 20 or 30 minutes, some at 40. Check the rules before you write.

**Common mistake**: the short as a summary or prologue of a feature. It must stand on its own.

**Exception**: if it is meant to win you a feature (a `proof of concept`), choose a whole scene with a beginning and an end, not a trailer.

### Documentary

Before filming you write a story, a treatment and a director’s note: who we follow, where, why now. The real script is born in the edit, from the footage and the transcripts.

**Before**: describe the scenes you expect to find, in the present tense, and make clear they are hypotheses. A documentary treatment convinces through its people and the access you have to them.

**After**: an editing script, with interviews, archive and narration.

```fountain
ARCHIVE FOOTAGE - THE DAM, 1961

Workers wave at the camera.

BRUNA (V.O.)
My father is third from the left.
```

- **Interview**: `INTERVIEW - BRUNA`, with the words under the name.
- **Archive** (`STOCK FOOTAGE`, `ARCHIVE`): give source and year, because it has to be paid for.
- **Reconstructions**: always label them as such.

**Habit**: many documentary scripts still use two columns, picture and sound.

**Example** (2025 edition): Italy’s Solinas Prize for documentary asked for a treatment of 5 to 13 “cartelle” of 1,800 characters.

### Radio and podcasts

Only what can be heard exists. Headings become sound environments, action becomes effects, and at every moment the listener must know who is speaking and where.

- **Atmosphere** (`ATMOS`): the sound that tells us where we are.
- **Effect** (`FX`): an action we can hear.
- **Music** (`GRAMS` in the British tradition, `MUSIC:`).
- **Distance from the microphone**: “close”, “off”, “moving away”. It is the equivalent of framing.

```fountain
ATMOS: lighthouse lantern room. Wind against the glass.

FX: key turning in a lock that won't catch.

DELIA
(close)
That's not the key, Ettore.
```

**Rule**: get names spoken early, and do not put more than three or four similar voices in one scene.

**Avoid** the descriptive line (“I see you are holding a gun”): find a sound, or let the other person react.

**Where it applies**: the BBC has a long tradition and its own templates; podcasts have no standard, and many use film format. Half an hour is usually about 5,000 words in English.
