import { plan } from "./kitchen.js";
export const countries = ["Nederland", "België", "Duitsland"];
const teams = [
  "FC Rijnstad",
  "SC Duinwijk",
  "Havenstad",
  "VV Meerdam",
  "Fort Utrecht",
  "Sparta Zuid",
  "FC Veluwe",
  "Almere United",
  "Noordlicht",
  "SV Maasbrug",
  "Leie Gent",
  "FC Kempen",
  "Brugge West",
  "Union Namur",
  "Kust Oostende",
  "Royal Luik",
  "Antwerp Dock",
  "Dijle 04",
  "Sport Hasselt",
  "Bruxelles Nord",
  "Rhein Köln",
  "SV Adler",
  "Hansa Kiel",
  "Union Bonn",
  "VfL Ruhr",
  "Blau Essen",
  "1864 Mainz",
  "Rot Leipzig",
  "Hamburg Ost",
  "Bremen 09",
];
const names = {
  NL: [
    "Daan Bram Sem Luuk Sven Milan Hugo Mees Joep Tijmen Finn Wout Noud",
    "Visser|de Wit|van Dijk|Kramer|Smit|van Rijn|Dekker|Mulder|Kuiper|Bos|van der Laan|de Jong|Peters|Bakker",
  ],
  BE: [
    "Thibaut Wout Jelle Arthur Gilles Jules Louis Robbe Arne",
    "Claes|Peeters|Dubois|Jacobs|Maes|De Smet|Lambert|Wouters|Janssens",
  ],
  DE: [
    "Felix Lukas Emil Julian Niklas Florian Max Jonas Leon Tim",
    "Koch|Wagner|König|Neumann|Schulz|Hoffmann|Meyer|Bauer|Schmidt|Becker",
  ],
  MA: [
    "Youssef Bilal Zakaria Ilyas Amine",
    "El Idrissi|Azzouzi|Amrani|Benali|Bakkali",
  ],
  TR: ["Emre Arda Can Kerem Deniz", "Kaya|Demir|Şahin|Yılmaz|Aydın"],
  BR: ["Caio João Bruno Rafael Pedro", "Costa|Silva|Santos|Rocha|Pereira"],
  FR: ["Jules Mathis Lucas Hugo Karim", "Morel|Diallo|Laurent|Bernard|Traoré"],
  GH: ["Kwame Kofi Daniel Samuel", "Mensah|Owusu|Asante|Boateng"],
  ES: ["Álvaro Diego Pablo Mario", "García|López|Ruiz|Sánchez"],
  PT: ["Diogo Tiago André João", "Sousa|Fernandes|Ribeiro|Mendes"],
};
export const pick = (a) => a[Math.floor(Math.random() * a.length)],
  clamp = (x, l = 0, h = 100) => Math.min(h, Math.max(l, x));
