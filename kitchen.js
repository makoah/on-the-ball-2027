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
    let [name, , base, rate] = catalogue[i];
    const { cost, grade, name: supplier } = supply(c, i, stock);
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
        (1 + (grade - 3) * 0.075) *
        weather *
        (rain ? 1.05 : 1) *
        Math.exp(1.25 * (1 - price / base)) *
        Math.max(0.5, 1 + (c.food - 4) * 0.08),
    );
    requests += demand;
    available += Math.min(stock, demand);
    purchase += stock * cost;
    return [{ name, cost, grade, supplier, stock, price, demand, index: i }];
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
  const quality = units
    ? items.reduce((sum, item) => sum + item.grade * item.count, 0) / units
    : 3;
  let satisfaction = Math.round(
    100 *
      Math.min(1, units / Math.max(1, requests)) *
      Math.min(1, units / (0.95 * attendance)) *
      Math.min(1, 5 / Math.max(5, wait)),
  );
  satisfaction = Math.max(
    0,
    Math.min(100, Math.round(satisfaction + (quality - 3) * 9)),
  );
  return {
    quality,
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

// Negotiations use whole cents. Recompute the same terms on both clients and server.
export const suppliers = [
  {
    name: "Tribune Groothandel",
    grades: [1, 2, 3],
    prices: [0.69, 0.82, 1.04],
    discount: 5,
    note: "Grootverpakking · voordelig bij grote afname",
  },
  {
    name: "Stad & Streek",
    grades: [2, 3, 4],
    prices: [0.89, 1, 1.16],
    discount: 8,
    note: "Regionale producenten · flexibel over de prijs",
  },
  {
    name: "De Meesterkeuken",
    grades: [3, 4, 5],
    prices: [1.12, 1.19, 1.36],
    discount: 3,
    note: "Ambachtelijke selectie · hoogste kwaliteit",
  },
];
export function quote(index, stock, vendor, grade, bid) {
  const supplier = suppliers[vendor],
    tier = supplier?.grades.indexOf(grade);
  if (!catalogue[index] || !supplier || !(tier >= 0)) return null;
  const ask = Math.round(catalogue[index][1] * 100 * supplier.prices[tier]);
  const minimum = stock >= 5000 ? 5000 : stock >= 2500 ? 2500 : 0;
  const discount = supplier.discount + (minimum === 5000 ? 7 : minimum ? 3 : 0);
  const floor = Math.ceil(ask * (1 - discount / 100));
  if (bid === undefined) return { ask, minimum };
  if (!Number.isInteger(bid) || bid <= 0 || bid > ask) return null;
  if (bid < floor * 0.8) return { ask, minimum, rejected: true };
  const cents = Math.max(bid, floor);
  return { ask, minimum, cents, counter: bid < floor };
}
export function supply(c, i, stock) {
  const deal = c.deals?.[i];
  if (!deal)
    return { name: "Huisleverancier", cost: catalogue[i][1], grade: 3 };
  return {
    name: suppliers[deal.vendor].name,
    grade: deal.grade,
    cost: (stock >= deal.minimum ? deal.cents : deal.ask) / 100,
  };
}
export function sign(c, i, vendor, grade, bid) {
  if (!Number.isInteger(i) || !Number.isInteger(vendor)) return false;
  const product = settings(c).products[i];
  if (!product) return false;
  const offer = quote(i, product.stock, vendor, grade, bid);
  if (!offer?.cents) return false;
  c.deals ??= {};
  c.deals[i] = { ...offer, vendor, grade };
  return true;
}
