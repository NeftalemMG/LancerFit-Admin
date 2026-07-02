// Season classification. Derived from the challenge start date so grouping is
// always dynamic: Winter (Dec to Feb), Spring (Mar to May), Summer (Jun to
// Aug), Fall (Sep to Nov). December rolls into the following year's Winter to
// match how terms are talked about on campus.

export function seasonOf(dateString) {
  const d = new Date(dateString + "T00:00:00");
  if (Number.isNaN(d.getTime())) return "Unscheduled";
  const month = d.getMonth(); // 0-11
  let year = d.getFullYear();
  let name;
  if (month === 11) {
    name = "Winter";
    year += 1;
  } else if (month <= 1) {
    name = "Winter";
  } else if (month <= 4) {
    name = "Spring";
  } else if (month <= 7) {
    name = "Summer";
  } else {
    name = "Fall";
  }
  return `${name} ${year}`;
}

// Groups challenges into { seasonLabel: [challenges] }, newest season first.
export function groupBySeason(challenges) {
  const groups = new Map();
  for (const c of challenges) {
    const key = seasonOf(c.startDate);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(c);
  }
  const order = { Winter: 0, Spring: 1, Summer: 2, Fall: 3 };
  return [...groups.entries()].sort((a, b) => {
    const [na, ya] = [a[0].split(" ")[0], Number(a[0].split(" ")[1])];
    const [nb, yb] = [b[0].split(" ")[0], Number(b[0].split(" ")[1])];
    if (ya !== yb) return yb - ya;
    return (order[nb] ?? 0) - (order[na] ?? 0);
  });
}

export function formatDate(dateString) {
  const d = new Date(dateString + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}
