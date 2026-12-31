# The Polish app (working name: Tak)

Built from Sì, the owner's Italian app, but separate from it: never change that app from here. To rename: `node tools/name.js "New name"`. The storage keys (`polish-...`), cache names and the `PolishApp` test object do not depend on the name.

A static web app: no build step, no dependencies. The only request to another site is `shared/link.js`, once the owner has linked a device. Plain scripts, loaded in order by `index.html`.

## Files
- `content/topics/*.js`: one grammar topic each, as plain data: notes (`sections`), `latin`, `lines` (question rows), `more`, `tables`, `models` (8), `reading`, `writing`, `understand`. The format is explained at the top of `js/engine.js`. In notes `*word*` is Polish.
- `content/vocab.js` the word list; `content/lexicon.js` further words, small words and phrases that the explanations need; `content/forms.js` every form of every word, written by `tools/forms.py`, never by hand. After adding a word to either list, run it again.
- `content/examples.js` one sentence for each word of the word list, shown when the word is first met. A new word needs one, using only words from the two lists (the content test checks).
- `content/situations.js` conversations, `content/comprehension.js` their questions, `content/stories.js` longer texts.
- `js/course.js` the stages, topics and steps. `js/store.js` progress, the review schedule and merging. `js/app.js` sessions and pages. `sw.js` the offline copy.
- `js/forms.js`: `Forms` (what a form is, and the form a question needs) and `Me` (masculine and feminine forms).
- `js/why.js` what a wrong answer was, `js/allow.js` fuller answers that are also right, `js/heard.js` dictated answers, `js/explain.js` word by word explanations.
- `js/words.js` click any word: its meaning, its form here and a table, and the grammar pages (`#/grammar/<id>`) written in `content/terms.js`. `Explain.detail(row)` says what a form is and why; `[term]` in what it returns becomes a link, and every term needs a page (the content test checks). `js/words.js` is the same file in both apps: change both together.
- `js/pictures.js` the photographs and paintings, with their credits and where each is used.
- `shared/link.js`, `shared/remind.js`: the same files in all the owner's learning apps. Never change them here. `js/sync.js` keeps `polish-progress.json` in the owner's private repository. The access key must never be put in the progress, a backup, a message or this repository.
- `shared/remind.js` is not loaded yet: morning reminders also need a change in the Italian app, which needs the owner's permission.

## Rules
- Saved progress uses question ids. Rows are numbered (`m0`, `u:0`, phrases, writing, comprehension), so add new rows at the END of a list and never reorder.
- A new word is met before it is asked (`meet`, `wordScreens` in `js/app.js`): sound, meaning and a sentence, in groups of three or four, then the meanings, then choosing the word itself. It is typed only in later reviews. Never test a word that has not been shown. One session never makes a word known: reviews on later days do.
- Card keys: `v:` word, `g:` grammar step, `e:` missed question, `w:` writing sentence, `p:` phrase, `d:` dictation, `c:` comprehension, `q:` quick question.
- `<a|b>` in Polish text is a man's form, then a woman's. The owner chooses in the app; never assume. With "both", the two take turns by day and either is accepted.
- No accepted answer may be marked wrong. `Why.sentence` is `sure` only for an error whatever was meant; anything arguable (a genitive, word order, another person) is left to the learner.
- An answer without its Polish marks gets a second try, unless it is a word of its own (kawa for kawą is a wrong case).
- Every Polish sentence and rule must be correct. Check forms against SGJP and flag anything doubtful to the owner. Do not invent facts or sources.
- With every release, change `VERSION` in `sw.js`, and add any new file to `FILES` there and to `index.html`.
- British English; no em or en dashes, no emojis; no contractions in English glosses. Gill Sans for text, Josefin Sans for headings.
- Works at 320 px, 390 px and on a desktop, by keyboard, in light and dark. Touch targets of about 44 px. `--term` at least 4.5:1 on every answer box.
- The repository is public: no personal details, and no address of the owner's private projects.

