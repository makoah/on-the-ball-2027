import test from "node:test";
import assert from "node:assert/strict";
import * as E from "./engine.js";
import { round, submit } from "./multiplayer.js";
test("twee clubs delen ook na een seizoenswissel dezelfde stand", () => {
  let a = E.begin(0, 5),
    b = E.begin(9, 3);
  b.clubs = structuredClone(a.clubs);
  for (let i = 0; i < 38; i++) {
    for (let s of [a, b])
      submit(s, [
        ...(!s.week ? ["agree:0"] : []),
        ...(s.auto[E.dilemma(s)[0]] ? [] : ["decide:0"]),
      ]);
    let [x, y] = round([a, b]);
    if (i % 9 === 0) assert.deepEqual(x, y);
    assert.deepEqual(a.clubs, b.clubs);
    assert.equal(a.clubs[0].form.length, (i + 1) % 18);
    assert.equal(a.reports[0].goals, x.frames[89][x.ids.indexOf(0)]);
  }
  assert.equal(a.history.length, 2);
});
test("horeca telt op en vooruitspoelen stopt thuis", () => {
  const s = E.begin(0, 5);
  E.agree(s, 1);
  E.decide(s, 0);
  E.start(s);
  const v = s.live.venue;
  let revenue = 0;
  for (let n = 0; n < 90; n++) {
    s.live.half = false;
    E.tick(s);
    let value = E.sales(v, n + 1).total;
    assert.ok(value >= revenue);
    revenue = value;
  }
  E.finish(s);
  assert.equal(s.reports[0].sales, revenue);
  assert.equal(E.forward(s), 1);
  assert.equal(E.pair(s)[0], s.id);
});
import { plan } from "./kitchen.js";
import { apply } from "./moves.js";
test("horecaplan is rolgebonden, prijsgevoelig en wordt in het thuisduel gedeeld", () => {
  let host = E.begin(0, 5),
    guest = E.begin(9, 0);
  guest.clubs = structuredClone(host.clubs);
  assert.equal(apply(guest, "crew:10"), false);
  const c = E.club(host),
    before = plan(c, 18500);
  assert.ok(apply(host, "retail:0:5"));
  assert.ok(plan(c, 18500).items[0].demand < before.items[0].demand);
  assert.ok(apply(host, "stock:0:75"));
  assert.ok(apply(host, "offer:5"));
  assert.ok(apply(host, "crew:20"));
  assert.ok(plan(c, 18500).wait > before.wait);
  assert.equal(apply(host, "crew:-1"), false);
  submit(guest, ["agree:0"]);
  submit(host, ["agree:1", "decide:1"]);
  const [one, two] = round([guest, host]);
  assert.deepEqual(one.venue, two.venue);
  assert.equal(two.venue.crew, 20);
  assert.equal(two.venue.items.length, 6);
  assert.ok(two.venue.items[0].count <= 75);
  assert.equal(
    host.reports[0].sales - two.venue.expenses,
    host.reports[0].catering.profit,
  );
});
import { quote, supply } from "./kitchen.js";
test("onderhandelen per product met korting, weigering en kwaliteitsverschil", () => {
  let s = E.begin(0, 5),
    c = E.club(s),
    base = plan(c, 18500);
  assert.ok(quote(0, 4000, 2, 5, 10).rejected);
  const counter = quote(0, 4000, 2, 5, 65);
  assert.ok(counter.counter);
  assert.equal(apply(s, "deal:0:2:5:10"), false);
  assert.equal(apply(s, "deal:0:2:5:65"), true);
  assert.equal(supply(c, 0, 4000).cost, counter.cents / 100);
  assert.equal(supply(c, 0, 2000).cost, counter.ask / 100);
  let after = plan(c, 18500);
  assert.ok(after.items[0].demand > base.items[0].demand);
  assert.ok(after.quality > base.quality);
  assert.equal(after.items[1].cost, base.items[1].cost);
  assert.equal(apply(s, "house:0"), true);
  assert.deepEqual(plan(c, 18500), base);
  assert.equal(apply(E.begin(0, 0), "deal:0:2:5:70"), false);
});