export function player(c, pos, skill) {
  let nat = pick([
    ["NL", "BE", "DE"][c.league],
    ["NL", "BE", "DE"][c.league],
    pick(Object.keys(names)),
  ]);
  let [f, l] = names[nat],
    name;
  do {
    name = pick(f.split(" ")) + " " + pick(l.split("|"));
  } while (c.players.some((p) => p.name === name));
  return {
    name,
    nat,
    pos,
    skill: clamp(skill, 40, 95),
    age: 18 + Math.floor(Math.random() * 15),
    fit: 92,
    years: pick([1, 2, 3]),
    goals: 0,
    apps: 0,
    away: 0,
  };
}
export const roles = [
  "Trainer",
  "Technisch directeur",
  "Zakelijk directeur",
  "Clubmanager",
  "Positietrainer",
  "Directeur horeca",
  "Financieel directeur",
  "Directeur betaald voetbal",
  "Algemeen directeur",
];
export const jobs = [
  "Stadion",
  "Ticketprijzen",
  "Horeca",
  "Social media",
  "Financiën",
  "Contracten",
  "Tv-rechten",
  "Interviews",
  "Scouting",
  "Training",
  "Opstelling",
  "Veiligheid",
  "Financiering",
  "Clubstrategie",
];
export const owners = [2, 2, 2, 2, 2, 1, 2, 0, 1, 0, 0, 2, 6, 8];
export function role(s, i) {
  s.role = i;
  s.xp = 0;
  s.auto = owners.map((o, j) => !allowed(s, j) || (i === 4 && j === 9));
}
const reset = () => ({ pts: 0, gf: 0, ga: 0, form: [], xg: 0 });
export function game() {
  let s = {
    year: 2027,
    balanced: true,
    week: 0,
    id: 0,
    clubs: teams.map((name, id) => {
      let c = {
        id,
        name,
        league: Math.floor(id / 10),
        players: [],
        cash: 2450,
        plan: 0,
        strategy: 0,
        fans: 72,
        trust: 68,
        seats: 18500,
        price: 24,
        menu: 0,
        food: 4,
        rep: 60,
        training: 1,
        tactic: 1,
        press: 1,
        focus: "Team",
        coaches: [1, 1, 1, 1, 1, 1],
        youth: 0,
        ...reset(),
      };
      for (let pos of "KKVVVVVVMMMMMMAAAA")
        c.players.push(
          player(c, pos, 63 + ((id * 7 + 4) % 10) + pick([-6, -3, 0, 2, 5, 7])),
        );
      return c;
    }),
    log: [],
    reports: [],
    history: [],
    offers: [],
    fired: false,
  };
  role(s, 3);
  prepare(s);
  return s;
}
export const club = (s) => s.clubs[s.id],
  table = (s, l = club(s).league) =>
    s.clubs
      .filter((c) => c.league === l)
      .sort(
        (a, b) =>
          b.pts - a.pts ||
          b.gf - b.ga - (a.gf - a.ga) ||
          b.gf - a.gf ||
          a.id - b.id,
      );
export function fixtures(w, l, balanced = true) {
  let a = Array.from({ length: 10 }, (_, i) => l * 10 + i);
  for (let i = 0; i < w % 9; i++) a.splice(1, 0, a.pop());
  return a
    .slice(0, 5)
    .map((id, i) =>
      (((balanced && i ? 0 : w % 9) + i) % 2 === 0) !== w >= 9
        ? [id, a[9 - i]]
        : [a[9 - i], id],
    );
}
export const pair = (s) =>
  fixtures(s.week, club(s).league, !!s.balanced).find((a) => a.includes(s.id));
export const score = (p) => p.skill * (0.58 + 0.0042 * p.fit);
export function lineup(c) {
  return ["K", "V", "M", "A"].flatMap((pos, i) =>
    c.players
      .filter((p) => p.pos === pos && !p.away)
      .sort((a, b) => !!b.start - !!a.start || score(b) - score(a))
      .slice(0, [1, 4, 3, 3][i]),
  );
}
export const power = (c) => lineup(c).reduce((a, p) => a + score(p), 0) / 11;
export const crowd = (c, price = c.price) =>
  Math.round(
    Math.min(
      c.seats,
      (9000 + 110 * c.fans + 40 * c.rep) * Math.pow(24 / price, 1.35),
    ),
  );
export const wages = (c) =>
  Math.round(c.players.reduce((n, p) => n + p.skill ** 2 / 480, 0));
