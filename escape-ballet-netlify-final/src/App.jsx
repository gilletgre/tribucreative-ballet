import React, { useEffect, useMemo, useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Switch } from './components/ui/switch';

const AUDIO = {
  swan: 'https://www.youtube.com/watch?v=9rJoB7y6Ncs',
  donq: 'https://www.youtube.com/watch?v=anlxDHo3Kzw',
  sleeping: 'https://www.youtube.com/watch?v=2Sb8WCPjPDs',
  nutcracker: 'https://www.youtube.com/watch?v=zV1qLYukTH8',
};

function extractId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1);
    return u.searchParams.get('v') ?? '';
  } catch { return ''; }
}
function extractStart(url) {
  try {
    const u = new URL(url);
    const t = u.searchParams.get('t');
    if (t) {
      let digits = ''; for (const ch of t) { if (ch >= '0' && ch <= '9') digits += ch; }
      const n = parseInt(digits || '0', 10);
      if (!Number.isNaN(n)) return n;
    }
    const start = u.searchParams.get('start');
    return start ? (parseInt(start, 10) || 0) : 0;
  } catch { return 0; }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Countdown({ seconds = 45*60, running, onExpire }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => { if (left === 0 && onExpire) onExpire(); }, [left, onExpire]);
  const m = String(Math.floor(left/60)).padStart(2,'0');
  const s = String(left%60).padStart(2,'0');
  const pct = Math.max(1, Math.floor((left/seconds)*100));
  return (
    <div className="space-y-2">
      <Progress value={pct} />
      <div className="text-sm text-white/70">⏳ Temps restant: {m}:{s}</div>
    </div>
  );
}

function Header({ letters, onReset, admin, setAdmin }) {
  const target = 'GOURMANDISE';
  return (
    <header className="mb-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#171a2a] to-[#0e1120] p-4 text-white shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Escape Game – Ballet</h1>
          <p className="text-sm text-white/80">Objectif: révéler le mot final <span className="font-bold">GOURMANDISE</span></p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-wrap items-center gap-1">
            {Array.from(target).map((ch, i) => (
              <Badge key={i} variant={letters[i] ? 'default' : 'secondary'} className="text-base px-2 py-1">
                {letters[i] || '•'}
              </Badge>
            ))}
          </div>
          <Button variant="outline" onClick={onReset} className="gap-2">↺ Réinitialiser</Button>
          <div className="flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2">
            <span className="text-xs">Admin</span>
            <Switch checked={admin} onCheckedChange={setAdmin} />
          </div>
        </div>
      </div>
    </header>
  );
}

function Screen({ title, subtitle, right, children }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-xl">{title}</CardTitle>
          {subtitle && <p className="text-sm text-white/70">{subtitle}</p>}
        </CardHeader>
        <CardContent className="space-y-4">{children}</CardContent>
      </Card>
      <div className="md:col-span-1">{right}</div>
    </div>
  );
}

