/* CampUs school directory and matching.
   Pure data + logic: no DOM, no storage. To add a university or a campus, add an entry below;
   nothing else in the app hardcodes school names. A campus with id "OTHER" lets people name a campus
   that isn't listed yet. */
const SCHOOLS = [
  {
    id: "CIIT",
    name: "CIIT College of Arts and Technology",
    abbr: "CIIT",
    aliases: ["ciit", "ciit college", "college of arts and technology"],
    campuses: [{ id: "QC", name: "Quezon City", aliases: ["qc", "quezon"] }],
  },
  {
    id: "UE",
    name: "University of the East",
    abbr: "UE",
    aliases: ["ue", "u of the east", "univ of the east", "university east"],
    campuses: [
      { id: "MNL", name: "Manila", aliases: ["recto"] },
      { id: "CAL", name: "Caloocan", aliases: ["kalookan"] },
    ],
  },
  {
    id: "NU",
    name: "National University",
    abbr: "NU",
    aliases: ["nu", "national u", "national univ", "natl university"],
    campuses: [
      { id: "MNL", name: "Manila", aliases: ["sampaloc"] },
      { id: "MOA", name: "MOA", aliases: ["mall of asia"] },
      { id: "FVW", name: "Fairview", aliases: [] },
      { id: "LAG", name: "Laguna", aliases: [] },
      { id: "OTHER", name: "Other Campus", aliases: [] },
    ],
  },
  {
    id: "FEU",
    name: "Far Eastern University",
    abbr: "FEU",
    aliases: ["feu", "far eastern", "far eastern u", "far eastern univ"],
    campuses: [
      { id: "MNL", name: "Manila", aliases: ["morayta"] },
      { id: "MKT", name: "Makati", aliases: [] },
      { id: "OTHER", name: "Other Campus", aliases: [] },
    ],
  },
  {
    id: "UST",
    name: "University of Santo Tomas",
    abbr: "UST",
    aliases: ["ust", "santo tomas", "u s t", "univ of santo tomas"],
    campuses: [{ id: "MNL", name: "Manila", aliases: ["espana"] }],
  },
  {
    id: "UP",
    name: "University of the Philippines",
    abbr: "UP",
    aliases: ["up", "u p", "university of philippines", "univ of the philippines"],
    campuses: [
      { id: "DIL", name: "Diliman", aliases: ["qc"] },
      { id: "MNL", name: "Manila", aliases: [] },
      { id: "LB", name: "Los Baños", aliases: ["los banos", "lb"] },
      { id: "OTHER", name: "Other Campus", aliases: [] },
    ],
  },
  {
    id: "DLSU",
    name: "De La Salle University",
    abbr: "DLSU",
    aliases: ["dlsu", "la salle", "de la salle", "dela salle", "delasalle"],
    campuses: [
      { id: "MNL", name: "Manila", aliases: ["taft"] },
      { id: "OTHER", name: "Other Campus", aliases: [] },
    ],
  },
];

const schoolById = (id) => SCHOOLS.find((s) => s.id === id) || null;

/* lowercase, strip accents and punctuation, collapse spaces: "Los Baños" -> "los banos", "U.P." -> "up" */
const normS = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

/* How well does the (normalized) query q match any of the normalized keys? 0-100.
   100 exact, ~85 starts-with, 72 every word is a word-prefix, ~55 small typo. */
function scoreKeys(q, keys) {
  if (!q) return 0;
  const qt = q.split(" ");
  let best = 0;
  for (const k of keys) {
    if (!k) continue;
    let s = 0;
    if (k === q) s = 100;
    else if (k.startsWith(q)) s = 88 - Math.min(12, (k.length - q.length) / 2);
    else {
      const kt = k.split(" ");
      if (qt.every((t) => kt.some((w) => w.startsWith(t)))) s = 72;
      else if (q.length >= 3) {
        const lim = q.length >= 7 ? 2 : 1;
        const d = Math.min(lev(q, k), lev(q, k.slice(0, q.length)));
        if (d <= lim) s = 60 - d * 4;
        else if (qt.every((t) => t.length >= 3 && kt.some((w) => lev(t, w) <= lim || lev(t, w.slice(0, t.length)) <= lim))) s = 50;
      }
    }
    if (s > best) best = s;
  }
  return best;
}

/* Suggestions for what someone typed. Returns [{school, campus|null, score}] best first.
   `extra` = user-entered (unverified) schools, matched by their name only. */
function matchSchools(raw, extra = []) {
  const q = normS(raw);
  if (q.length < 2) return [];
  const out = [];
  for (const s of [...SCHOOLS, ...extra]) {
    const names = s.custom ? [s.name] : [s.abbr, s.name, ...(s.aliases || [])];
    const sc = scoreKeys(q, names.map(normS));
    if (sc >= 50) out.push({ school: s, campus: null, score: sc });
    if (s.custom || s.campuses.length < 2) continue; /* single-campus schools need no campus suggestions */
    for (const c of s.campuses) {
      if (c.id === "OTHER") continue;
      const keys = [];
      for (const b of names) for (const x of [c.name, ...(c.aliases || [])]) keys.push(normS(b) + " " + normS(x));
      const sc2 = scoreKeys(q, keys);
      if (sc2 >= 50) out.push({ school: s, campus: c, score: sc2 - 0.5 });
    }
  }
  out.sort((a, b) => b.score - a.score || a.school.name.localeCompare(b.school.name));
  return out.slice(0, 6);
}
