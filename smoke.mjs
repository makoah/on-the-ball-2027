import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.error(e);
  });
  await p.route("http://game.test/**", (r) =>
    r.fulfill({
      path:
        "dist/" +
        (new URL(r.request().url()).pathname.slice(1) || "index.html"),
    }),
  );
  await p.goto("http://game.test/");
  p.setDefaultTimeout(4000);
  const act = (k) =>
    p
      .locator('[data-a="' + k + '"]')
      .first()
      .click();
  await act("reset:3");
  await act("agree:0");
  for (let i = 1; i < 10; i++) await act("page:" + i);
  await act("page:0");
  await act("page:12");
  await act("decide:0");
  await act("play");
  await act("speed");
  await act("speed");
  await p.getByText("Tweede helft").waitFor({ timeout: 15000 });
  await act("pause");
  await p.getByText("Naar kantoor").waitFor({ timeout: 15000 });
  await act("finish");
  await p.reload();
  assert.match(await p.locator("article").innerText(), /speelronde 2/i);
  for (let r of [4, 5, 0, 1, 2, 6]) {
    await p.evaluate(() => localStorage.clear());
    await p.reload();
    await act("reset:" + r);
    for (let i = 1; i < 10; i++) await act("page:" + i);
  }
  await p.goto(new URL("./dist/Aftrap-2027.html", import.meta.url).href);
  await act("reset:4");
  await act("agree:0");
  await act("page:12");
  assert.ok(await p.locator('[data-a="decide:0"]').isDisabled());
  await act("play");
  await act("sim");
  await act("finish");
  assert.match(await p.locator("article").innerText(), /speelronde 2/i);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