function PuzzleAudio({ onSolved, admin }) {
  const [answers, setAnswers] = useState({});
  const items = [
    { id: 'ex1', label: 'Extrait 1', url: AUDIO.swan, correct: 'Lac des cygnes' },
    { id: 'ex2', label: 'Extrait 2', url: AUDIO.donq, correct: 'Don Quichotte' },
    { id: 'ex3', label: 'Extrait 3', url: AUDIO.sleeping, correct: 'La Belle au bois dormant' },
    { id: 'ex4', label: 'Extrait 4', url: AUDIO.nutcracker, correct: 'Casse‑Noisette' },
  ];
  const options = ['Lac des cygnes','Don Quichotte','La Belle au bois dormant','Casse‑Noisette'];
  const [shuffled] = useState(() => shuffle(options));
  const [revealed, setRevealed] = useState(false);
  const allGood = items.every((it) => answers[it.id] === it.correct);
  useEffect(() => {
    if (allGood && !revealed) { setRevealed(true); onSolved(['G','O','U','R']); }
  }, [allGood, revealed, onSolved]);
  return (
    <Screen
      title="Énigme 1 — Associe l'extrait au bon ballet"
      subtitle="Chaque bonne réponse t'offre une lettre: G, O, U, R"
      right={
        <Card>
          <CardHeader><CardTitle className="text-base">Aide</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>🎵 Écoute ~30s puis choisis.</p>
            <p>Indices: cygnes / chevalier / princesse endormie / fée dragée</p>
            {admin && <Button size="sm" variant="outline" onClick={() => { setAnswers(Object.fromEntries(items.map(i => [i.id, i.correct]))); }}>Valider (Admin)</Button>}
          </CardContent>
        </Card>
      }
    >
      {items.map((it) => (
        <div key={it.id} className="grid items-center gap-2 rounded-xl border border-white/15 p-3 md:grid-cols-[1fr_auto]">
          <div>
            <div className="font-medium text-white">{it.label}</div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">🎼 Lire l'extrait</Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader><DialogTitle>{it.label}</DialogTitle></DialogHeader>
                <div className="aspect-video w-full overflow-hidden rounded-lg">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${extractId(it.url)}?start=${extractStart(it.url)}`}
                    title="YouTube player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <a className="mt-2 block text-sm underline" href={it.url} target="_blank" rel="noreferrer">Ouvrir sur YouTube</a>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex items-center gap-2">
            <select
              className="rounded-md border border-white/20 bg-transparent px-2 py-1 text-sm text-white"
              value={answers[it.id] || ''}
              onChange={(e) => setAnswers({ ...answers, [it.id]: e.target.value })}
            >
              <option value="" disabled>Choisir…</option>
              {shuffled.map((opt) => (<option key={opt} value={opt} className="bg-[#0f1220]">{opt}</option>))}
            </select>
            {answers[it.id] && (
              answers[it.id] === it.correct ? (
                <Badge className="bg-emerald-500 text-black">✔ OK</Badge>
              ) : (
                <Badge variant="secondary">↺ Réessaie</Badge>
              )
            )}
          </div>
        </div>
      ))}
    </Screen>
  );
}

function PuzzleCode({ onSolved, admin }) {
  const [picked, setPicked] = useState([]);
  const digits = useMemo(() => shuffle([1,5,3]), []);
  const correct = [1,3,5];
  const done = picked.length === correct.length && picked.every((d,i)=>d===correct[i]);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { if (done && !revealed) { setRevealed(true); onSolved(['M']); } }, [done, revealed, onSolved]);
  return (
    <Screen
      title="Énigme 2 — Recompose le code"
      subtitle="Mets les chiffres en ordre croissant pour obtenir la lettre M"
      right={
        <Card>
          <CardHeader><CardTitle className="text-base">Astuce</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-2">
            <p>Commence par le plus petit chiffre.</p>
            {admin && <Button size="sm" variant="outline" onClick={() => { setPicked(correct); }}>Valider (Admin)</Button>}
          </CardContent>
        </Card>
      }
    >
      <div className="flex flex-wrap gap-3">
        {digits.map((d, i) => (
          <Button key={i} variant="outline" onClick={() => setPicked((p) => (p.includes(d) || p.length>=3 ? p : [...p, d]))}>
            {d}
          </Button>
        ))}
      </div>
      <div className="text-sm text-white/70">Choisis dans l'ordre : {picked.join(' – ') || '…'}</div>
      {done && (
        <Alert className="mt-2">
          <AlertTitle>Bravo !</AlertTitle>
          <AlertDescription>Code correct → Lettre obtenue : <b>M</b></AlertDescription>
        </Alert>
      )}
    </Screen>
  );
}

const TERMS = [
  { k: 'Actes', v: "Grandes parties d'une pièce de théâtre ou d’opéra" },
  { k: 'Csárdás', v: 'Danse hongroise qui commence lentement puis s’accélère' },
  { k: 'Valse', v: 'Danse à 3 temps' },
  { k: 'Chorégraphe', v: 'Personne qui invente les danses du spectacle' },
  { k: 'Ballet romantique', v: 'Esprits mystérieux, nature puissante, décors exotiques' },
  { k: 'Leitmotiv', v: 'Petite mélodie qui revient pour un personnage ou une idée' },
  { k: 'Compositeur', v: 'Personne qui invente la musique du spectacle' },
  { k: 'Ballet comique', v: 'Ballet raconté sur un ton léger et amusant' },
];

function PuzzleMatch({ onSolved, admin }) {
  const [pairs, setPairs] = useState([]);
  const defs = useMemo(() => shuffle(TERMS.map(t => t.v)), []);
  const [revealed, setRevealed] = useState(false);
  const correctCount = pairs.filter(p => TERMS.find(t => t.k === p.k && t.v === p.v)).length;
  const letters = ['A','N','D','I'];
  const unlocked = Math.floor(correctCount / 2);
  useEffect(() => { if (unlocked === 4 && !revealed) { setRevealed(true); onSolved(letters); } }, [unlocked, revealed, onSolved]);
  const [selK, setSelK] = useState(null);
  const [selV, setSelV] = useState(null);
  useEffect(() => {
    if (selK && selV) {
      setPairs(prev => {
        const withoutK = prev.filter(p => p.k !== selK);
        return [...withoutK, { k: selK, v: selV }];
      });
      setSelK(null); setSelV(null);
    }
  }, [selK, selV]);
  return (
    <Screen
      title="Énigme 3 — Associe les mots et définitions"
      subtitle="2 bonnes associations = 1 lettre (A, N, D, I)"
      right={
        <Card>
          <CardHeader><CardTitle className="text-base">Progression</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div>Bonnes paires: {correctCount} / 8</div>
            <div>Lettres: {letters.slice(0, unlocked).join(' ') || '–'}</div>
            {admin && <Button size="sm" variant="outline" onClick={() => onSolved(letters)}>Valider (Admin)</Button>}
          </CardContent>
        </Card>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          {TERMS.map((t) => (
            <Button key={t.k} variant={selK===t.k?'default':'outline'} className="w-full justify-start" onClick={() => setSelK(t.k)}>
              {t.k}
            </Button>
          ))}
        </div>
        <div className="space-y-2">
          {defs.map((d) => (
            <Button key={d} variant={selV===d?'default':'outline'} className="w-full justify-start" onClick={() => setSelV(d)}>
              {d}
            </Button>
          ))}
        </div>
      </div>
      <div className="text-sm text-white/70">Clique un mot (gauche) puis sa définition (droite).</div>
    </Screen>
  );
}

function PuzzleFinale({ onSolved, admin }) {
  const [g, setG] = useState('');
  const [m, setM] = useState('');
  const good = g.trim().toLowerCase() === 'glace' && m.trim().toLowerCase() === 'miel';
  const [sent, setSent] = useState(false);
  useEffect(() => { if (good && !sent) { setSent(true); onSolved(['S','E']); } }, [good, sent, onSolved]);
  return (
    <Screen
      title="Énigme 4 — Devinettes de la gourmandise"
      subtitle="Réponds aux 2 devinettes pour gagner S et E"
      right={
        <Card>
          <CardHeader><CardTitle className="text-base">Indice</CardTitle></CardHeader>
          <CardContent className="text-sm space-y-2">
            <p>1) Froide en été, fond vite…</p>
            <p>2) Doré, sucré, collant…</p>
            {admin && <Button size="sm" variant="outline" onClick={() => { setG('glace'); setM('miel'); }}>Valider (Admin)</Button>}
          </CardContent>
        </Card>
      }
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-white/15 p-3">
          <div className="font-medium text-white">1) Je peux être au chocolat, à la vanille ou à la fraise, et je fonds vite si on ne me mange pas. Je suis la …</div>
          <Input placeholder="ta réponse" value={g} onChange={(e)=>setG(e.target.value)} />
        </div>
        <div className="rounded-xl border border-white/15 p-3">
          <div className="font-medium text-white">2) Je colle aux doigts et je viens d’un pot. Je suis le …</div>
          <Input placeholder="ta réponse" value={m} onChange={(e)=>setM(e.target.value)} />
        </div>
        {good && (
          <Alert>
            <AlertTitle>Parfait !</AlertTitle>
            <AlertDescription>Tu as gagné les deux dernières lettres : S et E.</AlertDescription>
          </Alert>
        )}
      </div>
    </Screen>
  );
}

function Lobby({ onStart, onAdminToggle, admin }) {
  const [timeOn, setTimeOn] = useState(false);
  const [expired, setExpired] = useState(false);
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle>Brief d'ouverture</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p>« L’Opéra est sous un sort : plus de musique, plus de costumes. Par équipes, résolvez 4 énigmes. Chaque énigme vous donne une “clé”. Avec 4 clés, le rideau s’ouvre et vous gagnez la récompense. Prêts ? »</p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-white/15 p-3">
              <div className="mb-2 text-sm text-white/70">Minuteur global (45 min par défaut)</div>
              <Countdown seconds={45*60} running={timeOn && !expired} onExpire={()=>setExpired(true)} />
              <div className="mt-2 flex gap-2">
                <Button onClick={()=>setTimeOn(True:=True)} className="gap-2">▶ Démarrer</Button>
                <Button variant="secondary" onClick={()=>setTimeOn(False:=False)} className="gap-2">⏸ Pause</Button>
              </div>
              {expired && <div className="mt-2 text-sm text-red-400">⏱️ Temps écoulé !</div>}
            </div>
            <div className="rounded-xl border border-white/15 p-3">
              <div className="text-sm text-white/70 mb-2">Raccourcis animateur</div>
              <div className="flex flex-wrap gap-2">
                <Badge>Indices à 3′/5′/7′</Badge>
                <Badge>Récompense finale</Badge>
                <Badge>Photos d'équipe</Badge>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs">Mode Admin</span>
                <Switch checked={admin} onCheckedChange={onAdminToggle}/>
              </div>
            </div>
          </div>
          <div className="pt-2">
            <Button size="lg" onClick={onStart} className="gap-2">Commencer →</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [letters, setLetters] = useState(Array.from('GOURMANDISE').map(()=>''));
  const [admin, setAdmin] = useState(false);
  const grantLetters = (arr) => {
    setLetters((prev) => {
      const next = [...prev];
      for (let ch of arr) {
        const idx = next.findIndex((x) => !x);
        if (idx !== -1) next[idx] = ch;
      }
      return next;
    });
  };
  const resetAll = () => { setLetters(Array.from('GOURMANDISE').map(()=>'')); setStep(0); };
  const target = 'GOURMANDISE';
  const done = letters.join('') === target;
  return (
    <div className="min-h-screen bg-[#0f1220] p-4 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <Header letters={letters} onReset={resetAll} admin={admin} setAdmin={setAdmin} />
        {step === 0 && (<Lobby onStart={() => setStep(1)} admin={admin} onAdminToggle={setAdmin} />)}
        {step === 1 && (<PuzzleAudio admin={admin} onSolved={(arr) => { grantLetters(arr); setStep(2); }} />)}
        {step === 2 && (<PuzzleCode admin={admin} onSolved={(arr) => { grantLetters(arr); setStep(3); }} />)}
        {step === 3 && (<PuzzleMatch admin={admin} onSolved={(arr) => { grantLetters(arr); setStep(4); }} />)}
        {step === 4 && (<PuzzleFinale admin={admin} onSolved={(arr) => { grantLetters(arr); }} />)}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader><CardTitle>Suivi & Validation</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm text-white/70">Étape: {step}/4</div>
              <div className="text-sm">Mot: <span className="font-mono tracking-wider">{letters.map(x=>x||'•').join(' ')}</span></div>
              {done ? (
                <Alert>
                  <AlertTitle>Rideau levé !</AlertTitle>
                  <AlertDescription>Mot complet <b>GOURMANDISE</b> — offrez la récompense 🍬</AlertDescription>
                </Alert>
              ) : (
                <Alert variant="secondary">
                  <AlertTitle>Clés à récupérer</AlertTitle>
                  <AlertDescription>Terminez chaque énigme pour obtenir toutes les lettres.</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Ressources audio</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <a className="underline text-blue-400" href={AUDIO.swan} target="_blank">Swan Lake (YouTube)</a>
              <a className="underline text-blue-400" href={AUDIO.donq} target="_blank">Don Quichotte (YouTube)</a>
              <a className="underline text-blue-400" href={AUDIO.sleeping} target="_blank">Sleeping Beauty Waltz (YouTube)</a>
              <a className="underline text-blue-400" href={AUDIO.nutcracker} target="_blank">Nutcracker – Sugar Plum Fairy (YouTube)</a>
            </CardContent>
          </Card>
        </div>
        <footer className="mt-6 text-center text-xs text-zinc-400">Escape Game Ballet • Prototype app • Thème: GOURMANDISE • ©</footer>
      </div>
    </div>
  );
}
