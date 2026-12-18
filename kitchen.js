// Prices in euros, quantities per home game. Fresh stock expires after the match.
export const catalogue = [
  ["Koffie", 0.55, 3, 0.19, 4000],
  ["Frisdrank", 0.85, 3.5, 0.23, 5000],
  ["Tapbier", 1.25, 4.5, 0.32, 6500],
  ["Broodje kroket", 1.55, 5, 0.21, 4000],
  ["Friet", 0.95, 4, 0.16, 3200],
  ["Vega wrap", 2.1, 6, 0.085, 1600],
  ["Water", 0.42, 2.5, 0.12, 2500],
];
export function settings(c) {
  return (
    c.kitchen ?? {
      crew: 100,
      products: catalogue.map(([, cost, price, , stock], i) => ({
        enabled: i < 5,
        price,
        stock,
      })),
    }
  );
}
export function edit(c, k, i, value) {
  if (!Number.isInteger(i) || !Number.isFinite(value)) return false;
  let model = settings(c),
    item = model.products[i];
  if (k === "crew" && i >= 10 && i <= 200) model.crew = i;
  else if (!item) return false;
  else if (k === "offer") item.enabled = !item.enabled;
  else if (
    k === "stock" &&
    value >= 0 &&
    value <= 30000 &&
    Number.isInteger(value)
  )
    item.stock = value;
  else if (
    k === "retail" &&
    value >= 0.5 &&
    value <= 20 &&
    Math.abs(Math.round(value * 100) - value * 100) < 1e-6
  )
    item.price = value;
  else return false;
  c.kitchen = model;
  return true;
}
export function plan(c, attendance, temp = 15, rain = false) {
  let { crew, products } = settings(c),
    purchase = 0,
    wages = crew * 88;
  let requests = 0,
    available = 0;
  let items = products.flatMap(({ enabled, stock, price }, i) => {
    if (!enabled) return [];
    let [name, cost, base, rate] = catalogue[i];
    let weather =
      i === 0
        ? temp < 12
          ? 1.65
          : temp > 18
            ? 0.62
            : 1
        : [1, 2, 6].includes(i)
          ? temp > 18
            ? 1.32
            : temp < 12
              ? 0.78
              : 1
          : 1;
    let demand = Math.round(
      attendance *
        rate *
        weather *
        (rain ? 1.05 : 1) *
        Math.exp(1.25 * (1 - price / base)) *
        Math.max(0.5, 1 + (c.food - 4) * 0.08),
    );
    requests += demand;
    available += Math.min(stock, demand);
    purchase += stock * cost;
    return [{ name, cost, stock, price, demand, index: i }];
  });
  let capacity = crew * 215,
    ratio = Math.min(1, capacity / Math.max(1, available));
  let units = 0,
    turnover = 0,
    waste = 0;
  for (let item of items) {
    item.count = Math.floor(Math.min(item.stock, item.demand) * ratio);
    units += item.count;
    turnover += item.count * item.price;
    waste += item.stock - item.count;
  }
  let wait = Math.round(2 + Math.max(0, available / capacity - 0.7) * 22);
  let satisfaction = Math.round(
    100 *
      Math.min(1, units / Math.max(1, requests)) *
      Math.min(1, units / (0.95 * attendance)) *
      Math.min(1, 5 / Math.max(5, wait)),
  );
  return {
    crew,
    items,
    purchase: Math.round(purchase),
    wages,
    expenses: Math.round(purchase) + wages,
    wait,
    units,
    waste,
    lost: requests - units,
    turnover: Math.round(turnover),
    profit: Math.round(turnover) - Math.round(purchase) - wages,
    satisfaction,
  };
}
