"""Prompts de cada etapa. La skill sencera va sempre com a instrucció de sistema."""
import json

import catch

# Com ha de llegir la veu (Gemini TTS). S'envia a part del text: no surt mai a l'àudio.
VOICE_STYLE = (
    "don't make huge gaps between sentences. speaking rapidly but evenly, like a narrator of a fast-paced short video. "
    "pronounce every word fully and clearly, keep the same speed from start to finish, flow straight from one sentence "
    "into the next. natural storyteller with a dry sense of humor, varied intonation, not exaggerated"
)
# S'hi afegeix quan el guió porta una de les paraules de catch.py.
VOICE_CATCH = (
    ". very important: {what} the punchline and the only exception. every time it appears as a sentence on its own, say it slowly and heavily "
    "stressed, clearly louder than the words around it, stretching the vowel for about half a second, dry and resigned. "
    "then go straight back to the normal fast pace"
)


def voice_style(script):
    found = [f'"{p.rstrip(".")}"' for p in catch.used(script)]
    return VOICE_STYLE + (VOICE_CATCH.format(what=" and ".join(found) + (" is" if len(found) == 1 else " are")) if found else "")


SFX_KINDS = [
    "whoosh", "whoosh_heavy", "transition", "riser", "passby", "boom", "impact", "impact_metal", "impact_ice",
    "drop", "whip", "fireworks", "pop", "tick", "chime", "bell", "error", "glitch", "cash", "typing", "camera",
    "alarm", "horn", "door", "page", "cards", "scissors", "velcro", "steam", "bubbles", "skid", "electric",
    "magic", "dizzy", "dog", "roar", "ocean", "rain", "wind", "fire", "crowd", "storm", "thunder",
]

AUTOMATED = """

---
# AUTOMATED PIPELINE MODE
You are running inside an unattended pipeline (no human in the loop). Never ask questions.
The pipeline itself generates the TTS voice, runs Whisper, renders the MP4 and mixes the sound pack,
so ignore every instruction above about telling the user to click buttons in index.html.
"""

STAGE_A = """Write the next short (only the situation and the spoken script).

Situations of the last videos (date · situation · title). You MUST NOT pick any of them, a variation of them or the same joke
told another way. Choose a clearly different everyday disaster:
{used}

{forced}
Work like this, in silence: think of 6 different situations, write the punchline of each one, keep the one that would make somebody
say "I'm sending this to them right now", and write that one. Then cut everything that is not setup or joke.

This is the level and the rhythm (do NOT reuse this situation or its jokes):
"You made plans with your girlfriend. Brunch. Eleven a.m. Her idea. You showered. You ironed a shirt. She fell back asleep. Damn.
You call her. Nothing. You call her seventeen times. Her phone is on silent. She is not. At two p.m., she texts you: on my way.
She's lying. Literally. In bed. ..."

Rules:
- Follow sections 0 and 1 (what every video is, the never list, the scriptwriting method) exactly.
- English, 55-85 words. Clean TTS punctuation, no em-dashes, no emojis, no quotation marks. Hours in words ("eleven a.m.").
- Every sentence must be drawable: something happens, or there is an object, a face or a message to show.
- One highlight word per sentence (it must appear literally in that sentence).
{catchphrase}
- The LAST sentence is the call to send it (4 to 8 words). It is spoken over the closing card.

Return ONLY this JSON:
{{
  "topic": "the situation in a few words, e.g. She fell back asleep before brunch",
  "title": "video title, max 60 characters, no hashtags, funny and in the second person",
  "slug": "kebab-case-slug",
  "cover": "cover text: 2 to 5 punchy words, max 28 characters, e.g. SHE FELL BACK ASLEEP",
  "sentences": [{{"text": "One spoken sentence.", "highlight": "word"}}],
  "poll": {{"question": "funny question about this joke, max 40 characters", "a": "first answer, max 10 characters, e.g. ME", "b": "second answer, max 10 characters, e.g. HER", "pct": 3}},
  "caption": "1 short line in the same deadpan tone, then: Let your friends vote. Link in bio.",
  "hashtags": ["#couples", "#relationshiphumor", "#formfriends", "2 or 3 more that fit"]
}}
"pct" is the percentage of votes of answer "a" (an absurd landslide is funnier)."""

