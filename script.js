const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
const FONTS = {
  Default: "system-ui,sans-serif",
  Georgia: "Georgia,serif",
  Trebuchet: "'Trebuchet MS',sans-serif",
  Verdana: "Verdana,sans-serif",
  Courier: "'Courier New',monospace",
  Comic: "'Comic Sans MS',cursive",
  Impact: "Impact,sans-serif",
  Script: "'Brush Script MT',cursive",
};
const DEF = {
  bg: "#dff3fb",
  bg2: "",
  accent: "#0b8fbf",
  ban: "",
  name: "#033250",
  bubble: "#ffffff",
  cb: "solid",
  font: "Default",
  sz: 16,
  rad: 14,
  op: 92,
  card: "light",
  pat: "none",
  ov: 0,
  tile: 0,
  img: "",
  bimg: "",
  av: "",
  bio: "",
  st: "",
  q: "",
  song: "",
  loc: "",
  int: "",
  about: "",
  ph: [],
  order: ["about", "photos", "comments", "interests", "posts"],
  hide: [],
  pv: 1,
  aw: 1,
  ls: 1,
  css: "",
  lay: "classic",
  psz: "balanced",
  pcw: 0,
  dm: 1,
};
const PRE = {
  Ocean: {},
  Sunset: {
    bg: "#ffe8cc",
    bg2: "#ffc9a0",
    accent: "#d9480f",
    name: "#7a2e0b",
    bubble: "#fff4e6",
    font: "Georgia",
    cb: "dashed",
  },
  Midnight: {
    bg: "#14172b",
    bg2: "#2b1d4d",
    accent: "#7c9cff",
    name: "#c5d1ff",
    bubble: "#222747",
    font: "Verdana",
    card: "dark",
    op: 85,
    pat: "dots",
  },
  Retro: {
    bg: "#fff9db",
    accent: "#e03997",
    name: "#a61e63",
    font: "Courier",
    cb: "dotted",
    pat: "stripes",
  },
  Forest: {
    bg: "#dfe9dc",
    bg2: "#a9c3a3",
    accent: "#4a7a5c",
    name: "#2f5a3f",
    bubble: "#f1f7ee",
    font: "Georgia",
  },
  Bubblegum: {
    bg: "#ffe3f1",
    bg2: "#d7ccff",
    accent: "#e0489b",
    name: "#8a1e5e",
    font: "Comic",
    rad: 28,
    pat: "dots",
  },
};
const CRED = [
    { id: "demo", email: "demo@ciit.edu.ph", pw: "ciit1234" },
    { id: "ciit_sa", email: "studentaffairs@ciit.edu.ph", pw: "Announce2026" },
  ],
  DEFAV = "img/Default%20Icon.jpg",
  LBL = { about: "About me", interests: "Interests", photos: "Photos", comments: "Comments", posts: "Posts" },
  GM = [
    ["info", "Profile Information", "Name, bio, status, and quote", "✏️"],
    ["themes", "Appearance and Themes", "Start from a ready-made theme", "🎨"],
    ["colors", "Background and Colors", "Colors, image, and patterns", "🌈"],
    ["style", "Fonts and Typography", "Fonts, text size, and corners", "🔤"],
    ["media", "Profile and Banner Images", "Picture, banner, and photo gallery", "🖼️"],
    ["layout", "Profile Layout", "Classic or Centered Timeline, post width", "🧱"],
    ["arrange", "Section Arrangement", "Reorder and hide profile sections", "🗂️"],
    ["privacy", "Privacy Settings", "Comments, visibility, and messages", "🔒"],
    ["account", "Account Settings", "School, campus and account type", "🏫"],
  ],
  gmenu = () =>
    `<div class="gm" role="menu" aria-label="Customize Profile"><div class="gh">Customize Profile</div>${GM.map(([k, t, d, i]) => `<button class="gi" role="menuitem" data-a="gm" data-v="${k}"><span aria-hidden="true">${i}</span><span><b>${t}</b><br><small>${d}</small></span><span aria-hidden="true">›</span></button>`).join("")}</div>`;
const T = (t) => ({ ...DEF, ...t }),
  CK = ["n", "bio", "st", "q", "song", "loc", "int", "about", "pv", "aw", "ls", "dm", "lay", "psz", "pcw"],
  CK2 = [...CK, "ph", "av", "bimg", "order", "hide"];
/* School info for the built-in sample accounts. Real accounts get theirs at sign-up. */
const sx = (sid, cid, x = {}) => {
    const s = schoolById(sid), c = s.campuses.find((k) => k.id === cid);
    return { schoolId: sid, schoolName: s.name, campusId: cid, campusName: c ? c.name : "", ...x };
  },
  SEEDX = {
    demo: sx("CIIT", "QC"),
    u1: sx("CIIT", "QC"),
    u2: sx("CIIT", "QC"),
    u3: sx("CIIT", "QC"),
    u4: sx("CIIT", "QC"),
    ciit_sa: sx("CIIT", "QC", { role: "school_rep", verified: true }),
    u5: sx("UST", "MNL"),
    u6: sx("UE", "CAL"),
    u7: sx("DLSU", "MNL"),
    u8: sx("UP", "DIL"),
    u9: sx("NU", "FVW"),
    u10: sx("FEU", "MKT"),
  };
const U = (id, n, p, o) => ({ id, n, t: T({ ...PRE[p], ...o }), wall: o.w || [], views: o.vw || 0, ...(SEEDX[id] || {}) });
const SEED = {
  users: [
    U("demo", "Mochi", "Forest", {
      av: "img/MainProfileFortesting.jpg",
      vw: 4872,
      bio: "BSCS 3rd year · CIIT Quezon City",
      st: "Brewing matcha and writing code ✨",
      q: "Peace, love, and clean commits.",
      song: "Lo-fi study beats",
      loc: "Quezon City, Philippines",
      int: "cats, coding, matcha, sketching, early-2000s web",
      about: "Hi! I’m Mochi. I like cats, cozy playlists, and building things that feel a little like the early-2000s web.",
      ph: ["img/MainProfileFortesting.jpg"],
      w: [
        { u: "u1", t: "Best study buddy ever! Always shares the notes.", r: 5 },
        { u: "u2", t: "Made me the cutest sticker pack. Cheers to our friendship!", r: 5 },
        { u: "u3", t: "Reliable org mate, never misses a meeting.", r: 4 },
        { u: "u4", t: "Carried our game jam team. GG!", r: 5 },
      ],
    }),
    U("u1", "User1", "Midnight", {
      av: "img/profile1.jpg",
      vw: 1203,
      bio: "BSCS 3rd year",
      st: "Debugging life ☕",
      q: "It works on my machine.",
      song: "Lo-fi beats",
      loc: "Quezon City",
      int: "coding, ramen, chess",
      about: "Ask me about Python and why my code only works at 2 AM.",
      w: [{ u: "u2", t: "Best study buddy ever!", r: 5 }],
    }),
    U("u2", "Bogart", "Bubblegum", {
      av: "img/profile2.jpg",
      vw: 860,
      bio: "BA Multimedia",
      st: "Drawing till dawn",
      q: "Make it pop!",
      song: "City pop mix",
      loc: "Manila",
      int: "art, anime, matcha",
      about: "Poster designer and sticker addict.",
      w: [{ u: "u3", t: "Loved your org fair poster 🎨", r: 4 }],
    }),
    U("u3", "Jo", "Sunset", {
      av: "img/p9.jpg",
      vw: 541,
      bio: "BSIT 2nd year",
      st: "Looking for org mates",
      q: "Sleep is optional.",
      loc: "Makati",
      int: "events, photography",
      about: "Org officer. Come say hi at the booth!",
    }),
    U("u4", "John", "Forest", {
      av: "img/john.jpg",
      vw: 322,
      bio: "BS Game Dev",
      st: "Playing Valorant",
      q: "GG no re.",
      song: "Game OST",
      loc: "Pasig",
      int: "games, plants, cats",
      about: "Making tiny games and big messes.",
    }),
    U("ciit_sa", "CIIT Student Affairs", "Ocean", {
      vw: 2310,
      bio: "Official account · Student Affairs",
      st: "Posting official school notices",
      loc: "Quezon City",
      about: "Official announcements and campus advisories from the CIIT Student Affairs office.",
    }),
    U("u5", "Anya", "Bubblegum", {
      av: "img/p5.jpg",
      vw: 410,
      bio: "BS Nursing 2nd year",
      st: "First duty week",
      q: "Coffee first, questions later.",
      loc: "Manila",
      int: "nursing, running, baking",
      about: "Survives on iced coffee and a very good playlist.",
    }),
    U("u6", "Migs", "Sunset", {
      av: "img/Profile3.jpg",
      av: "img/p6.jpg",
      vw: 275,
      bio: "BS Accountancy 3rd year",
      st: "Board exam grind",
      q: "Balance the books, balance the life.",
      loc: "Caloocan",
      int: "basketball, spreadsheets, street food",
      about: "Number cruncher and weekend ballplayer.",
    }),
    U("u7", "Kobe", "Forest", {
      av: "img/p7.png",
      vw: 198,
      bio: "BS Psychology 1st year",
      st: "Reading for class",
      q: "Be curious.",
      loc: "Manila",
      int: "journaling, indie music, tea",
      about: "Always up for a good conversation.",
    }),
    U("u8", "Tala", "Midnight", {
      av: "img/p8.jpg",
      vw: 640,
      bio: "BS Computer Science 4th year",
      st: "Thesis season",
      q: "Commit early, commit often.",
      loc: "Quezon City",
      int: "open source, chess, hiking",
      about: "Thesis season. Send help (and snacks).",
    }),
    U("u9", "Cams", "Retro", {
      vw: 233,
      bio: "BA Communication 2nd year",
      st: "Editing a short film",
      q: "Cut to the good part.",
      loc: "Fairview",
      int: "film, podcasts, thrifting",
      about: "Shoots on weekends, edits all night.",
    }),
    U("u10", "Dani", "Ocean", {
      vw: 301,
      bio: "BS Hospitality Management 3rd year",
      st: "Planning a food crawl",
      q: "Good food, good people.",
      loc: "Makati",
      int: "travel, cooking, coffee shops",
      about: "Will rate your favorite cafe honestly.",
    }),
  ],
  posts: [
    {
      id: 1,
      c: "Org Updates",
      u: "u3",
      t: "Org fair this Friday!",
      b: "All orgs are invited to set up booths at the lobby. Sign up at the SSC office.",
      org: "Student Council",
      l: 12,
      cm: [
        { u: "u2", t: "Our org is in! 🎨" },
        { u: "u1", t: "What time does it start?" },
      ],
    },
    {
      id: 2,
      c: "Concerns",
      u: "u1",
      t: "Who knows how to enroll in electives?",
      b: "Is the portal down for everyone or just me?",
      l: 5,
      cm: [{ u: "u4", t: "Try again after 5 PM, worked for me." }],
    },
    {
      id: 3,
      c: "Discussions",
      u: "u4",
      t: "Valorant night at the lab",
      b: "Bring your own mouse. Casual only!",
      l: 9,
      cm: [],
    },
    {
      id: 4,
      c: "Org Updates",
      u: "u2",
      t: "Art org needs poster designers",
      b: "Beginner friendly. Drop a comment if you’re interested.",
      org: "Art Org",
      l: 7,
      cm: [{ u: "u3", t: "Count me in." }],
    },
    {
      id: 101,
      c: "Announcements",
      u: "ciit_sa",
      schoolId: "CIIT",
      campusId: "QC",
      t: "Second-term enrollment schedule is out",
      b: "The enrollment schedule per program is now posted at the Student Affairs office and on the student portal. Check your assigned date and clear any holds before your slot.",
      l: 18,
      ts: Date.now() - 20 * 36e5,
      cm: [{ u: "u1", t: "Thanks! Is the portal open already?" }],
    },
    {
      id: 102,
      c: "Discussions",
      u: "u2",
      schoolId: "CIIT",
      campusId: "QC",
      t: "Lunch spots near campus?",
      b: "Looking for something cheap and filling that isn’t the usual. Share your favorites!",
      l: 6,
      ts: Date.now() - 9 * 36e5,
      cm: [{ u: "u4", t: "The turo-turo place down the street. Big servings." }],
    },
    {
      id: 103,
      c: "Org Updates",
      org: "Game Dev Guild",
      u: "u4",
      schoolId: "CIIT",
      campusId: "QC",
      t: "Game jam sign-ups are open",
      b: "48 hours, any engine, teams of up to four. Beginners welcome. Drop a comment to get on the list.",
      l: 11,
      ts: Date.now() - 31 * 36e5,
      cm: [],
    },
    {
      id: 104,
      c: "Discussions",
      u: "u5",
      schoolId: "UST",
      campusId: "MNL",
      t: "Tips for surviving the first duty week?",
      b: "Starting clinical duty soon and I’m nervous. What do you wish you had known?",
      l: 14,
      ts: Date.now() - 6 * 36e5,
      cm: [{ u: "u7", t: "Comfortable shoes. Seriously." }],
    },
    {
      id: 105,
      c: "Org Updates",
      org: "Nursing Society",
      u: "u5",
      schoolId: "UST",
      campusId: "MNL",
      t: "Peer tutoring sessions every Saturday",
      b: "Upperclassmen are volunteering to review anatomy and fundamentals. Bring your questions.",
      l: 8,
      ts: Date.now() - 52 * 36e5,
      cm: [],
    },
    {
      id: 106,
      c: "Concerns",
      u: "u6",
      schoolId: "UE",
      campusId: "CAL",
      t: "Where do I get a clearance form?",
      b: "I’ve been sent to three different offices already. Does anyone know the right one?",
      l: 4,
      ts: Date.now() - 14 * 36e5,
      cm: [],
    },
    {
      id: 107,
      c: "Org Updates",
      org: "Psychology Circle",
      u: "u7",
      schoolId: "DLSU",
      campusId: "MNL",
      t: "Open mic night this Thursday",
      b: "Poetry, music, stand-up, anything goes. Come perform or just cheer people on.",
      l: 13,
      ts: Date.now() - 27 * 36e5,
      cm: [],
    },
    {
      id: 108,
      c: "Discussions",
      u: "u8",
      schoolId: "UP",
      campusId: "DIL",
      t: "Best quiet study spots on campus?",
      b: "Finals are coming and the usual places are packed. Where do you go to focus?",
      l: 10,
      ts: Date.now() - 11 * 36e5,
      cm: [],
    },
    {
      id: 109,
      c: "Org Updates",
      org: "Film Society",
      u: "u9",
      schoolId: "NU",
      campusId: "FVW",
      t: "Short film screening next week",
      b: "Student-made shorts, free entry. Popcorn on us.",
      l: 9,
      ts: Date.now() - 40 * 36e5,
      cm: [],
    },
    {
      id: 110,
      c: "Discussions",
      u: "u10",
      schoolId: "FEU",
      campusId: "MKT",
      t: "Study group for Hospitality Management?",
      b: "Looking for two or three people to review menu costing together. Message me!",
      l: 3,
      ts: Date.now() - 18 * 36e5,
      cm: [],
    },
  ],
};
let S,
  V = {
    view: null,
    edit: null,
    panel: null,
    plain: false,
    open: null,
    tab: "profile",
    q: "",
    login: "in",
    comp: 0,
    more: 0,
    cat: "All",
    d: { t: "", b: "", c: "Discussions", o: "" },
    pop: null,
  };
Object.assign(V, { ret: null, mfrom: null, enter: 0, fresh: null, page: null, mc: null, ms: "", md: {}, at: {}, mnew: 0, ptab: "posts", chat: { open: 0, min: 0, cid: null } });
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem("ciitf4") || "null");
    if (s) return s;
  } catch (e) {}
  return {
    me: null,
    users: SEED.users,
    posts: SEED.posts,
    show: { posts: true, people: true },
    rules: true,
  };
};
const save = () => {
  try {
    localStorage.setItem("ciitf4", JSON.stringify(S));
    return true;
  } catch (e) {
    return false;
  }
};
/* ---------- Schools, roles, search and feed ranking ---------- */
const clone = (o) => JSON.parse(JSON.stringify(o)),
  slug = (s) => normS(s).replace(/ /g, "-").slice(0, 40),
  customList = () => Object.values((S && S.customSchools) || {}).map((c) => ({ id: c.id, name: c.name, abbr: c.name, aliases: [], campuses: [], custom: true })),
  schoolInfo = (id) => (id ? schoolById(id) || customList().find((c) => c.id === id) || null : null),
  sAb = (id) => schoolInfo(id)?.abbr || "",
  initials = (n) => String(n).split(/\s+/).filter(Boolean).slice(0, 3).map((w) => w[0]).join("").toUpperCase(),
  sBadge = (id) => {
    const s = schoolInfo(id);
    return s ? (s.custom ? initials(s.name) : s.abbr) : "?";
  },
  uSch = (u) => (u && u.schoolId ? [sAb(u.schoolId), u.campusName].filter(Boolean).join(" · ") : ""),
  /* Roles: "member" (default), "school_rep" (verified, one school) and "admin". Nobody is verified by default,
     and nothing in the app can grant a role: it must be set in the data store by the platform. */
  canAnn = (u, sid) => !!u && !!sid && (u.role === "admin" || (u.role === "school_rep" && u.verified === true && u.schoolId === sid)),
  isRep = (u) => !!u && u.verified === true && (u.role === "school_rep" || u.role === "admin"),
  verB = (u) => (isRep(u) ? `<span class="vb" title="Verified school representative"><span aria-hidden="true">✔</span> Verified<span class="sr"> school representative</span></span>` : ""),
  RESERVED = /\b(official|admin(istrator)?|moderator|registrar|student affairs)\b/i,
  reservedName = (n, u) => RESERVED.test(n) && !isRep(u),
  acctEmail = (u) => u.email || (CRED.find((c) => c.id === u.id) || {}).email || "",
  acctType = (u) => (u.role === "admin" ? "CampUs administrator" : isRep(u) ? "Verified school representative" + (u.schoolId ? " · " + sAb(u.schoolId) : "") : "Student");