## Recordings
Two voices, chosen for accuracy when the owner had no preference: Asia (`s`) and Ryszard (`g`), made with ElevenLabs. `node tools/record.js list` counts the lines without a recording (free), `make` records them: tell the owner how many characters first. A recording is found by a hash of the line's words, so changing a line drops it: record again and delete recordings that no line uses. Lines that differ for a man and a woman, and the learner's own lines (Ty), are made in both voices. They are in `audio/`, not in `FILES`: each is fetched when first heard and kept in the cache `audio-polish`.
Every recording was turned back into text and compared: 28 short ones (ElevenLabs garbles single words at times) were made again. Do the same for new ones. A few forms were moved to the other voice, so never run `make` for a word that exists in either. No native speaker has checked them.

## Look
Red and white, with real pictures of Poland (`img/`, all public domain or CC0 or credited in Settings: read the licence on the picture's own page before adding one). All colours are variables in `css/theme.css`. Red is the brand colour, so a wrong answer is amber. Rounded cards and progress rings stay. From 62rem wide the text is small and formal (84% of the usual size, Gill Sans headings) and, with a mouse only, buttons are smaller; phones and tablets keep the large targets.
Words cannot be looked up while a question is open: that would give the answer away.

The name of the app (`nameplate` in `js/app.js`) is a banner in Josefin Sans over a line in the colours of the flag: across the top of the menu on a computer, in the corner of the picture on Today on a phone. The two apps share the design, to show that they belong together: change both.
On a computer Today has a second row (`sentenceOfDay`, `courseCard`, `lookAgain`) and a note about the day's picture (`note` in `PICTURES`: only facts checked against a source); a phone shows neither. `lookAgain` leaves out words that are due, so that it never gives an answer away. From 110rem wide the pages are wider and the text stays small. Every other page fills the window too: a picture card at the top (`topCard`), then columns (`.cols`); a layout test checks this. A grammar page takes further examples from the course (`examples` in `js/words.js`).

## Tests
- `node tests/check.js content`, `walk`, `layout` (side by side; a folder as the last argument collects screenshots).
- `node tests/check.js words F`, then `python3 tools/forms.py check F`: only single letters, endings and Latin words should be unknown.
- `node tests/pace.js` after changing waits or sizes.

## Pictures
`js/pictures.js` says where each picture is used: `PAGE_PIC` (the top of Talk, Words, Progress and the grammar pages), `STAGE_PIC`, `TALK_PIC` and `STORY_PIC` (by the id of the conversation or text: a new one needs its own line, and the content test checks). `at` keeps the important part in view in the wide, low card of a computer and in the strip of a phone: look at both. A new picture goes in `img/` (about 960 px wide), `PICTURES` and `FILES` in `sw.js`. The owner prefers photographs of real places to paintings. Show the owner new pictures before they go live.

## Update ready
`shared/update.js` looks for a new version on opening, on coming back to the window and every ten minutes, and shows an "Update ready" button; nothing reloads without a press. It is the same file in all the owner's learning apps: never change it for this app alone. `busy` in `js/app.js` keeps the button away during practice and while a word is looked up: add anything new that a reload would spoil. Test: `node tests/update.js`, also the same file everywhere.

## Dark icon

An iPhone keeps one icon, the one offered when the app is added, and blackens a white background in dark mode. So a script beside the `apple-touch-icon` link in `index.html` offers `icons/icon-180-dark.png` to an iPhone or iPad in dark mode; everything else keeps the light icon. It cannot change after the app is added.

## Coming back to a grammar step
`recallQs` in `js/app.js`: nothing asks the learner to "try to recall" with no answer to give. A step begun earlier opens with three questions from memory: one on the rule itself (`RULE_QS` in `js/course.js`, rows of `understand`; every step needs one, the content test checks) and two that use it. Only if one is missed does a page follow, with those answers beside the rule.

## No listening today
"No listening today" on Today, "I cannot listen now" beside the play buttons, and Settings: `silent()` in `js/app.js`, kept in `set.silent` (the date, so it ends at midnight, on this device only). Screens marked `ear: true` (dictation, the Listen part of a conversation or text, `ear` questions) are then left out and stay due, never counted as wrong or done, and nothing plays by itself: use `auto`, not `Speech.say`, for anything that plays without a press. `nextTalk` offers a part that needs no listening. Starting a listening exercise on purpose turns listening on again.

## Slow speech
Apple's voices often ignore a slower rate after the first thing said, so `speak` in `js/speech.js` says slow speech in pieces (`pieces`): word by word for "Slowly", three words at a time for the Slow setting. The pitch of a device voice is never changed (it blurred the words), and nothing is said within 120 ms of a stop, or its first sound is lost. Recordings are slowed by the player.

## Quick questions
`#/quick` (from Today and Learn): ten at a time, each on one small fact, with answers to choose from. The letters are in `content/letters.js`; gender, cases and verb endings are made by `js/quick.js` from `content/forms.js`, and only for words that have been met. A key (`q:le:ż`, `q:fo:kawa|f:acc`, listed at the top of `js/quick.js`) must keep its meaning. They have the same waits as other cards but come back only in their own rounds: `dueNow` leaves them out, so that they never add to the daily reviews. A mixed round asks only what has been taught (`quickTaught`). A form is asked about only if it can be one case and one person. The wording of the right answer must not give it away, and letters that sound alike, or a sound that a letter has only in some places, are never wrong choices. Plurals are not asked yet: they are taught in Stage 2, and `KINDS` can take them then.

## Chapters, lessons and the stages before typing
- `content/chapters.js` (`CHAPTERS`): one chapter for each grammar topic, with a theme and its own word lists. The owner approved the themes and lists (31 December 2026). `newWords` in `js/app.js` teaches first the words that the next grammar step needs, then the rest of the chapter. Every word of the word list is in exactly one chapter; a new word needs a place (the content test checks).
- `content/lessons.js` (`LESSONS`): each grammar step as a few short pages, one idea on each, followed by one or two questions to choose from; the format is explained at the top of the file. Every step needs one. `js/lesson.js` shows them, in the lesson and as "Step by step" after an answer, and the whole rule stays one press away.
- How explanations are written (the owner approved this model): begin with a full sentence and its meaning, say why in one step at a time, then show the contrast. Scrivo a Maria: in Italian you write {a}, "to", someone, so Maria is an indirect object, and "to her" is le: Le scrivo. But Vedo Maria, with nothing before the name: La vedo. Never leave a step out, and never let a Polish word be read as English: `Lesson.note` marks the words it can be sure of, and `{z}` marks one by hand.
- The owner wants proper grammar terms (31 December 2026): singular and plural, first person singular, direct object, nominative, auxiliary, imperative. Never "one" and "several", "small word", "a command" or "the form for she". Terms are in the colour of the app and foreign words in explanations are bold and black. `Lesson.tint` colours them wherever an explanation is shown (its list is `GT`: add a new term there), and `Lesson.proper` turns the short notes of `js/why.js` and `js/explain.js`, such as `[io] form`, into the proper term.
- `js/ladder.js`: a phrase or sentence is first a missing word to choose, then its words to put in order, and typed only later. The stage follows the box of its card (`Ladder.stage`), and `Store.grade(key, ok, helped)` does not move an answer up when the words were given ("Give me the words"). Grammar questions are choices the first time, and half are typed only later (`stepQs`).
- Every question says what it wants, one word or the whole sentence (`want`), and a word not yet met is given with its meaning (`newHere`).
- Wrong choices come from `Explain.others`. No wrong choice may also be right: every "you" is left out as a choice for another "you", and no genitive is offered.
- `js/lesson.js` and `js/ladder.js` are the same files in both apps: change both together.
- The lessons were written by Claude. No native speaker has checked them.
