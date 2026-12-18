import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const url = "https://on-the-ball-2027.vercel.app";
try {
  let a = await browser.newPage(),
    b = await browser.newPage();
  for (let p of [a, b]) {
    p.on("pageerror", (e) => console.error(e.message));
    p.on("dialog", (d) => {
      console.error(d.message());
      d.dismiss();
    });
    p.on("response", (r) => {
      if (r.url().includes("api/league")) console.log(r.status());
    });
    p.setDefaultTimeout(16000);
  }
  const act = (p, k) =>
    p
      .locator('[data-a="' + k + '"]')
      .first()
      .click();
  await a.goto(url);
  await act(a, "duo");
  await act(a, "reset:5");
  await a.waitForSelector("[data-a=copy]");
  await a.context().grantPermissions(["clipboard-write", "clipboard-read"]);
  await a.bringToFront();
  await act(a, "copy");
  await a.getByText("Link gekopieerd").waitFor();
  const link = await a.evaluate(() => navigator.clipboard.readText());
  assert.ok(link.startsWith(url + "/#join="));
  await b.goto(link);
  await b.selectOption("#team", "9");
  await act(b, "reset:3");
  await act(a, "agree:0");
  await act(a, "page:14");
  await act(a, "crew:115");
  await act(a, "trade:0");
  await a.locator("#bid2").fill("0.65");
  await act(a, "bid:2");
  await act(a, "deal:0:2:5:71");
  await act(a, "page:0");
  await act(a, "page:12");
  await act(a, "decide:0");
  await act(b, "agree:1");
  await act(b, "page:12");
  await act(b, "decide:1");
  await act(a, "play");
  await a.getByText(/Jouw keuzes/).waitFor();
  await act(b, "play");
  for (let p of [a, b]) await act(p, "sim");
  assert.equal(
    await a.locator(".match").innerText(),
    await b.locator(".match").innerText(),
  );
  assert.match(await a.locator("body").innerText(), /115 mensen/);
  console.log(
    await a.locator(".match").innerText(),
    await a.locator(".turnover").innerText(),
  );
  for (let p of [a, b]) {
    await act(p, "finish");
    await act(p, "page:5");
  }
  assert.equal(
    await a.locator("table").innerText(),
    await b.locator("table").innerText(),
  );
  await a.reload();
  await a.waitForSelector("[data-a=forward]");
  console.log("Duo OK");
} finally {
  await browser.close();
}
