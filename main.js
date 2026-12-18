import { apply } from "./moves.js";
import "@fontsource-variable/inter";
import "./style.css";
import {
  createIcons,
  LayoutDashboard,
  Users,
  ClipboardList,
  Dumbbell,
  Search,
  Trophy,
  Building2,
  Handshake,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  Play,
  ShieldCheck,
  Wallet,
  Heart,
  ChartNoAxesCombined,
  Flag,
  Goal,
  Radio,
  Settings2,
  Check,
  MapPin,
  Clock3,
  ArrowRight,
  TriangleAlert,
  History,
} from "lucide";
import * as E from "./engine";
const icons = {
  LayoutDashboard,
  Users,
  ClipboardList,
  Dumbbell,
  Search,
  Trophy,
  Building2,
  Handshake,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  Play,
  ShieldCheck,
  Wallet,
  Heart,
  ChartNoAxesCombined,
  Flag,
  Goal,
  Radio,
  Settings2,
  Check,
  MapPin,
  Clock3,
  ArrowRight,
  TriangleAlert,
  History,
};
function setup() {
  return (
    '<div class="pad"><label>Startclub</label><p><select id="team">' +
    s.clubs
      .map(
        (a) =>
          '<option value="' +
          a.id +
          '">' +
          a.name +
          " · " +
          E.countries[a.league] +
          "</option>",
      )
      .join("") +
    '</select></p><label>Linie voor positietrainer</label><p><select id="line">' +
    focus
      .slice(0, 4)
      .map((k) => '<option value="' + k + '">' + positions[k] + "</option>")
      .join("") +
    "</select></p>" +
    E.roles
      .slice(0, 7)
      .map((t, i) =>
        btn(
          "reset:" + i,
          t +
            sub(
              [
                "Opstelling, training en interviews",
                "Contracten en scouting",
                "Stadion, commercie en financiën",
                "Alle bevoegdheden",
                "Train één linie en groei door naar trainer",
                "Beheer de kiosken en groei door naar zakelijk directeur",
                "Bewaak het saldo en groei door naar algemeen directeur",
              ][i],
            ),
          "role",
        ),
      )
      .join("") +
    "</div>"
  );
}
function progress() {
  if (s.role === 3) return "";
  if (s.role === 8)
    return card(
      "Algemeen directeur",
      row(
        "Clubdoel · top drie, 75% fansteun en € 1.500.000 kas",
        [E.table(s).indexOf(c) < 3, c.fans >= 75, c.cash >= 1500].filter(
          Boolean,
        ).length + " / 3",
      ),
    );
  return card(
    E.roles[s.role] + " · " + s.xp + " / " + E.target(s),
    '<div class="pad">' +
      bar(100 * Math.min(1, s.xp / E.target(s))) +
      "<p>Iedere speelweek +2 ervaring. " +
      [
        "+3 per overwinning.",
        "+2 bij een teamsterkte van minimaal 68.",
        "+3 bij een positief weekresultaat.",
        "",
        "+3 per speler die vooruitgaat bij " + positions[s.position] + ".",
        "+5 per thuisduel met minimaal € 75.000 horecaomzet en 55% fansteun.",
        "+4 bij een positief weekresultaat en minimaal € 1.500.000 in kas.",
        "+4 in de top drie met speeltijd dit seizoen voor een speler van 21 of jonger.",
      ][s.role] +
      "</p>" +
      (s.xp >= E.target(s)
        ? btn("promote", "Promotie naar " + E.roles[E.nextRole(s)], "primary")
        : "Volgende functie · " + E.roles[E.nextRole(s)]) +
      "</div>",
  );
}
function catering() {
  return card(
    "Horeca · volgende thuiswedstrijd",
    [-1, 0, 1, 2]
      .map((n) =>
        row(
          btn(
            "menu:" + n,
            ["Buurtmenu", "Standaard", "Premium", "Luxe"][n + 1],
            n === c.menu ? "active" : "",
          ),
          money(Math.round((E.crowd(c) * (c.food + n)) / 1000)) +
            sub(-2 * n + " fanpunten") +
            bar((100 * (c.food + n)) / (c.food + 2)),
        ),
      )
      .join(""),
  );
}

const key = "aftrap27.v1",
  app = document.querySelector("#app");
let fresh = !localStorage.getItem(key),
  s = JSON.parse(localStorage.getItem(key)) || E.game(),
  c,
  page = 0,
  league,
  speed = 1,
  paused = false,
  timer,
  selected = 0;
const nav = [
  "Overzicht",
  "Selectie",
  "Tactiek",
  "Training",
  "Scouting",
  "Competitie",
  "Bedrijfsvoering",
  "Delegatie",
  "Carrière",
  "Clubjournaal",
];
const icon = (n) => '<i data-lucide="' + n + '"></i>',
  fmt = (n) => n.toLocaleString("nl-NL"),
  money = (n) => "€ " + fmt(n * 1000),
  btn = (a, t, k = "") => `<button data-a="${a}" class="${k}">${t}</button>`;
