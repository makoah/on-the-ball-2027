import { chromium } from "playwright";
import assert from "node:assert/strict";
let browser = await chromium.launch({ channel: "chrome" });
try {
  let p = await browser.newPage({ viewport: { width: 1440, height: 940 } });
  p.on("pageerror", console.error);
  p.setDefaultTimeout(2500);
  let click = (k) =>
    p
      .locator('[data-a="' + k + '"]')
      .first()
      .click();
  await p.goto(new URL("./dist/Aftrap-2027.html", import.meta.url).href);
  await click("reset:5");
  await p.getByText(/Hallo Marco/).waitFor();
  await click("agree:0");
  await p.screenshot({ path: "/tmp/desk27.jpg" });
  for (let i of [10, 11, 13, 14, 15]) {
    await click("page:" + i);
    if (i === 14) {
      for (let [k, v] of [
        ["stock:0", "3210"],
        ["retail:0", "4.25"],
        ["crew:0", "80"],
      ]) {
        let field = p.locator('[data-input="' + k + '"]');
        await field.fill(v);
        await field.press("Enter");
        assert.equal(await field.inputValue(), v);
      }
      await click("offer:5");
      await click("trade:0");
      await p.locator("#bid2").fill("0.65");
      await click("bid:2");
      await p.getByText(/kunnen we leveren/).waitFor();
      await click("deal:0:2:5:71");
      await p
        .getByRole("status")
        .filter({ hasText: "De Meesterkeuken" })
        .waitFor();
      await p.reload();
      await click("page:14");
      await p.getByText("De Meesterkeuken", { exact: true }).waitFor();
      await p.screenshot({ path: "/tmp/plan27.jpg" });
    }
    await click("page:0");
  }
  await click("page:12");
  await click("decide:0");
  await click("play");
  await click("sim");
  assert.match(await p.locator("body").innerText(), /80 mensen/);
  await click("finish");
  await click("page:14");
  await p.getByText("Vorig thuisduel").waitFor();
} finally {
  await browser.close();
}