const H = 36e5,
  /* Home Feed = your school's posts (plus older posts that were never assigned a school), newest first.
     Ranking nudges: same campus +24h, fresh official announcement +48h, unassigned post -12h. */
  feedPool = () => {
    const me = S.me, now = Date.now();
    const key = (p) =>
      (p.ts || 0) +
      (me.schoolId && p.schoolId === me.schoolId && me.campusId && p.campusId === me.campusId ? 24 * H : 0) +
      (p.c === "Announcements" && now - (p.ts || 0) < 72 * H ? 48 * H : 0) -
      (!p.schoolId ? 12 * H : 0);
    return S.posts.filter((p) => !me.schoolId || !p.schoolId || p.schoolId === me.schoolId).sort((a, b) => key(b) - key(a));
  },
  tm = (s, q) => {
    s = String(s || "").toLowerCase();
    return q.length <= 3 ? new RegExp("(^|[^a-z0-9])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(s) : s.includes(q);
  },
  visibleU = (u) => u.id === S.me.id || +T(u.t).ls !== 0;
function searchData(raw) {
  const q = raw.trim().toLowerCase(),
    sm = matchSchools(raw, customList()),
    strong = new Set(sm.filter((m) => m.score >= 70).map((m) => m.school.id)),
    schools = [];
  sm.forEach((m) => {
    if (!schools.some((x) => x.id === m.school.id)) schools.push(m.school);
  });
  const people = S.users.filter((u) => u.id !== S.me.id && +T(u.t).ls !== 0 && (tm(u.n, q) || tm(T(u.t).bio, q) || tm(T(u.t).loc, q) || tm(u.schoolName, q) || tm(u.campusName, q) || strong.has(u.schoolId)));
  const posts = S.posts.filter((p) => tm(p.t, q) || tm(p.b, q) || tm(p.c, q) || tm(user(p.u).n, q) || tm(p.org, q) || strong.has(p.schoolId)).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  const om = {};
  S.posts.forEach((p) => {
    if (p.org && (tm(p.org, q) || strong.has(p.schoolId))) {
      const k = (p.schoolId || "") + "|" + p.org.toLowerCase();
      (om[k] = om[k] || { name: p.org, schoolId: p.schoolId, n: 0 }).n++;
    }
  });
  return { schools, people, posts, orgs: Object.values(om) };
}
/* Accounts. This build keeps everything in this browser (localStorage), so passwords are salted and hashed
   rather than stored as typed, but real security needs a server-side auth backend. */
const cyrb = (s) => {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0, c; i < s.length; i++) {
    c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
};
async function pwHash(pw, salt) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ":" + pw));
    return Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    return "f" + cyrb(salt + ":" + pw);
  }
}
const newSalt = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => x.toString(16).padStart(2, "0")).join("");
/* Only school fields are ever written here, so a profile or settings save can't touch role or verified. */
function applySchool(u, d) {
  u.schoolId = d.schoolId;
  u.schoolName = d.schoolName;
  u.campusId = d.campusId;
  u.campusName = d.campusName;
  if (d.custom) S.customSchools[d.schoolId] = S.customSchools[d.schoolId] || { id: d.schoolId, name: d.schoolName };
}
const CATS = {
  Concern: "Concerns",
  "Concerns (Q&A)": "Concerns",
  "Org Board": "Org Updates",
  "Org Boards": "Org Updates",
  "Regular post": "Discussions",
  Hangout: "Discussions",
};
function normalize() {
  S.show = S.show || { posts: true, people: true };
  S.customSchools = S.customSchools || {};
  S.convs = S.convs || seedConvs();
  /* Add sample accounts and posts introduced after this browser's data was first saved. Nothing is removed or reset. */
  SEED.users.forEach((su) => {
    const ex = S.users.find((u) => u.id === su.id);
    if (!ex) S.users.push(clone(su));
    else if (!ex.schoolId && SEEDX[su.id]) Object.assign(ex, SEEDX[su.id]);
  });
  S.deletedPosts = S.deletedPosts || [];
  SEED.posts.forEach((sp) => {
    const ex = S.posts.find((p) => p.id === sp.id);
    if (!ex && !S.deletedPosts.includes(sp.id)) S.posts.push(clone(sp));
    else if (sp.org && !ex.org) ex.org = sp.org;
  });
  /* Wording that described the old demo build */
  const mo = S.users.find((u) => u.id === "demo"),
    sm = SEED.users.find((u) => u.id === "demo");
  if (mo && mo.t) {
    if (/demo|test account/i.test(mo.t.about || "")) mo.t.about = sm.t.about;
    if (/testing the new forum/i.test(mo.t.st || "")) mo.t.st = sm.t.st;
  }
  /* Existing users keep working. Anyone without a school is asked for one after logging in; we never guess it. */
  S.users.forEach((u) => {
    u.role = u.role || "member";
    u.verified = u.verified === true;
  });
  S.posts.forEach((p, i) => {
    p.c = CATS[p.c] || p.c;
    p.by = p.by || [];
    p.ts = p.ts || Date.now() - (i + 1) * 5 * 36e5;
    const a = S.users.find((u) => u.id === p.u);
    if (!p.schoolId && a && a.schoolId) {
      p.schoolId = a.schoolId;
      p.campusId = a.campusId || null;
    }
    /* An "Announcements" post is only kept as one if its author is allowed to publish them */
    if (p.c === "Announcements" && !canAnn(a, p.schoolId)) p.c = "Discussions";
  });
  if (S.me) S.me = S.users.find((u) => u.id === S.me.id) || S.me;
}