const palette = [
  "007e70",
  "c63044",
  "2057ad",
  "d99216",
  "7632aa",
  "bb2033",
  "126544",
  "23aada",
  "4521a6",
  "b53321",
];
function badge(id, w = 28) {
  let a = "#" + palette[id % 10],
    b = id % 3 === 0 ? "#ffe09b" : "#ffffff",
    label = s.clubs[id].name
      .split(" ")
      .map((x) => x[0])
      .join("")
      .slice(0, 3);
  let shape = [
    "M6 9L40 3 74 9V43Q74 70 40 85Q6 70 6 43Z",
    "M40 3A37 37 0 1 1 39.9 3Z",
    "M4 5H76L69 63 40 85 11 63Z",
  ][id % 3];
  return `<svg width="${w}" viewBox="0 0 80 90" class="badge"><path d="${shape}" stroke="${b}" stroke-width="4" fill="${a}"/><path d="${shape}" transform="translate(6 6) scale(.85)" stroke="${b}" stroke-width="1.5" fill="none"/><g fill="${b}"><path d="${["M23 58l17 10 17-10v5L40 74 23 63zM24 50l16 9 16-9v5l-16 9-16-9z", "M23 50h7v10h-7zm13 0h8v15h-8zm14 0h7v10h-7z", "M20 50h40L40 70z"][id % 3]}"/><path d="M40 12l2 5h6l-5 4 2 5-5-3-5 3 2-5-5-4h6Z"/><text x="40" y="46" font-weight="950" text-anchor="middle" font-size="21">${label}</text></g></svg>`;
}
const row = (a, b, k = "") =>
    `<div class="row ${k}"><div>${a}</div><div>${b}</div></div>`,
  sub = (t) => "<small>" + t + "</small>",
  card = (title, body, more = "") =>
    `<section><h2>${title}${more}</h2>${body}</section>`;
const grid = (a, b) =>
  '<div class="grid"><div>' + a + "</div><div>" + b + "</div></div>";
const bar = (n) => `<div class="bar"><b style="width:${n}%"></b></div>`;
const choices = (key, opts, val) =>
  '<div class="options">' +
  opts
    .map((t, i) => btn(key + ":" + i, t, i === val ? "active" : ""))
    .join("") +
  "</div>";
const positions = {
  K: "Keepers",
  V: "Verdediging",
  M: "Middenveld",
  A: "Aanval",
  Team: "Team",
};
const load = ["Herstel", "Normaal", "Intensief"],
  focus = Object.keys(positions),
  names = [
    "R. Vermeer",
    "F. Bakker",
    "N. Smit",
    "J. Rahmani",
    "T. Janssen",
    "M. de Jong",
  ];
function standings(short = false) {
  return (
    '<div class="scroll"><table><thead><tr><th>#</th><th>Club</th><th>GS</th>' +
    (short ? "" : "<th>W</th><th>G</th><th>V</th><th>Goals</th><th>xG</th>") +
    "<th>DS</th><th>PT</th></tr></thead>" +
    E.table(s, short ? c.league : (league ?? c.league))
      .map(
        (a, i) =>
          `<tr class="${a === c ? "mine" : ""}"><td>${i + 1}</td><td><span>${badge(a.id, 21)}${a.name}</span></td><td>${a.form.length}</td>${short ? "" : ["W", "G", "V"].map((k) => "<td>" + a.form.filter((v) => v === k).length + "</td>").join("") + "<td>" + a.gf + "–" + a.ga + "</td><td>" + a.xg.toFixed(1) + "</td>"}<td>${a.gf - a.ga}</td><td><strong>${a.pts}</strong></td></tr>`,
      )
      .join("") +
    "</table></div>"
  );
}
function hero(m) {
  let [a, b] = (m ? m.ids : E.pair(s)).map((id) => s.clubs[id]);
  return `<article><label>${m ? (m.minute === 90 ? "Eindsignaal" : m.half ? "Rust" : paused ? "Gepauzeerd" : replay ? "Terugkijken" : "● LIVE") : "Volgende wedstrijd"} · Speelronde ${(replay?.week ?? s.week) + 1}</label><div class="match">${[a, b].map((x) => `<div>${badge(x.id, 76)}${x.name}</div>`).join(m ? "<strong>" + m.g.join(" – ") + sub(m.minute + "′") + "</strong>" : '<strong class="vs">VS</strong>')}</div><span>${icon("MapPin")} ${a.id === 0 ? "Rijnpark" : a.name + " Arena"}　 ${icon("Clock3")} 20.00 uur</span></article>`;
}
const metrics = () =>
  '<div class="metrics">' +
  [
    ["Wallet", "Clubsaldo", money(c.cash)],
    ["ShieldCheck", "Bestuur", c.trust + "%"],
    ["Heart", "Supporters", c.fans + "%"],
    ["ChartNoAxesCombined", "Teamsterkte", E.power(c).toFixed(1)],
  ]
    .map(
      ([i, t, v]) =>
        "<section><span>" +
        icon(i) +
        t +
        "</span><strong>" +
        v +
        "</strong></section>",
    )
    .join("") +
  "</div>";
