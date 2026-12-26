"""Les paraules de l'acudit: frases d'una o dues paraules que es diuen soles, lentes i amb èmfasi.

Per afegir-ne o treure'n n'hi ha prou de tocar aquestes llistes: les fan servir el guió, la veu i l'àudio."""
import os
import random
import re

MAIN = "Damn."
MAIN_SHARE = 0.6  # part dels vídeos on la paraula és «Damn.»; a la resta, Gemini tria la que hi encaixa millor
OTHERS = {
    "resigned": ["Well.", "Okay.", "Right.", "Of course."],
    "sarcastic": ["Great.", "Cool.", "Perfect.", "Lovely.", "Amazing.", "Love that."],
    "in disbelief": ["Wow.", "Bold.", "Sure.", "Interesting."],
    "defeated": ["Fine.", "Again.", "Every time.", "Unbelievable."],
}
CLOSERS = ["Worth it.", "Still cute.", "Marry her.", "Marry him."]


def _norm(text):
    return re.sub(r"[^a-z ]", "", text.lower()).strip()


ALL = {_norm(p): p for p in [MAIN, *sum(OTHERS.values(), []), *CLOSERS]}


def spans(words):
    """[(primera, última)] paraules de cada frase que és, sencera, una d'aquestes. «The trash looks great.» no compta."""
    out, start = [], 0
    for i, w in enumerate(words):
        if w["w"].rstrip("\"')")[-1:] in (".", "!", "?"):
            if _norm(" ".join(x["w"] for x in words[start:i + 1])) in ALL:
                out.append((start, i))
            start = i + 1
    return out


def used(script):
    """Les que surten al guió, sense repetir i en ordre."""
    words = [{"w": w} for w in script.split()]
    return list(dict.fromkeys(ALL[_norm(" ".join(x["w"] for x in words[a:b + 1]))] for a, b in spans(words)))


def rule(rnd=random.random):
    """La norma d'aquest vídeo per al guió."""
    want = os.environ.get("CATCHPHRASE") or "auto"  # auto, damn o other
    if want == "damn" or want != "other" and rnd() < MAIN_SHARE:
        pick = f'the catchphrase of this video is "{MAIN}"'
    else:
        options = "; ".join(f"{tone}: {' '.join(p)}" for tone, p in OTHERS.items())
        pick = f'the catchphrase of this video is NOT "{MAIN}". Pick the ONE that makes this joke funniest ({options})'
    return (f"- CATCHPHRASE: {pick}. It is a sentence on its own, always the same one, two or three times in the script. Only if the ending is "
            f"tender, the last time can be replaced by one of these: {' '.join(CLOSERS)}")
