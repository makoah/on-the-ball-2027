import { edit, sign } from "./kitchen.js";
import * as E from "./engine.js";
const cost = (p) => (p.skill - 55) * 25 + (32 - p.age) * 8,
  focus = ["K", "V", "M", "A", "Team"];
export function apply(s, action) {
  const [k, v, value] = action.split(":"),
    i = +(v ?? 0),
    c = E.club(s),
    p = c.players[i];
  if (k === "deal" || k === "house") {
    if (!E.allowed(s, 2) || !Number.isInteger(i) || i < 0 || i > 6)
      return false;
    if (k === "house") {
      if (c.deals) delete c.deals[i];
      return true;
    }
    const parts = action.split(":");
    if (parts.length !== 5) return false;
    const target = s.auto[2] ? { ...c, kitchen: undefined } : c;
    if (!sign(target, i, +value, +parts[3], +parts[4])) return false;
    c.deals = target.deals;
    c.kitchen = target.kitchen;
    s.auto[2] = false;
    return true;
  }
  if (["crew", "offer", "stock", "retail"].includes(k)) {
    if (!E.allowed(s, 2)) return false;
    if (s.auto[2]) c.kitchen = undefined;
    if (!edit(c, k, i, +(value ?? 0))) return false;
    s.auto[2] = false;
    return true;
  }
  const jobs = {
    strategy: 13,
    plan: 12,
    auto: i,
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
  };
  if (k === "agree" && [0, 1].includes(i)) {
    E.agree(s, i);
    return true;
  }
  if (k === "promote") {
    E.promote(s);
    return true;
  }
  let j = /^coach[0-5]$/.test(k) ? 9 : jobs[k];
  if (
    !Number.isInteger(j) ||
    !Number.isInteger(i) ||
    !E.allowed(s, j) ||
    j < 0 ||
    j >= 14
  )
    return false;
  if (
    s.role === 4 &&
    j === 9 &&
    !(
      (k === "personal" && p?.pos === s.position) ||
      k === "coach" + (1 + "KVMA".indexOf(s.position))
    )
  )
    return false;
  if (["start", "personal", "extend"].includes(k)) {
    if (!p) return false;
  } else if (k === "buy") {
    if (!s.market[i] || c.cash < cost(s.market[i])) return false;
  } else if (k === "price") {
    if (![16, 20, 22, 24, 26, 28, 32, 36].includes(i)) return false;
  } else if (
    i < (k === "menu" ? -1 : 0) ||
    i > ({ focus: 4, auto: 13, decide: 1 }[k] ?? 2)
  )
    return false;
  if (k === "decide") E.decide(s, i);
  if (k === "strategy" || k === "plan") {
    c[k] = i;
    s.auto[k === "plan" ? 12 : 13] = false;
  }
  if (k === "auto") s.auto[i] = !s.auto[i];
  if (k === "promote") E.promote(s);
  if (k === "menu") {
    c.menu = i;
    s.auto[2] = false;
  }

  if (k === "start") {
    p.start = !p.start;
    s.auto[10] = false;
  }
  if (k === "extend" && c.cash >= 65 && p.years < 5) {
    p.years++;
    c.cash -= 65;
  }
  if (k === "personal") p.personal = !p.personal;
  if (k === "buy") {
    let [q] = s.market.splice(i, 1);
    c.cash -= cost(q);
    c.players.push(q);
    E.log(s, q.name + " aangetrokken voor " + money(cost(q)));
  }
  if (["press", "tactic"].includes(k)) c[k] = i;
  if (k === "price") {
    c.price = i;
    s.auto[1] = false;
  }
  if (["training", "focus", "advice"].includes(k)) {
    s.auto[9] = false;
    if (k === "advice") E.advise(c);
    else c[k] = k === "focus" ? focus[i] : i;
  }
  if (k.startsWith("coach")) c.coaches[+k.at(-1)] = i + 1;
  return true;
}