function issue() {
  let [j, title, desc, ...options] = E.dilemma(s),
    labels = {
      cash: "k euro",
      fans: " fans",
      rep: " reputatie",
      trust: " bestuur",
      food: " €/bezoeker",
      seats: " plaatsen",
      promise: " belofte",
    };
  return card(
    icon("Flag") + " Besluit van de week",
    `<div class="pad"><label>${E.jobs[j]} · ${s.resolved ? "Afgehandeld" : s.auto[j] ? "Gedelegeerd" : "Jij beslist"}</label><h3>${title}</h3><p>${desc}</p>${
      s.resolved
        ? "<span>✓ " + s.decision + "</span>"
        : [0, 1]
            .map((i) =>
              btn(
                "decide:" + i,
                options[i * 2] +
                  sub(
                    Object.entries(options[i * 2 + 1])
                      .map(([k, v]) => (v > 0 ? "+" : "") + v + labels[k])
                      .concat(
                        ({
                          7: ["−10 fitheid", ""],
                          8: ["60–82 sterkte", "76 sterkte"],
                          11: ["+1 reserves", "+6 fitheid"],
                          12: ["+1 t/m 21 jaar", ""],
                          9: [
                            c.players.filter((p) => p.years === 1).length +
                              " spelers",
                            "",
                          ],
                          2: ["tot seizoenseinde", "tot seizoenseinde"],
                        }[s.event] || [])[i],
                      )
                      .filter(Boolean)
                      .join(" · "),
                  ),
                "choice",
              ),
            )
            .join("")
    }</div>`,
  );
}
function home() {
  let op = s.clubs[E.pair(s).find((id) => id !== c.id)];
  return grid(
    meeting() +
      fastButton() +
      hero() +
      metrics() +
      progress() +
      (s.role === 5 ? catering() + historyChart() : "") +
      issue() +
      card(
        "Laatste berichten",
        journal(3),
        btn("page:9", "Alles " + icon("ChevronRight")),
      ),
    card(
      "Stand · " + E.countries[c.league],
      standings(true),
      btn("page:5", icon("ChevronRight")),
    ) +
      card(
        "Wedstrijdanalyse",
        row("Tegenstander", op.name) +
          row(
            "Sterkte basiself",
            E.power(c).toFixed(1) + " vs " + E.power(op).toFixed(1),
          ) +
          row(
            "Interlandplicht",
            c.players
              .filter((p) => p.away)
              .map((p) => p.name)
              .join(", ") || "Geen",
          ) +
          row("Spelplan", btn("page:2", "Tactiek " + icon("ChevronRight"))),
      ),
  );
}
const cost = (p) => (p.skill - 55) * 25 + (32 - p.age) * 8;
function squad(market = false) {
  let xi = E.lineup(c);
  return card(
    market ? "Scoutrapport · deze week" : "Eerste elftal · 4-3-3",
    '<p class="pad">' +
      (market
        ? "Transfersom en wekelijkse loonkosten beïnvloeden je saldo."
        : "Markeer je voorkeur per linie. De trainer vult aan op actuele sterkte. Verlengen kost € 65.000 per jaar. Bij afloop komt er een vervanger uit de opleiding.") +
      '</p><div class="scroll"><table><tr>' +
      [
        "Pos",
        "Speler",
        "Land",
        "Lft",
        "Sterkte",
        "Fit",
        ...(market
          ? ["Loon", "Koop"]
          : ["Duels", "Goals", "Contract", "Voorkeur"]),
      ]
        .map((t) => "<th>" + t + "</th>")
        .join("") +
      "</tr>" +
      (market ? s.market : c.players)
        .map(
          (p, i) =>
            '<tr class="' +
            (xi.includes(p) ? "mine" : "") +
            '">' +
            [
              p.pos,
              p.name,
              p.nat,
              p.age,
              p.skill,
              p.fit + "%",
              ...(market
                ? [
                    money(Math.round(p.skill ** 2 / 480)),
                    c.cash >= cost(p)
                      ? btn("buy:" + i, money(cost(p)))
                      : money(cost(p)) + " · te duur",
                  ]
                : [
                    p.apps,
                    p.goals,
                    btn("extend:" + i, p.years + " jr +"),
                    p.away
                      ? "Interland"
                      : btn(
                          "start:" + i,
                          p.start
                            ? "★ Vast"
                            : xi.includes(p)
                              ? "Basis"
                              : "Bank",
                        ),
                  ]),
            ]
              .map((t) => "<td>" + t + "</td>")
              .join("") +
            "</tr>",
        )
        .join("") +
      "</table></div>",
    money(c.cash),
  );
}
function tactics(m = c) {
  return card(
    "Wedstrijdplan",
    '<div class="pad">In balbezit' +
      choices("tactic", ["Geduldig", "In balans", "Direct"], m.tactic) +
      "<p>Direct spel geeft beide ploegen meer kansen en kost balbezit.</p>Zonder bal" +
      choices("press", ["Inzakken", "Middenblok", "Hoge druk"], m.press) +
      "<p>Hoge druk wint vaker de bal, maar geeft ruimte achter de defensie. Fitheidsverlies per 10 minuten −" +
      (1 + m.press) +
      ".</p></div>",
  );
}
function pitch() {
  return (
    '<div class="pitch">' +
    [..."AMVK"]
      .map(
        (k) =>
          "<div>" +
          E.lineup(c)
            .filter((p) => p.pos === k)
            .map(
              (p) =>
                "<div><b>" +
                Math.round(E.score(p)) +
                "</b>" +
                p.name.split(" ").at(-1) +
                "</div>",
            )
            .join("") +
          "</div>",
      )
      .join("") +
    "</div>"
  );
}
function training() {
  let a = E.advice(c);
  return (
    '<div class="training-photo"></div>' +
    grid(
      card(
        "Weektraining",
        '<div class="pad"><label>Assistent · ' +
          names[0] +
          "</label><p>Mijn advies is " +
          load[a.training].toLowerCase() +
          " trainen. " +
          positions[a.focus] +
          " scoort het laagst in de basis. Geef die groep extra aandacht.</p>" +
          btn("advice", "Advies overnemen", "primary") +
          btn("auto:9", s.auto[9] ? "Assistent beslist ✓" : "Zelf bepalen") +
          "<h3>Teambelasting</h3>" +
          choices("training", load, c.training) +
          sub(
            "Herstel na het duel +" +
              [24, 16, 10][c.training] +
              " fitheid. Zwaarder trainen verhoogt de groeikans.",
          ) +
          "<h3>Trainingsgroep</h3>" +
          choices("focus", Object.values(positions), focus.indexOf(c.focus)) +
          "</div>",
      ) +
        card(
          "Individuele training",
          '<p class="pad">Extra werk kost 5 fitheid. Het percentage toont de kans op +1 sterkte deze week. Vanaf 30 jaar ligt de nadruk op behoud.</p>' +
            c.players
              .map((p, i) =>
                row(
                  p.name +
                    sub(p.pos + " · " + p.age + " jaar · " + p.fit + "% fit"),
                  Math.round(E.growth(c, p) * 100) +
                    "%　" +
                    btn(
                      "personal:" + i,
                      p.personal ? "Extra ✓" : "Standaard",
                      p.personal ? "active" : "",
                    ),
                ),
              )
              .join(""),
        ),
      card(
        "Trainersstaf",
        names
          .map((n, i) =>
            row(
              [
                "Assistent",
                "Keepers",
                "Verdediging",
                "Middenveld",
                "Aanval",
                "Jeugd",
              ][i] + sub(n + " · " + money(2 * c.coaches[i] ** 2) + " / week"),
              choices("coach" + i, ["★", "★★", "★★★"], c.coaches[i] - 1),
            ),
          )
          .join("") +
          '<p class="pad">Kies het niveau van de begeleiding. De assistent helpt alle linies, de positietrainer alleen zijn eigen groep.</p>',
        money(E.staff(c)) + " / wk",
      ) +
        card(
          "Jeugdopleiding",
          '<div class="pad">' +
            bar((c.youth / 18) * 100) +
            "<p>Volgende doorstromer over " +
            Math.ceil((18 - c.youth) / c.coaches[5]) +
            " speelweken. Een betere jeugdtrainer versnelt de doorstroom en verhoogt de startsterkte.</p></div>",
        ),
    )
  );
}
function strategy() {
  return (
    card(
      "Financiering · sponsor per speelweek",
      ["Vast", "Voorschot", "Variabel"]
        .map((t, i) =>
          row(
            btn("plan:" + i, t, c.plan === i ? "active" : ""),
            [
              "€ 95.000 gegarandeerd",
              "€ 125.000 uit · € 50.000 thuis",
              "65% kans op € 155.000, anders € 20.000",
            ][i],
          ),
        )
        .join(""),
    ) +
    card(
      "Clubstrategie",
      ["Consolideren", "Academie", "Buurtprojecten"]
        .map((t, i) =>
          row(
            btn("strategy:" + i, t, c.strategy === i ? "active" : ""),
            [
              "Geen extra uitgaven",
              "€ 40.000 · +1 jeugd per week",
              "€ 30.000 · +2 fans en +1 reputatie",
            ][i],
          ),
        )
        .join(""),
    )
  );
}
function business() {
  let fixed = 105 + E.wages(c) + E.staff(c) + [0, 40, 30][c.strategy],
    income = (home) => (c.plan === 2 ? 108 : E.sponsorship(c, home, 0));
  return (
    metrics() +
    strategy() +
    catering() +
    grid(
      card(
        "Kaartverkoop",
        [16, 20, 22, 24, 26, 28, 32, 36]
          .map((p) =>
            row(
              btn("price:" + p, "€ " + p, c.price === p ? "active" : "") +
                "　" +
                fmt(E.crowd(c, p)) +
                " bezoekers",
              money(Math.round((E.crowd(c, p) * (p + c.food + c.menu)) / 1000)),
            ),
          )
          .join("") +
          '<p class="pad">Raming per thuisduel inclusief € ' +
          (c.food + c.menu) +
          " horeca per bezoeker. Capaciteit " +
          fmt(c.seats) +
          ".</p>",
      ),
      card(
        "Weekbegroting",
        row(
          "Verwachte sponsoropbrengst thuis / uit",
          money(income(true)) + " / " + money(income(false)),
        ) +
          row("Strategie", money(-[0, 40, 30][c.strategy])) +
          row("Lonen", money(-E.wages(c))) +
          row("Trainers", money(-E.staff(c))) +
          row("Exploitatie", money(-105)) +
          row("Resultaat bij uitduel", money(income(false) - fixed)) +
          row(
            "Resultaat bij thuisduel",
            money(
              Math.round((E.crowd(c) * (c.price + c.food + c.menu)) / 1000) -
                fixed +
                income(true),
            ),
          ) +
          '<p class="pad">Bij een negatief saldo verlies je wekelijks 10 punten bestuursvertrouwen. Onder 20% vertrouwen of −€ 900.000 volgt ontslag.</p>',
      ),
    )
  );
}
function delegation() {
  return card(
    "Jouw functie",
    '<div class="pad">' +
      E.roles[s.role] +
      "<p>Je kunt taken binnen je functie delegeren. Andere afdelingen werken zelfstandig. Gedelegeerde besluiten worden bij de aftrap uitgevoerd, tenzij je zelf al hebt gekozen.</p></div>" +
      E.jobs
        .map((t, i) =>
          row(
            t + sub(i === 9 ? "Assistent · " + names[0] : E.roles[E.owners[i]]),
            btn(
              "auto:" + i,
              s.auto[i] ? "Gedelegeerd" : "Ik beslis",
              s.auto[i] ? "" : "active",
            ),
          ),
        )
        .join(""),
  );
}
function reports() {
  let data = s.reports.filter((d) => d.club === s.id),
    recent = data.slice(0, 5);
  if (!data.length)
    return card(
      "Wedstrijdrapporten",
      '<p class="pad">Na het eerste duel zie je hier kansen, balbezit, weeksaldo en resultaat.</p>',
    );
  let avg = (k) => recent.reduce((a, d) => a + d[k], 0) / recent.length;
  return card(
    "Analyse · laatste " + recent.length + " duels",
    row(
      "Gemiddelde xG voor / tegen",
      avg("x").toFixed(2) + " / " + avg("xa").toFixed(2),
    ) +
      row(
        "Goals boven verwachting per duel",
        (avg("goals") - avg("x")).toFixed(2),
      ) +
      '<p class="pad">xG is de som van de geschatte scoringskansen. ' +
      (avg("x") < avg("xa")
        ? "Je tegenstanders creëren betere kansen in totaal. Kijk naar het middenveld en de ruimte achter je verdediging."
        : "Je creëert minstens evenveel verwacht doelgevaar als je tegenstanders.") +
      '</p><div class="scroll"><table><tr>' +
      [
        "Jaar",
        "Ronde",
        "Tegenstander",
        "Score",
        "Bal",
        "Schoten",
        "xG",
        "xG tegen",
        "Publiek thuis",
        "Horeca",
        "Weer",
        "Weeksaldo",
      ]
        .map((k) => "<th>" + k + "</th>")
        .join("") +
      "</tr>" +
      data
        .map(
          (d) =>
            "<tr>" +
            [
              d.year,
              d.week,
              s.clubs[d.opp].name + (d.home ? " (T)" : " (U)"),
              d.goals + "–" + d.against,
              Math.round((d.pos / 90) * 100) + "%",
              d.shots,
              d.x.toFixed(2),
              d.xa.toFixed(2),
              d.home ? fmt(d.attendance) : "—",
              d.sales ? "€ " + fmt(d.sales) : "—",
              d.weather ? d.weather + " " + d.temp + " °C" : "—",
              money(d.net),
            ]
              .map((t) => "<td>" + t + "</td>")
              .join("") +
            "</tr>",
        )
        .join("") +
      "</table></div>",
  );
}