KIT_NOTE = """
## THE KIT (already loaded before your code: use it, NEVER declare any of its names again)
Besides the helpers above, all of this already exists: shortcuts, worlds and props, and at the end the COUPLE KIT.
- The couple is always the same two people: spread `HIM` and `HER` (or `HER_BED`, with messy hair) and add only the pose:
  `who(x, groundY, s, {{ ...HER, expr: 'grumpy', facing: -1, backArm: armTo('back', 90, -120) }})`. Never change their clothes, hair or size unless the script does.
  If the script talks about another partner or a friend, make them a constant in the same way, with their own hair and color.
- `phone` + `chatTop` + `chatMsg` for text messages, `bubble` for speech, `bedSide` / `bedTop` for beds, `alarmClock`, `zzz`, `hearts`, `heart`.
- `say('word', n)` gives the second a word starts: put every beat in one object at the top, as the example does, never typed numbers.
- EVERY PERSON HAS A BODY. A head alone on a pillow, a sofa or a blanket is a mistake: `bedSide` / `bedTop` already draw chest, arms and legs under
  the blanket. In a close-up of someone lying down draw `bedBody` too, and leave the shoulders out of the blanket. The only allowed
  head alone is a close-up where the frame cuts at the neck.
- `who` puts feet on the ground, `seat` is for people without legs on screen (sofa, car, behind a table).
{kit}
"""

CONTRACT = """
## OUTPUT CONTRACT FOR THIS STEP (overrides section 4's "complete HTML" rule)
A build script assembles short.html and adds, by itself, the FormFriends closing card over the last sentence: never draw it, nor the website.
It already provides, VERBATIM from this skill:
the HTML page and <canvas>, `canvas`, `ctx` (let), `bufCanvas`, `bufCtx`, `DURATION`, `window.__SHORT_DURATION`,
`rng`, `rebota`, the whole Casa subtitle engine (`SUB_CASA`, `ZONA_SUB`, `ADELANTO`, `prepararSubtitulos`,
`colocarGolpe`, `dibujarSubtitulos`), all "Mandatory Spatial Auto-Badge & Safe Math Helpers"
(`clamp`, `lerp`, `rango`, `smooth`, `easeOut3`, `easeOutBack`, `posMod`, `drawRadialGlow`, `drawBadgeBox`, `drawStamp`),
the flag code (`drawWavingClothBase`, `drawWaveBand`, `drawWaveDiag`, `drawFlagUS`, `drawFlagUK`),
the full cute human rig (`drawCuteStickArm`, `drawCuteStickLegs`, `drawCuteHead`, `drawCuteTorso`, `drawCuteCharacter`,
`drawCollapsedCharacter`), plus `shakeAt(t, tHit, dur, amp)` -> {{x,y}}, `pulseFlash(t, tHit, dur, maxA)`,
`applyCam(c, scale, px, py, shake)`, `fillSky(stops)` (vertical gradient over the overscan area), and the posing/layer helpers:
- `standAt(x, groundY, s, opts)`: a person whose FEET are exactly at groundY (use it instead of drawCuteCharacter on the ground).
- `drawByDepth([[groundY, fn], ...])`: paints far (small groundY) to near (large groundY). Falsy entries are skipped.
- `armTo(side, wx, wy, bend)`: arm pose in local coordinates, side 'back' (leading side, +x) or 'front' (-x).
- `reachTo(x, groundY, s, facing, side, X, Y, bend)`: same, aiming the hand at scene point (X, Y).
- `holdBack` / `holdFront` opts of the rig: function drawing the held prop around (0,0) = that hand.
It also adds `listaGolpes`, `renderAt(t)` (draws SCENES with 0.30 s crossfades through bufCanvas, the vignette,
the FLASHES and the subtitles), the hf-seek listener and the animation loop.

So you write ONLY the JavaScript that is unique to this video (file `scenes.js`):
1. The first line must be exactly: const WORDS_DATA = WORDS_JSON_PLACEHOLDER;
2. Seeded precomputed arrays, world/prop/animal drawing functions, and one `renderSceneN(t)` per beat.
3. `const SCENES = [{{ start, end, fade, fn }}, ...]`, first fade 0, others 0.30 (0.08 for a hard comedy cut); add `cover: true` to the
   single funniest scene, the one for the thumbnail (big face, heads below y=700, because the title goes above); every scene ends at least 0.30 s after the next one starts.
4. `const FLASHES = [[tHit, dur, maxA], ...]` for the impact flashes.
NEVER redeclare any name listed above (that is a fatal SyntaxError) and never define renderAt or a loop.
The file is written in TWO PARTS, in this same chat. Both parts are concatenated into one script, so part 2 sees every
constant and function of part 1, and must not declare any of those names again.
Output raw JavaScript only: no HTML, no markdown fences, no comments outside the code.
"""

