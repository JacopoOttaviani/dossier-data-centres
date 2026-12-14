/* The Cormoran — Dossier Nº 3 · Data centres in Europe
   Compiled November 2026 from official sources only (see research/SOURCES-*.md).
   - EU countries: what data centres reported to the European database on
     data centres in its first round (reports filed May–September 2024,
     covering the year 2023; data as of 20 June 2025). European Commission
     (DG ENER), "Assessment of the energy performance and sustainability of
     data centres in EU — First technical report" (2025): Table 13 (number of
     reporting data centres) and Table 24 (their installed IT power and
     energy consumption). Only data centres with at least 500 kW of IT
     (300 kW in Germany) must report, and many did not.
   - world: figures published by national authorities only (below). */
window.DOSSIER = {
  updated: "December 2026",

  eu: { rep: 770, gwh: 14088, mw: 3738.86, heatReused: 1.8 },

  /* GISCO code → [name, data centres that reported, energy they reported
     (GWh), IT power they reported (MW)]. Six countries reported none. */
  countries: {
    AT: ["Austria", 11, 111.10, 16.14],
    BE: ["Belgium", 16, 1070.95, 236.13],
    BG: ["Bulgaria", 3, 20.14, 4.11],
    HR: ["Croatia", 1, 7.71, 0.88],
    CY: ["Cyprus", 0, 0, 0],
    CZ: ["Czechia", 0, 0, 0],
    DK: ["Denmark", 17, 731.28, 193.74],
    EE: ["Estonia", 0, 0, 0],
    FI: ["Finland", 25, 1091.18, 219.67],
    FR: ["France", 133, 2416.90, 1311.43],
    DE: ["Germany", 335, 4608.53, 946.87],
    EL: ["Greece", 6, 36.90, 1.78],
    HU: ["Hungary", 1, 6.52, 0.53],
    IE: ["Ireland", 18, 1411.76, 315.92],
    IT: ["Italy", 23, 350.24, 92.02],
    LV: ["Latvia", 1, 6.30, 0.70],
    LT: ["Lithuania", 3, 18.00, 2.30],
    LU: ["Luxembourg", 2, 53.22, 11.20],
    MT: ["Malta", 1, 7.95, 0.64],
    NL: ["Netherlands", 85, 574.87, 102.76],
    PL: ["Poland", 36, 276.55, 59.05],
    PT: ["Portugal", 4, 48.75, 7.67],
    RO: ["Romania", 0, 0, 0],
    SK: ["Slovakia", 0, 0, 0],
    SI: ["Slovenia", 0, 0, 0],
    ES: ["Spain", 42, 603.63, 101.03],
    SE: ["Sweden", 7, 635.53, 114.30]
  },
  notes: {
    EE: "Estonia sent figures for three data centres as ranges rather than numbers, so the Commission did not count them.",
    DE: "German data centres from 300 kW up must report under a national law of 2023.",
    IE: "For comparison, Ireland's statistics office metered 7 TWh used by data centres in 2024."
  },

  /* the eight countries: electricity used by data centres, as each national
     authority publishes it (TWh, years differ), and the share of national
     electricity where one is published. Germany, Italy and Spain publish
     no figure. Drawn as the bubble strip in section 02, biggest first (the
     page sorts by twh, and orders the cards below the same way). */
  eight: [
    { key: "ie", name: "Ireland", twh: 7.7, share: 23, shareTxt: "23%", year: "2025" },
    { key: "nl", name: "Netherlands", twh: 5.7, share: 5, shareTxt: "5%", year: "2025" },
    { key: "fr", name: "France", twh: 5, share: 1, shareTxt: "about 1%", year: "2025" },
    { key: "uk", name: "Great Britain", twh: 4.6, share: null, shareTxt: "no official share", year: "2025" },
    { key: "no", name: "Norway", twh: 3.3, share: 2, shareTxt: "about 2%", year: "2025" },
    { key: "de", name: "Germany", twh: null },
    { key: "it", name: "Italy", twh: null },
    { key: "es", name: "Spain", twh: null }
  ],

  /* the FLAP-D hubs: city → GISCO country code */
  hubs: { frankfurt: "DE", london: "UK", amsterdam: "NL", paris: "FR", dublin: "IE" },

  /* ---------- the world ----------
     regions: the IEA's estimates of data-centre electricity in 2024, TWh,
     adding up to its world total of 416. IEA, Key Questions on Energy and AI
     (April 2026), Annex A, Table A.4: World 416, United States 183, North
     America 187, Central and South America 1.4, Europe 68, Africa 1.4,
     Middle East 1.5, Asia Pacific 150, China 102. Japan and Korea (22.29)
     and South-East Asia (11.30) come from the IEA chart "Data centre
     electricity consumption in Asia Pacific, 2024" (Southeast Asia Energy
     Outlook 2026). Three rows are our subtractions (derived: true):
     Canada and Mexico = 187 − 183; other Asia-Pacific = 150 − 102 − 22.3
     − 11.3; not assigned = 416 minus the IEA's listed regions, which by the
     IEA's own definitions is Russia and Central Asia ("Eurasia").
     Members follow the IEA's Annex B, in GISCO codes (EL = Greece, UK).
     official: the figures national authorities publish themselves (years
     differ), drawn as rings and listed in the table. */
  world: {
    total: 416, year: 2024,
    areas: [
      { key: "am", name: "Americas" }, { key: "eu", name: "Europe" }, { key: "mea", name: "Middle East and Africa" },
      { key: "ap", name: "Asia-Pacific" }, { key: "na", name: "Not assigned" }
    ],
    regions: [
      { key: "us", name: "United States", area: "am", twh: 183, color: "#C53A19", at: [-99, 39], members: ["US", "PR"] },
      { key: "cm", name: "Canada and Mexico", short: "Canada & Mexico", abbr: "Can. & Mex.", area: "am", twh: 4, color: "#E39A82", light: true, derived: true, at: [-104, 58], members: ["CA", "MX"] },
      { key: "la", name: "Latin America", area: "am", twh: 1.4, color: "#F0C4B4", light: true, at: [-60, -12],
        members: ["AR", "BO", "BR", "CL", "CO", "CR", "CU", "DO", "EC", "SV", "GT", "GY", "HT", "HN", "JM", "NI", "PA", "PY", "PE", "SR", "TT", "UY", "VE", "BZ", "BS", "BB", "AG", "DM", "GD", "KN", "LC", "VC", "CW", "AW"] },
      { key: "eu", name: "Europe", area: "eu", twh: 68, color: "#33503D", at: [16, 51],
        note: "The IEA's Europe: the EU plus Britain, Norway, Switzerland, Iceland, Türkiye, Ukraine, Belarus, Moldova, the western Balkans and Israel.",
        members: ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "EL", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
          "AL", "BY", "BA", "GI", "IS", "IL", "XK", "ME", "MK", "NO", "MD", "RS", "CH", "TR", "UA", "UK", "AD", "LI", "MC", "SM", "VA"] },
      { key: "me", name: "Middle East", area: "mea", twh: 1.5, color: "#8C4A2F", at: [46, 25],
        members: ["BH", "IR", "IQ", "JO", "KW", "LB", "OM", "QA", "SA", "SY", "AE", "YE"] },
      { key: "af", name: "Africa", area: "mea", twh: 1.4, color: "#C9906B", light: true, at: [20, 3],
        members: ["DZ", "EG", "LY", "MA", "TN", "EH", "AO", "BJ", "BW", "BF", "BI", "CM", "CV", "CF", "TD", "KM", "CD", "CG", "CI", "DJ", "GQ", "ER", "SZ", "ET", "GA", "GM", "GH", "GN", "GW", "KE", "LS", "LR", "MG", "MW", "ML", "MR", "MU", "MZ", "NA", "NE", "NG", "RW", "ST", "SN", "SC", "SL", "SO", "ZA", "SS", "SD", "TZ", "TG", "UG", "ZM", "ZW"] },
      { key: "cn", name: "China", area: "ap", twh: 102, color: "#302B72", at: [100, 35], members: ["CN", "HK"],
        note: "The government's own figure covers \u201ccomputing-power centres\u201d, which may include more than data centres. It also counts server racks: 13.7 million at the end of 2025." },
      { key: "jk", name: "Japan and Korea", short: "Japan & Korea", abbr: "J & K", area: "ap", twh: 22.3, color: "#5560B8", at: [142, 52], members: ["JP", "KR"] },
      { key: "sea", name: "South-East Asia", short: "South-East Asia", abbr: "SE Asia", area: "ap", twh: 11.3, color: "#8E9BE0", light: true, at: [98, 6],
        members: ["BN", "KH", "ID", "LA", "MY", "MM", "PH", "SG", "TH", "VN"] },
      { key: "oap", name: "Other Asia-Pacific", short: "Other Asia-Pacific", abbr: "Other A-P", area: "ap", twh: 14.4, color: "#C3CBF1", light: true, derived: true, at: [79, 21],
        note: "India, Australia, New Zealand, Taiwan, Pakistan, Bangladesh and the rest of the IEA's Asia Pacific.",
        members: ["IN", "AU", "NZ", "TW", "PK", "BD", "LK", "NP", "BT", "MV", "MN", "KP", "PG", "FJ", "SB", "VU", "NC", "TL", "AF", "MO"] },
      { key: "na", name: "Russia and Central Asia", short: "Russia & Central Asia", abbr: "Rus. & C. Asia", area: "na", twh: 6.7, color: "#B9AA89", light: true, derived: true, at: [92, 62],
        note: "The IEA does not list this region; 6.7TWh is what its world total leaves unassigned. No government here publishes a figure.",
        members: ["RU", "KZ", "KG", "TJ", "TM", "UZ", "AM", "AZ", "GE"] }
    ],
    official: [
      { code: "US", name: "United States", twh: 192, year: "2024", share: "4.7%", src: "Department of Energy (Lawrence Berkeley National Laboratory), modelled", at: [-98, 39] },
      { code: "FR", name: "France", twh: 5, year: "2025", share: "about 1%", src: "RTE, the grid operator", at: [2.5, 46.8] },
      { code: "IE", name: "Ireland", twh: 7.7, year: "2025", share: "23%", src: "Central Statistics Office", at: [-8, 53.2] },
      { code: "UK", name: "Great Britain", twh: 4.6, year: "2025", share: null, src: "NESO, the grid operator", at: [-1.8, 52.8] },
      { code: "NL", name: "Netherlands", twh: 5.7, year: "2025", share: "5%", src: "Statistics Netherlands", at: [5.6, 52.3] },
      { code: "NO", name: "Norway", twh: 3.3, year: "2025", share: "about 2%", src: "NVE and Statistics Norway", at: [9.5, 61.3] },
      { code: "AU", name: "Australia (main grid)", twh: 5, year: "2025–26", share: "about 3%", src: "AEMO, the market operator", at: [146, -31] },
      { code: "SG", name: "Singapore", twh: 6.5, year: "2024", share: "just over 10%", src: "Ministry of Digital Development and Information", at: [103.8, 1.35] },
      { code: "CN", name: "China", twh: 170, year: "2025", share: "1.6%", src: "National Energy Administration, as reported by state media", at: [104, 33] }
    ]
  }
};