const journal = (n) =>
  s.log
    .slice(0, n)
    .map((t) => row(t, ""))
    .join("") ||
  '<p class="pad">Welkom bij ' +
    c.name +
    ". Je eerste speelweek begint vandaag.</p>";
function career() {
  return (
    progress() +
    card(
      s.fired ? "Ontslagen · kies je volgende club" : "Aanbiedingen",
      s.offers
        .map((id) => {
          let a = s.clubs[id];
          return row(
            "<span>" +
              badge(id) +
              a.name +
              "</span>" +
              sub(
                E.countries[a.league] +
                  " · " +
                  money(a.cash) +
                  " · sterkte " +
                  E.power(a).toFixed(1),
              ),
            btn("join:" + id, "Tekenen", "primary"),
          );
        })
        .join("") ||
        '<p class="pad">Na negen duels trekt een plek in de top vijf belangstelling. Na het seizoen komen er nieuwe vacatures.</p>',
    ) +
    card(
      "Erelijst",
      s.history
        .map((h) =>
          row(
            h.year + " · " + h.name + " · #" + h.rank,
            h.pts + " pt · " + money(h.cash),
          ),
        )
        .join("") || '<p class="pad">Je eerste seizoen is bezig.</p>',
    ) +
    card("Nieuwe carrière", setup())
  );
}
function salesChart(v, minute) {
  const values = Array.from(
    { length: minute + 1 },
    (_, i) => E.sales(v, i).total,
  );
  let max = Math.ceil(Math.max(80000, ...values) / 20000) * 20000;
  let points = values
    .map((n, i) => i * 4 + "," + (110 - (n / max) * 100))
    .join(" ");
  return (
    '<div class="trend"><label>Omzetverloop · € ' +
    fmt(max) +
    ' schaal</label><svg class="badge" viewBox="0 0 360 116" role="img" aria-label="Cumulatieve horecaomzet"><path d="M0 10H360M0 60H360M0 110H360M180 0V110" stroke="#394a61" stroke-dasharray="4 4"/><polygon points="0,110 ' +
    points +
    " " +
    minute * 4 +
    ',110" fill="#54e9bf22"/><polyline points="' +
    points +
    '" stroke="#54e9bf" stroke-width="3" fill="none"/><circle cx="' +
    minute * 4 +
    '" cy="' +
    (110 - (values.at(-1) / max) * 100) +
    '" r="4" fill="#54e9bf"/></svg><div class="axis">Aftrap<span>Rust</span>90′</div></div>'
  );
}
function historyChart() {
  let d = s.reports
    .filter((d) => d.club === c.id && d.home && d.sales)
    .slice(0, 6)
    .reverse();
  if (!d.length) return "";
  let max = Math.max(...d.map((x) => x.sales), 85000);
  return card(
    "Omzet thuisduels",
    '<div class="pad">' +
      d
        .map(
          (x) =>
            '<div class="axis">' +
            s.clubs[x.opp].name +
            "<b>€ " +
            fmt(x.sales) +
            "</b></div>" +
            bar((100 * x.sales) / max) +
            sub(
              fmt(x.attendance) +
                " bezoekers · " +
                x.temp +
                " °C · " +
                x.weather,
            ),
        )
        .join("") +
      "</div>",
  );
}
function fastButton() {
  if (
    s.role !== 5 ||
    E.pair(s)[0] === s.id ||
    online?.ready ||
    online?.invite ||
    (!s.week && !s.agreement)
  )
    return "";
  return (
    '<section class="pad">' +
    btn(
      "forward",
      online
        ? "Uitduel overslaan en klaar melden"
        : "Naar volgende thuiswedstrijd →",
      "primary",
    ) +
    sub(
      online
        ? "Je wacht per ronde op je vriend."
        : "Je assistent regelt openstaande keuzes bij uitduels. Stopt ook bij de seizoenswissel.",
    ) +
    "</section>"
  );
}