CHECKLIST = """QUALITY CHECKLIST
1. JOKE: every punchline has its own picture, and the picture is funnier than the sentence (never just the word written on a badge).
   Hold still for a beat after it: a frozen face is funnier than another explosion.
2. STORY: with the sound off, each picture alone tells what the sentence says. Show the concrete action, not a person standing next to a label.
3. ACTING: people DO things (drink, push, jump, hide, point, fall). No beat where everybody just stands with the arms down. Expressions change on the key word.
4. FACES: no face is covered by a prop, a badge, another head or a limb that is not part of the gag. Leave clear space between heads.
5. HANDS AND PROPS: hands are over the face when they reach it; every held object touches the hand; nothing floats.
6. GROUND: feet, wheels, tables and trees rest on the ground. Nobody hovers or sinks.
7. LAYERS: lower on screen = closer = painted later. People get INSIDE vehicles; vehicles never drive over people.
8. FRAME: nothing important is cut by the edge. Heads stay below the badge (y = 540) and the badge below the subtitles (y = 340-420).
9. TEXT: every badge, stamp, sign and label is readable, inside its box and not covered.
10. VARIETY: neighbouring scenes differ in place, palette or shot size (wide, medium, close-up). No location in more than 2 scenes in a row.
11. CONTINUITY: the same person has the same clothes, hair and size everywhere.
12. DETAIL: rich background, foreground silhouettes, light. No big empty flat areas.
13. MOTION: every scene has one clear impact synced to its key word, and something is always moving."""

PLAN = """Now act as the director. Do NOT write code yet: write the PLAN of the whole video, about 8-12 scenes.

Title: {title}
Your scenes cover 0.00 -> {end} s. From {end} s on, the pipeline shows the FormFriends closing card.
The code will be written later in two parts of this chat: PART 1 covers 0.00 -> {split} s and PART 2 covers {split} -> {end} s.
One scene must end and another must start at {split} s.

Word timestamps from Whisper (already cleaned; this exact array will replace WORDS_JSON_PLACEHOLDER).
Sync every beat, entry and impact to these times:
{words}

Spoken script:
{script}

Below is a COMPLETE scenes.js from another video. It is the quality bar, and the attached image (if any) shows how it looks on screen. Do not copy its story, jokes or props: invent
what THIS story needs. It shows the level of comedy, acting and detail, how the kit is used and how the times of the words drive every beat.
Also:
- HANDS: always painted over the head and face. Held things (phone, mug, shirt, bag) are drawn with holdBack/holdFront.
- LAYERS: every scene goes far -> near, with drawByDepth sorting whatever stands on the ground.
- SPACE: heads are ~205*s px wide. Leave gaps so that nobody covers another face, and keep heads below y = 610 on screen
  after the camera zoom, because badges and stamps sit at y = 540.
- BADGES: few. They add a second joke (a counter, a time, a dry comment) and never repeat the subtitle.
- TIMING: the reaction lands exactly on the catchphrase ("Damn.", "Of course."...): cut to a close-up, dead stare, almost no movement.
- PARTS: part 2 continues with SCENES.push(...) and FLASHES.push(...).
=== REFERENCE scenes.js ===
{example}
=== END REFERENCE ===

{checklist}

Write the plan as plain text:
- CAST: who appears (HIM and HER from the kit, anybody else with clothes, colors and hair).
- WORLDS: 3-5 different places with palette and light, and in which scenes each one is used.
- SCENES: for each one: start-end; the words it illustrates; shot size; what HAPPENS (action and reaction); the gag;
  every element with its x, groundY and scale, listed from far to near; what each hand does or holds; the impact (exact time of the key word); badge text (max 3 words) or none.
Then reread it against the checklist and fix the weak scenes before answering: the final plan only."""

STAGE_C1 = """Good. Now write the code of PART 1 only (0.00 -> {split} s), following your plan. Improve on it wherever you see something better.
Spend all your effort here: a hook that moves from frame 0, clear jokes, rich illustrated worlds, 3-plane depth, acting, grounding, forward stride physics.
Write the cast, worlds and shared props so that part 2 can reuse them. Compute positions before writing each scene: a head
spans x +- 102*s and its center is at groundY - 352*s; then apply the camera zoom and check that it fits the checklist.

Output from `const WORDS_DATA = WORDS_JSON_PLACEHOLDER;` to `const SCENES = [...]` and `const FLASHES = [...]`.
Its last scene must end at exactly {part1_end}, so it is still on screen while part 2 fades in.
Raw JavaScript only."""

