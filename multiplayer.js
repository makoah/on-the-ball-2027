import * as E from "./engine.js";
import { apply } from "./moves.js";

export function submit(s, moves) {
  if (!Array.isArray(moves) || moves.length > 500) throw Error("moves");
  for (const action of moves)
    if (typeof action !== "string" || action.length > 32 || !apply(s, action))
      throw Error("move");
  if ((!s.week && !s.agreement) || !E.start(s)) throw Error("ready");
}
function simulate(s, rival) {
  let m = s.live,
    frames = [];
  if (rival) {
    m.rivalPress = rival.live.press;
    m.rivalTactic = rival.live.tactic;
  }
  while (m.minute < 90) {
    m.half = false;
    E.tick(s);
    if (rival && m.minute % 10 === 0)
      E.lineup(E.club(rival)).forEach(
        (p) => (p.fit = E.clamp(p.fit - 1 - rival.live.press)),
      );
    frames.push([...m.g, ...m.x, ...m.pos, ...m.shots]);
  }
  return {
    frames,
    feed: m.feed,
    venue: m.venue,
    ids: m.ids,
    week: s.week,
    year: s.year,
  };
}
export function round([a, b]) {
  const results = new Map();
  a.clubs[b.id] = E.club(b);
  b.clubs[a.id] = E.club(a);
  const duel = a.live.ids.includes(b.id);
  if (duel && a.live.ids[0] === b.id) a.live.venue = b.live.venue;
  const first = simulate(a, duel ? b : null);
  let second;
  if (duel) {
    second = first;
    b.live = { ...a.live, xi: b.live.xi };
  } else second = simulate(b);
  for (let s of [a, b]) results.set(s.live.ids[0], s.live);
  // Both managers settle against the same set of results, once per copy.
  b.clubs = structuredClone(a.clubs);
  for (let s of [a, b]) {
    E.finish(s, results);
    s.fired = false;
    s.offers = [];
  }
  a.clubs[b.id] = E.club(b);
  b.clubs = structuredClone(a.clubs);
  return [first, second];
}