function stadium(m) {
  let v = E.venue(s),
    a = E.sales(v, m.minute),
    pct = (100 * v.attendance) / v.seats;
  return (
    card(
      "Stadion · " + v.host,
      row(
        {
          Helder: "☀️",
          Regen: "🌧️",
          Sneeuw: "❄️",
          Halfbewolkt: "⛅",
          Bewolkt: "☁️",
        }[v.weather] +
          " " +
          v.weather +
          " · " +
          v.temp +
          " °C",
        fmt(v.attendance) + " bezoekers",
      ) +
        '<div class="pad">' +
        bar(pct) +
        sub(pct.toFixed(1) + "% bezet · " + fmt(v.seats) + " plaatsen") +
        "</div>",
    ) +
    card(
      "Kassastand · " + m.minute + "′",
      row(
        "Horecaomzet" +
          sub(
            m.ids[0] === s.id
              ? "Eigen stadion"
              : "Uitduel · omzet voor de thuisclub",
          ),
        '<strong class="turnover">€ ' + fmt(a.total) + "</strong>",
      ) +
        salesChart(v, m.minute) +
        a.items
          .map((item) =>
            row(
              item.name +
                sub(fmt(item.count) + " × € " + item.price) +
                bar((100 * item.total) / a.total),
              "€ " + fmt(item.total),
            ),
          )
          .join("") +
        row(
          "Per bezoeker",
          "€ " + (a.total / v.attendance).toFixed(2).replace(".", ","),
        ) +
        row("Kaartverkoop", "€ " + fmt(v.attendance * s.clubs[m.ids[0]].price)),
    )
  );
}
function meeting() {
  if (s.agreement) {
    let [name, n] = E.objective(s);
    return card(
      "Seizoensafspraak",
      row(name, fmt(n) + " / " + fmt(s.agreement.target)) +
        bar(E.clamp((100 * n) / s.agreement.target)),
    );
  }
  if (s.week !== 0) return "";
  let [name, n, low, high] = E.objective(s);
  return card(
    "Seizoensgesprek · " + c.name,
    '<div class="pad"><label>Noor de Graaf · voorzitter</label><h3>' +
      (s.history.length ? "Welkom terug" : "Aangenaam, ik ben Noor") +
      "</h3><p>" +
      (s.review ? s.review + ". " : "") +
      "Als " +
      E.roles[s.role].toLowerCase() +
      " werk je dit seizoen met mij samen. We starten met " +
      money(c.cash) +
      " in kas en " +
      c.fans +
      "% fansteun. " +
      (s.role === 5
        ? "Bij normaal weer en volle tribunes verwacht ik ongeveer € " +
          fmt(c.seats * (c.food + c.menu)) +
          " per thuisduel. "
        : "") +
      "Wat durf je toe te zeggen?</p><h3>" +
      name +
      "</h3>" +
      [low, high]
        .map((x, i) =>
          btn(
            "agree:" + i,
            (i ? "Ik mik op " : "Ik kies voor ") +
              fmt(x) +
              sub("Bestuursvertrouwen ±" + (i ? 12 : 6) + " bij de evaluatie"),
            "choice",
          ),
        )
        .join("") +
      "</div>",
  );
}
const onlineKey = "aftrap.duo",
  stored = () => JSON.parse(localStorage.getItem(onlineKey) || "null");