S = load();
normalize();
const lum = (h) => {
  const c = [1, 3, 5].map((i) => {
    let v = parseInt(h.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const rat = (a, b) => {
  const x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const on = (bg) => (lum(bg) > 0.4 ? "#12212b" : "#ffffff"),
  user = (id) => S.users.find((u) => u.id === id) || S.me;
const safe = (s) =>
  esc(
    String(s || "")
      .replace(/url\(|@|expression|javascript|behavior|position|[<>{}\\]/gi, "")
      .slice(0, 400),
  );
function toast(m, undo) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.toggle("act", !!undo);
  if (undo) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tundo";
    b.dataset.a = "undo";
    b.textContent = undo;
    b.setAttribute("aria-label", undo + ": " + m);
    t.append(b);
  } else V.undo = null; /* any other message hides Undo, so Ctrl+Z never acts on something no longer shown */
  t.classList.add("on");
  clearTimeout(t._t);
  t._t = setTimeout(() => {
    t.classList.remove("on", "act");
    if (undo) V.undo = null;
    setTimeout(() => { if (!t.classList.contains("on")) t.querySelector(".tundo")?.remove(); }, 300);
  }, undo ? 8000 : 2400);
}
const bub = (u) => {
  const t = T(u.t);
  return `border:${t.cb == "none" ? "none" : "2px " + t.cb + " " + t.accent};background:${t.bubble};color:${on(t.bubble)};font-family:${FONTS[t.font]}`;
};
const avh = (u) => `<img src="${T(u.t).av || DEFAV}" alt="">`;
function bgCSS(t) {
  const L = [],
    Z = [],
    P = {
      dots: ["radial-gradient(rgba(0,0,0,.15) 1.5px,transparent 1.5px)", "18px 18px"],
      stripes: [
        "repeating-linear-gradient(45deg,rgba(0,0,0,.07) 0 10px,transparent 10px 20px)",
        "auto",
      ],
      grid: [
        "linear-gradient(rgba(0,0,0,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.08) 1px,transparent 1px)",
        "24px 24px,24px 24px",
      ],
    }[t.pat];
  if (P) {
    L.push(P[0]);
    Z.push(P[1]);
  }
  if (+t.ov) {
    const a = t.ov / 100;
    L.push(`linear-gradient(rgba(0,0,0,${a}),rgba(0,0,0,${a}))`);
    Z.push("auto");
  }
  if (t.img) {
    L.push(`url(${t.img})`);
    Z.push(+t.tile ? "auto" : "cover");
  } else if (t.bg2) {
    L.push(`linear-gradient(135deg,${t.bg},${t.bg2})`);
    Z.push("auto");
  }
  return (
    `background-color:${t.bg};` +
    (L.length ? `background-image:${L.join(",")};background-size:${Z.join(",")};` : "")
  );
}
const postW = (t) => (+t.pcw > 0 ? Math.min(960, Math.max(360, +t.pcw)) : { compact: 440, balanced: 640, wide: 880 }[t.psz] || 640),
  rsz = (w) =>
    `<div class="rsz" data-rsz role="separator" tabindex="0" aria-orientation="vertical" aria-label="Resize post section width. Use the left and right arrow keys." aria-valuemin="360" aria-valuemax="960" aria-valuenow="${w}"></div>`,
  mobile = () => matchMedia("(max-width:860px)").matches;

/* ---------- Messaging (stored in this browser only; delivery between devices needs a backend) ---------- */
function seedConvs() {
  const n = Date.now(),
    H1 = 36e5;
  return [
    { id: "demo|u1", p: ["demo", "u1"], rd: { demo: n - 4 * H1 }, hd: {}, m: [
      { f: "u1", t: "Hey Mochi! Do you have the notes from Thursday’s class?", ts: n - 5 * H1 },
      { f: "demo", t: "Yep, I’ll upload them tonight.", ts: n - 4 * H1 },
      { f: "u1", t: "You’re the best 🙏 Are you joining the org fair too?", ts: n - 2 * H1 } ] },
    { id: "demo|u2", p: ["demo", "u2"], rd: {}, hd: {}, m: [
      { f: "u2", t: "Love your new profile theme! The Forest look is so cozy 🌿", ts: n - 26 * H1 } ] },
  ];
}
const cid = (a, b) => [a, b].sort().join("|"),
  curC = () => (V.page == "msgs" ? V.mc : V.chat.cid),
  getC = (id) => (S.convs || []).find((c) => c.id == id),
  mkC = (uid) => {
    const id = cid(S.me.id, uid);
    let c = getC(id);
    if (!c) S.convs.push((c = { id, p: [S.me.id, uid], m: [], rd: {}, hd: {} }));
    return c;
  },
  other = (c) => user(c.p.find((x) => x != S.me.id) || c.p[0]),
  vis = (c) => c.m.filter((m) => m.ts > (c.hd[S.me.id] || 0)),
  lastTs = (c) => vis(c).slice(-1)[0]?.ts || Date.now(),
  unr = (c) => vis(c).filter((m) => m.f != S.me.id && m.ts > (c.rd[S.me.id] || 0)).length,
  myc = () => S.convs.filter((c) => c.p.includes(S.me.id) && (vis(c).length || c.id == curC())).sort((a, b) => lastTs(b) - lastTs(a)),
  totU = () => S.convs.filter((c) => c.p.includes(S.me.id)).reduce((n, c) => n + unr(c), 0),
  mark = (c) => {
    if (c) c.rd[S.me.id] = Date.now();
    save();
  },
  sameDay = (a, b) => new Date(a).toDateString() == new Date(b).toDateString(),
  fmtT = (ts) => (sameDay(ts, Date.now()) ? new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : new Date(ts).toLocaleDateString([], { month: "short", day: "numeric" })),
  fmtM = (ts) => (sameDay(ts, Date.now()) ? "" : new Date(ts).toLocaleDateString([], { month: "short", day: "numeric" }) + ", ") + new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
  mcol = () => {
    const a = T(S.me.t).accent;
    return rat(on(a), a) >= 4.5 ? a : "#033250";
  },
  mvars = () => `--mb:${mcol()};--mt:${on(mcol())};`;
const pick = () =>
  `<div class="fr" role="group" aria-label="Start a conversation with">${S.users.filter((u) => u.id != S.me.id && +T(u.t).dm !== 0).map((u) => `<button class="ftile" data-a="mstart" data-v="${u.id}"><img src="${T(u.t).av || DEFAV}" alt=""><span>${esc(u.n)}</span></button>`).join("") || `<span class="mut">No one is available to message.</span>`}</div>`;
function mlist(an) {
  const q = (V.ms || "").toLowerCase(),
    cs = myc().filter((c) => other(c).n.toLowerCase().includes(q));
  return (
    cs.map((c) => {
      const o = other(c), v = vis(c), l = v[v.length - 1], n = unr(c);
      return `<button class="mrow${c.id == curC() ? " on" : ""}" data-a="${an}" data-v="${c.id}" aria-current="${c.id == curC()}"><span class="av">${avh(o)}</span><span class="mi"><b>${esc(o.n)}${n ? `<span class="sr"> (${n} unread)</span>` : ""}</b><span class="mp${n ? " un" : ""}">${l ? (l.f == S.me.id ? "You: " : "") + attPrev(l) : "No messages yet"}</span></span><span class="mm">${l ? fmtT(l.ts) : ""}${n ? `<span class="bdg" aria-hidden="true">${n}</span>` : ""}</span></button>`;
    }).join("") ||
    `<div class="mut" style="padding:12px">${q ? "No conversations match your search." : "No conversations yet. Press ＋ New to start one."}</div>`
  );
}
/* ---------- Chat attachments ---------- */
const AT_IMG = ["image/png", "image/jpeg", "image/webp", "image/gif"],
  AT_EXT = /\.(pdf|docx?|xlsx?|pptx?|txt|csv|zip)$/i,
  AT_ACCEPT = "image/png,image/jpeg,image/webp,image/gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip",
  AT_MAX = 4,
  AT_FILE_KB = 500,
  fmtSz = (b) => (b < 1024 ? b + " B" : b < 1048576 ? Math.round(b / 1024) + " KB" : (b / 1048576).toFixed(1) + " MB"),
  isImgD = (d) => /^data:image\/(png|jpeg|webp|gif);base64,/.test(d || ""),
  isFileD = (d) => /^data:[\w.+\/-]*;base64,/.test(d || "");
function readAtt(f) {
  const dataUrl = (extra) =>
    new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res({ n: f.name, ty: f.type || "application/octet-stream", sz: f.size, d: r.result, ...extra });
      r.onerror = () => rej(new Error(`Couldn’t read “${f.name}”. Try attaching it again.`));
      r.readAsDataURL(f);
    });
  const img = AT_IMG.includes(f.type);
  if (!img && !AT_EXT.test(f.name)) return Promise.reject(new Error(`“${f.name}” can’t be attached. Use a photo, PDF, Office document, text file or zip.`));
  if (f.size > 25 * 1048576) return Promise.reject(new Error(`“${f.name}” is ${fmtSz(f.size)}. Choose a file under 25 MB.`));
  if (!img) return f.size > AT_FILE_KB * 1024 ? Promise.reject(new Error(`“${f.name}” is ${fmtSz(f.size)}. Documents must be under ${AT_FILE_KB} KB (photos are shrunk for you).`)) : dataUrl();
  if (f.type == "image/gif" && f.size <= 300 * 1024) return dataUrl();
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      URL.revokeObjectURL(url);
      let max = 1280, q = 0.82, out = "";
      for (let i = 0; i < 5; i++) {
        const k = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(im.width * k));
        cv.height = Math.max(1, Math.round(im.height * k));
        const g = cv.getContext("2d");
        g.fillStyle = "#fff";
        g.fillRect(0, 0, cv.width, cv.height);
        g.drawImage(im, 0, 0, cv.width, cv.height);
        out = cv.toDataURL("image/jpeg", q);
        if (out.length * 0.75 < 300 * 1024) break;
        max *= 0.75;
        q = Math.max(0.5, q - 0.08);
      }
      res({ n: f.name.replace(/\.\w+$/, "") + ".jpg", ty: "image/jpeg", sz: Math.round(out.length * 0.75), d: out });
    };
    im.onerror = () => {
      URL.revokeObjectURL(url);
      rej(new Error(`“${f.name}” isn’t a readable image.`));
    };
    im.src = url;
  });
}
async function addAtt(files) {
  const c = getC(curC());
  if (!c || !files.length) return;
  const list = (V.at[c.id] = V.at[c.id] || []), errs = [];
  let added = 0;
  for (const f of files) {
    if (list.length >= AT_MAX) {
      errs.push(`You can attach up to ${AT_MAX} files per message. Remove one to add another.`);
      break;
    }
    try {
      list.push(await readAtt(f));
      added++;
    } catch (e) {
      errs.push(e.message);
    }
  }
  mr("#" + (curC() == V.chat.cid && V.page != "msgs" ? "ci" : "mi"));
  const er = $("#merr");
  if (er) er.textContent = errs.join(" ");
  if (added) toast(added == 1 ? "Attached " + list[list.length - 1].n : `Attached ${added} files`);
}
function attHTML(m) {
  if (!m.a || !m.a.length) return "";
  return `<div class="matt${m.t ? " wt" : ""}">${m.a
    .map((x, i) =>
      isImgD(x.d)
        ? `<button class="mimg" data-a="aview" data-v="${m.ts}:${i}" aria-label="Open photo ${esc(x.n)}"><img src="${x.d}" alt="${esc(x.n)}"></button>`
        : `<a class="mfile" ${isFileD(x.d) ? `href="${x.d}" download="${esc(x.n)}"` : ""} aria-label="Download ${esc(x.n)}, ${fmtSz(x.sz || 0)}"><span aria-hidden="true">📄</span><span class="mfn">${esc(x.n)}</span><span class="mfs">${fmtSz(x.sz || 0)}</span></a>`,
    )
    .join("")}</div>`;
}
const attPrev = (m) => (m.t ? esc(m.t) : m.a && m.a.length ? "📎 " + (m.a.length > 1 ? m.a.length + " attachments" : isImgD(m.a[0].d) ? "Photo" : esc(m.a[0].n)) : "");
function lbClose() {
  const d = $("#lb");
  if (!d) return;
  const o = d._op;
  d.remove();
  if (o && document.contains(o)) o.focus();
}
function lbOpen(a, opener) {
  lbClose();
  const d = document.createElement("div");
  d.id = "lb";
  d.className = "lb";
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.setAttribute("aria-label", "Photo: " + a.n);
  d.innerHTML = `<button class="btn lbx" data-lbx aria-label="Close photo">✕ Close</button><img src="${a.d}" alt="${esc(a.n)}"><a class="btn sm lbdl" href="${a.d}" download="${esc(a.n)}">Download photo</a>`;
  d.addEventListener("click", (e) => {
    if (e.target === d || e.target.closest("[data-lbx]")) lbClose();
  });
  d.addEventListener("keydown", (e) => {
    if (e.key != "Tab") return;
    const f = [...d.querySelectorAll("button,a")], i = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  });
  d._op = opener;
  document.body.appendChild(d);
  d.querySelector(".lbx").focus();
}
function mthread(c, id) {
  const o = other(c), v = vis(c), lo = v.map((m) => m.f == S.me.id).lastIndexOf(true);
  const log = v.map((m, i) => {
    const me = m.f == S.me.id;
    return `${i == 0 || !sameDay(v[i - 1].ts, m.ts) ? `<div class="mday">${new Date(m.ts).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</div>` : ""}<div class="mg ${me ? "me" : "th"}"><div class="mb${m.t ? "" : " onlya"}"><span class="sr">${me ? "You" : esc(o.n)}: </span>${esc(m.t)}${attHTML(m)}</div><div class="mtm">${fmtM(m.ts)}${me && i == lo ? " · Sent" : ""}${me ? ` · <button type="button" class="munsend" data-a="munsend" data-v="${m.ts}" aria-label="Unsend message sent ${esc(fmtM(m.ts))}${m.t ? ": " + esc(m.t.slice(0, 40)) : ""}">Unsend</button>` : ""}</div></div>`;
  }).join("") || `<div class="mut" style="margin:auto;text-align:center">No messages yet. Say hi to ${esc(o.n)} 👋</div>`;
  const off = +T(o.t).dm === 0, pend = (V.at && V.at[c.id]) || [];
  return `<div class="mlog" role="log" aria-live="polite" aria-label="Messages with ${esc(o.n)}" tabindex="0">${log}</div>${off ? `<div class="mcomp mut">${esc(o.n)} has turned messages off, so you can’t send new ones.</div>` : `${pend.length ? `<div class="mpend" role="group" aria-label="Attachments ready to send">${pend.map((x, i) => `<div class="mchip">${isImgD(x.d) ? `<img src="${x.d}" alt="">` : `<span aria-hidden="true">📄</span>`}<span class="mcn">${esc(x.n)}</span><button class="ib" data-a="mrmatt" data-v="${i}" aria-label="Remove ${esc(x.n)}">✕</button></div>`).join("")}</div>` : ""}<div class="mcomp"><button class="ib mclip" data-a="mattach" aria-label="Attach a photo or file" title="Attach a photo or file (up to ${AT_MAX})">📎</button><input type="file" hidden multiple data-att accept="${AT_ACCEPT}" tabindex="-1"><input id="${id}" maxlength="500" autocomplete="off" placeholder="Write a message… (Enter to send)" aria-label="Message to ${esc(o.n)}" value="${esc(V.md[c.id] || "")}"><button class="btn" data-a="msend">Send</button></div><div class="err" id="merr" role="alert" style="padding:0 12px 6px"></div>`}`;
}
function mpHTML() {
  const c = getC(V.mc), o = c && other(c);
  return `<div class="mgrid${c ? " has" : ""}"><section class="mpn mlistp" style="${mvars()}" aria-label="Conversations"><div class="mph"><button class="ib" data-a="mexit" aria-label="Back to forum">←</button><b style="flex:1;font-size:18px">Messages</b><button class="btn sm" data-a="mnew" aria-expanded="${!!V.mnew}">＋ New</button></div>${V.mnew ? `<div class="mpick">${pick()}</div>` : ""}<div style="padding:0 10px 8px"><input id="ms" type="search" placeholder="Search conversations" aria-label="Search conversations" value="${esc(V.ms || "")}"></div><div id="mlist" class="mlist">${mlist("mopen")}</div></section><section class="mpn mthread" style="${mvars()}" aria-label="Conversation">${c ? `<div class="mph"><button class="ib mbk" data-a="mback" aria-label="Back to conversations">←</button><span class="av">${avh(o)}</span><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(o.n)}</b><button class="btn sm g" data-a="visit" data-v="${o.id}">View profile</button><button class="btn sm g" data-a="mdel" data-v="${c.id}" aria-label="Delete conversation with ${esc(o.n)}">Delete</button></div>${mthread(c, "mi")}` : `<div class="mempty">Select a conversation, or press ＋ New to start one.</div>`}</section></div>`;
}
const IP = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.6 3-6 7-6s7 2.4 7 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.2c2.3.7 4 2.5 4 5.8"/>',
    msgs: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  },
  ico = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IP[k]}</svg>`,
  curNav = () => (["school", "settings", "setup"].includes(V.page) ? "" : V.page == "msgs" ? "msgs" : V.page == "home" ? "home" : V.page == "people" ? "people" : V.view && V.view != S.me.id ? V.ret || "" : "profile"),
  navB = (k, l) => `<button class="nv" data-a="nav" data-v="${k}"${curNav() == k ? ' aria-current="page"' : ""}>${ico(k)}<span>${l}</span></button>`;
const navM = () => {
  const n = totU();
  return `<button class="nv" id="mnav" data-a="msgpage" aria-label="Messages${n ? `, ${n} unread` : ""}"${curNav() == "msgs" ? ' aria-current="page"' : ""}>${ico("msgs")}<span>Messages</span>${n ? `<span class="bdg" aria-hidden="true">${n}</span>` : ""}</button>`;
};
const navHTML = () => `<nav class="mnv" aria-label="Main">${navB("home", "Home")}${navB("people", "People")}${navM()}${navB("profile", "Profile")}</nav>`;
function chatHTML() {
  if (!S.me || V.page == "msgs") return "";
  const n = totU(), c = V.chat;
  if (!c.open) return `<button class="btn cfab" data-a="cht" aria-label="Open chat${n ? `, ${n} unread` : ""}"><span aria-hidden="true">💬</span> Chat${n ? `<span class="bdg" aria-hidden="true">${n}</span>` : ""}</button>`;
  const cv = getC(c.cid), o = cv && other(cv);
  return `<section class="cw${c.min ? " min" : ""}" style="${mvars()}" aria-label="Chat window"><div class="cwh">${cv && !c.min ? `<button class="ib" data-a="cback" aria-label="Back to all chats">←</button>` : ""}<b class="cwt">${cv ? esc(o.n) : "Messages"}${n && (c.min || !cv) ? `<span class="bdg" aria-label="${n} unread">${n}</span>` : ""}</b>${cv && !c.min ? `<button class="ib" data-a="mdel" data-v="${cv.id}" aria-label="Delete conversation with ${esc(o.n)}" title="Delete conversation"><span aria-hidden="true">🗑</span></button>` : ""}<button class="ib" data-a="cmin" aria-label="${c.min ? "Expand chat" : "Minimize chat"}" aria-expanded="${!c.min}">${c.min ? "▢" : "–"}</button><button class="ib" data-a="cmax" aria-label="Open in full Messages page">⤢</button><button class="ib" data-a="ccls" aria-label="Close chat">✕</button></div>${c.min ? "" : `<div class="cwb">${cv ? mthread(cv, "ci") : `<div class="cwtop"><input id="ms" type="search" placeholder="Search conversations" aria-label="Search conversations" value="${esc(V.ms || "")}"><button class="btn sm" data-a="mnew" aria-expanded="${!!V.mnew}">＋ New</button></div>${V.mnew ? `<div class="mpick">${pick()}</div>` : ""}<div id="mlist" class="mlist">${mlist("copen")}</div>`}</div>`}</section>`;
}
function mr(f) {
  const n = $("#mnav"), p = $("#mp"), c = $("#chat");
  if (n) n.outerHTML = navM();
  if (p) p.innerHTML = mpHTML();
  if (c) c.innerHTML = chatHTML();
  document.querySelectorAll(".mlog").forEach((l) => {
    l.scrollTop = l.scrollHeight;
    l.querySelectorAll("img").forEach((im) => im.addEventListener("load", () => (l.scrollTop = l.scrollHeight), { once: true }));
  });
  if (f) $(f)?.focus();
}
const sideBg = (t) => `color-mix(in srgb,${t.accent} 28%,#0f1b24)`;
function prof(u, t0, ed, plain) {
  const t = T(t0),
    s = plain ? T({}) : t,
    dk = s.card == "dark",
    ink = dk ? "#f2f6f8" : "#12212b",
    card = `background:${dk ? `rgba(18,24,38,${s.op / 100})` : `rgba(255,255,255,${s.op / 100})`};color:${ink};border-radius:${s.rad}px;`,
    nm = t.n ?? u.n;
  const e = (k) =>
    ed
      ? `contenteditable="true" data-k="${k}" class="ce" role="textbox" aria-label="Edit ${k}"`
      : "";
  const ln = (ic, k) => (t[k] || ed ? `<div>${ic} <span ${e(k)}>${esc(t[k])}</span></div>` : "");
  const posts = S.posts.filter((p) => p.u === u.id),
    mine = u.id === S.me.id;
  const W = postW(t),
    cardT = `background:${dk ? "rgba(18,24,38," : "rgba(255,255,255,"}${Math.max(+s.op, 88) / 100});color:${ink};border-radius:${s.rad}px;`,
    pcards = (tl) =>
      posts
        .map((p) => {
          const a = user(p.u);
          return `<article class="pcard${tl ? " tlp" : ""}" style="${tl ? cardT : ""}"><div class="pm pmh"><span class="av xs">${avh(a)}</span><b>${esc(a.n)}</b><span class="tag" data-c="${esc(p.c)}">${esc(p.c)}</span>${ed ? "" : pmHTML(p, "p")}</div><h4>${esc(p.t)}</h4><p>${esc(p.b)}</p><div class="pm">♥ ${p.l} likes · 💬 ${p.cm.length} comments</div></article>`;
        })
        .join("") || `<span class="pm">No posts yet.</span>`;
  const B = {
    about: () => `<h3>About me</h3><p style="margin:0" ${e("about")}>${esc(t.about)}</p>`,
    interests: () =>
      `<h3>Interests</h3>${
        t.int
          .split(",")
          .filter((x) => x.trim())
          .map(
            (x) =>
              `<span class="chip" style="background:${s.accent};color:${on(s.accent)}">${esc(x.trim())}</span>`,
          )
          .join("") || `<span class="mut">None yet.</span>`
      }`,
    photos: () =>
      `<h3>Photos</h3><div class="ph">${t.ph.map((p, i) => `<img src="${p}" alt="Photo ${i + 1} by ${esc(nm)}">`).join("") || `<span class="mut">No photos yet.</span>`}</div>`,
    comments: () =>
      `<h3 class="serif">Comments</h3>${
        (u.wall || [])
          .map((c) => {
            const w = user(c.u);
            return `<div class="tm"><span class="av sm">${avh(w)}</span><div class="cm" style="${bub(w)}"><b style="color:${T(w.t).name}">${esc(w.n)}</b><br>${esc(c.t)}</div></div>`;
          })
          .join("") || `<span class="mut">No comments yet.</span>`
      }${ed || mine ? "" : !+t.aw ? `<div class="mut">${esc(nm)} has turned off comments on this profile.</div>` : `<div style="display:flex;gap:6px;margin-top:8px"><input id="wc" maxlength="200" placeholder="Write a comment (Enter to send)" aria-label="Comment"><button class="btn" data-a="wall">Send</button></div>`}`,
    posts: () => `<h3>Posts</h3>${pcards(0)}`,
  };
  const ban = t.bimg ? `url(${t.bimg}) center/cover` : s.ban || s.accent,
    gear = mine && !ed ? `<button class="gear" data-a="gear" data-tip="Customize Profile" aria-label="Customize Profile" aria-haspopup="true" aria-expanded="${!!V.menu}"><img src="img/Gear.jpg" alt="" width="30" height="30"></button>${V.menu ? gmenu() : ""}` : "",
    st = `font-family:${FONTS[s.font]};font-size:${s.sz}px;--pw:${W}px;${plain ? "" : safe(t.css)}`,
    port = `<div class="port" style="border-color:${s.accent}"><img src="${t.av || DEFAV}" alt="Profile picture of ${esc(nm)}"></div>`,
    ids = [ln("🎓", "bio"), ln("📍", "loc"), ln("🎵", "song"), u.schoolId ? `<div>🏫 ${ed ? esc(uSch(u)) : `<a href="#" data-a="school" data-v="${esc(u.schoolId)}" class="sl">${esc(uSch(u))}</a>`}${verB(u)}</div>` : ""].join(""),
    qb = `<div class="qbox" style="border-color:${s.accent}">${ln("💬", "st")}${ln("❝", "q")}</div>`;
  if (t.lay == "timeline") {
    const vs = t.order.filter((k) => !t.hide.includes(k)),
      TM = { about: "about", interests: "about", photos: "photos", comments: "comments", posts: "posts" },
      TN = { posts: "Posts", about: "About", photos: "Photos", comments: "Comments" },
      tk = [...new Set(vs.map((k) => TM[k]))],
      cur = tk.includes(V.ptab) ? V.ptab : tk[0],
      body = cur == "posts" ? pcards(1) : vs.filter((k) => TM[k] == cur).map((k) => `<section class="blk" style="${cardT}">${B[k]()}</section>`).join("");
    return `<div id="pw" class="lay-tl" style="${st}"><section class="tlh" style="${cardT}">${gear}<div class="ban" style="background:${ban};border-radius:${s.rad}px ${s.rad}px 0 0"></div><div class="tlr">${port}<div class="tli"><h1 style="color:${s.name}" ${e("n")}>${esc(nm)}</h1><div class="tlm">${ids}</div>${qb}</div></div></section><div class="tltabs" role="tablist" aria-label="Profile sections" style="${cardT}">${tk.map((k) => `<button class="tab" role="tab" data-a="ptab" data-v="${k}" aria-selected="${k == cur}" style="${k == cur ? `background:${s.accent};color:${on(s.accent)};border-color:${s.accent}` : ""}">${TN[k]}</button>`).join("")}</div><div class="tlc" role="tabpanel">${body}</div>${ed ? rsz(W) : ""}</div>`;
  }
  return `<div id="pw" class="lay-cl" style="${st}"><section class="pf"><div class="pmw">${gear}<div class="pmain phead" style="${card}overflow:hidden"><div class="ban" style="background:${ban}"></div><div class="prow">${port}<div class="pinfo"><h1 style="color:${s.name}" ${e("n")}>${esc(nm)}</h1>${qb}<div class="pdt" aria-label="Details about ${esc(nm)}">${ids}</div></div></div></div></div></section>
 <div class="blks">${t.order
   .filter((k) => !t.hide.includes(k))
   .map((k) => `<section class="blk ${k == "photos" || k == "comments" ? "span" : k == "posts" ? "span pblk" : ""}" style="${card}">${B[k]()}${k == "posts" && ed ? rsz(W) : ""}</section>`)
   .join("")}</div></div>`;
}
function warn(d) {
  const cc = d.card == "dark" ? "#121826" : "#ffffff",
    a = rat(d.name, cc),
    b = rat(d.name, d.bubble),
    m = [];
  if (a < 4.5) m.push(`Name color is hard to read on cards (${a.toFixed(1)}:1).`);
  if (b < 4.5) m.push(`Name color is hard to read on comment bubbles (${b.toFixed(1)}:1).`);
  if (+d.op < 55) m.push("Cards are very transparent, so text may be hard to read.");
  return m.length
    ? `<span class="err">⚠ ${m.join(" ")}</span> <button class="btn sm" data-a="fix">Fix automatically</button>`
    : `<span class="ok">✓ Everything is readable</span>`;
}
const PN = [
  ["info", "Profile Info"],
  ["themes", "Themes"],
  ["colors", "Colors"],
  ["bg", "Background"],
  ["style", "Fonts"],
  ["media", "Images"],
  ["layout", "Layout"],
  ["blocks", "Sections"],
  ["privacy", "Privacy"],
  ["adv", "Advanced"],
];
function barHTML(own, vu) {
  if (V.edit)
    return (
      `<b>Editing</b>` +
      PN.map(
        ([k, l]) =>
          `<button class="tab" data-a="pn" data-v="${k}" aria-pressed="${V.panel == k}">${l}</button>`,
      ).join("") +
      `<span class="mut" style="color:#566873">Tip: click text on the profile to edit it</span>`
    );
  return own
    ? ""
    : `<button class="btn sm g" data-a="back">← Back to ${{ home: "Home", people: "People", msgs: "Messages", school: "school community" }[V.ret] || "my profile"}</button> ${+T(vu.t).dm === 0 ? `<button class="btn sm" disabled title="${esc(vu.n)} has turned messages off">✉ Messages off</button>` : `<button class="btn sm" data-a="mstart" data-v="${vu.id}">✉ Message ${esc(vu.n)}</button>`}`;
}
function panel() {
  const d = V.edit,
    p = V.panel;
  if (!p) return "";
  const C = (k, l) =>
      `<label>${l}<input type="color" data-k="${k}" value="${d[k] || d.accent}"></label>`,
    Sl = (k, l, o) =>
      `<label>${l}<select data-k="${k}">${o.map(([v, n]) => `<option value="${v}" ${d[k] == v ? "selected" : ""}>${n}</option>`).join("")}</select></label>`,
    Rg = (k, l, a, b) =>
      `<label>${l}: <span id="v_${k}">${d[k]}</span><input type="range" min="${a}" max="${b}" data-k="${k}" value="${d[k]}"></label>`,
    Up = (k, l) =>
      `<label>${l}<input type="file" accept="image/png,image/jpeg,image/webp" data-up="${k}"></label>`,
    Rm = (k, l) => (d[k] ? `<button class="btn sm g" data-a="rm" data-v="${k}">${l}</button>` : "");
  const I = (k, l, m) => `<label>${l}<input data-k="${k}" maxlength="${m}" value="${esc(d[k])}"></label>`;
  const M = {
    info: `<div class="pn">${I("n", "Display name", 30)}${I("bio", "Course / year", 40)}${I("loc", "Location", 40)}${I("st", "Status", 60)}${I("q", "Favorite quote", 80)}${I("song", "Now playing", 40)}</div><label>About me<textarea rows="2" maxlength="200" data-k="about">${esc(d.about)}</textarea></label>`,
    layout: `<b>Profile layout</b><div class="lays" role="group" aria-label="Profile layout">${[["classic", "Classic Layout", "Friendster-style portrait, details and sections around your posts.", "▤"], ["timeline", "Centered Timeline Layout", "Compact header, then your posts in one centered column over your background.", "☰"]].map(([k, l, x, i]) => `<button class="lay${d.lay == k ? " on" : ""}" data-a="lay" data-v="${k}" aria-pressed="${d.lay == k}"><span aria-hidden="true" class="li">${i}</span><b>${l}</b><small>${x}</small></button>`).join("")}</div><b>Post section width</b><div class="tabs" role="group" aria-label="Post section width" style="margin-top:6px">${[["compact", "Compact"], ["balanced", "Balanced"], ["wide", "Wide"]].map(([k, l]) => `<button class="tab" data-a="psz" data-v="${k}" aria-pressed="${d.psz == k && !+d.pcw}">${l}</button>`).join("")}</div><label>Fine-tune width: <span id="v_pcw">${postW(d)}</span> px<input type="range" min="360" max="960" step="10" data-k="pcw" value="${postW(d)}"></label><div class="mut" style="color:#566873">On desktop you can also drag the handle on the right edge of your posts. On phones the width always fits the screen. Switching layouts never deletes your info or posts. Press Save to keep your choice.</div>`,
    privacy: `<div class="pn">${Sl("aw", "Comments from others", [[1, "Allowed"], [0, "Turned off"]])}${Sl("ls", "Show me in Friends & people", [[1, "Yes"], [0, "No, hide me"]])}${Sl("dm", "Who can message me", [[1, "Anyone in the forum"], [0, "No one (messages off)"]])}</div><div class="mut" style="color:#566873">Changes apply after you press Save.</div>`,
    themes: `<b>Start from a theme (your text and photos are kept)</b><div class="tabs" style="margin-top:6px">${Object.keys(
      PRE,
    )
      .map(
        (k) =>
          `<button class="tab" style="background:#fff;color:#12212b;border-color:#c5ccc8" data-a="pre" data-v="${k}">${k}</button>`,
      )
      .join("")}</div>`,
    colors: `<div class="pn">${C("bg", "Background")}${C("bg2", "Gradient end")}${C("accent", "Accent / avatar")}${C("ban", "Banner color")}${C("name", "Name color")}${C("bubble", "Comment bubble")}${Sl(
      "card",
      "Card style",
      [
        ["light", "Light cards"],
        ["dark", "Dark cards"],
      ],
    )}${Rg("op", "Card opacity %", 30, 100)}</div><button class="btn sm g" style="margin-top:6px" data-a="rm" data-v="bg2">No gradient</button>`,
    bg: `<div class="pn">${Up("img", "Background image")}${Sl("tile", "Image mode", [
      [0, "Cover"],
      [1, "Tile"],
    ])}${Sl("pat", "Pattern", [
      ["none", "None"],
      ["dots", "Dots"],
      ["stripes", "Stripes"],
      ["grid", "Grid"],
    ])}${Rg("ov", "Darken image %", 0, 80)}</div>${Rm("img", "Remove image")}<div class="err" id="uerr" role="alert"></div>`,
    style: `<div class="pn">${Sl(
      "font",
      "Font",
      Object.keys(FONTS).map((f) => [f, f]),
    )}${Sl("sz", "Text size", [
      [14, "Small"],
      [16, "Medium"],
      [19, "Large"],
    ])}${Rg("rad", "Corner roundness", 0, 36)}${Sl("cb", "Comment border", [
      ["solid", "Solid"],
      ["dashed", "Dashed"],
      ["dotted", "Dotted"],
      ["none", "None"],
    ])}</div>`,
    media: `<div class="pn">${Up("av", "Profile picture")}${Up("bimg", "Banner image")}${Up("ph", "Add a photo (up to 6)")}<label>Interests (comma separated)<input data-k="int" maxlength="90" value="${esc(d.int)}"></label></div>${Rm("av", "Remove picture")} ${Rm("bimg", "Remove banner")}<div class="ph" style="margin-top:8px;max-width:420px">${d.ph.map((x, i) => `<div><img src="${x}" alt="Photo ${i + 1}"><button class="btn sm g" data-a="rmph" data-v="${i}">Remove</button></div>`).join("")}</div><div class="err" id="uerr" role="alert"></div>`,
    blocks: `<b>Show, hide and reorder sections</b>${d.order.map((k, i) => `<div style="display:flex;gap:8px;align-items:center;padding:3px 0"><label style="margin:0;flex:1;display:flex;gap:6px;align-items:center"><input type="checkbox" data-b="${k}" ${d.hide.includes(k) ? "" : "checked"}>${LBL[k]}</label><button class="btn sm g" data-a="mv" data-v="${i}:-1" aria-label="Move up">↑</button><button class="btn sm g" data-a="mv" data-v="${i}:1" aria-label="Move down">↓</button></div>`).join("")}`,
    adv: `<label>Custom style (CSS declarations only, applied to your whole profile)<textarea rows="3" data-k="css" placeholder="letter-spacing:1px; text-shadow:0 1px 2px #0003;">${esc(d.css)}</textarea></label><div class="mut" style="color:#566873">Links, imports and positioning are blocked to keep the forum safe.</div>`,
  };
  return `<div>${M[p]}</div>`;
}
function likeBtn(p) {
  const liked = p.by.includes(S.me.id);
  return `<button class="btn sm g${V.pop == p.id ? " pop" : ""}" data-a="like" data-v="${p.id}" aria-pressed="${liked}" style="${liked ? "color:#e0245e;border-color:#e0245e" : ""}">${liked ? "❤️ Liked" : "♡ Like"}</button>`;
}
const CI = { Announcements: "📢", Concerns: "❓", "Org Updates": "📌", Discussions: "💬" },
  CATDESC = {
    Announcements: "Official school notices, advisories, enrollment schedules and deadlines. Verified school representatives only.",
    Concerns: "Questions, campus issues, suggestions and requests for help.",
    "Org Updates": "Student organization news, recruitment, activities and events.",
    Discussions: "General conversations, personal posts and student experiences.",
  };
const ago = (ts) => {
    if (!ts) return "";
    const d = (Date.now() - ts) / 1000;
    return d < 60 ? "Just now" : d < 3600 ? Math.floor(d / 60) + "m ago" : d < 86400 ? Math.floor(d / 3600) + "h ago" : d < 604800 ? Math.floor(d / 86400) + "d ago" : new Date(ts).toLocaleDateString([], { month: "short", day: "numeric" });
  },
  fullT = (ts) => new Date(ts).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
/* ---------- Post options menu (⋯) and delete ---------- */
const canDel = (p) => !!S.me && !!p && (p.u == S.me.id || (S.me.role === "admin" && S.me.verified === true)),
  dots = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`;
/* ctx = where the card is drawn ("f" feed, "s" sidebar list, "p" profile) so the same post shown twice never opens two menus */
function pmHTML(p, ctx) {
  if (!canDel(p)) return "";
  const k = ctx + p.id, open = V.pmo === k, own = p.u == S.me.id;
  return `<div class="pmw${ctx == "s" ? " fl" : ""}" data-k="${k}"><button type="button" class="pmb" data-a="pmenu" data-v="${k}" aria-haspopup="menu" aria-expanded="${open}" aria-controls="pm${k}" aria-label="More options for post: ${esc(p.t)}" title="More options">${dots}</button>${open ? `<div class="pmm" id="pm${k}" role="menu" aria-label="Post options"><button type="button" class="pdi danger" role="menuitem" data-a="pdel" data-v="${p.id}"><span aria-hidden="true">🗑</span>&nbsp; ${own ? "Delete post" : "Delete as admin"}</button></div>` : ""}</div>`;
}
function pmr(k, focus) {
  const p = S.posts.find((x) => x.id == String(k).slice(1));
  document.querySelectorAll(`.pmw[data-k="${k}"]`).forEach((w) => (w.outerHTML = pmHTML(p, k[0])));
  if (focus) $(focus)?.focus();
}
function postCard(p, f) {
  const a = user(p.u),
    o = V.open === p.id,
    ann = p.c === "Announcements",
    cms = o
      ? p.cm.map((c) => {
          const x = user(c.u);
          return `<div class="cm" style="${bub(x)}"><b style="color:${T(x.t).name}">${esc(x.n)}</b><br>${esc(c.t)}</div>`;
        }).join("") + `<div style="display:flex;gap:6px;margin-top:6px"><input id="cc" maxlength="300" placeholder="Write a comment (Enter to send)" aria-label="Comment"><button class="btn" data-a="cmt" data-v="${p.id}">Send</button></div>`
      : "",
    sch = p.schoolId && (p.schoolId !== S.me.schoolId || V.q.trim() || V.page == "school") ? `<span class="tag sch" title="${esc(schoolInfo(p.schoolId)?.name || "")}"><span class="sr">School: </span>${esc(sBadge(p.schoolId))}</span>` : "",
    cat = `<span class="tag" data-c="${esc(p.c)}"><span aria-hidden="true">${CI[p.c] || ""}</span> ${ann ? "Official announcement" : esc(p.c)}</span>`,
    lg = p.b.length > 280 || (p.b.match(/\n/g) || []).length >= 5,
    ex = !!(V.exp && V.exp[p.id]),
    org = p.org ? `<div class="mut orgl"><span aria-hidden="true">🏷</span> ${esc(p.org)}</div>` : "";
  if (f)
    return `<article class="card fcard${ann ? " ann" : ""}${V.fresh == p.id ? " fresh" : ""}" aria-labelledby="ft${p.id}"><header class="fh"><button class="avb" data-a="visit" data-v="${a.id}" aria-label="View ${esc(a.n)}’s profile"><span class="av md">${avh(a)}</span></button><div class="fm"><a href="#" data-a="visit" data-v="${a.id}" class="fn">${esc(a.n)}</a>${verB(a)}${p.u == S.me.id ? ' <span class="tag">You</span>' : ""}<div class="mut"><time datetime="${new Date(p.ts).toISOString()}" title="${esc(fullT(p.ts))}">${ago(p.ts)}</time></div></div><span class="tags">${sch}${cat}</span>${pmHTML(p, "f")}</header>${org}<h3 id="ft${p.id}" class="ftt">${esc(p.t)}</h3><p class="fb${lg && !ex ? " clamp" : ""}" id="fb${p.id}">${esc(p.b)}</p>${lg ? `<button class="btn sm g fmore" data-a="pexp" data-v="${p.id}" aria-expanded="${ex}" aria-controls="fb${p.id}">${ex ? "Show less" : "Show more"}</button>` : ""}<div class="mut fct">♥ ${p.l} ${p.l == 1 ? "like" : "likes"} · 💬 ${p.cm.length} ${p.cm.length == 1 ? "comment" : "comments"}</div><div class="fa">${likeBtn(p)} <button class="btn sm g" data-a="open" data-v="${p.id}" aria-expanded="${o}">💬 ${o ? "Hide comments" : "Comment"}</button></div>${cms}</article>`;
  return `<article class="card${ann ? " ann" : ""}">${pmHTML(p, "s")}${sch}${cat}${verB(a)}${p.u == S.me.id ? ' <span class="tag">You</span>' : ""}<h3 style="margin:6px 0 2px;font-size:18px">${esc(p.t)}</h3><div class="clip">${esc(p.b)}</div><div class="mut"><a href="#" data-a="visit" data-v="${a.id}" style="color:var(--cyd)">${esc(a.n)}</a> · ${p.l} likes · ${p.cm.length} comments</div><div style="margin-top:6px">${likeBtn(p)} <button class="btn sm g" data-a="open" data-v="${p.id}" aria-expanded="${o}">💬 ${o ? "Hide" : "Comments"}</button></div>${cms}</article>`;
}
function composeForm() {
  const d = V.d, ann = canAnn(S.me, S.me.schoolId), cats = Object.keys(CI).filter((c) => c != "Announcements" || ann);
  if (!cats.includes(d.c)) d.c = "Discussions";
  return `<div class="card"><b>New post</b>${S.me.schoolId ? `<div class="mut">Posting to your school community · ${esc(uSch(S.me))}</div>` : `<div class="mut">You haven’t set a school, so this will be a general post.</div>`}<label for="pt">Title <span class="cnt" id="ptc">${d.t.length}/80</span></label><input id="pt" maxlength="80" value="${esc(d.t)}" aria-describedby="pe"><label for="pb">Message <span class="cnt" id="pbc">${d.b.length}/500</span></label><textarea id="pb" rows="3" maxlength="500" aria-describedby="pe" placeholder="What’s on your mind? (Ctrl+Enter to post)">${esc(d.b)}</textarea><label for="pc">Category</label><select id="pc" aria-describedby="pcd">${cats.map((c) => `<option ${d.c == c ? "selected" : ""}>${c}</option>`).join("")}</select><div class="mut" id="pcd" style="margin-top:4px">${esc(CATDESC[d.c])}</div>${d.c == "Org Updates" ? `<label for="po">Organization <span class="mut">(optional)</span></label><input id="po" maxlength="40" value="${esc(d.o || "")}" placeholder="e.g. Art Org">` : ""}${ann ? "" : `<div class="mut" style="margin-top:4px">Official announcements can only be posted by verified school representatives.</div>`}<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" data-a="post">Post</button><button class="btn g" data-a="comp">Cancel</button></div><div class="err" id="pe" role="alert"></div></div>`;
}
function bodyPosts(f, o = {}) {
  const q = V.q.trim().toLowerCase(),
    base = o.pool || (q ? searchData(V.q).posts : feedPool()),
    ps = base.filter((p) => V.cat == "All" || p.c == V.cat),
    shown = f ? ps : ps.slice(0, V.more ? 99 : 3),
    w = f ? "post" : "thread",
    canPost = o.canPost !== false,
    forWho = f && !o.pool && !q && S.me.schoolId ? ` for ${esc(sAb(S.me.schoolId))}` : "";
  const comp = !canPost
    ? ""
    : V.comp
      ? composeForm()
      : f
        ? `<div class="card fprompt"><span class="av md" aria-hidden="true">${avh(S.me)}</span><span class="mut fpt">What’s on your mind, ${esc(S.me.n)}?</span><button class="btn" data-a="comp">＋ New post</button></div>`
        : `<button class="btn" data-a="comp" style="margin-bottom:10px">＋ New post</button>`;
  const chips = `<div class="tabs" role="group" aria-label="Filter by category">${["All", ...Object.keys(CI)].map((c) => `<button class="tab" data-a="cat" data-v="${c}" aria-pressed="${V.cat == c}" title="${esc(CATDESC[c] || "Show every post")}">${CI[c] ? CI[c] + " " : ""}${c}</button>`).join("")}</div>`;
  const status = `<div class="mut" role="status" aria-live="polite" style="margin:0 0 8px">Showing ${shown.length} of ${ps.length} ${w}${ps.length == 1 ? "" : "s"}${forWho}${q ? ` for “${esc(V.q.trim())}”` : ""}</div>`;
  const list = shown.map((p) => postCard(p, f)).join("");
  const none = V.cat == "Announcements" && !q ? `No official announcements yet. Verified school representatives post them here.` : `No ${w}s match${q ? ` “${esc(V.q.trim())}”` : ""}${V.cat != "All" ? ` in ${esc(V.cat)}` : ""}.`;
  const empty = `<div class="card mut">${none} ${V.cat != "All" || q ? `<button class="btn sm g" data-a="clr">Clear search &amp; filters</button>` : ""}</div>`;
  return f
    ? comp + `<div class="fbar">${chips}${status}</div>` + (list || empty)
    : comp + chips + status + (list || empty) + (ps.length > 3 ? `<button class="btn sm g" data-a="more">${V.more ? "Show less" : "Show " + (ps.length - 3) + " more"}</button>` : "");
}

