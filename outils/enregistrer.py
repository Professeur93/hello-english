"""Hello English : enregistre toutes les phrases de l'appli avec la voix Piper.

Usage : python enregistrer.py <en.json> <voix.onnx> <dossier de sortie>
  en.json     : le contenu de content.js exporté en JSON
  voix.onnx   : la voix Piper (en_GB-jenny_dioco-medium)
Produit : voice.js (tous les sons, à mettre dans le dossier audio de l'appli).
"""
import base64, io, json, os, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
from piper import PiperVoice, SynthesisConfig

EN = json.load(open(sys.argv[1], encoding='utf-8'))
voice = PiperVoice.load(sys.argv[2])
OUT = sys.argv[3]
os.makedirs(OUT, exist_ok=True)


def key(s):
    """Même clé que normS(...).toLowerCase() dans app.js."""
    s = re.sub(r"[’‘`]", "'", s)
    s = re.sub(r'[.!?,;:"«»]', '', s)
    return re.sub(r'\s+', ' ', s).strip().lower()


# Corrections de prononciation (le texte affiché ne change pas, seulement ce que dit la voix).
SUBS = [
    (r'\bClose the door', 'Cloze the door'),        # fermer (kloze), pas « proche »
    (r'\bused to\b', 'yoost to'),                   # « youst tou », pas « youzd »
    (r'\blives in\b', 'livz in'),                   # habite, pas « les vies »
    (r'\bdreamt\b', 'dremt'),
    (r'\b(1[1-9]|20)([1-9]\d|0[1-9])\b', r'\1 \2'),  # 1450 → fourteen fifty, 2015 → twenty fifteen
]


def fix(t):
    for a, b in SUBS:
        t = re.sub(a, b, t)
    return t


# Mêmes corrections que VPRON dans app.js pour les verbes lus seuls.
VPRON = {'read': ['read', 'red', 'red'], 'tear': ['tare', 'tore', 'torn']}


def vsay(v):
    forms = VPRON.get(v[0]) or [v[0], v[1], v[2]]
    return '. '.join(', '.join(f.split('/')) for f in forms) + '.'


texts = {}


def add(t):
    k = key(t)
    if k and k not in texts:
        texts[k] = t


for t in ['Hello!', 'Hello! How are you?', 'Hello! Welcome to Hello English.']:
    add(t)
sentences = []
for u in EN['units']:
    for w in u['words']:
        add(w[0]); add(w[2]); sentences.append(w[2])
    for e in u['gram']['ex']:
        add(e[0]); sentences.append(e[0])
    for q in u['gram']['q']:
        add(q[0].replace('___', q[1]))
    for it in u['spell']['items']:
        add(it[0])
        if len(it) > 4 and it[4]:
            add(it[4].replace('___', it[0]))
for v in EN['verbs']:
    add(vsay(v)); add((VPRON.get(v[0]) or [v[0]])[0])
for t in EN['tenses']:
    add(t[2])
# Mots des phrases à remettre dans l'ordre (chaque étiquette se dit quand on la touche).
for s in sentences:
    for tok in re.sub(r'[.!?]+$', '', s).split():
        add(re.sub(r'[.!?,;:"«»]', '', tok))

items = sorted(texts.items())
print(len(items), 'sons à enregistrer')
tmp = tempfile.mkdtemp()
cfg = SynthesisConfig(length_scale=1.08)


def synth(i):
    """Chaque phrase est dite à part, avec une petite pause entre elles (utile pour go. went. gone.)."""
    k, t = items[i]
    w = os.path.join(tmp, f'{i}.wav')
    frames, params = [], None
    for part in re.split(r'(?<=[.!?])\s+', fix(t).strip()):
        buf = io.BytesIO()
        with wave.open(buf, 'wb') as wf:
            voice.synthesize_wav(part, wf, syn_config=cfg)
        buf.seek(0)
        with wave.open(buf, 'rb') as rf:
            params = rf.getparams()
            if frames:
                frames.append(b'\0' * int(params.framerate * 0.35) * params.sampwidth)
            frames.append(rf.readframes(rf.getnframes()))
    with wave.open(w, 'wb') as wf:
        wf.setparams(params)
        wf.writeframes(b''.join(frames))
    return w


wavs = [synth(i) for i in range(len(items))]


def enc(i):
    a = os.path.join(tmp, f'{i}.aac')
    subprocess.run(['afconvert', '-f', 'adts', '-d', 'aac', '-b', '32000', wavs[i], a], check=True)
    return a


with ThreadPoolExecutor(8) as ex:
    aacs = list(ex.map(enc, range(len(items))))

index, off, data = {}, 0, bytearray()
for (k, _), a in zip(items, aacs):
    b = open(a, 'rb').read()
    data += b
    index[k] = [off, len(b)]
    off += len(b)
with open(os.path.join(OUT, 'voice.js'), 'w') as f:
    f.write('window.HE_VOICE={i:' + json.dumps(index, ensure_ascii=False, separators=(',', ':'))
            + ',b:"' + base64.b64encode(bytes(data)).decode() + '"};\n')
print('voice.js :', round(off / 1e6, 1), 'Mo de sons')