let online = null,
  moves = [],
  watch,
  busy = false,
  lobby = false,
  invite = location.hash.match(
    /^#join=([a-f0-9]{48})\.([a-f0-9]{48})\.(\d{1,2})$/,
  ),
  replay = null;
function saveMoves() {
  localStorage.setItem(
    onlineKey,
    JSON.stringify({
      room: online.room,
      token: online.token,
      turn: online.turn,
      moves,
    }),
  );
}
function duoButton() {
  return location.protocol === "file:"
    ? ""
    : btn("duo", stored() ? "Hervat samen spelen" : "Samen spelen", "active");
}
function banner() {
  return card(
    "Samen spelen",
    row(
      online.other == null
        ? "Wacht op je vriend"
        : c.name + " & " + s.clubs[online.other].name,
      btn("solo", "Naar solo"),
    ) +
      (online.invite
        ? '<div class="pad">' +
          btn("copy", "Uitnodigingslink kopiëren", "primary") +
          sub(
            "Deel de link met één vriend. Gebruik allebei dezelfde browser als bij de start van je eigen carrière.",
          ) +
          "</div>"
        : "") +
      (online.ready
        ? '<p class="pad">Jouw keuzes zijn binnen. Wachten tot je vriend klaar is…</p>'
        : ""),
  );
}
function advance() {
  if (!replay) return E.tick(s);
  let m = s.live,
    f = replay.frames[m.minute++];
  m.g = f.slice(0, 2);
  m.x = f.slice(2, 4);
  m.pos = f.slice(4, 6);
  m.shots = f.slice(6);
  m.feed = replay.feed.filter((a) => a.min <= m.minute);
  m.half = m.minute === 45;
}
function lobbyScreen() {
  lobby = true;
  clearTimeout(timer);
  app.innerHTML =
    '<div class="welcome">' +
    card(
      "Samen spelen · " +
        (invite ? "kies een andere club" : "nieuwe competitie"),
      '<p class="pad">Kies je club en functie. Zodra jullie beiden klaar zijn, speelt de server de ronde. Je kunt je eigen wedstrijd daarna terugkijken. Jullie houden je eigen club, ook bij slechte resultaten. Je solocarrière blijft apart bewaard.</p>' +
        btn("solo", "Terug naar solo") +
        setup(),
    ) +
    "</div>";
  if (invite)
    for (let opt of [...document.querySelector("#team").options])
      if (
        +opt.value === +invite[3] ||
        Math.floor(+opt.value / 10) !== Math.floor(+invite[3] / 10)
      )
        opt.remove();
}
async function request(op, extra = {}) {
  if (busy) return;
  busy = true;
  clearTimeout(watch);
  if (op !== "poll") app.setAttribute("aria-busy", "true");
  try {
    const info = online || stored() || {};
    const send = () =>
      fetch("/api/league", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          op,
          room: info.room,
          token: info.token,
          turn: info.turn,
          ...extra,
        }),
      });
    let response = await send();
    if (response.status === 409 && op === "ready") response = await send();
    if (!response.ok)
      throw Error(
        response.status === 403
          ? "De uitnodiging is al gebruikt of je toegang ontbreekt."
          : "Verbinding met de competitie mislukt. Probeer opnieuw.",
      );
    let data = await response.json();
    if (
      op === "poll" &&
      data.turn === online.turn &&
      data.other === online.other &&
      data.ready === online.ready
    )
      return;
    if (data.game) {
      s = data.game;
      moves =
        data.turn === info.turn && op === "resume" && !data.ready
          ? info.moves || []
          : [];
      for (let a of moves) apply(s, a);
      if (data.ready) s.live = null;
      if (data.turn === Number(localStorage.getItem("skip." + data.room)))
        localStorage.setItem("seen." + data.room, data.turn);
      if (
        data.replay &&
        data.turn > Number(localStorage.getItem("seen." + data.room) || 0)
      ) {
        replay = data.replay;
        s.live = {
          ...replay,
          minute: 0,
          feed: [],
          g: [0, 0],
          x: [0, 0],
          shots: [0, 0],
          pos: [0, 0],
          subs: [],
          xi: [],
        };
        paused = false;
        speed = 1;
      }
    }
    online = {
      room: data.room,
      token: data.token,
      other: data.other,
      turn: data.turn,
      ready: data.ready,
      invite: data.invite,
    };
    saveMoves();
    lobby = false;
    fresh = false;
    page = 0;
    history.replaceState(null, "", "#duo");
    render();
  } catch (e) {
    if (op !== "poll") {
      alert(e.message);
      if (op === "resume") {
        location.hash = "";
        location.reload();
      }
    }
  } finally {
    app.removeAttribute("aria-busy");
    busy = false;
    if (online && (online.ready || online.invite))
      watch = setTimeout(() => request("poll"), document.hidden ? 30000 : 4500);
  }
}