STAGE_C2 = """Part 1 renders correctly. Now write PART 2: {split} -> {end} s, following your plan.

- It is appended right after part 1 in the same script. Reuse its cast, worlds, props and helpers. NEVER declare again a name
  that part 1 already declares (fatal SyntaxError) and do not repeat WORDS_DATA, SCENES or FLASHES declarations.
- The first new scene starts at exactly {part2_start} with fade 0.30. The last scene ends at exactly {last_end}, under the closing card, which fades in on top of it.
- Same characters, same colors, same drawing style and at least the same level of detail as part 1. Bring at least one new
  world or location, and give the warm turn its own strong, tender image.
- Same rules for hands (over the face), layers (drawByDepth, far -> near) and space.
- Finish with `SCENES.push(...)` and `FLASHES.push(...)`.

Words spoken in this part:
{words}

Output raw JavaScript only."""

REVIEW = """These are real frames of the PART {part} you just wrote, in order, each with its time in seconds (after the first image,
which is the reference video). The video already works and is probably good: the DEFAULT answer is OK, with no changes.

Change something ONLY if a normal viewer would notice a glaring mistake at first sight on a phone, for example: a face hidden by a prop or
another person, a head without a body (in bed, on a sofa, behind furniture), someone floating or sunk in the ground, a vehicle driving over a person, a key object cut by the edge or hidden,
unreadable text, an empty or broken scene, a picture that contradicts the sentence.
Do NOT touch anything out of obligation: no polishing, no matters of taste, no extra detail, no redesign of scenes that work.
Small overlaps and frames caught in the middle of a movement or explosion are normal.

If there is no glaring mistake, answer only: OK

Otherwise answer with raw JavaScript only: first a comment `/* REVIEW: t=..s glaring mistake -> fix; ... */`, then the COMPLETE PART {part}
(every line, never "unchanged" placeholders{keep}). Fix only those mistakes with the smallest possible change and copy everything else
exactly as it was."""

STAGE_C_FIX = """The code fails when rendered in Chromium:

{error}

Return the COMPLETE corrected PART {part} (same contract: raw JavaScript only, no redeclared names, only part {part})."""

STAGE_D = """Write sfx.json for this short, following section 5 (Sound Design) exactly: only the allowed kinds,
the fixed user rules, how each family lands relative to `start`, one main hit per beat and never the same
main kind two beats in a row.

VOLUME: the voice must always be clearly louder. gain: hits 0.45-0.6 (only the hook and the biggest reveal reach 0.7),
swells 0.35-0.5, pop/tick/chime 0.3-0.45, beds 0.15-0.3. Avoid stacking: at most one sound every 0.4 s, not counting beds.

Allowed kinds: {kinds}
"duration" must be {duration}. The FormFriends closing card enters at {outro} s: a `whoosh` as it enters, 2 or 3 `tick` while the bars grow
(until {outro} + 1.5 s) and a `chime` when they stop. Before a one-word sentence like "Damn." leave silence: comedy needs it. Use "voice_gain": 1.0 and "sfx_gain": 0.9.

Word timestamps:
{words}

The animation code (use its beat times, entries, impacts and stamps to place every sound):
{scenes}

Return ONLY the JSON object."""


def stage_a(used, forced_topic=None):
    forced = f"The situation for this video is fixed: {forced_topic}\n" if forced_topic else ""
    return STAGE_A.format(used="\n".join(f"- {u}" for u in used) or "- (none yet)", forced=forced,
                          catchphrase=catch.rule())


def _json(words):
    return json.dumps(words, ensure_ascii=False)


def contract(kit):
    return CONTRACT.replace("{{", "{").replace("}}", "}") + KIT_NOTE.format(kit="```js\n" + kit + "\n```")


def plan(title, end, words, script, example, split):
    return PLAN.format(title=title, end=end, words=_json([w for w in words if w["s"] < end]), script=script, example=example,
                       split=split, checklist=CHECKLIST)


def stage_c1(split):
    return STAGE_C1.format(split=split, part1_end=round(split + 0.15, 2))


def stage_c2(end, words, split):
    return STAGE_C2.format(end=end, last_end=round(end + 0.15, 2), split=split, part2_start=round(split - 0.15, 2),
                           words=_json([w for w in words if split < w["e"] and w["s"] < end]))


def review(part):
    keep = ", and do not declare again the names of part 1" if part == 2 else ""
    return REVIEW.format(part=part, keep=keep)


def stage_d(duration, outro, words, scenes):
    return STAGE_D.format(kinds=", ".join(SFX_KINDS), duration=duration, outro=outro, words=_json(words), scenes=scenes)