export function change(c, d) {
  for (let [k, v] of Object.entries(d))
    c[k] = ["fans", "trust", "rep"].includes(k) ? clamp(c[k] + v) : c[k] + v;
}
export function log(s, msg) {
  s.log.unshift(s.year + " · " + (s.week + 1) + "  /  " + msg);
  s.log.length = Math.min(100, s.log.length);
}
const events = [
  [
    11,
    "Spanning bij de derby",
    "De politie verwacht een confrontatie tussen harde kernen. Extra stewards of het uitvak sluiten?",
    "Extra stewards",
    { cash: -65, trust: 3 },
    "Sluit het uitvak",
    { cash: -25, fans: -5, trust: 1 },
  ],
  [
    3,
    "Een filmpje lekt uit",
    "Een speler bespot supporters op een privéfeest. De beelden gaan rond.",
    "Open gesprek met fans",
    { cash: -15, fans: 5 },
    "Interne schorsing",
    { trust: 4, fans: -2 },
  ],
  [
    7,
    "De pers wil een belofte",
    "Een journalist vraagt of jullie de top drie halen. Een belofte wordt aan het einde van dit seizoen getoetst.",
    "Beloof top drie",
    { fans: 6, promise: 1 },
    "Blijf voorzichtig",
    { trust: 2 },
  ],
  [
    4,
    "Sponsor onder verdenking",
    "Een sponsor wordt onderzocht wegens fraude. Het bestuur wil weten of je de overeenkomst voortzet.",
    "Breek het contract",
    { cash: -220, rep: 6, fans: 5 },
    "Wacht het onderzoek af",
    { cash: 110, trust: -6, rep: -4 },
  ],
  [
    0,
    "Meer ruimte op de tribune",
    "De supportersvereniging wil een grotere staantribune.",
    "Bouw 1.500 plekken",
    { cash: -375, seats: 1500, fans: 3 },
    "Renoveer de ingang",
    { cash: -45, fans: 2 },
  ],
  [
    2,
    "Lokale horeca",
    "Een lokale brouwer wil de kiosk overnemen voor de rest van het seizoen.",
    "Deel de opbrengst",
    { cash: 95, food: -1 },
    "Investeer zelf",
    { cash: -80, food: 2 },
  ],
  [
    6,
    "Vrijdagavond op tv",
    "De zender wil je thuisduel verplaatsen. De laatste trein vertrekt al voor het einde.",
    "Accepteer",
    { cash: 180, fans: -6 },
    "Behoud zondag",
    { fans: 4 },
  ],
  [
    7,
    "Benefiet voor het kinderziekenhuis",
    "Een extra wedstrijd levert goodwill op. De basiself levert fitheid in.",
    "Speel de benefiet",
    { fans: 7, rep: 4 },
    "Doneer rechtstreeks",
    { cash: -70, rep: 2 },
  ],
  [
    8,
    "Data of het oog van de scout?",
    "Je kunt één nieuw talent vastleggen. De jonge optie heeft een onzekere startsterkte.",
    "Talent van 18",
    { cash: -140 },
    "Ervaren kracht van 27",
    { cash: -260 },
  ],
  [
    5,
    "Een zaakwaarnemer belt",
    "Een collectieve tekenpremie verlengt alle aflopende contracten met twee jaar.",
    "Verleng de contracten",
    { cash: -190, trust: 2 },
    "Laat ze aflopen",
    { trust: -2 },
  ],
  [
    1,
    "Gezinsvak",
    "Een stichting wil kinderen uit de wijk naar het stadion halen.",
    "Gratis kaarten",
    { cash: -65, fans: 5 },
    "Zoek een partner",
    { cash: 25, rep: -1 },
  ],
  [
    9,
    "Besloten oefenduel",
    "De trainer wil extra minuten voor de reserves.",
    "Extra oefenduel",
    { cash: -40 },
    "Herstel voor iedereen",
    {},
  ],
  [
    10,
    "De jeugd klopt aan",
    "De aanvoerder vraagt of de jeugd bij het eerste mag meetrainen.",
    "Start mentorschap",
    { cash: -45, rep: 2 },
    "Bescherm de rust",
    { trust: 1 },
  ],
];
export function prepare(s) {
  let c = club(s);
  s.weekStart = c.cash;
  s.resolved = false;
  s.decision = "";
  s.event = [0, 6, 8, 7, 2, 4, 3, 11, 5, 1, 12, 10, 6, 9, 7, 0, 11, 9][s.week];
  if ((s.year > 2027 || (s.week > 0 && Math.random() < 0.25)) && s.week !== 17)
    s.event = Math.floor(Math.random() * events.length);
  if (s.role === 5 && s.week === 0) s.event = 5;
  if ([3, 10, 14].includes(s.week)) {
    let p = pick(lineup(c));
    p.away = 1;
    log(s, p.name + " opgeroepen voor " + p.nat + ". Mist dit duel.");
  }
  s.prospects = [0, 1].map((b) =>
    player(c, pick(["V", "M", "A"]), b ? 76 : pick([60, 68, 73, 82])),
  );
  s.market = ["K", "V", "M", "A"].map((pos) =>
    player(c, pos, 65 + Math.floor(Math.random() * 16)),
  );
}
export const dilemma = (s) => events[s.event];
export function decide(s, b) {
  if (s.resolved) return;
  let c = club(s),
    e = dilemma(s),
    d = e[4 + b * 2],
    extra = "";
  change(c, d);
  if (s.event === 7 && !b)
    lineup(c).forEach((p) => (p.fit = clamp(p.fit - 10)));
  if (s.event === 8) {
    let p =
      s.prospects?.[b] ??
      player(c, pick(["V", "M", "A"]), b ? 76 : pick([60, 68, 73, 82]));
    p.age = b ? 27 : 18;
    c.players.push(p);
    extra = " · " + p.name + " (" + p.skill + ")";
  }
  if (s.event === 9 && !b)
    c.players.forEach((p) => {
      if (p.years === 1) p.years = 3;
    });
  if (s.event === 11) {
    let xi = lineup(c);
    c.players.forEach((p) => {
      if (b) p.fit = clamp(p.fit + 6);
      else if (!xi.includes(p)) p.skill = clamp(p.skill + 1, 40, 95);
    });
  }
  if (s.event === 12 && !b)
    c.players
      .filter((p) => p.age <= 21)
      .forEach((p) => (p.skill = clamp(p.skill + 1, 40, 95)));
  s.resolved = true;
  s.decision = e[3 + b * 2] + extra;
  log(s, jobs[e[0]] + " · " + s.decision);
}
export function start(s) {
  let c = club(s);
  if (!s.resolved) {
    if (!s.auto[dilemma(s)[0]]) return false;
    decide(
      s,
      s.event === 8
        ? Number(c.cash > 1000)
        : s.event === 9
          ? Number(c.cash < 200)
          : Number(c.cash < 800 || Math.random() < 0.3),
    );
  }
  if (s.auto[2]) {
    c.menu = 0;
    c.kitchen = undefined;
  }
  if (s.auto[1]) c.price = crowd(c, 26) >= c.seats * 0.88 ? 26 : 22;
  if (s.auto[9]) advise(c);
  if (s.role === 4) c.focus = s.position;
  if (s.auto[10]) c.players.forEach((p) => (p.start = false));
  s.live = {
    ids: pair(s),
    minute: 0,
    g: [0, 0],
    x: [0, 0],
    shots: [0, 0],
    pos: [0, 0],
    feed: [],
    half: false,
    subs: [],
    xi: lineup(c).map((p) => c.players.indexOf(p)),
    press: c.press,
    tactic: c.tactic,
  };
  venue(s);
  return true;
}
const build = [
  "zet druk op de laatste man",
  "stuurt zijn tegenstander het bos in",
  "versnelt langs de lijn",
  "neemt de bal mee op de borst",
  "ontsnapt aan buitenspel",
  "snijdt naar binnen",
  "profiteert van een mislukte terugspeelbal",
  "duikt op bij de tweede paal",
  "wint het kopduel",
  "draait weg uit de dekking",
  "komt vrij na een één-twee",
  "onderschept de bal op het middenveld",
];
const miss = [
  "De keeper redt met de voet.",
  "Net over de lat!",
  "De vlag gaat omhoog.",
  "Rakelings naast.",
  "Een verdediger gooit zich voor de bal.",
  "De bal stuitert terug van de paal!",
  "De keeper plukt hem uit de lucht.",
  "Het schot verdwijnt op de tribune.",
  "Wat een reflex op de lijn!",
  "Het zijnet beweegt. Even juichte het uitvak.",
];
const goal = [
  "Dwars door het midden!",
  "In de verre hoek!",
  "De keeper kan er alleen naar kijken.",
  "Via de binnenkant van de paal!",
  "IJskoud onder de doelman door.",
  "Een stiftje om in te lijsten.",
  "Vol in het dak van het doel!",
];
export function tick(s) {
  let m = s.live;
  if (!m || m.half || m.minute >= 90) return;
  m.minute++;
  let side = m.ids.indexOf(s.id),
    c = club(s),
    xi = m.xi.map((i) => c.players[i]),
    op = s.clubs[m.ids[1 - side]],
    diff =
      xi.reduce((a, p) => a + score(p), 0) / 11 -
      power(op) -
      (m.rivalPress ?? 1) * 3 +
      3,
    t =
      m.rivalTactic == null ? m.tactic - 1 : (m.tactic + m.rivalTactic) / 2 - 1;
  let own =
      Math.random() <
      clamp(
        0.5 +
          diff * 0.012 +
          (m.press - 1) * 0.055 -
          t * 0.015 +
          (side ? -0.035 : 0.035),
        0.23,
        0.77,
      ),
    i = own ? side : 1 - side;
  m.pos[i]++;
  if (m.minute % 10 === 0)
    xi.forEach((p) => (p.fit = clamp(p.fit - 1 - m.press)));
  if (Math.random() < 0.26 + t * 0.052) {
    let p = pick((own ? xi : lineup(op)).filter((p) => p.pos !== "K")),
      x = clamp(
        pick([0.04, 0.06, 0.08, 0.12, 0.17, 0.27]) +
          (own ? diff : -diff) * 0.002 +
          (own ? 0 : (m.press - 1) * 0.035),
        0.02,
        0.45,
      );
    m.x[i] += x;
    m.shots[i]++;
    let hit = Math.random() < x;
    if (hit) {
      m.g[i]++;
      p.goals++;
    }
    m.feed.unshift({
      i,
      min: m.minute,
      hit,
      text:
        p.name +
        " " +
        pick(build) +
        ". " +
        (hit ? "GOAL! " + pick(goal) + " " + m.g.join("–") : pick(miss)),
    });
  } else if (m.minute % 7 === 0) {
    let p = pick(own ? xi : lineup(op));
    let story =
      m.minute >= 77
        ? m.g[i] < m.g[1 - i]
          ? [
              "wenkt iedereen naar voren. Alles of niets!",
              "haalt de bal uit het net naast het doel. De tijd dringt.",
            ]
          : m.g[i] > m.g[1 - i]
            ? ["houdt de bal bij de cornervlag.", "maant de ploeg tot kalmte."]
            : ["kijkt naar de klok. Wie durft nog?"]
        : [
            "verlegt het spel met een lange pass.",
            "krijgt een waarschuwing na een stevige tackle.",
            "klapt voor het uitvak. Het gezang zwelt aan.",
            "zoekt ruimte tussen de linies.",
            "geeft aan dat de ploeg moet doorschuiven.",
            "vraagt om de bal, maar de pass komt te laat.",
            "krijgt applaus na een sliding op de bal.",
          ];
    m.feed.unshift({ i, min: m.minute, text: p.name + " " + pick(story) });
  }
  if (m.minute === 45) m.half = true;
}
function result(a, b, g, h, x) {
  a.gf += g;
  a.ga += h;
  a.xg += x;
  a.pts += g > h ? 3 : g === h ? 1 : 0;
  a.form.unshift(g > h ? "W" : g === h ? "G" : "V");
  change(a, {
    fans: g > h ? 2 : g === h ? 0 : -2,
    trust: g > h ? 5 : g === h ? -1 : -7,
    rep: Math.sign(g - h),
  });
}
export function finish(s, results = new Map()) {
  let m = s.live;
  if (!m || m.minute !== 90) return;
  let c = club(s),
    home = m.ids[0] === s.id,
    v = venue(s),
    turnover = sales(v, 90).total,
    gate = home
      ? Math.round(
          (v.attendance * c.price + turnover - (v.expenses || 0)) / 1000,
        )
      : 0;
  if (s.auto[12]) c.plan = c.cash < 500 ? 1 : 0;
  if (s.auto[13]) c.strategy = 0;
  let sponsor = sponsorship(c, home, Math.random());
  let net =
    gate + sponsor - wages(c) - 105 - staff(c) - [0, 40, 30][c.strategy];
  if (c.strategy === 1) c.youth += 1;
  if (c.strategy === 2) change(c, { fans: 2, rep: 1 });
  let attendance = home ? v.attendance : 0;
  if (home) {
    change(c, {
      fans: v.expenses ? Math.round((v.satisfaction - 72) / 9) : -2 * c.menu,
    });
  }
  c.cash += net;
  if (c.cash < 0) c.trust = clamp(c.trust - 10);
  for (let l = 0; l < 3; l++)
    for (let [a, b] of fixtures(s.week, l, !!s.balanced)) {
      let A = s.clubs[a],
        B = s.clubs[b],
        ours = m.ids[0] === a,
        d = (power(A) - power(B)) * 0.06;
      let x = ours ? m.x : [Math.max(0.4, 1.6 + d), Math.max(0.4, 1.25 - d)];
      let [g, h] = ours
        ? m.g
        : x.map((v) =>
            Array.from({ length: 12 }, () => +(Math.random() < v / 12)).reduce(
              (a, b) => a + b,
            ),
          );
      if (results.has(a))
        ({
          g: [g, h],
          x,
        } = results.get(a));
      else results.set(a, { g: [g, h], x });
      result(A, B, g, h, x[0]);
      result(B, A, h, g, x[1]);
    }
  log(
    s,
    s.clubs[m.ids[0]].name +
      " " +
      m.g.join("–") +
      " " +
      s.clubs[m.ids[1]].name +
      " · saldo " +
      net +
      "k · xG " +
      m.x.map((x) => x.toFixed(2)).join("–"),
  );
  let side = home ? 0 : 1;
  s.reports.unshift({
    club: c.id,
    year: s.year,
    week: s.week + 1,
    opp: m.ids[1 - side],
    home,
    net: c.cash - s.weekStart,
    attendance,
    sales: home ? turnover : 0,
    catering:
      home && v.expenses
        ? {
            profit: v.profit,
            wait: v.wait,
            waste: v.waste,
            expenses: v.expenses,
            lost: v.lost,
            items: v.items,
          }
        : null,
    weather: v.weather,
    temp: v.temp,
    goals: m.g[side],
    against: m.g[1 - side],
    x: m.x[side],
    xa: m.x[1 - side],
    shots: m.shots[side],
    pos: m.pos[side],
  });
  s.reports.length = Math.min(180, s.reports.length);
  let improved = 0;
  c.players.forEach((p, i) => {
    if (m.xi.includes(i) || m.subs.includes(i)) p.apps++;
    p.fit = clamp(p.fit + [24, 16, 10][c.training] - (p.away ? 20 : 0));
    p.away = 0;
    if (p.personal) p.fit = clamp(p.fit - 5);
    if (Math.random() < growth(c, p) && p.age < 30) {
      if (p.pos === s.position && p.skill < 95) improved++;
      p.skill = clamp(p.skill + 1, 40, 95);
    }
  });
  s.improved = (s.improved || 0) + improved;
  if (s.role !== 3 && s.role !== 8) {
    let bonus = [
      c.form[0] === "W" ? 3 : 0,
      power(c) >= 68 ? 2 : 0,
      c.cash > s.weekStart ? 3 : 0,
      0,
      improved * 3,
      home && turnover >= 75000 && c.fans >= 55 ? 5 : 0,
      c.cash >= 1500 && c.cash > s.weekStart ? 4 : 0,
      table(s).indexOf(c) < 3 &&
      c.players.some((p) => p.age <= 21 && p.apps > 0)
        ? 4
        : 0,
      0,
    ][s.role];
    s.xp += 2 + bonus;
    log(s, roles[s.role] + " · +2 ervaring · +" + bonus + " prestatiepunten");
  }
  c.youth += c.coaches[5];
  if (c.youth >= 18) {
    c.youth -= 18;
    let p = player(
      c,
      pick(["K", "V", "M", "A"]),
      58 + c.coaches[5] * 4 + pick([0, 5, 9]),
    );
    p.age = 17;
    p.years = 4;
    c.players.push(p);
    log(s, p.name + " stroomt door uit de jeugd.");
  }
  s.live = null;
  s.week++;
  let end = s.week === 18,
    rank = table(s).indexOf(c) + 1;
  if (end) {
    if (s.agreement) {
      let a = s.agreement,
        value = objective(s)[1],
        ok = value >= a.target;
      change(c, { trust: ok ? a.bonus : -a.bonus });
      s.review =
        (ok ? "Gehaald" : "Niet gehaald") +
        " · " +
        a.name +
        " · " +
        value +
        " / " +
        a.target +
        " · bestuur " +
        (ok ? "+" : "−") +
        a.bonus;
      log(s, s.review);
    }
    s.agreement = null;
    s.improved = 0;
    change(c, {
      cash: (11 - rank) * 95,
      trust:
        (rank <= 4 ? 10 : rank >= 8 ? -12 : 0) +
        (c.promise ? (rank <= 3 ? 10 : -20) : 0),
    });
    s.history.unshift({
      year: s.year,
      name: c.name,
      rank,
      pts: c.pts,
      cash: c.cash,
    });
    s.year++;
    s.balanced = true;
    s.week = 0;
    for (let a of s.clubs) {
      Object.assign(a, reset(), { promise: 0, food: 4 });
      a.players = a.players.filter((p) => {
        p.age++;
        p.apps = p.goals = 0;
        p.fit = 95;
        p.start = false;
        if (p.age > 31) p.skill = Math.max(40, p.skill - 2);
        return --p.years > 0 && p.age < 38;
      });
      for (let pos of "KVMA")
        while (
          a.players.filter((p) => p.pos === pos).length <
          { K: 2, V: 6, M: 6, A: 4 }[pos]
        )
          a.players.push(
            player(
              a,
              pos,
              a === c ? pick([56, 60, 65]) : pick([63, 68, 73, 77]),
            ),
          );
    }
  }
  s.fired = c.trust < 20 || c.cash < -900;
  s.offers = [];
  if (end || s.fired || (s.week === 9 && rank <= 5)) {
    for (let l = 0; l < 3; l++)
      s.offers.push(
        pick(
          table(s, l)
            .filter((a) => a !== c && (s.fired ? power(a) < 73 : true))
            .map((a) => a.id),
        ) ?? l * 10 + (s.id === l * 10 ? 1 : 0),
      );
  }
  if (!s.fired) prepare(s);
}
export function join(s, id) {
  if (!s.offers.includes(id)) return;
  club(s).players.forEach((p) => (p.away = 0));
  s.agreement = null;
  s.improved = 0;
  s.review = null;
  s.id = id;
  s.fired = false;
  s.offers = [];
  club(s).trust = 65;
  if (s.role === 4) club(s).focus = s.position;
  log(s, "Getekend bij " + club(s).name);
  prepare(s);
}
export const staff = (c) => c.coaches.reduce((a, n) => a + n * n * 2, 0);
export function growth(c, p) {
  return p.age >= 30
    ? 0
    : ([0.01, 0.05, 0.11][c.training] +
        (p.personal ? 0.1 : 0) +
        (c.focus === p.pos ? 0.09 : c.focus === "Team" ? 0.03 : 0)) *
        (0.6 + 0.2 * c.coaches[1 + "KVMA".indexOf(p.pos)] + 0.2 * c.coaches[0]);
}
export function advice(c) {
  let xi = lineup(c),
    fit = xi.reduce((a, p) => a + p.fit, 0) / xi.length;
  let avg = (k) => {
    let a = xi.filter((p) => p.pos === k);
    return a.reduce((n, p) => n + score(p), 0) / a.length;
  };
  return {
    training: fit < 85 ? 0 : fit > 96 ? 2 : 1,
    focus: [..."KVMA"].sort((a, b) => avg(a) - avg(b))[0],
  };
}
export function advise(c) {
  Object.assign(c, advice(c));
}
export const junior = (s) => [4, 5].includes(s.role);
export const target = (s) => (junior(s) ? 24 : 45);
export const nextRole = (s) => [1, 7, 6, 3, 0, 2, 8, 8, 8][s.role];
export function promote(s) {
  if ([3, 8].includes(s.role) || s.xp < target(s)) return;
  role(s, nextRole(s));
  log(s, "Promotie tot " + roles[s.role]);
}
export function allowed(s, j) {
  return (
    [3, 8].includes(s.role) ||
    (s.role === 6 && [1, 4, 5, 6].includes(j)) ||
    (s.role === 7 && [5, 7, 8, 9, 10].includes(j)) ||
    (s.role === 4 && j === 9) ||
    (s.role === 5 && j === 2) ||
    owners[j] === s.role
  );
}
export function begin(id, r, pos = "V") {
  let s = game();
  s.id = id;
  s.position = pos;
  role(s, r);
  if (r === 4) club(s).focus = pos;
  prepare(s);
  return s;
}