function live() {
  let m = s.live;
  let stats = [
    [
      "Balbezit",
      m.pos.map((v) => Math.round((100 * v) / (m.minute || 1)) + "%"),
    ],
    ["Schoten", m.shots],
    ["xG", m.x.map((v) => v.toFixed(2))],
  ];
  return grid(
    hero(m) +
      (s.role === 5 && m.ids[1] === s.id && !online
        ? '<div class="skip">' +
          btn("skipLive", "Naar volgende thuiswedstrijd →", "active") +
          sub("De assistent regelt de resterende uitduels.") +
          "</div>"
        : "") +
      card(
        "Livecommentaar",
        '<div class="feed">' +
          m.feed
            .map((f) =>
              row(
                f.min + "′　" + s.clubs[m.ids[f.i]].name + sub(f.text),
                f.hit ? "⚽" : "",
                f.hit ? "mine" : "",
              ),
            )
            .join("") +
          "</div>",
        m.minute === 90
          ? btn("finish", "Naar kantoor", "primary")
          : btn(
              "pause",
              m.half ? "Tweede helft" : paused ? "Hervat" : "Pauze",
            ) +
              btn("speed", speed + "×") +
              btn("sim", "Simuleer"),
      ),
    card(
      "Wedstrijddata",
      stats.map(([t, [a, b]]) => row(a + "　" + t, b)).join(""),
    ) +
      (s.role === 5
        ? stadium(m)
        : replay
          ? ""
          : tactics(m) +
            card(
              "Wissels · " + m.subs.length + "/5",
              m.xi
                .map((i) => {
                  let p = c.players[i],
                    j = c.players.findIndex(
                      (q, k) =>
                        q.pos === p.pos &&
                        !q.away &&
                        !m.xi.includes(k) &&
                        !m.subs.includes(k),
                    );
                  return row(
                    p.name + sub(p.pos + " · " + p.fit + "% fit"),
                    j < 0 || m.subs.length >= 5 || m.minute === 90
                      ? ""
                      : btn("sub:" + i + ":" + j, "↔ " + c.players[j].name),
                  );
                })
                .join(""),
            )),
  );
}
function render() {
  clearTimeout(timer);
  c = E.club(s);
  if (s.fired) page = 8;
  let m = s.live,
    dt = new Date(s.year, 7, 7 + s.week * 14 + (s.week >= 10 ? 28 : 0));
  if (fresh) {
    app.innerHTML =
      '<div class="welcome"><article><label>Aftrap 2027</label><h1>Begin je carrière</h1></article>' +
      duoButton() +
      card("Kies je functie", setup()) +
      "</div>";
    return;
  }
  if (!online) localStorage.setItem(key, JSON.stringify(s));
  let pages = [
    home,
    squad,
    () => grid(pitch(), tactics()),
    training,
    () => squad(true),
    () =>
      card(
        "Ranglijst",
        choices("league", E.countries, league ?? c.league) + standings(),
      ) +
      card(
        "Speelschema",
        Array.from({ length: 18 }, (_, w) => {
          let [a, b] = E.fixtures(w, c.league, !!s.balanced).find((x) =>
            x.includes(c.id),
          );
          return row(
            w + 1 + ".　" + s.clubs[a].name + " – " + s.clubs[b].name,
            w === s.week ? "Volgende" : c.form[s.week - 1 - w] || "",
            w === s.week ? "mine" : "",
          );
        }).join(""),
      ),
    business,
    delegation,
    career,
    () => reports() + card("Clubjournaal", journal(100)),
  ];
  app.innerHTML = `<aside><div class="brand">${icon("Goal")} AFTRAP <em>2027</em></div><div class="club">${badge(c.id, 40)}<div>${c.name}${sub(E.roles[s.role])}</div></div><nav>${nav.map((t, i) => ([0, 1, 6].includes(i) ? "<label>" + { 0: "Kantoor", 1: "Voetbal", 6: "Organisatie" }[i] + "</label>" : "") + btn("page:" + i, icon(Object.keys(icons)[i]) + t, !m && page === i ? "active" : "")).join("")}</nav><footer>${icon("Check")} ${online ? "Gedeelde competitie" : "Lokaal opgeslagen"}</footer></aside><main><header><div><label>${E.countries[c.league]}　/　Seizoen ${s.year}–${String(s.year + 1).slice(-2)}</label><h1>${m ? "Wedstrijdcentrum" : nav[page]}</h1></div><span>${icon("CalendarDays")} ${dt.toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" })}${m || s.fired || online?.ready || online?.invite ? "" : btn("play", (online ? "Klaar voor de ronde " : "Wedstrijd spelen ") + icon("Play"), "primary")}</span></header>${m ? live() : (online ? banner() : page === 0 ? duoButton() : "") + pages[page]()}</main>`;
  if (online && !m)
    for (let b of app.querySelectorAll("button")) {
      const k = b.dataset.a.split(":")[0];
      if (
        ["reset", "join"].includes(k) ||
        (online.ready && !["page", "solo", "league"].includes(k))
      )
        b.disabled = true;
    }
  createIcons({ icons });
  for (let b of app.querySelectorAll("button")) {
    let [k, v] = b.dataset.a.split(":"),
      j = {
        plan: 12,
        strategy: 13,
        auto: +v,
        decide: E.dilemma(s)[0],
        price: 1,
        menu: 2,
        extend: 5,
        buy: 8,
        personal: 9,
        training: 9,
        focus: 9,
        advice: 9,
        press: 10,
        tactic: 10,
        start: 10,
        sub: 10,
      }[k];
    if (k.startsWith("coach")) j = 9;
    if (
      (j !== undefined && !E.allowed(s, j)) ||
      (s.role === 4 &&
        j === 9 &&
        !(
          (k === "personal" && c.players[+v].pos === s.position) ||
          k === "coach" + (1 + "KVMA".indexOf(s.position))
        )) ||
      (s.fired && !["join", "reset"].includes(k))
    ) {
      b.disabled = true;
      b.title = "Buiten je functie";
    }
  }
  if (m && s.role === 5)
    document.querySelector(".grid").classList.add("hospitality");
  if (m && !paused && !m.half && m.minute < 90)
    timer = setTimeout(() => {
      advance();
      render();
    }, 820 / speed);
}
app.onclick = (e) => {
  let action = e.target.closest("button")?.dataset.a;
  if (!action) return;
  let [k, v, w] = action.split(":"),
    i = +v,
    p = c?.players[i],
    m = s.live;
  if (
    !lobby &&
    m &&
    ![
      "skipLive",
      "pause",
      "speed",
      "sim",
      "sub",
      "press",
      "tactic",
      "finish",
    ].includes(k)
  )
    return;
  if (busy && k !== "page") return;
  if (k === "solo") {
    location.hash = "";
    location.reload();
    return;
  }
  if (k === "duo") return stored() ? request("resume") : lobbyScreen();
  if (k === "copy") {
    let link =
      location.origin +
      "/#join=" +
      online.room +
      "." +
      online.invite +
      "." +
      s.id;
    navigator.clipboard
      .writeText(link)
      .then(() => (e.target.closest("button").textContent = "Link gekopieerd"))
      .catch(() => prompt("Kopieer deze link", link));
    return;
  }
  if (
    lobby &&
    k === "reset" &&
    stored() &&
    invite &&
    stored().room !== invite[1] &&
    !confirm(
      "Hiermee vervang je je toegang tot de huidige gedeelde competitie. Doorgaan?",
    )
  )
    return;
  if (lobby && k === "reset")
    return request(invite ? "join" : "create", {
      id: +document.querySelector("#team").value,
      role: i,
      pos: document.querySelector("#line").value,
      ...(invite ? { room: invite[1], invite: invite[2] } : {}),
    });
  if (k === "page") {
    page = i;
    league = null;
    window.scrollTo(0, 0);
  }

  if (k === "forward") {
    if (online) {
      if (!s.resolved && !s.auto[E.dilemma(s)[0]]) {
        page = 0;
        render();
        document.querySelector(".choice")?.scrollIntoView();
        return;
      }
      localStorage.setItem("skip." + online.room, online.turn + 1);
      return request("ready", { moves });
    }
    E.forward(s);
    page = 0;
    window.scrollTo(0, 0);
  }
  if (k === "play") {
    if (!s.week && !s.agreement) {
      page = 0;
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (online && (s.resolved || s.auto[E.dilemma(s)[0]]))
      return request("ready", { moves });
    if (!E.start(s)) {
      page = 0;
      render();
      document.querySelector(".choice")?.scrollIntoView({ block: "center" });
      return;
    }
    paused = false;
    window.scrollTo(0, 0);
  }
  if (k === "skipLive" && !online && s.role === 5) {
    while (m.minute < 90) {
      m.half = false;
      E.tick(s);
    }
    E.finish(s);
    if (s.week) E.forward(s);
    page = 0;
    window.scrollTo(0, 0);
  }
  if (k === "finish") {
    if (replay) {
      localStorage.setItem("seen." + online.room, online.turn);
      replay = null;
      s.live = null;
    } else E.finish(s);
    page = s.offers.length ? 8 : 0;
    window.scrollTo(0, 0);
  }
  if (k === "sim") {
    while (m.minute < 90) {
      m.half = false;
      advance();
    }
  }
  if (k === "pause") {
    if (m.half) {
      m.half = false;
      paused = false;
    } else paused = !paused;
  }
  if (k === "speed") speed = speed === 1 ? 4 : speed === 4 ? 12 : 1;
  if (k === "sub") {
    m.subs.push(i);
    m.xi[m.xi.indexOf(i)] = +w;
  }
  if (k === "league") league = i;
  if (!m && apply(s, action) && online) {
    moves.push(action);
    saveMoves();
  }
  if (m && ["press", "tactic"].includes(k)) m[k] = i;
  if (k === "join") {
    E.join(s, i);
    page = 0;
  }
  if (k === "reset" && (fresh || confirm("Je huidige carrière vervangen?"))) {
    let id = +document.querySelector("#team").value;
    s = E.begin(id, i, document.querySelector("#line").value);
    fresh = false;
    page = 0;
    window.scrollTo(0, 0);
  }
  render();
};
if (invite && stored()?.room !== invite[1]) lobbyScreen();
else if ((invite || location.hash === "#duo") && stored()) request("resume");
else render();