function bodyPeople() {
  const q = V.q.toLowerCase(),
    m = S.me,
    sch = m.schoolId ? sAb(m.schoolId) + (m.campusName ? " · " + m.campusName : "") : "";
  if (!m.schoolId)
    return `<h3 style="margin:0 0 8px">Classmates</h3><div class="mut">Add your school to see students from your campus.</div>`;
  const l = S.users.filter((u) => u.id !== m.id && u.schoolId === m.schoolId && +T(u.t).ls !== 0 && u.n.toLowerCase().includes(q));
  return `<h3 style="margin:0 0 2px">Classmates <span class="mut">${l.length}</span></h3><div class="mut" style="margin:0 0 8px">Students at ${esc(sch)}. <a href="#" data-a="nav" data-v="people">Find people from other schools</a></div><div class="fr">${l.map((u) => `<button class="ftile" data-a="visit" data-v="${u.id}"><img src="${T(u.t).av || DEFAV}" alt=""><span>${esc(u.n)}</span></button>`).join("") || `<span class="mut">${q ? "No classmates match “" + esc(V.q.trim()) + "”." : "No classmates from your school yet."}</span>`}</div>`;
}
const rulesBlock = () => `<div class="card"><button class="btn g sm" data-a="rules" aria-expanded="${S.rules}">${S.rules ? "▾" : "▸"} Rules</button>${S.rules ? `<ul><li>Be respectful</li><li>No harassment or hate speech</li><li>No spam or unauthorized selling</li><li>No Misinformation or Impersonation</li><li>Respect Copyright and Ownership</li><li>No Inappropriate or Explicit Content</li></ul>` : ""}</div>`;
function pgVars(t) {
  const dk = t.card == "dark",
    o = Math.max(+t.op, 92) / 100;
  return (dk ? `--card:rgba(18,24,38,${o});--tx:#f2f6f8;--mut:#b6c8d2;--bd:rgba(255,255,255,.22);--cyd:#8fdcf8;--soft:rgba(255,255,255,.14);` : `--card:rgba(255,255,255,${o});--tx:#12212b;--mut:#566873;--bd:rgba(0,0,0,.14);--cyd:#0b6f93;--soft:#dff3fb;`) + mvars() + `font-family:${FONTS[t.font] || FONTS.Default};--r:${Math.min(+t.rad, 20)}px;`;
}
const plur = (n, a, b) => (n == 1 ? a : b || a + "s");
function feedHead() {
  const m = S.me,
    lbl = m.schoolId ? `<span class="schl"><span aria-hidden="true">🏫</span> Your Campus · ${esc(sAb(m.schoolId))}${m.campusName ? " · " + esc(m.campusName) : ""}</span>` : `<span class="schl none">No school set</span>`;
  return `<section class="card fhd"><div class="fhr"><h1>Home Feed</h1>${lbl}</div><p class="mut" style="margin:2px 0 0">${m.schoolId ? "The latest from your school: students, organizations and official announcements." : "The latest from students and organizations across CampUs."}</p></section>${m.schoolId ? "" : `<section class="card"><b>Add your school</b><p class="mut" style="margin:4px 0 8px">Choose your school to see your own campus community here first.</p><button class="btn" data-a="settings">Add my school</button></section>`}`;
}
function feedBody() {
  return feedHead() + bodyPosts(1) + rulesBlock();
}
const pcard = (u) => {
  const t = T(u.t), sc = uSch(u);
  return `<article class="card pcd" style="border-top:5px solid ${t.accent}"><button class="avb" data-a="visit" data-v="${u.id}" aria-label="View ${esc(u.n)}’s profile"><span class="av lg">${avh(u)}</span></button><div class="pci"><a href="#" data-a="visit" data-v="${u.id}" class="fn">${esc(u.n)}</a>${verB(u)}<div class="mut">${esc(t.bio) || "CampUs student"}</div>${sc ? `<div class="mut"><span aria-hidden="true">🏫</span> ${esc(sc)}</div>` : ""}${t.st ? `<div class="mut">💬 ${esc(t.st)}</div>` : ""}</div><div class="pca"><button class="btn sm g" data-a="visit" data-v="${u.id}">View profile</button>${+t.dm === 0 ? `<button class="btn sm" disabled title="${esc(u.n)} has turned messages off">✉ Messages off</button>` : `<button class="btn sm" data-a="mstart" data-v="${u.id}">✉ Message</button>`}</div></article>`;
};
function peopleBody() {
  const m = S.me,
    all = S.users.filter((u) => u.id !== m.id && +T(u.t).ls !== 0),
    mine = m.schoolId ? all.filter((u) => u.schoolId === m.schoolId).sort((a, b) => (b.campusId === m.campusId) - (a.campusId === m.campusId)) : [],
    rest = all.filter((u) => !mine.includes(u)),
    sec = (id, t, l, note) => (l.length ? `<section class="sec" aria-labelledby="${id}"><h2 id="${id}">${t} <span class="mut">${l.length}</span></h2>${note || ""}<div class="pgrid">${l.map(pcard).join("")}</div></section>` : "");
  return `<section class="card fhd"><h1>People</h1><p class="mut" style="margin:2px 0 0">Discover students and school staff. Open a profile or say hi. Use the search bar to find a school or someone by name.</p></section>${sec("pp-mine", "From " + esc(m.schoolId ? sAb(m.schoolId) : ""), mine)}${sec("pp-rest", m.schoolId ? "Other universities" : "Everyone on CampUs", rest)}${all.length ? "" : `<div class="card mut">No one else is here yet.</div>`}`;
}
function schoolBody() {
  const s = schoolInfo(V.sid);
  if (!s) return `<div class="card">That school community isn’t available. <button class="btn sm g" data-a="sback">Go back</button></div>`;
  const mine = s.id === S.me.schoolId,
    mem = S.users.filter((u) => u.schoolId === s.id && visibleU(u)),
    posts = S.posts.filter((p) => p.schoolId === s.id).sort((a, b) => (b.ts || 0) - (a.ts || 0)),
    tab = V.stab == "members" ? "members" : "posts",
    camp = s.campuses.filter((c) => c.id != "OTHER").map((c) => c.name).join(" · ");
  const head = `<section class="card shd"><button class="btn sm g" data-a="sback">← Back</button><div class="shr"><span class="sbadge lgb" aria-hidden="true">${esc(sBadge(s.id))}</span><div><h1>${esc(s.name)}</h1>${camp ? `<div class="mut">${esc(camp)}</div>` : ""}<div style="margin-top:4px">${mine ? `<span class="tag">Your school</span>` : ""}${s.custom ? ` <span class="tag">Unverified school</span>` : ""}</div></div></div><div class="mut">${mem.length} ${plur(mem.length, "member")} · ${posts.length} ${plur(posts.length, "post")}</div><div class="tabs" role="group" aria-label="Community sections" style="margin:10px 0 0">${[["posts", "Posts"], ["members", "Members"]].map(([k, l]) => `<button class="tab" data-a="stab" data-v="${k}" aria-pressed="${tab == k}">${l}</button>`).join("")}</div></section>`;
  if (tab == "members") {
    const oth = mem.filter((u) => u.id !== S.me.id);
    return head + (oth.length ? `<div class="pgrid">${oth.map(pcard).join("")}</div>` : `<div class="card mut">${mem.length ? "You’re the only member here so far." : "No members yet."}</div>`);
  }
  return head + (mine ? "" : `<div class="card mut" role="note">You’re visiting ${esc(s.abbr)}’s community. Only ${esc(s.abbr)} members can start posts here, but you can like and comment.</div>`) + bodyPosts(1, { pool: posts, canPost: mine });
}
function searchBody() {
  const raw = V.q.trim(), r = searchData(raw), ps = r.posts.filter((p) => V.cat == "All" || p.c == V.cat), cap = V.more ? 99 : 8, shown = ps.slice(0, cap);
  const tot = r.schools.length + r.people.length + r.orgs.length + r.posts.length;
  const sec = (id, t, n, b) => (n ? `<section class="sec" aria-labelledby="${id}"><h2 id="${id}">${t} <span class="mut">${n}</span></h2>${b}</section>` : "");
  const sch = r.schools.map((s) => {
    const n = S.users.filter((u) => u.schoolId === s.id && visibleU(u)).length, pc = S.posts.filter((p) => p.schoolId === s.id).length;
    return `<article class="card scard"><span class="sbadge" aria-hidden="true">${esc(sBadge(s.id))}</span><div class="sci"><b>${esc(s.name)}</b>${s.id === S.me.schoolId ? ` <span class="tag">Your school</span>` : ""}${s.custom ? ` <span class="tag">Unverified</span>` : ""}<div class="mut">${n} ${plur(n, "member")} · ${pc} ${plur(pc, "post")}</div></div><button class="btn sm" data-a="school" data-v="${esc(s.id)}">View community</button></article>`;
  }).join("");
  const org = r.orgs.map((o) => `<article class="card scard"><span class="sbadge" aria-hidden="true">🏷</span><div class="sci"><b>${esc(o.name)}</b><div class="mut">${esc(o.schoolId ? sAb(o.schoolId) : "CampUs")} · ${o.n} ${plur(o.n, "update")}</div></div><button class="btn sm g" data-a="orgq" data-v="${esc(o.name)}">See updates</button></article>`).join("");
  const ppl = r.people.slice(0, V.more ? 99 : 6);
  const chips = `<div class="tabs" role="group" aria-label="Filter posts by category">${["All", ...Object.keys(CI)].map((c) => `<button class="tab" data-a="cat" data-v="${c}" aria-pressed="${V.cat == c}" title="${esc(CATDESC[c] || "Show every post")}">${CI[c] ? CI[c] + " " : ""}${c}</button>`).join("")}</div>`;
  return `<section class="card fhd"><div class="fhr"><h1>Search results</h1><button class="btn sm g" data-a="clr">Clear search</button></div><div class="mut" role="status" aria-live="polite" style="margin-top:2px">${tot} ${plur(tot, "result")} for “${esc(raw)}”</div></section>` +
    (tot ? "" : `<div class="card mut">Nothing matches “${esc(raw)}”. Try a school abbreviation like <b>UST</b>, a person’s name, or an organization.</div>`) +
    sec("sr-s", "Schools", r.schools.length, sch) +
    sec("sr-p", "People", r.people.length, `<div class="pgrid">${ppl.map(pcard).join("")}</div>${r.people.length > ppl.length ? `<button class="btn sm g" data-a="more">Show ${r.people.length - ppl.length} more people</button>` : ""}`) +
    sec("sr-o", "Organizations", r.orgs.length, org) +
    (r.posts.length ? `<section class="sec" aria-labelledby="sr-t"><h2 id="sr-t">Posts <span class="mut">${r.posts.length}</span></h2>${chips}${shown.map((p) => postCard(p, 1)).join("") || `<div class="card mut">No ${esc(V.cat)} posts match. <button class="btn sm g" data-a="cat" data-v="All">Show all categories</button></div>`}${ps.length > cap ? `<button class="btn sm g" data-a="more">Show ${ps.length - cap} more posts</button>` : V.more && ps.length > 8 ? `<button class="btn sm g" data-a="more">Show fewer</button>` : ""}</section>` : "");
}
function pageBody() {
  const sp = ["home", "people", "school"].includes(V.page);
  if (V.q.trim() && sp) return searchBody();
  return V.page == "people" ? peopleBody() : V.page == "school" ? schoolBody() : V.page == "settings" ? settingsBody() : feedBody();
}
function homePage() {
  const t = T(S.me.t), en = V.enter ? " enter" : "";
  return `<main id="main" tabindex="-1" class="pgm" style="${bgCSS(t)}"><div class="feed${en}" style="${pgVars(t)}"><div id="fd">${pageBody()}</div></div></main>`;
}
const refreshQ = () => {
  const f = $("#fd"), s = $("#side");
  if (f) f.innerHTML = pageBody();
  else if (s) s.innerHTML = sideInner();
};
function sideInner() {
  const sh = S.show,
    hint = S.hint !== false ? `<div class="card"><b>Welcome! 3 quick steps</b><ol style="margin:6px 0;padding-left:20px"><li>Press the <b>⚙ gear</b> on your banner to make your page your own</li><li>Open a thread and leave a comment</li><li>Ask a question under <b>Concerns</b></li></ol><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-a="nav" data-v="home">Go to Home Feed →</button><button class="btn sm g" data-a="hint">Got it, hide this</button></div></div>` : "";
  return hint + `<div class="tabs" role="group" aria-label="Sections">${[["posts", "Posts"], ["people", "People"]].map(([k, l]) => `<button class="tab" data-a="tg" data-v="${k}" aria-pressed="${sh[k]}">${l}</button>`).join("")}</div><div id="sb">${sh.posts ? `<div>${bodyPosts()}</div>` : ""}${sh.people ? `<div style="margin-bottom:12px">${bodyPeople()}</div>` : ""}</div>
 ${rulesBlock()}`;
}

