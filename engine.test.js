import test from "node:test";
import assert from "node:assert/strict";
import * as E from "./engine.js";
function play(s) {
  if (!s.auto[E.dilemma(s)[0]]) E.decide(s, 0);
  assert.ok(E.start(s));
  for (let n = 0; n < 90; n++) {
    if (s.live.half) s.live.half = false;
    E.tick(s);
  }
  assert.equal(s.live.minute, 90);
  E.finish(s);
}
test("iedere club speelt thuis en uit tegen elke tegenstander", () => {
  for (let l = 0; l < 3; l++) {
    let all = Array.from({ length: 18 }, (_, w) => E.fixtures(w, l)).flat();
    assert.equal(new Set(all.map((a) => a.join("-"))).size, 90);
    for (let w = 0; w < 18; w++)
      assert.equal(new Set(E.fixtures(w, l).flat()).size, 10);
  }
});
test("carrières blijven speelbaar over seizoenen", () => {
  for (let r = 0; r < 9; r++) {
    let s = E.begin(r * 3, r);
    for (let i = 0; i < 180; i++) {
      assert.equal(E.lineup(E.club(s)).length, 11);
      play(s);
      if (s.fired || (s.offers.length && i % 2 === 0)) E.join(s, s.offers[0]);
      assert.ok(Number.isFinite(E.club(s).cash));
      for (let l = 0; l < 3; l++)
        assert.equal(
          E.table(s, l).reduce((a, c) => a + c.gf - c.ga, 0),
          0,
        );
    }
    assert.equal(s.history.length, 10);
  }
});
test("doorgroei vereist ervaring en geeft meer bevoegdheden", () => {
  for (let r of [4, 5]) {
    let s = E.begin(0, r);
    E.promote(s);
    assert.equal(s.role, r);
    assert.equal(E.allowed(s, 8), false);
    for (let i = 0; i < 12; i++) {
      play(s);
      if (s.fired) E.join(s, s.offers[0]);
    }
    E.promote(s);
    assert.equal(s.role, r === 4 ? 0 : 2);
    s.xp = 45;
    E.promote(s);
    assert.equal(s.role, r === 4 ? 1 : 6);
    while (s.role !== 8) {
      s.xp = 45;
      E.promote(s);
    }
    assert.ok(E.allowed(s, 13));
  }
});
test("faillissement geeft drie aanbiedingen", () => {
  let s = E.begin(0, 3);
  E.club(s).cash = -5000;
  play(s);
  assert.ok(s.fired);
  assert.equal(s.offers.length, 3);
  E.join(s, s.offers[1]);
  assert.equal(E.club(s).league, 1);
  assert.ok(!s.fired);
});
test("individuele coaching en betere staf beïnvloeden groei en kosten", () => {
  let c = E.club(E.game()),
    p = c.players[0];
  p.age = 20;
  let old = E.growth(c, p);
  p.personal = true;
  assert.ok(E.growth(c, p) > old);
  let cost = E.staff(c);
  c.coaches[1] = 3;
  assert.ok(E.staff(c) > cost);
});
