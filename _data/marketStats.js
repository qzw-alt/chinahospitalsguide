// Published figures on inbound medical tourism in China — and, for each one,
// what it actually counts.
//
// We publish no market-size estimate of our own: we have no defensible way to
// produce one. What this file records is what has been published, by whom, for
// which year, and — the part that matters — the definition behind each number.
// The available figures use at least three incompatible definitions (foreign
// passports at public hospitals / all medical-tourism visits at a zone that
// mostly serves domestic patients / foreign residents making any visit), and two
// credible estimates of the same thing differ by roughly forty-fold. The
// "counts" field is therefore the substance of this dataset, not a footnote.
//
// tier: 'official' — published by a government body, retrievable at sourceUrl
//       'reported' — widely attributed to a named body we could NOT retrieve
//       'estimate' — a named industry figure's stated estimate, not a statistic
//
// Rule for editing: never add a row without a retrievable sourceUrl, and never
// restate a 'reported' figure as though it were confirmed. See
// [[third-party-claims-vs-own-directory]].

const SCOPE_NATIONAL = 'China (national)';

module.exports = {
  edition: 2026,
  updated: '2026-09-26',

  figures: [
    // ── National ────────────────────────────────────────────────
    {
      id: 'nhc-total-visits',
      scope: SCOPE_NATIONAL,
      metric: 'International patient visits at foreign-related hospitals',
      value: '1.28 million',
      year: 2025,
      counts:
        'Visits by international patients at hospitals designated for foreign-related care. A visit, not a patient, and not limited to people who travelled to China for treatment.',
      change: 'Reported as up 73.6% against three years earlier',
      tier: 'reported',
      source: 'Attributed to the National Health Commission, 2025 report on foreign-related medical services',
      sourceNote:
        'Repeated by Chinese media with the same report title. We could not retrieve the report, and no outlet citing it links to an nhc.gov.cn page.',
      sourceUrl: 'https://m.huxiu.com/article/4837794.html',
      sourceDate: '2026-02-28',
    },
    {
      id: 'nhc-treatment-only',
      scope: SCOPE_NATIONAL,
      metric: 'Of the above, visits made "purely for medical treatment"',
      value: '413,000',
      year: 2025,
      counts:
        'The subset of the 1.28 million that the same report describes as treatment-driven rather than incidental to travel or work.',
      change: '',
      tier: 'reported',
      source: 'Same attributed National Health Commission report, as reported by 36Kr',
      sourceNote: 'Same caveat as above: the underlying report is not retrievable.',
      sourceUrl: 'https://eu.36kr.com/zh/p/3993760580353025',
      sourceDate: '2026-04-23',
    },
    {
      id: 'nhc-revenue',
      scope: SCOPE_NATIONAL,
      metric: 'Medical revenue at key inbound hospitals',
      value: 'over ¥80 billion',
      year: '2025 (first three quarters)',
      counts:
        'Revenue booked by the hospitals the report classifies as key inbound providers. Revenue, not spend by foreign patients alone — domestic patients at the same hospitals are included.',
      change: 'Reported as up 73.6% against three years earlier',
      tier: 'reported',
      source: 'Same attributed National Health Commission report, as reported by 36Kr',
      sourceNote:
        'We have not reproduced this figure as a market size: it is hospital revenue, and the report does not publish how much of it came from international patients.',
      sourceUrl: 'https://eu.36kr.com/zh/p/3993760580353025',
      sourceDate: '2026-04-23',
    },
    {
      id: 'industry-inbound-estimate',
      scope: SCOPE_NATIONAL,
      metric: 'Inbound foreign patients who travelled to China for treatment',
      value: 'possibly under 10,000',
      year: 2025,
      counts:
        'An industry executive\'s estimate of patients who actually travelled to China for care — the closest thing we found to the number the attributed 413,000 is usually read as.',
      change: '',
      tier: 'estimate',
      source: 'Cai Qiang, Shengnuo Yijia (a Chinese medical-travel agency), quoted in Chinese media',
      sourceNote:
        'This is an estimate by a named industry figure, not a statistic. We include it because it is roughly one fortieth of the attributed national figure, and a reader cannot judge either number without knowing that.',
      sourceUrl: 'https://m.huxiu.com/article/4837794.html',
      sourceDate: '2026-02-28',
    },

    // ── City and zone ───────────────────────────────────────────
    {
      id: 'shanghai-foreign-patients',
      scope: 'Shanghai',
      metric: 'Foreign-passport patient visits at public hospitals',
      value: '73,200',
      year: 2025,
      counts:
        'Visits by holders of a foreign passport at public hospitals only. Excludes private and international-pilot clinics, and counts visits rather than individuals.',
      change: 'Up over 8% on 67,600 in 2024',
      tier: 'official',
      source: 'Shanghai Municipal Health Commission, published by the Shanghai Municipal Government',
      sourceNote:
        'The most precisely defined figure we found anywhere. It is also the narrowest: foreign passports, public hospitals, one city.',
      sourceUrl: 'https://www.shanghai.gov.cn/nw4411/20260227/889d2e029aed40f99464ea79426726a9.html',
      sourceDate: '2026-02-27',
    },
    {
      id: 'lecheng-visits-2024',
      scope: 'Boao Lecheng pilot zone, Hainan',
      metric: 'Medical-tourism visits to the zone',
      value: '413,700',
      year: 2024,
      counts:
        'All medical-tourism visits to the zone — and the zone\'s model is largely "get treatment at home rather than abroad", so this counts predominantly DOMESTIC Chinese patients, not inbound travellers.',
      change: 'Up 36.8% year on year',
      tier: 'official',
      source: 'Hainan Provincial People\'s Government',
      sourceNote:
        'Frequently quoted as evidence of inbound demand. Read the "counts" column before doing that: this is a zone-visit count, not an inbound-patient count.',
      sourceUrl:
        'https://en.hainan.gov.cn/englishsite/iind/202506/b3a75ac6a20e4c71a0e0aac1951cb361.shtml',
      sourceDate: '2025-06-30',
    },
    {
      id: 'lecheng-overseas-2025',
      scope: 'Boao Lecheng pilot zone, Hainan',
      metric: 'Overseas patients treated in the zone',
      value: 'over 9,300',
      year: 2025,
      counts:
        'Patients from 14 countries and regions — the actual inbound component of the zone, against the ~860,000 total visits reported for the same year.',
      change: 'Reported as a sixfold rise on the previous quarter',
      tier: 'reported',
      source: 'Fu Sheng, administrator of the Lecheng zone, quoted by China News Service',
      sourceNote:
        'If you want one number for real inbound patients at China\'s flagship medical-tourism zone, this is it — and it is about one per cent of the total visit count.',
      sourceUrl: 'https://news.qq.com/rain/a/20260127A0403Z00',
      sourceDate: '2026-01-27',
    },
    {
      id: 'lecheng-devices',
      scope: 'Boao Lecheng pilot zone, Hainan',
      metric: 'Unapproved-elsewhere drugs and devices introduced to the zone',
      value: '540+',
      year: 'to January 2026',
      counts:
        'Medicines and devices licensed for use in the zone before mainland approval — the zone\'s core policy advantage, and the reason a patient might choose it.',
      change: 'More than 100 added during 2025 alone',
      tier: 'reported',
      source: 'Reported by China News Service from the Lecheng administration',
      sourceNote: '',
      sourceUrl: 'https://news.qq.com/rain/a/20260127A0403Z00',
      sourceDate: '2026-01-27',
    },
  ],

  // Things the published record does not contain. Kept as data rather than prose
  // so the page and the CSV agree on what is missing as well as what exists.
  gaps: [
    {
      id: 'no-national-series',
      label: 'No comparable national series',
      detail:
        'China publishes no single official inbound-medical-tourism series. The figures above are produced by different bodies, for different years, under different definitions, and are not additive.',
    },
    {
      id: 'no-source-country-breakdown',
      label: 'No national breakdown by source country',
      detail:
        'Country-level detail exists only provincially and anecdotally — Mongolia at Inner Mongolia hospitals, Russia at Heilongjiang border hospitals, Central Asia and the Middle East at Lecheng. No national table is published.',
    },
    {
      id: 'no-treatment-breakdown',
      label: 'No national breakdown by treatment',
      detail:
        'Reported categories are Traditional Chinese Medicine, cardiac care, oncology and rehabilitation, but no shares are published, so no treatment can be ranked by inbound volume.',
    },
    {
      id: 'no-current-outbound',
      label: 'No current outbound figures either',
      detail:
        'For Chinese patients travelling abroad, the only figures we could retrieve are dated or company-sourced. Note that most English-language "China medical tourism" reporting is about this outbound flow, not about patients coming to China.',
    },
  ],

  // Rendered verbatim in the sources list, so a reader can check us.
  contradiction: {
    high: { value: '413,000', label: 'patients treated, attributed to the national report' },
    low: { value: 'under 10,000', label: 'patients who travelled to China for care, industry estimate' },
    ratio: 'roughly forty-fold',
    ratioShort: '≈ 40×',
  },
};