export function sponsorship(c, home, roll) {
  return (
    [95, 125, roll < 0.65 ? 155 : 20][c.plan] - (home && c.plan === 1 ? 75 : 0)
  );
}

export function venue(s) {
  const m = s.live,
    h = s.clubs[m.ids[0]];
  if (!m.venue) {
    const temp =
      [22, 20, 18, 16, 14, 12, 10, 8, 7, 5, 4, 6, 9, 11, 13, 16, 18, 21][
        s.week
      ] + pick([-4, -2, 0, 2, 4]);
    const rain = Math.random() < 0.3,
      weather = rain
        ? temp < 2
          ? "Sneeuw"
          : "Regen"
        : pick(["Helder", "Bewolkt", "Halfbewolkt"]);
    const attendance = Math.round(crowd(h) * (rain ? 0.93 : 1));
    m.venue = {
      temp,
      weather,
      attendance,
      seats: h.seats,
      host: h.name,
      ...plan(h, attendance, temp, rain),
    };
  }
  return m.venue;
}
export function sales(v, min) {
  const items = v.items.map((a, i) => {
    let fraction =
      0.19 +
      (0.36 * Math.min(min, 45)) / 45 +
      (min >= 45 ? 0.29 : 0) +
      (0.16 * Math.max(0, min - 45)) / 45;
    let count = Math.floor(
      a.count * (min === 90 ? 1 : fraction ** ([0.9, 1, 1.15][i] ?? 1)),
    );
    return { ...a, count, total: Math.round(count * a.price * 100) / 100 };
  });
  return { items, total: Math.round(items.reduce((a, b) => a + b.total, 0)) };
}
export function objective(s) {
  const c = club(s),
    r = s.reports.filter((d) => d.year === s.year && d.club === s.id && d.home);
  return [
    ["competitiepunten", c.pts, 22, 32],
    ["teamsterkte", Math.floor(power(c)), 67, 72],
    ["fansteun (%)", c.fans, 70, 85],
    ["competitiepunten", c.pts, 22, 32],
    ["groeipunten in jouw linie", s.improved || 0, 5, 10],
    [
      "gemiddelde horecaomzet per thuisduel (€)",
      Math.round(r.reduce((a, b) => a + (b.sales || 0), 0) / (r.length || 1)),
      65000,
      85000,
    ],
    ["clubsaldo (× € 1.000)", c.cash, 1800, 3200],
    ["competitiepunten", c.pts, 26, 36],
    ["bestuursvertrouwen (%)", c.trust, 65, 85],
  ][s.agreement?.role ?? s.role];
}
export function agree(s, i) {
  if (s.agreement || s.week !== 0 || s.live) return;
  let [name, , low, high] = objective(s);
  s.agreement = {
    name,
    role: s.role,
    target: i ? high : low,
    bonus: i ? 12 : 6,
  };
  log(s, "Seizoensafspraak · " + name + " ≥ " + s.agreement.target);
}
export function forward(s) {
  let skipped = 0;
  while (
    !s.fired &&
    !s.live &&
    s.role === 5 &&
    pair(s)[1] === s.id &&
    (s.week || s.agreement)
  ) {
    const auto = s.auto[2];
    if (!s.resolved && dilemma(s)[0] === 2)
      decide(s, Number(club(s).cash < 250));
    if (!start(s)) break;
    while (s.live.minute < 90) {
      s.live.half = false;
      tick(s);
    }
    finish(s);
    s.auto[2] = auto;
    skipped++;
    if (!s.week) break;
  }
  return skipped;
}
