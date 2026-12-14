/* The Cormoran — Dossier Nº 3 · Data centres in Europe
   Compiled November–December 2026 from official sources (see research/).
   - EU countries: what data centres reported to the European database on
     data centres, as published on the European Commission's dashboard
     (https://link.europa.eu/q7x39t, update of 26 November 2026, read
     14 December 2026): the reporting period 2025 where a country has one,
     otherwise 2024. The periods are the years the data cover: the
     dashboard's 2023 rows match the first technical report's 2023 figures
     country by country (Lithuania 18.0 GWh in both; Belgium, Denmark,
     Finland within 2%; Germany 4,541 against 4,609 GWh). Only data
     centres with at least 500 kW of IT (300 kW in Germany) must report, and
     many do not. Ledger: research/UPDATE-2026-12-14-eu-dashboard.md.
   - world: IEA estimates for 2025 by region, with governments' own figures. */
window.DOSSIER = {
  updated: "December 2026",

  eu: { rep: 1080, gwh: 27206, mw: 5592.10, heatReused: 1.8 },

  /* GISCO code → [name, data centres that reported, energy they reported
     (GWh), IT power they reported (MW), the year the figures cover].
     null energy and power: the Commission does not show figures for so few
     data centres. Ireland (all null) is not on the dashboard at all.
     0 with no year: no data centre on record for 2025 or 2024. */
  countries: {
    AT: ["Austria", 27, 400.07, 74.26, "2025"],
    BE: ["Belgium", 20, 1990.91, 341.39, "2025"],
    BG: ["Bulgaria", 3, 24.29, 4.06, "2024"],
    HR: ["Croatia", 1, null, null, "2024"],
    CY: ["Cyprus", 2, null, null, "2025"],
    CZ: ["Czechia", 4, 32.49, 3.51, "2024"],
    DK: ["Denmark", 27, 1183.54, 322.24, "2025"],
    EE: ["Estonia", 3, 14.25, 1.47, "2024"],
    FI: ["Finland", 32, 1643.34, 375.65, "2025"],
    FR: ["France", 193, 3700.85, 630.21, "2025"],
    DE: ["Germany", 454, 6860.13, 1507.81, "2025"],
    EL: ["Greece", 5, 32.14, 3.29, "2024"],
    HU: ["Hungary", 11, 111.58, 10.12, "2025"],
    IE: ["Ireland", null, null, null, null],
    IT: ["Italy", 42, 863.56, 131.90, "2025"],
    LV: ["Latvia", 0, 0, 0, null],
    LT: ["Lithuania", 3, 17.34, 2.27, "2024"],
    LU: ["Luxembourg", 9, 155.68, 52.11, "2025"],
    MT: ["Malta", 1, null, null, "2025"],
    NL: ["Netherlands", 80, 5676.65, 1123.74, "2025"],
    PL: ["Poland", 44, 638.91, 124.30, "2025"],
    PT: ["Portugal", 8, 78.71, 11.51, "2024"],
    RO: ["Romania", 0, 0, 0, null],
    SK: ["Slovakia", 0, 0, 0, null],
    SI: ["Slovenia", 0, 0, 0, null],
    ES: ["Spain", 40, 852.25, 173.53, "2025"],
    SE: ["Sweden", 71, 2929.71, 698.75, "2025"]
  },
  notes: {
    DE: "German data centres from 300 kW up must report under a national law of 2023.",
    NL: "For 2024, 61 Dutch data centres reported 0.9TWh; for 2025, 80 reported 5.7TWh, as much as the national statisticians count for all the country's data centres.",
    IE: "Ireland's data centres are not on the Commission's dashboard. In the first round, 18 reported using 1.4TWh in 2023; Ireland's statisticians metered 7.7TWh in 2025."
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
     regions: the IEA's estimates of data-centre electricity in 2025, TWh,
     adding up to its world total of 485. IEA, Key Questions on Energy and AI
     (April 2026), Annex A, Table A.4, column 2025: World 485, United States
     224, North America 229, Central and South America 1.5, Europe 72,
     Africa 1.6, Middle East 1.7, Asia Pacific 173, China 117. Three rows are
     our subtractions (derived: true): Canada and Mexico = 229 − 224; rest of
     Asia-Pacific = 173 − 117; not assigned = 485 minus the IEA's listed
     regions, which by the IEA's own definitions is Russia and Central Asia
     ("Eurasia"). The IEA splits Asia-Pacific further only for 2024 (Japan and
     Korea 22.29, South-East Asia 11.30: chart "Data centre electricity
     consumption in Asia Pacific, 2024", Southeast Asia Energy Outlook 2026),
     so 2025 keeps the rest of Asia-Pacific in one piece.
     Members follow the IEA's Annex B, in GISCO codes (EL = Greece, UK).
     official: the figures national authorities publish themselves (years
     differ), drawn as rings and listed in the table. */
  world: {
    total: 485, year: 2025,
    areas: [
      { key: "am", name: "Americas" }, { key: "eu", name: "Europe" }, { key: "mea", name: "Middle East and Africa" },
      { key: "ap", name: "Asia-Pacific" }, { key: "na", name: "Not assigned" }
    ],
    regions: [
      { key: "us", name: "United States", area: "am", twh: 224, color: "#C53A19", at: [-99, 39], members: ["US", "PR"] },
      { key: "cm", name: "Canada and Mexico", short: "Canada & Mexico", abbr: "Can. & Mex.", area: "am", twh: 5, color: "#E39A82", light: true, derived: true, at: [-104, 58], members: ["CA", "MX"] },
      { key: "la", name: "Latin America", area: "am", twh: 1.5, color: "#F0C4B4", light: true, at: [-60, -12],
        members: ["AR", "BO", "BR", "CL", "CO", "CR", "CU", "DO", "EC", "SV", "GT", "GY", "HT", "HN", "JM", "NI", "PA", "PY", "PE", "SR", "TT", "UY", "VE", "BZ", "BS", "BB", "AG", "DM", "GD", "KN", "LC", "VC", "CW", "AW"] },
      { key: "eu", name: "Europe", area: "eu", twh: 72, color: "#33503D", at: [16, 51],
        note: "The IEA's Europe: the EU plus Britain, Norway, Switzerland, Iceland, Türkiye, Ukraine, Belarus, Moldova, the western Balkans and Israel.",
        members: ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "EL", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
          "AL", "BY", "BA", "GI", "IS", "IL", "XK", "ME", "MK", "NO", "MD", "RS", "CH", "TR", "UA", "UK", "AD", "LI", "MC", "SM", "VA"] },
      { key: "me", name: "Middle East", area: "mea", twh: 1.7, color: "#8C4A2F", at: [46, 25],
        members: ["BH", "IR", "IQ", "JO", "KW", "LB", "OM", "QA", "SA", "SY", "AE", "YE"] },
      { key: "af", name: "Africa", area: "mea", twh: 1.6, color: "#C9906B", light: true, at: [20, 3],
        members: ["DZ", "EG", "LY", "MA", "TN", "EH", "AO", "BJ", "BW", "BF", "BI", "CM", "CV", "CF", "TD", "KM", "CD", "CG", "CI", "DJ", "GQ", "ER", "SZ", "ET", "GA", "GM", "GH", "GN", "GW", "KE", "LS", "LR", "MG", "MW", "ML", "MR", "MU", "MZ", "NA", "NE", "NG", "RW", "ST", "SN", "SC", "SL", "SO", "ZA", "SS", "SD", "TZ", "TG", "UG", "ZM", "ZW"] },
      { key: "cn", name: "China", area: "ap", twh: 117, color: "#302B72", at: [100, 35], members: ["CN", "HK"],
        note: "The government's own figure covers \u201ccomputing-power centres\u201d, which may include more than data centres. It also counts server racks: 13.7 million at the end of 2025." },
      { key: "rap", name: "Rest of Asia-Pacific", short: "Rest of Asia-Pacific", abbr: "Rest of A-P", area: "ap", twh: 56, color: "#5560B8", derived: true, at: [78, 17],
        note: "Japan, Korea, India, South-East Asia, Australia and the rest of the IEA's Asia Pacific outside China. The IEA splits it only for 2024, when Japan and Korea used 22TWh and South-East Asia 11TWh.",
        members: ["JP", "KR", "BN", "KH", "ID", "LA", "MY", "MM", "PH", "SG", "TH", "VN",
          "IN", "AU", "NZ", "TW", "PK", "BD", "LK", "NP", "BT", "MV", "MN", "KP", "PG", "FJ", "SB", "VU", "NC", "TL", "AF", "MO"] },
      { key: "na", name: "Russia and Central Asia", short: "Russia & Central Asia", abbr: "Rus. & C. Asia", area: "na", twh: 6.2, color: "#B9AA89", light: true, derived: true, at: [92, 62],
        note: "The IEA does not list this region; 6.2TWh is what its world total leaves unassigned. No government here publishes a figure.",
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
