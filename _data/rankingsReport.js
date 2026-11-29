// Derives the 2026 rankings report from two sources of data: the Fudan top 20
// as published (fudanRankings.js) and our own hospital directory (hospitals.js).
//
// Every number on the report page comes from here — nothing is typed into the
// template. If the directory changes, the report changes with it.
const fudan = require('./fudanRankings.js');
const hospitalsData = require('./hospitals.js');

const directory = typeof hospitalsData === 'function'
  ? hospitalsData()
  : Array.isArray(hospitalsData) ? hospitalsData : hospitalsData.hospitals;

const byZh = new Map(
  directory.map((h) => [(h.name_zh || '').replace(/\s/g, ''), h])
);

const rows = fudan.top.map((entry) => {
  const hit = byZh.get(entry.nameZh.replace(/\s/g, ''));
  return {
    ...entry,
    inDirectory: Boolean(hit),
    id: hit ? hit.id : null,
    international: hit ? Boolean(hit.international) : false,
    jci: hit ? Boolean(hit.jci) : false,
  };
});

const inDirectory = rows.filter((r) => r.inDirectory);
const cities = {};
for (const r of rows) cities[r.city] = (cities[r.city] || 0) + 1;
const cityList = Object.entries(cities)
  .map(([city, count]) => ({ city, count }))
  .sort((a, b) => b.count - a.count || a.city.localeCompare(b.city));

const jciHospitals = directory.filter((h) => h.jci);
const jciInTop20 = rows.filter((r) => r.jci);

module.exports = () => ({
  source: fudan.source,
  rows,
  cities: cityList,
  missing: rows.filter((r) => !r.inDirectory),
  jciOutsideTop20: jciHospitals
    .filter((h) => !jciInTop20.some((r) => r.id === h.id))
    .map((h) => ({ name: h.name, city: h.city })),
  stats: {
    ranked: rows.length,
    inDirectory: inDirectory.length,
    inDirectoryPct: Math.round((inDirectory.length / rows.length) * 100),
    withInternational: inDirectory.filter((r) => r.international).length,
    withJci: inDirectory.filter((r) => r.jci).length,
    topCity: cityList[0],
    directorySize: directory.length,
    directory3a: directory.filter((h) => h.grade_3a).length,
    directoryOther: directory.length - directory.filter((h) => h.grade_3a).length,
    directoryInternational: directory.filter((h) => h.international).length,
    directoryJci: jciHospitals.length,
    jciOutsideCount: jciHospitals.filter((h) => !jciInTop20.some((r) => r.id === h.id)).length,
  },
});