/* ---------- School form: sign-up, "complete your school", and Account Settings ---------- */
const newSF = (mode) => {
  const m = S.me, has = !!(m && m.schoolId), custom = has && String(m.schoolId).startsWith("X-");
  return {
    mode,
    q: has ? m.schoolName : "",
    pick: has ? m.schoolName : "",
    sid: has && !custom ? m.schoolId : null,
    cpid: has && !custom ? m.campusId || "" : "",
    ctext: m && (custom || m.campusId === "OTHER") && m.campusName !== "Other Campus" ? m.campusName || "" : "",
    ms: [],
    open: false,
    hi: -1,
    items: [],
    err: "",
  };
};
/* One field does everything. As the person types we predict schools; clicking a prediction picks it, and typing a
   school's name (or abbreviation) in full is recognised automatically. Anything not listed is kept as an
   unverified school. No separate modes, no "back" buttons. */
function sfSync() {
  const f = V.sf, ms = normS(f.q).length >= 2 ? matchSchools(f.q, customList()) : [], top = ms[0];
  f.ms = ms;
  if (top && top.score >= 99) {
    const s = top.school;
    f.cpid = top.campus ? top.campus.id : s.campuses.length == 1 ? s.campuses[0].id : f.sid === s.id ? f.cpid : "";
    if (f.sid !== s.id) f.ctext = "";
    f.sid = s.id;
    f.pick = f.q;
  } else if (!(f.sid && f.pick && normS(f.q) === normS(f.pick))) {
    f.sid = null;
    f.cpid = "";
  }
}
function sfxHTML() {
  const f = V.sf, s = f.sid ? schoolInfo(f.sid) : null, n = normS(f.q).length;
  const ct = (l, ph) => `<label for="sfct">${l} <span class="mut">(optional)</span></label><input id="sfct" maxlength="40" autocomplete="off" value="${esc(f.ctext)}" placeholder="${ph}">`;
  if (s) {
    let h = `<div class="sfok" role="status"><span aria-hidden="true">✓</span><b>${esc(s.name)}</b>${s.custom ? `<span class="mut">Unverified</span>` : ""}</div>`;
    if (s.custom) return h + ct("Campus / Branch", "e.g. Main Campus");
    h += `<label for="sfc">Campus / Branch</label><select id="sfc" aria-describedby="sferr"><option value="">Select your campus</option>${s.campuses.map((c) => `<option value="${esc(c.id)}"${f.cpid == c.id ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select>`;
    return h + (f.cpid == "OTHER" ? ct("Campus name", "e.g. Clark") : "");
  }
  if (n >= 3 && !f.ms.length)
    return `<div class="mut sfhint">“${esc(f.q.trim())}” isn’t on CampUs yet. We’ll add it as an unverified school.</div>` + ct("Campus / Branch", "e.g. Main Campus");
  return `<div class="mut sfhint">${n >= 2 ? "Tap your school in the list, or keep typing its full name." : "Start typing, and we’ll suggest matching schools."}</div>`;
}
const sfx = () => {
  const el = $("#sfx");
  if (el) el.innerHTML = sfxHTML();
};
function sformHTML() {
  const f = V.sf;
  sfSync();
  return `<label for="sfq">School / University</label><div class="combo"><input id="sfq" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="sflist" aria-describedby="sfx sferr" autocomplete="off" spellcheck="false" maxlength="80" placeholder="Type your school, e.g. CIIT, UST, UP Diliman" value="${esc(f.q)}"><ul id="sflist" class="sflist" role="listbox" aria-label="School suggestions" hidden></ul></div><div id="sfx">${sfxHTML()}</div><div id="sfst" class="sr" role="status" aria-live="polite"></div><div class="err" id="sferr" role="alert">${esc(f.err)}</div>`;
}
function sfList() {
  const f = V.sf, l = $("#sflist"), inp = $("#sfq");
  if (!f || !l || !inp) return;
  const n = normS(f.q).length, m = n >= 2 ? matchSchools(f.q, customList()) : [];
  f.items = m.map((x) => ({
    sid: x.school.id,
    cpid: x.campus ? x.campus.id : "",
    label: x.campus ? `${x.school.name} – ${x.campus.name}` : x.school.name,
    sub: x.campus ? `${x.school.abbr} · ${x.campus.name}` : x.school.custom ? "Unverified school" : [x.school.abbr, x.school.campuses.length > 1 ? x.school.campuses.length + " campuses" : x.school.campuses[0]?.name].filter(Boolean).join(" · "),
  }));
  /* a lone suggestion that is already the confirmed choice adds nothing */
  const done = f.sid && f.items.length == 1 && f.items[0].sid == f.sid && (!f.items[0].cpid || f.items[0].cpid == f.cpid);
  if (f.hi >= f.items.length) f.hi = -1;
  const open = f.open && f.items.length > 0 && !done;
  l.hidden = !open;
  inp.setAttribute("aria-expanded", String(open));
  if (open && f.hi >= 0) inp.setAttribute("aria-activedescendant", "sfop" + f.hi);
  else inp.removeAttribute("aria-activedescendant");
  l.innerHTML = f.items.map((x, i) => `<li id="sfop${i}" role="option" class="sfi${i == f.hi ? " on" : ""}" aria-selected="${i == f.hi}" data-a="sfpick" data-v="${i}"><b>${esc(x.label)}</b><span class="mut">${esc(x.sub)}</span></li>`).join("");
  const st = $("#sfst");
  if (st) st.textContent = open ? `${f.items.length} suggestion${f.items.length == 1 ? "" : "s"}. Use the up and down arrow keys, then Enter.` : "";
  if (open && f.hi >= 0) $("#sfop" + f.hi)?.scrollIntoView({ block: "nearest" });
}
function sfr(focus) {
  const el = $("#sform");
  if (el) el.innerHTML = sformHTML();
  sfList();
  if (focus) $(focus)?.focus();
}
function sfKey(e) {
  const f = V.sf;
  if (!f) return false;
  if (e.key == "ArrowDown" || e.key == "ArrowUp") {
    e.preventDefault();
    if (normS(f.q).length < 2) return true;
    f.open = true;
    sfList();
    const n = f.items.length;
    f.hi = e.key == "ArrowDown" ? (f.hi + 1) % n : (f.hi - 1 + n) % n;
    sfList();
    return true;
  }
  if (e.key == "Enter") {
    e.preventDefault();
    if (f.open && f.hi >= 0) act("sfpick", String(f.hi));
    else $(`[data-a="${S.me ? "sfsave" : "auth"}"]`)?.click();
    return true;
  }
  if (e.key == "Escape") {
    if (f.open) {
      e.preventDefault();
      f.open = false;
      f.hi = -1;
      sfList();
    }
    return true;
  }
  if (e.key == "Tab") {
    f.open = false;
    sfList();
  }
  return false;
}
/* Validates the school form. Returns the data to save, or null after showing what to fix. */
function sfCheck() {
  const f = V.sf,
    bad = (m, id, openList) => {
      f.err = m;
      const e = $("#sferr");
      if (e) e.textContent = m;
      const el = $(id);
      if (el) {
        el.setAttribute("aria-invalid", "true");
        el.focus();
      }
      if (openList) {
        f.open = true;
        sfList();
      }
      return null;
    };
  sfSync();
  const n = f.q.trim().replace(/\s+/g, " ");
  if (f.sid) {
    const s = schoolInfo(f.sid);
    if (s.custom) return { schoolId: s.id, schoolName: s.name, campusId: f.ctext.trim() ? "custom" : "", campusName: f.ctext.trim(), custom: true };
    if (!f.cpid) return bad("Select your campus.", "#sfc");
    const c = s.campuses.find((k) => k.id == f.cpid);
    return { schoolId: s.id, schoolName: s.name, campusId: f.cpid, campusName: f.cpid == "OTHER" ? f.ctext.trim() || "Other Campus" : c.name, custom: false };
  }
  if (n.length < 3) return bad("Type your school’s name, then pick it from the suggestions.", "#sfq", true);
  const m = matchSchools(n, customList())[0];
  if (m && m.score >= 85) return bad(`“${n}” looks like ${m.school.name}. Pick it from the suggestions so you join the right community.`, "#sfq", true);
  const key = "X-" + slug(n),
    ex = S.customSchools[key];
  return { schoolId: key, schoolName: ex ? ex.name : n, campusId: f.ctext.trim() ? "custom" : "", campusName: f.ctext.trim(), custom: true };
}

/* ---------- Header, profile menu, login, setup ---------- */
const chev = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9l6 6 6-6"/></svg>`;
function pddHTML() {
  const sc = uSch(S.me);
  return `<div class="pddw"><button class="pdb${curNav() == "profile" ? " cur" : ""}" id="pdbtn" data-a="pdd" aria-haspopup="menu" aria-expanded="${!!V.pdd}" aria-controls="pdm"><span class="av xs">${avh(S.me)}</span><span class="pdn">${esc(S.me.n)}</span>${chev}</button>${V.pdd ? `<div class="pdm" id="pdm" role="menu" aria-labelledby="pdbtn"><div class="pdh">Signed in as <strong>${esc(S.me.n)}</strong>${sc ? `<br>${esc(sc)}` : ""}</div><button class="pdi" role="menuitem" data-a="pdview">View Profile</button><button class="pdi" role="menuitem" data-a="pdset">Account Settings</button><button class="pdi danger" role="menuitem" data-a="out">Log Out</button></div>` : ""}</div>`;
}
const pddr = (f) => {
  const w = $(".pddw");
  if (w) w.outerHTML = pddHTML();
  if (f) $(f)?.focus();
};
const hdrHTML = () =>
  `<header class="hdr"><a href="#" class="brand" data-a="home" aria-label="CampUs home"><img class="logo" src="img/campus-logo.png" alt="" width="30" height="34"><span>CampUs</span></a><input id="q" type="search" placeholder="Search schools, people, posts…" aria-label="Search schools, people, posts and organizations" value="${esc(V.q)}"><span class="sp"></span>${navHTML()}${pddHTML()}<button class="btn g sm lo" data-a="out">Log out</button></header>`;
const brandBlock = (sub) => `<div class="lbrand"><img src="img/campus-logo.png" alt="" width="52" height="60"><div><h1>CampUs</h1><p class="mut" style="margin:0">${sub}</p></div></div>`;
/* ---------- Forgot password (simulated: no email is sent, any 6-digit code is accepted) ---------- */
function fpAcct(em) {
  em = String(em || "").toLowerCase();
  const c = CRED.find((x) => x.email == em);
  return c ? S.users.find((u) => u.id == c.id) : S.users.find((u) => u.email && u.email.toLowerCase() == em);
}
function forgotHTML() {
  const f = V.fp || { step: 1, email: "" }, em = esc(f.email), st = f.step;
  const step = (n) => `<p class="mut" style="margin:0 0 2px">Step ${n} of 3</p>`,
    err = `<div class="err" id="ferr" role="alert" style="min-height:22px"></div>`,
    back = `<p style="margin:6px 0 0"><a href="#" class="flink" data-a="fpback">← Back to log in</a></p>`;
  let b;
  if (st == 1)
    b = `${step(1)}<h2 class="lh">Forgot your password?</h2><p class="mut" style="margin-top:0">Enter the email you signed up with and we’ll send you a 6-digit code.</p><label for="fe">Email</label><input id="fe" type="email" autocomplete="email" aria-describedby="ferr" placeholder="you@example.com" value="${em}">${err}<button class="btn" style="width:100%" data-a="fpsend">Send code</button>`;
  else if (st == 2)
    b = `${step(2)}<h2 class="lh">Check your email</h2><p class="mut" style="margin-top:0">We sent a 6-digit code to <strong>${em}</strong>. Enter it below.</p><div class="fpdemo" role="note">Demo mode: no email is really sent, so any 6 digits will work.</div><label for="fc">6-digit code <span class="cnt" id="fcc" aria-hidden="true">0/6</span></label><input id="fc" class="fcode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-describedby="fch ferr" placeholder="123456"><div class="mut" id="fch">Numbers only. Spaces and letters are removed for you.</div>${err}<button class="btn" style="width:100%" data-a="fpverify">Verify code</button><p style="margin:6px 0 0"><a href="#" class="flink" data-a="fpresend">Resend code</a> &nbsp;·&nbsp; <a href="#" class="flink" data-a="fpchange">Use a different email</a></p>`;
  else if (!fpAcct(f.email))
    b = `${step(3)}<h2 class="lh">We couldn’t find that account</h2><p class="mut" style="margin-top:0">There’s no CampUs account for <strong>${em}</strong>. Check the spelling, or create a new account.</p><button class="btn" style="width:100%" data-a="fpchange">Try a different email</button><p style="margin:6px 0 0"><a href="#" class="flink" data-a="fpsignup">Create an account instead</a></p>`;
  else
    b = `${step(3)}<h2 class="lh">Create a new password</h2><p class="mut" style="margin-top:0">Choose a new password for <strong>${em}</strong>.</p><label for="fn">New password</label><input id="fn" type="password" autocomplete="new-password" autocapitalize="off" spellcheck="false" aria-describedby="ferr" placeholder="At least 8 characters"><label for="fn2">Confirm new password</label><input id="fn2" type="password" autocomplete="new-password" autocapitalize="off" spellcheck="false" aria-describedby="ferr"><label style="display:flex;gap:6px;align-items:center;font-weight:400"><input type="checkbox" data-showpw aria-controls="fn fn2"> Show passwords</label>${err}<button class="btn" style="width:100%" data-a="fpreset">Save new password</button>`;
  return `<div class="login card">${brandBlock("Your campus community, and everyone else’s.")}${b}${back}</div>`;
}
function loginHTML() {
  if (V.login == "forgot") return forgotHTML();
  const up = V.login == "up";
  return `<div class="login card">${brandBlock("Your campus community, and everyone else’s.")}<h2 class="lh">${up ? "Create your account" : "Log in"}</h2><p class="mut" style="margin-top:0">${up ? "Join your school’s community in a minute. All fields are required except where noted." : "Welcome back. Log in to continue."}</p>${V.lnote && !up ? `<div class="ok" role="status">${esc(V.lnote)}</div>` : ""}${up ? `<label for="ln">Display name</label><input id="ln" autocomplete="nickname" maxlength="30" aria-describedby="lerr"><div id="sform">${sformHTML()}</div>` : ""}<label for="le">Email</label><input id="le" type="email" autocomplete="email" aria-describedby="lerr" placeholder="you@example.com" value="${esc(V.lemail || "")}"><label for="lp">Password</label><input id="lp" type="password" name="password" autocomplete="${up ? "off" : "current-password"}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="lerr" placeholder="At least 8 characters"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><label style="display:flex;gap:6px;align-items:center;font-weight:400"><input type="checkbox" data-showpw aria-controls="lp"> Show password</label>${up ? "" : `<a href="#" class="flink" data-a="fpstart">Forgot password?</a>`}</div><div class="err" id="lerr" role="alert" style="min-height:22px"></div><button class="btn" style="width:100%" data-a="auth">${up ? "Sign up" : "Log in"}</button><p><a href="#" data-a="tog" style="color:var(--cyd)">${up ? "I already have an account" : "Create an account"}</a></p></div>`;
}
function setupHTML() {
  return `<div class="login card">${brandBlock("One quick step")}<h2 class="lh">Which school are you from?</h2><p class="mut" style="margin-top:0">CampUs groups conversations by school. Choose yours and your Home Feed will show your campus community. Your posts, likes, comments and messages stay exactly as they are.</p><div id="sform">${sformHTML()}</div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-a="sfsave">Save and continue</button><button class="btn g" data-a="setupskip">Remind me later</button></div></div>`;
}
function settingsBody() {
  const m = S.me, locked = isRep(m) && m.role === "school_rep";
  return `<section class="card fhd"><h1>Account Settings</h1><p class="mut" style="margin:2px 0 0">Manage your school, campus and account details.</p></section><section class="card" aria-labelledby="sch-h"><h2 id="sch-h">School &amp; campus</h2><p class="mut" style="margin-top:0">Your school decides what appears in your Home Feed and which community your new posts join.</p>${locked ? `<div class="sfok"><span aria-hidden="true">🏫</span><b>${esc(m.schoolName)}</b><span class="mut">· ${esc(m.campusName)}</span></div><p class="mut">Verified school representatives stay linked to the school they represent. Contact CampUs to change it.</p>` : `<div id="sform">${sformHTML()}</div><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-a="sfsave">Save changes</button><button class="btn g" data-a="sfcancel">Cancel</button></div>`}</section><section class="card" aria-labelledby="acc-h"><h2 id="acc-h">Account</h2><dl class="dl"><dt>Display name</dt><dd>${esc(m.n)}</dd><dt>Email</dt><dd>${esc(acctEmail(m)) || "Not set"}</dd><dt>Account type</dt><dd>${esc(acctType(m))}</dd></dl><button class="btn sm g" data-a="nav" data-v="profile">Edit my profile</button></section>`;
}

function render() {
  const a = $("#app");
  if (!S.me) {
    if (V.login == "up" && !V.sf) V.sf = newSF("signup");
    a.innerHTML = loginHTML();
    return;
  }
  if (V.page === "setup") {
    a.innerHTML = setupHTML();
    return;
  }
  const sm = $("#main")?.scrollTop,
    sa = $("#side")?.scrollTop,
    own = !V.view || V.view == S.me.id,
    vu = own ? S.me : user(V.view),
    t = V.edit || T(vu.t);
  a.innerHTML = `<a class="skip" href="#main">Skip to content</a>${hdrHTML()}
 ${["home", "people", "school", "settings"].includes(V.page) ? homePage() : V.page == "msgs" ? `<div class="mpg" style="${bgCSS(T(S.me.t))}"><div id="mp">${mpHTML()}</div></div>` : `<div class="mt"><button class="tab" data-a="mt" data-v="profile" aria-selected="${V.tab == "profile"}">Profile</button><button class="tab" data-a="mt" data-v="feed" aria-selected="${V.tab == "feed"}">Feed</button></div>
 <div class="wrap"><main id="main" tabindex="-1" class="${V.tab == "feed" ? "hid" : ""}" style="${bgCSS(own || !V.plain ? t : T({}))}">${V.edit || !own ? `<div class="bar" id="bar">${barHTML(own, vu)}</div>` : ""}<div id="panel">${V.edit ? panel() : ""}</div><div id="pvw">${prof(vu, t, !!V.edit, V.plain && !own)}</div>${V.edit ? `<div class="sv"><button class="btn" data-a="save">Save</button><button class="btn g" data-a="cancel">Cancel</button><button class="btn g" data-a="def">Reset to default</button><span id="dirty" class="mut" style="color:#566873" role="status">No changes yet</span> <span id="warn">${warn(V.edit)}</span></div>` : ""}</main>
 <aside id="side" aria-label="Forum threads and people" class="${V.tab == "profile" ? "hid" : ""}" style="background:${sideBg(t)}">${sideInner()}</aside></div>`}<div id="chat">${chatHTML()}</div>`;
  V.enter = 0;
  if (sm && $("#main")) $("#main").scrollTop = sm;
  if (sa && $("#side")) $("#side").scrollTop = sa;
  document.querySelectorAll(".mlog").forEach((l) => (l.scrollTop = l.scrollHeight));
}
function pv() {
  const d = V.edit;
  $("#pvw").innerHTML = prof(S.me, d, true, false);
  $("#main").style.cssText = bgCSS(d);
  $("#side").style.background = sideBg(d);
  ds();
}
function rp() {
  $("#bar").innerHTML = barHTML(true, S.me);
  $("#panel").innerHTML = panel();
}
const isDirty = () => {
  if (!V.edit) return false;
  const { n, ...t } = V.edit;
  return JSON.stringify(t) != JSON.stringify(T(S.me.t)) || n != S.me.n;
};
const discardOk = () => !isDirty() || confirm("Discard your unsaved changes?");
const ds = () => {
  const d = $("#dirty");
  if (!d) return;
  const x = isDirty();
  d.textContent = x ? "● Unsaved changes" : "No changes yet";
  d.className = x ? "dirty" : "mut";
};
window.addEventListener("beforeunload", (e) => {
  if (isDirty()) { e.preventDefault(); e.returnValue = ""; }
});
document.addEventListener("paste", (e) => {
  const t = e.target;
  if (!t || (t.id != "mi" && t.id != "ci")) return;
  const fs = [...((e.clipboardData && e.clipboardData.files) || [])];
  if (!fs.length) return;
  e.preventDefault();
  addAtt(fs);
});
const dropOk = (e) => e.dataTransfer && [...(e.dataTransfer.types || [])].includes("Files") && e.target.closest && e.target.closest(".mthread,.cw") && $(".mcomp [data-att]");
document.addEventListener("dragover", (e) => {
  if (dropOk(e)) e.preventDefault();
});
document.addEventListener("drop", (e) => {
  if (!dropOk(e)) return;
  e.preventDefault();
  addAtt([...e.dataTransfer.files]);
});
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape" && $("#lb")) {
    e.preventDefault();
    lbClose();
    return;
  }
  const t = e.target, typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
  if (e.key == "Escape" && !S.me && V.login == "forgot") { e.preventDefault(); act("fpback"); return; }
  if (t.id == "sfq" && sfKey(e)) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() == "z" && (!typing || t.value === "") && V.undo) { e.preventDefault(); act("undo"); return; }
  if (V.pmo) {
    const k = V.pmo, it = [...document.querySelectorAll(`.pmw[data-k="${k}"] .pdi`)], n = it.length;
    if (e.key == "Escape") { e.preventDefault(); V.pmo = null; pmr(k, `.pmw[data-k="${k}"] .pmb`); return; }
    if (n && ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) && (t.classList?.contains("pdi") || t.classList?.contains("pmb"))) {
      e.preventDefault();
      const i = it.indexOf(t);
      it[e.key == "Home" ? 0 : e.key == "End" ? n - 1 : e.key == "ArrowDown" ? (i + 1) % n : i < 0 ? n - 1 : (i - 1 + n) % n].focus();
      return;
    }
    if (e.key == "Tab") setTimeout(() => { if (V.pmo && !document.activeElement?.closest(".pmw")) { const q = V.pmo; V.pmo = null; pmr(q); } }, 0);
  }
  if (V.pdd) {
    const it = [...document.querySelectorAll(".pdi")], n = it.length;
    if (e.key == "Escape") { e.preventDefault(); V.pdd = false; pddr("#pdbtn"); return; }
    if (n && ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) && (t.classList?.contains("pdi") || t.id == "pdbtn")) {
      e.preventDefault();
      const i = it.indexOf(t);
      it[e.key == "Home" ? 0 : e.key == "End" ? n - 1 : e.key == "ArrowDown" ? (i + 1) % n : i < 0 ? n - 1 : (i - 1 + n) % n].focus();
      return;
    }
    if (e.key == "Tab") setTimeout(() => { if (V.pdd && !document.activeElement?.closest(".pddw")) { V.pdd = false; pddr(); } }, 0);
  }
  if (e.key == "/" && !typing && $("#q")) { e.preventDefault(); $("#q").focus(); return; }
  if ((e.key == "ArrowDown" || e.key == "ArrowUp") && t.classList?.contains("gi")) {
    e.preventDefault();
    const it = [...document.querySelectorAll(".gi")], i = it.indexOf(t) + (e.key == "ArrowDown" ? 1 : -1);
    it[(i + it.length) % it.length].focus();
    return;
  }
  if ((e.key == "ArrowLeft" || e.key == "ArrowRight") && t.dataset?.rsz !== undefined && V.edit) {
    e.preventDefault();
    V.edit.pcw = Math.min(960, Math.max(360, postW(V.edit) + (e.key == "ArrowRight" ? 20 : -20)));
    V.edit.psz = "custom";
    pv();
    rp();
    $("[data-rsz]")?.focus();
    return;
  }
  if (e.key == "Escape") {
    if (V.chat.open && t.closest && t.closest("#chat")) { act("ccls"); return; }
    if (V.menu) { V.menu = false; render(); $('[data-a="gear"]')?.focus(); }
    else if (V.edit) act("cancel");
    else if (V.comp) act("comp");
    else if (t.id == "q" && V.q) { V.q = ""; t.value = ""; refreshQ(); }
    return;
  }
  if (e.key == "Enter" && t.tagName == "INPUT" && !e.shiftKey) {
    const m = { le: "auth", lp: "auth", ln: "auth", fe: "fpsend", fc: "fpverify", fn: "fpreset", fn2: "fpreset", cc: "cmt", wc: "wall", mi: "msend", ci: "msend" }[t.id] || (/^sfct$/.test(t.id) ? (S.me ? "sfsave" : "auth") : null);
    if (m) { e.preventDefault(); $(`[data-a="${m}"]`)?.click(); }
  }
  if (e.key == "Enter" && (e.ctrlKey || e.metaKey) && t.id == "pb") $('[data-a="post"]')?.click();
});
const draft = () => {
  V.edit = JSON.parse(JSON.stringify({ ...T(S.me.t), n: S.me.n }));
  V.panel = "themes";
  V.tab = "profile";
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (V.menu && !e.target.closest(".gm") && !(b && b.dataset.a == "gear")) {
    V.menu = false;
    render();
  }
  if (V.pdd && !e.target.closest(".pddw")) { V.pdd = false; pddr(); }
  if (V.pmo && !e.target.closest(`.pmw[data-k="${V.pmo}"]`)) { const q = V.pmo; V.pmo = null; pmr(q); }
  if (V.sf && V.sf.open && !e.target.closest(".combo")) { V.sf.open = false; sfList(); }
  if (!b) return;
  if (b.tagName == "A") e.preventDefault();
  const a = b.dataset.a, v = b.dataset.v;
  act(a, v);
  if (document.activeElement === document.body || !document.body.contains(document.activeElement)) {
    const sel = `[data-a="${a}"]` + (v != null ? `[data-v="${CSS.escape(v)}"]` : "");
    const el = (a == "comp" && V.comp && $("#pt")) || (a == "open" && V.open && $("#cc")) || (a == "gear" && V.menu && $(".gi")) || $(sel) ||
      (a == "post" && $('[data-a="comp"]')) || $("#main") || $("#le");
    el && el.focus();
  }
});
document.addEventListener("input", (e) => {
  const b = e.target;
  if (b.id == "pt" || b.id == "pb") {
    const k = b.id == "pt" ? "t" : "b";
    V.d[k] = b.value;
    b.removeAttribute("aria-invalid");
    $("#" + b.id + "c").textContent = b.value.length + "/" + (k == "t" ? 80 : 500);
    return;
  }
  if (b.id == "mi" || b.id == "ci") {
    V.md[curC()] = b.value;
    b.removeAttribute("aria-invalid");
    const er = $("#merr");
    if (er) er.textContent = "";
    return;
  }
  if (b.id == "ms") {
    V.ms = b.value;
    $("#mlist").innerHTML = mlist(V.page == "msgs" ? "mopen" : "copen");
    return;
  }
  if (b.id == "q") {
    V.q = b.value;
    V.more = 0;
    if (["settings", "msgs"].includes(V.page)) {
      V.page = "home";
      V.sf = null;
      V.enter = 0;
      render();
      const qi = $("#q");
      qi.focus();
      qi.setSelectionRange(qi.value.length, qi.value.length);
      return;
    }
    refreshQ();
    return;
  }
  if (b.id == "po") return void (V.d.o = b.value);
  if (b.id == "fc") {
    const d = b.value.replace(/\D/g, "").slice(0, 6);
    if (d !== b.value) b.value = d;
    b.removeAttribute("aria-invalid");
    $("#fcc").textContent = d.length + "/6";
    return;
  }
  if (b.id == "lp") {
    const sw = $("[data-showpw]");
    if (sw && !sw.checked && b.type !== "password") b.type = "password";
    return;
  }
  if (b.id == "sfq") {
    Object.assign(V.sf, { q: b.value, open: true, hi: -1, err: "" });
    b.removeAttribute("aria-invalid");
    $("#sferr").textContent = "";
    sfSync();
    sfx();
    return sfList();
  }
  if (b.id == "sfct") {
    V.sf.ctext = b.value;
    V.sf.err = "";
    b.removeAttribute("aria-invalid");
    $("#sferr").textContent = "";
    return;
  }
  const k = b.dataset.k;
  if (!k || !V.edit) return;
  V.edit[k] = b.isContentEditable ? b.textContent : b.value;
  if (k == "pcw") V.edit.psz = "custom";
  if (!b.isContentEditable) {
    const sp = $("#v_" + k);
    if (sp) sp.textContent = b.value;
    pv();
  }
  $("#warn").innerHTML = warn(V.edit);
  ds();
});
document.addEventListener("change", (e) => {
  const b = e.target;
  if (b.dataset && b.dataset.att !== undefined) {
    const fs = [...b.files];
    b.value = "";
    addAtt(fs);
    return;
  }
  if (b.id == "pc") {
    V.d.c = b.value;
    render();
    $("#pc")?.focus();
    return;
  }
  if (b.id == "sfc") {
    Object.assign(V.sf, { cpid: b.value, err: "" });
    b.removeAttribute("aria-invalid");
    $("#sferr").textContent = "";
    sfx();
    return $("#sfc")?.focus();
  }
  if (b.hasAttribute("data-showpw")) {
    const ids = (b.getAttribute("aria-controls") || "lp").split(" ").map((i) => $("#" + i)).filter(Boolean);
    ids.forEach((x) => (x.type = b.checked ? "text" : "password"));
    ids[0]?.focus();
  }
  if (b.hasAttribute("data-plain")) {
    V.plain = b.checked;
    render();
  }
  if (b.dataset.b) {
    const h = V.edit.hide,
      k = b.dataset.b,
      i = h.indexOf(k);
    if (b.checked && i > -1) h.splice(i, 1);
    if (!b.checked && i < 0) h.push(k);
    pv();
  }
  if (b.dataset.up) upload(b.files[0], b.dataset.up);
  if (b.dataset.k == "pcw") rp();
  if (b.dataset.k == "card" || b.dataset.k == "bubble" || b.dataset.k == "name")
    $("#warn").innerHTML = warn(V.edit);
});
function upload(f, k) {
  const er = $("#uerr"),
    bad = (m) => {
      if (er) er.textContent = m;
      toast(m);
    };
  if (!f) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(f.type))
    return bad("Unsupported file type. Please choose a JPG, PNG or WebP image.");
  if (f.size > 512000)
    return bad(
      "That image is " + Math.round(f.size / 1024) + " KB. Please choose one under 500 KB.",
    );
  if (k == "ph" && V.edit.ph.length >= 6)
    return bad("You can add up to 6 photos. Remove one first.");
  const r = new FileReader();
  r.onload = () => {
    k == "ph" ? V.edit.ph.push(r.result) : (V.edit[k] = r.result);
    rp();
    pv();
    toast("Image added to preview");
  };
  r.readAsDataURL(f);
}
function act(a, v) {
  const A = {
    fpstart() {
      V.fp = { step: 1, email: ($("#le")?.value || "").trim() };
      V.login = "forgot";
      V.lnote = "";
      render();
      $("#fe")?.focus();
    },
    fpback() {
      const em = V.fp?.email || "";
      V.login = "in";
      V.fp = null;
      V.lemail = em;
      render();
      V.lemail = "";
      $("#le")?.focus();
    },
    fpsignup() {
      const em = V.fp?.email || "";
      V.login = "up";
      V.fp = null;
      V.lemail = em;
      V.sf = newSF("signup");
      render();
      V.lemail = "";
      $("#ln")?.focus();
    },
    fpchange() {
      V.fp = { step: 1, email: V.fp?.email || "" };
      render();
      $("#fe")?.focus();
    },
    fpsend() {
      const i = $("#fe"), er = $("#ferr"), e = i.value.trim();
      i.removeAttribute("aria-invalid");
      er.textContent = "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
        er.textContent = e ? "That doesn’t look like an email. Try something like you@example.com." : "Please enter your email.";
        i.setAttribute("aria-invalid", "true");
        return i.focus();
      }
      V.fp = { step: 2, email: e };
      render();
      $("#fc")?.focus();
      toast("Code sent to " + e);
    },
    fpresend() {
      const i = $("#fc");
      if (i) { i.value = ""; i.removeAttribute("aria-invalid"); $("#fcc").textContent = "0/6"; $("#ferr").textContent = ""; i.focus(); }
      toast("A new code was sent to " + V.fp.email);
    },
    fpverify() {
      const i = $("#fc"), er = $("#ferr"), d = i.value;
      i.removeAttribute("aria-invalid");
      er.textContent = "";
      if (!/^\d{6}$/.test(d)) {
        er.textContent = d ? `The code has 6 digits and you’ve entered ${d.length}. Please enter all 6.` : "Please enter the 6-digit code we sent you.";
        i.setAttribute("aria-invalid", "true");
        return i.focus();
      }
      V.fp.step = 3;
      render();
      ($("#fn") || $(".login .btn"))?.focus();
      toast("Code accepted");
    },
    async fpreset() {
      const a = $("#fn"), c = $("#fn2"), er = $("#ferr"), f = V.fp;
      [a, c].forEach((x) => x.removeAttribute("aria-invalid"));
      er.textContent = "";
      const bad = (x, m) => { er.textContent = m; x.setAttribute("aria-invalid", "true"); x.focus(); };
      if (a.value.length < 8) return bad(a, "Password needs at least 8 characters (yours has " + a.value.length + ").");
      if (a.value !== c.value) return bad(c, "The two passwords don’t match. Please retype them.");
      const u = fpAcct(f.email);
      if (!u) { render(); return; }
      const btn = $('[data-a="fpreset"]');
      btn.disabled = true;
      try {
        const salt = newSalt();
        u.salt = salt;
        u.pwh = await pwHash(a.value, salt);
        u.email = u.email || f.email.toLowerCase();
        if (!save()) return bad(a, "We couldn’t save the new password (browser storage is full). Please try again.");
      } finally {
        if (btn.isConnected) btn.disabled = false;
      }
      V.login = "in";
      V.fp = null;
      V.lemail = f.email;
      V.lnote = "Password updated. Log in with your new password.";
      render();
      V.lemail = "";
      $("#lp")?.focus();
      toast("Password updated");
    },
    tog() {
      V.lnote = "";
      V.login = V.login == "in" ? "up" : "in";
      V.sf = newSF("signup");
      render();
      $(V.login == "up" ? "#ln" : "#le")?.focus();
    },
    async auth() {
      const E = $("#le"), P = $("#lp"), N = $("#ln"), er = $("#lerr"), up = V.login == "up",
        e = E.value.trim(), p = P.value, n = N ? N.value.trim().replace(/\s+/g, " ") : "";
      [E, P, N].forEach((x) => x && x.removeAttribute("aria-invalid"));
      document.querySelectorAll("#sform [aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
      er.textContent = "";
      const bad = (x, m) => { er.textContent = m; x.setAttribute("aria-invalid", "true"); x.focus(); return null; };
      if (up) {
        if (!n) return bad(N, "Please choose a display name. A nickname is fine.");
        if (reservedName(n)) return bad(N, "That name is reserved for verified school accounts. Please choose another.");
      }
      const sd = up ? sfCheck() : null;
      if (up && !sd) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return bad(E, "Please enter a valid email, like you@example.com.");
      if (p.length < 8) return bad(P, "Password needs at least 8 characters (yours has " + p.length + ").");
      const em = e.toLowerCase(), btn = $('[data-a="auth"]');
      btn.disabled = true;
      try {
        if (!up) {
          const fail = () => bad(P, "That email and password don’t match. Check both, or create an account.");
          const u = S.users.find((x) => x.email && x.email.toLowerCase() == em && x.pwh);
          if (u) return (await pwHash(p, u.salt)) === u.pwh ? loginAs(u.id) : fail();
          const c = CRED.find((x) => x.email == em);
          return c && p === c.pw ? loginAs(c.id) : fail();
        }
        if (CRED.some((c) => c.email == em) || S.users.some((x) => x.email && x.email.toLowerCase() == em))
          return bad(E, "An account with this email already exists. Try logging in instead.");
        const salt = newSalt();
        register(n, { email: e, salt, pwh: await pwHash(p, salt) }, sd);
      } finally {
        if (btn.isConnected) btn.disabled = false;
      }
    },
    gear() {
      V.menu = !V.menu;
      render();
    },
    gm() {
      V.menu = false;
      if (v == "account") return A.settings();
      draft();
      V.panel = { info: "info", themes: "themes", colors: "colors", style: "style", media: "media", layout: "layout", arrange: "blocks", privacy: "privacy" }[v];
      render();
    },
    out() {
      if (!discardOk()) return;
      resetView();
      S.me = null;
      save();
      V.view = null;
      V.edit = null;
      render();
    },
    edit() {
      draft();
      render();
    },
    pn() {
      V.panel = V.panel == v ? null : v;
      rp();
    },
    pre() {
      const o = V.edit,
        n = T(PRE[v]);
      CK2.forEach((k) => (n[k] = o[k]));
      V.edit = JSON.parse(JSON.stringify(n));
      pv();
      rp();
      $("#warn").innerHTML = warn(V.edit);
    },
    def() {
      const o = V.edit,
        n = T({});
      CK.forEach((k) => (n[k] = o[k]));
      V.edit = n;
      pv();
      rp();
      toast("Reset to default theme");
    },
    rm() {
      V.edit[v] = v == "bg2" ? "" : "";
      pv();
      rp();
    },
    rmph() {
      V.edit.ph.splice(+v, 1);
      rp();
      pv();
    },
    mv() {
      const [i, d] = v.split(":").map(Number),
        o = V.edit.order,
        j = i + d;
      if (j < 0 || j >= o.length) return;
      [o[i], o[j]] = [o[j], o[i]];
      rp();
      pv();
    },
    fix() {
      const d = V.edit,
        cc = d.card == "dark" ? "#121826" : "#ffffff";
      d.name = on(cc);
      if (rat(d.name, d.bubble) < 4.5) d.bubble = cc;
      d.op = Math.max(+d.op, 70);
      rp();
      pv();
      $("#warn").innerHTML = warn(d);
    },
    save() {
      const { n, ...t } = V.edit;
      if (!n.trim()) return toast("Your name can’t be empty.");
      S.me.n = n.trim();
      S.me.t = t;
      V.edit = null;
      V.panel = null;
      const ok = save();
      render();
      toast(
        ok
          ? "Profile saved"
          : "Saved for now, but images are too big to keep after you close the tab",
      );
    },
    cancel() {
      if (!discardOk()) return;
      V.edit = null;
      V.panel = null;
      render();
    },
    nav() {
      if (!discardOk()) return;
      Object.assign(V, { edit: null, panel: null, menu: false, pdd: false, sf: null, view: null, ret: null, enter: 1, plain: false });
      if (v == "home" || v == "people") {
        V.page = v;
        V.q = "";
        V.more = 0;
        if (v == "home" && S.me.seen === false) {
          S.me.seen = true;
          save();
        }
      } else {
        V.page = null;
        V.tab = "profile";
      }
      render();
      const m = $("#main");
      if (m) m.scrollTop = 0;
    },
    visit() {
      if (!discardOk()) return;
      V.ret = ["home", "people", "msgs", "school"].includes(V.page) ? V.page : V.view ? V.ret : null;
      V.page = null;
      V.view = v == S.me.id ? null : v;
      if (!V.view) V.ret = null;
      V.plain = false;
      V.tab = "profile";
      V.edit = null;
      render();
      $("#main").scrollTop = 0;
    },
    back() {
      V.view = null;
      if (V.ret) {
        V.page = V.ret;
        V.ret = null;
        V.enter = 1;
      }
      render();
    },
    home() {
      v = "home";
      A.nav();
    },
    hint() {
      S.hint = false;
      save();
      render();
      toast("Tip hidden.");
    },
    cat() {
      V.cat = v;
      V.more = 0;
      render();
    },
    clr() {
      V.q = "";
      V.cat = "All";
      render();
      toast("Search and filters cleared");
    },
    tg() {
      S.show[v] = !S.show[v];
      if (!S.show.posts && !S.show.people) {
        S.show = { posts: true, people: true };
        toast("Both sections were off, so both are showing again");
      }
      save();
      render();
    },
    rules() {
      S.rules = !S.rules;
      save();
      render();
    },
    mt() {
      V.tab = v;
      render();
    },
    open() {
      V.open = V.open == +v ? null : +v;
      render();
    },
    like() {
      const p = S.posts.find((x) => x.id == v),
        i = p.by.indexOf(S.me.id);
      if (i < 0) {
        p.by.push(S.me.id);
        p.l++;
        toast("Liked");
      } else {
        p.by.splice(i, 1);
        p.l--;
        toast("Like removed");
      }
      save();
      V.pop = +v;
      render();
      V.pop = null;
    },
    pmenu() {
      const p = S.posts.find((x) => x.id == v.slice(1));
      if (!p) return;
      V.pmo = V.pmo === v ? null : v;
      pmr(v, V.pmo ? `.pmw[data-k="${v}"] .pdi` : `.pmw[data-k="${v}"] .pmb`);
    },
    pdel() {
      const i = S.posts.findIndex((x) => x.id == v), p = S.posts[i], k = V.pmo;
      V.pmo = null;
      if (!p || !canDel(p)) { render(); return toast("You can only delete your own posts"); }
      const nc = p.cm.length;
      if (!confirm(`Delete “${p.t}”?\n\n${nc ? `Its ${nc} ${plur(nc, "comment")} will be removed too. ` : ""}You can undo for a few seconds afterwards.`)) {
        if (k) pmr(k, `.pmw[data-k="${k}"] .pmb`);
        return;
      }
      S.posts.splice(i, 1);
      if (V.open == p.id) V.open = null;
      if (typeof p.id === "number" || typeof p.id === "string") (S.deletedPosts = S.deletedPosts || []).push(p.id);
      V.undo = () => {
        S.deletedPosts = (S.deletedPosts || []).filter((id) => id !== p.id);
        S.posts.splice(Math.min(i, S.posts.length), 0, p);
        save();
        V.fresh = p.id;
        render();
        V.fresh = null;
        toast("Post restored");
      };
      save();
      render();
      toast("Post deleted", "Undo");
    },
    undo() {
      const u = V.undo;
      if (typeof u !== "function") return;
      V.undo = null;
      u();
    },
    comp() {
      if (V.comp) {
        if ((V.d.t || V.d.b) && !confirm("Discard this draft?")) return;
        V.d = { t: "", b: "", c: "Discussions", o: "" };
      }
      V.comp = !V.comp;
      render();
    },
    more() {
      V.more = !V.more;
      render();
    },
    cmt() {
      const i = $("#cc");
      if (!i.value.trim()) return toast("Write something first");
      S.posts.find((x) => x.id == v).cm.push({ u: S.me.id, t: i.value.trim() });
      save();
      render();
      toast("Comment posted");
    },
    wall() {
      const i = $("#wc");
      if (!i.value.trim()) return toast("Write something first");
      const u = user(V.view);
      (u.wall = u.wall || []).push({ u: S.me.id, t: i.value.trim() });
      save();
      render();
      toast("Comment posted");
    },
    post() {
      const t = $("#pt").value.trim(),
        b = $("#pb").value.trim(),
        c = $("#pc").value;
      if (!t || !b) {
        $("#pe").textContent = !t ? "Please add a title." : "Please write a message.";
        const f = $(!t ? "#pt" : "#pb");
        f.setAttribute("aria-invalid", "true");
        return f.focus();
      }
      if (!CI[c]) return ($("#pe").textContent = "Please choose a category.");
      if (c === "Announcements" && !canAnn(S.me, S.me.schoolId))
        return ($("#pe").textContent = "Only verified school representatives can post official announcements. Pick another category.");
      S.posts.unshift({
        id: Date.now(),
        ts: Date.now(),
        c,
        u: S.me.id,
        t,
        b,
        l: 0,
        cm: [],
        by: [],
        org: c === "Org Updates" ? ($("#po")?.value || "").trim().slice(0, 40) : "",
        schoolId: S.me.schoolId || null,
        campusId: S.me.campusId || null,
      });
      V.comp = 0;
      V.d = { t: "", b: "", c: "Discussions", o: "" };
      V.cat = "All";
      V.q = "";
      save();
      V.fresh = S.posts[0].id;
      render();
      V.fresh = null;
      const m = $("#main");
      if (m) m.scrollTop = 0;
      toast("Posted! Your post is at the top of the feed.");
    },
    lay() {
      V.edit.lay = v;
      pv();
      rp();
      toast((v == "timeline" ? "Centered Timeline" : "Classic") + " layout previewed. Press Save to keep it.");
    },
    psz() {
      V.edit.psz = v;
      V.edit.pcw = 0;
      pv();
      rp();
    },
    ptab() {
      V.ptab = v;
      V.edit ? pv() : render();
    },
    msgpage() {
      if (V.page == "msgs") return;
      if (!discardOk()) return;
      V.edit = null;
      V.panel = null;
      V.menu = false;
      V.mfrom = V.page;
      V.page = "msgs";
      render();
      $("#ms")?.focus();
    },
    mexit() {
      V.page = V.mfrom || null;
      V.enter = 1;
      render();
      $("#mnav")?.focus();
    },
    mopen() {
      V.mc = v;
      mark(getC(v));
      mr("#mi");
    },
    mback() {
      V.mc = null;
      mr();
      $("#ms")?.focus();
    },
    mnew() {
      V.mnew = V.mnew ? 0 : 1;
      mr(V.mnew ? ".mpick .ftile" : "");
    },
    mstart() {
      const c = mkC(v);
      V.mnew = 0;
      V.ms = "";
      mark(c);
      if (V.page == "msgs" || mobile()) {
        V.page = "msgs";
        V.mc = c.id;
        render();
        $("#mi")?.focus();
      } else {
        V.chat = { open: 1, min: 0, cid: c.id };
        mr("#ci");
      }
    },
    copen() {
      V.chat.cid = v;
      mark(getC(v));
      mr("#ci");
    },
    cback() {
      V.chat.cid = null;
      mr("#ms");
    },
    cht() {
      if (mobile()) return act("msgpage");
      V.chat.open = 1;
      V.chat.min = 0;
      mr(".cw .mlist .mrow, #ci, #ms");
    },
    cmin() {
      V.chat.min = !V.chat.min;
      if (!V.chat.min) mark(getC(V.chat.cid));
      mr(V.chat.min ? '[data-a="cmin"]' : "#ci, #ms");
    },
    cmax() {
      V.mc = V.chat.cid;
      V.chat.open = 0;
      V.mfrom = V.page;
      V.page = "msgs";
      mark(getC(V.mc));
      render();
    },
    ccls() {
      V.chat = { open: 0, min: 0, cid: null };
      mr('[data-a="cht"]');
    },
    mattach() {
      document.querySelector(".mcomp [data-att]")?.click();
    },
    mrmatt() {
      const c = getC(curC()), l = c && V.at[c.id];
      if (!l) return;
      const gone = l.splice(+v, 1)[0];
      if (!l.length) delete V.at[c.id];
      mr("#" + (curC() == V.chat.cid && V.page != "msgs" ? "ci" : "mi"));
      toast("Removed " + (gone ? gone.n : "attachment"));
    },
    aview() {
      const c = getC(curC()), [ts, i] = String(v).split(":"), m = c && c.m.find((x) => String(x.ts) === ts), a = m && m.a && m.a[+i];
      if (a && isImgD(a.d)) lbOpen(a, document.querySelector(`[data-a="aview"][data-v="${CSS.escape(v)}"]`));
    },
    msend() {
      const i = $("#mi") || $("#ci"), c = getC(curC()), er = $("#merr");
      if (!i || !c) return;
      const t = i.value.trim(), at = V.at[c.id] || [];
      if (!t && !at.length) {
        er.textContent = "Type a message or attach a file before sending.";
        i.setAttribute("aria-invalid", "true");
        return i.focus();
      }
      if (+T(other(c).t).dm === 0) return (er.textContent = other(c).n + " has turned messages off.");
      const ts = Date.now(), msg = { f: S.me.id, t, ts };
      if (at.length) msg.a = at;
      c.m.push(msg);
      const was = c.rd[S.me.id];
      c.rd[S.me.id] = ts;
      const ok = save();
      if (!ok && at.length) {
        c.m.pop();
        c.rd[S.me.id] = was;
        mr("#" + i.id);
        const e2 = $("#merr");
        if (e2) e2.textContent = "Couldn’t send: this browser’s storage is full. Remove an attachment or delete an old conversation, then try again.";
        return;
      }
      delete V.md[c.id];
      delete V.at[c.id];
      mr("#" + i.id);
      if (!ok) toast("Couldn’t save on this device. Storage may be full.");
    },
    mdel() {
      const c = getC(v);
      if (!c) return;
      if (!confirm(`Delete your conversation with ${other(c).n}?\n\nThe other person keeps their copy. You can undo for a few seconds afterwards.`)) return;
      const prev = c.hd[S.me.id], wasPage = V.page == "msgs" && V.mc == c.id, wasChat = V.chat.cid == c.id;
      c.hd[S.me.id] = Date.now();
      if (V.page == "msgs") V.mc = null;
      if (V.chat.cid == c.id) V.chat.cid = null;
      V.undo = () => {
        if (prev === undefined) delete c.hd[S.me.id];
        else c.hd[S.me.id] = prev;
        if (wasPage && V.page == "msgs") V.mc = c.id;
        if (wasChat && V.chat.open) V.chat.cid = c.id;
        save();
        mr();
        toast("Conversation restored");
      };
      save();
      mr("#ms");
      toast("Conversation deleted", "Undo");
    },
    munsend() {
      const c = getC(curC()), i = c ? c.m.findIndex((m) => m.ts == v && m.f == S.me.id) : -1;
      if (i < 0) return;
      const msg = c.m[i];
      c.m.splice(i, 1);
      V.undo = () => {
        c.m.push(msg);
        c.m.sort((a, b) => a.ts - b.ts);
        save();
        mr(".mlog");
        toast("Message restored");
      };
      save();
      mr(".mlog");
      toast("Message unsent", "Undo");
    },
    pdd() {
      V.pdd = !V.pdd;
      pddr(V.pdd ? ".pdi" : "#pdbtn");
    },
    pdview() {
      V.pdd = false;
      v = "profile";
      A.nav();
    },
    pdset() {
      V.pdd = false;
      A.settings();
    },
    settings() {
      if (!discardOk()) return;
      V.sfrom = ["home", "people", "school"].includes(V.page) ? V.page : "home";
      Object.assign(V, { edit: null, panel: null, menu: false, pdd: false, view: null, ret: null, plain: false, enter: 1, q: "", page: "settings", sf: newSF("settings") });
      render();
      $("#main")?.focus();
    },
    sfcancel() {
      V.page = V.sfrom || "home";
      V.sfrom = null;
      V.sf = null;
      V.enter = 1;
      render();
    },
    sfsave() {
      const d = sfCheck();
      if (!d) return;
      const m = S.me, first = !m.schoolId, changed = m.schoolId && m.schoolId !== d.schoolId;
      if (changed && !confirm(`Switch your school to ${d.schoolName}?\n\nYour Home Feed will show ${d.schoolName} instead of ${m.schoolName}. Posts you already made stay in ${m.schoolName}’s community.`)) return;
      applySchool(m, d);
      const ok = save();
      V.page = first ? "home" : V.sfrom || "home";
      Object.assign(V, { sfrom: null, sf: null, enter: 1, cat: "All", setupSkip: false });
      render();
      toast(!ok ? "Updated, but this browser couldn’t store it. Free up space and try again." : first ? `You’re in! Welcome to the ${sAb(d.schoolId)} community.` : `School updated to ${d.schoolName}${d.campusName ? " · " + d.campusName : ""}.`);
    },
    setupskip() {
      V.setupSkip = true;
      V.page = "home";
      V.sf = null;
      V.enter = 1;
      render();
      toast("No problem. You can add your school any time from Account Settings.");
    },
    pexp() {
      V.exp = V.exp || {};
      const on = !V.exp[v];
      V.exp[v] = on;
      const p = $("#fb" + v), bt = document.querySelector(`.fmore[data-v="${CSS.escape(v)}"]`);
      if (p) p.classList.toggle("clamp", !on);
      if (bt) {
        bt.textContent = on ? "Show less" : "Show more";
        bt.setAttribute("aria-expanded", String(on));
      }
    },
    sfpick() {
      const f = V.sf, it = f.items[+v];
      if (!it) return;
      const s = schoolInfo(it.sid);
      Object.assign(f, { sid: it.sid, q: it.label, pick: it.label, open: false, hi: -1, err: "", ctext: "", cpid: it.cpid || (s.campuses.length == 1 ? s.campuses[0].id : "") });
      const inp = $("#sfq");
      if (inp) {
        inp.value = it.label;
        inp.removeAttribute("aria-invalid");
      }
      $("#sferr").textContent = "";
      sfx();
      sfList();
      ($("#sfc") && !f.cpid ? $("#sfc") : inp)?.focus();
    },
    school() {
      if (!discardOk()) return;
      if (V.page !== "school") V.sret = { page: V.page, view: V.view, ret: V.ret, tab: V.tab, q: V.q };
      Object.assign(V, { edit: null, panel: null, menu: false, pdd: false, page: "school", sid: v, stab: "posts", cat: "All", more: 0, q: "", enter: 1, comp: 0 });
      render();
      const m = $("#main");
      if (m) m.scrollTop = 0;
    },
    sback() {
      const r = V.sret || { page: "home" };
      Object.assign(V, { page: r.page, view: r.view || null, ret: r.ret || null, tab: r.tab || "profile", q: r.q || "", sret: null, cat: "All", more: 0, enter: 1 });
      render();
    },
    stab() {
      V.stab = v;
      V.cat = "All";
      V.more = 0;
      render();
    },
    orgq() {
      V.q = v;
      V.cat = "All";
      V.more = 0;
      render();
      toast("Showing updates from " + v);
    },
  };
  A[a] && A[a]();
}
function resetView() {
  Object.assign(V, {
    view: null,
    edit: null,
    panel: null,
    plain: false,
    open: null,
    tab: "profile",
    q: "",
    comp: 0,
    more: 0,
    cat: "All",
    d: { t: "", b: "", c: "Discussions", o: "" },
    page: null,
    ret: null,
    mfrom: null,
    enter: 0,
    fresh: null,
    mc: null,
    ms: "",
    md: {},
    at: {},
    mnew: 0,
    ptab: "posts",
    chat: { open: 0, min: 0, cid: null },
    menu: false,
    pdd: false,
    pmo: null,
    undo: null,
    fp: null,
    lemail: "",
    lnote: "",
    sf: null,
    sret: null,
    sfrom: null,
    sid: null,
    stab: "posts",
    setupSkip: false,
  });
}
function loginAs(id) {
  resetView();
  S.me = S.users.find((u) => u.id == id);
  V.page = S.me.seen === false ? null : !S.me.schoolId ? "setup" : "home";
  if (V.page == "setup") V.sf = newSF("setup");
  V.enter = 1;
  save();
  render();
  scrollTo(0, 0);
  toast("Welcome back, " + S.me.n + "!");
}
function register(n, acct, sd) {
  resetView();
  V.login = "in";
  try {
    const me = {
      id: "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      n,
      ...acct,
      t: T({ st: "Just joined!", q: "Hello, CampUs!" }),
      wall: [],
      seen: false,
      role: "member",
      verified: false,
    };
    applySchool(me, sd);
    me.t.bio = sAb(sd.schoolId) + " student";
    S.users.push(me);
    S.me = me;
    save();
    draft();
    render();
    scrollTo(0, 0);
    toast("Welcome, " + n + "! Make your profile your own.");
  } catch (err) {
    S.me = null;
    render();
    const le = $("#lerr");
    if (le) le.textContent = "Something went wrong: " + err.message;
  }
}
let DR = null;
document.addEventListener("pointerdown", (e) => {
  const h = e.target.closest?.("[data-rsz]");
  if (!h || !V.edit) return;
  e.preventDefault();
  DR = { x: e.clientX, w: postW(V.edit), h };
  h.setPointerCapture?.(e.pointerId);
  document.body.classList.add("rszing");
});
document.addEventListener("pointermove", (e) => {
  if (!DR) return;
  const w = Math.round(Math.min(960, Math.max(360, DR.w + 2 * (e.clientX - DR.x))) / 10) * 10;
  V.edit.pcw = w;
  V.edit.psz = "custom";
  $("#pw").style.setProperty("--pw", w + "px");
  DR.h.setAttribute("aria-valuenow", w);
  ds();
});
const endDrag = () => {
  if (!DR) return;
  DR = null;
  document.body.classList.remove("rszing");
  rp();
};
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
if (S.me && S.me.seen !== false) {
  V.page = S.me.schoolId ? "home" : "setup";
  if (V.page == "setup") V.sf = newSF("setup");
}
render();
