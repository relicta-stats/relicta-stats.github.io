const months = [
  {
    "month": "Январь",
    "unique": 13,
    "peak": 13,
    "completed": 9,
    "registrations": 1
  },
  {
    "month": "Февраль",
    "unique": 16,
    "peak": 14,
    "completed": 11,
    "registrations": 1
  },
  {
    "month": "Март",
    "unique": 20,
    "peak": 16,
    "completed": 13,
    "registrations": 2
  },
  {
    "month": "Апрель",
    "unique": 25,
    "peak": 23,
    "completed": 14,
    "registrations": 6
  },
  {
    "month": "Май",
    "unique": 36,
    "peak": 29,
    "completed": 14,
    "registrations": 13
  },
  {
    "month": "Июнь",
    "unique": 23,
    "peak": 18,
    "completed": 14,
    "registrations": 6
  },
  {
    "month": "Июль",
    "unique": 34,
    "peak": 25,
    "completed": 12,
    "registrations": 10
  },
  {
    "month": "Август",
    "unique": 55,
    "peak": 27,
    "completed": 19,
    "registrations": 25
  },
  {
    "month": "Сентябрь",
    "unique": 29,
    "peak": 25,
    "completed": 12,
    "registrations": 6
  },
  {
    "month": "Октябрь",
    "unique": 32,
    "peak": 24,
    "completed": 12,
    "registrations": 7
  },
  {
    "month": "Ноябрь",
    "unique": 28,
    "peak": 23,
    "completed": 12,
    "registrations": 4
  },
  {
    "month": "Декабрь",
    "unique": 27,
    "peak": 22,
    "completed": 13,
    "registrations": 3
  }
];
const modes = [
  {
    "mode": "GMSaloonV2",
    "label": "Злачник",
    "completed": 50,
    "hours": 64.17,
    "uniquePlayers": 107,
    "entries": 746,
    "wiki": "Переполох"
  },
  {
    "mode": "GMExtended",
    "label": "Грязноямск",
    "completed": 34,
    "hours": 54.71,
    "uniquePlayers": 96,
    "entries": 545,
    "wiki": "Роли_Грязноямска"
  },
  {
    "mode": "GMDorm",
    "label": "Спальник",
    "completed": 24,
    "hours": 32.79,
    "uniquePlayers": 59,
    "entries": 279,
    "wiki": "Спальник"
  },
  {
    "mode": "GMBarony",
    "label": "Имение Влага Камней",
    "completed": 12,
    "hours": 14.32,
    "uniquePlayers": 58,
    "entries": 172,
    "wiki": "Имение_Влага_Камней"
  },
  {
    "mode": "GMDetective",
    "label": "Поместье",
    "completed": 12,
    "hours": 8.56,
    "uniquePlayers": 36,
    "entries": 99,
    "wiki": "Детектив"
  },
  {
    "mode": "GMTruba_QuietShift",
    "label": "Труба",
    "completed": 8,
    "hours": 10.88,
    "uniquePlayers": 42,
    "entries": 112,
    "wiki": "Труба"
  },
  {
    "mode": "GMArmy",
    "label": "УРНА",
    "completed": 6,
    "hours": 6.98,
    "uniquePlayers": 33,
    "entries": 77,
    "wiki": "УРНА"
  },
  {
    "mode": "GMTheatre",
    "label": "Калековский Театр",
    "completed": 3,
    "hours": 2.62,
    "uniquePlayers": 26,
    "entries": 41,
    "wiki": "Калековский_Театр"
  },
  {
    "mode": "GMOkopovo",
    "label": "Последний фронт",
    "completed": 3,
    "hours": 2.03,
    "uniquePlayers": 29,
    "entries": 42,
    "wiki": "Режимы_и_роли#:~:text=Последний%20Фронт"
  },
  {
    "mode": "GMHoliday",
    "label": "Застолье в гостях",
    "completed": 3,
    "hours": 4.08,
    "uniquePlayers": 20,
    "entries": 27,
    "wiki": "Застолье_в_гостях"
  }
];
const leaders = {
  "all": [
    [
      "bibizyaka",
      138
    ],
    [
      "melteshonok",
      135
    ],
    [
      "Grizla",
      130
    ],
    [
      "BublkJpeg",
      127
    ],
    [
      "rabotnik",
      123
    ],
    [
      "bugumol",
      97
    ],
    [
      "Ital",
      91
    ],
    [
      "Stepanchik",
      82
    ],
    [
      "TarasBandura",
      63
    ],
    [
      "Geomem",
      57
    ]
  ],
  "fresh": [
    [
      "bugumol",
      97
    ],
    [
      "Stepanchik",
      82
    ],
    [
      "TarasBandura",
      63
    ],
    [
      "Pivnoi",
      57
    ],
    [
      "magiclopata",
      54
    ],
    [
      "NaOH",
      47
    ],
    [
      "Partner671Z",
      40
    ],
    [
      "SADLE",
      38
    ],
    [
      "Apelcin165",
      34
    ],
    [
      "Fox",
      34
    ]
  ],
  "GMSaloonV2": [
    [
      "bibizyaka",
      46
    ],
    [
      "BublkJpeg",
      46
    ],
    [
      "melteshonok",
      46
    ],
    [
      "Grizla",
      41
    ],
    [
      "rabotnik",
      38
    ],
    [
      "bugumol",
      32
    ],
    [
      "Ital",
      32
    ],
    [
      "Stepanchik",
      27
    ],
    [
      "SADLE",
      23
    ],
    [
      "Pivnoi",
      21
    ]
  ],
  "GMExtended": [
    [
      "melteshonok",
      31
    ],
    [
      "BublkJpeg",
      30
    ],
    [
      "bibizyaka",
      29
    ],
    [
      "Grizla",
      29
    ],
    [
      "rabotnik",
      28
    ],
    [
      "bugumol",
      27
    ],
    [
      "Ital",
      26
    ],
    [
      "Stepanchik",
      22
    ],
    [
      "dev1l",
      17
    ],
    [
      "NaOH",
      16
    ]
  ],
  "GMDorm": [
    [
      "bibizyaka",
      23
    ],
    [
      "melteshonok",
      22
    ],
    [
      "rabotnik",
      20
    ],
    [
      "Grizla",
      19
    ],
    [
      "BublkJpeg",
      17
    ],
    [
      "Geomem",
      11
    ],
    [
      "Stepanchik",
      11
    ],
    [
      "bugumol",
      10
    ],
    [
      "magiclopata",
      8
    ],
    [
      "mnenekogda",
      8
    ]
  ],
  "GMBarony": [
    [
      "bibizyaka",
      12
    ],
    [
      "Grizla",
      11
    ],
    [
      "rabotnik",
      11
    ],
    [
      "melteshonok",
      10
    ],
    [
      "BublkJpeg",
      9
    ],
    [
      "bugumol",
      9
    ],
    [
      "Ital",
      9
    ],
    [
      "dev1l",
      7
    ],
    [
      "magiclopata",
      6
    ],
    [
      "Stepanchik",
      5
    ]
  ],
  "GMDetective": [
    [
      "Grizla",
      10
    ],
    [
      "melteshonok",
      8
    ],
    [
      "rabotnik",
      8
    ],
    [
      "bibizyaka",
      6
    ],
    [
      "BublkJpeg",
      5
    ],
    [
      "bugumol",
      5
    ],
    [
      "Stepanchik",
      5
    ],
    [
      "TarasBandura",
      5
    ],
    [
      "Geomem",
      4
    ],
    [
      "Pivnoi",
      4
    ]
  ],
  "GMTruba_QuietShift": [
    [
      "BublkJpeg",
      8
    ],
    [
      "bibizyaka",
      7
    ],
    [
      "melteshonok",
      7
    ],
    [
      "bugumol",
      6
    ],
    [
      "Grizla",
      6
    ],
    [
      "Ital",
      5
    ],
    [
      "rabotnik",
      5
    ],
    [
      "Stepanchik",
      5
    ],
    [
      "NaOH",
      4
    ],
    [
      "phantasmagoria",
      4
    ]
  ],
  "GMArmy": [
    [
      "bibizyaka",
      6
    ],
    [
      "BublkJpeg",
      5
    ],
    [
      "Grizla",
      5
    ],
    [
      "rabotnik",
      5
    ],
    [
      "Ital",
      4
    ],
    [
      "melteshonok",
      4
    ],
    [
      "sol_evoy",
      4
    ],
    [
      "Stepanchik",
      4
    ],
    [
      "bugumol",
      3
    ],
    [
      "HeaveN",
      3
    ]
  ],
  "GMTheatre": [
    [
      "bibizyaka",
      3
    ],
    [
      "BublkJpeg",
      3
    ],
    [
      "Grizla",
      3
    ],
    [
      "Ital",
      3
    ],
    [
      "rabotnik",
      3
    ],
    [
      "Apelcin165",
      2
    ],
    [
      "bugumol",
      2
    ],
    [
      "melteshonok",
      2
    ],
    [
      "mnenekogda",
      2
    ],
    [
      "phantasmagoria",
      2
    ]
  ],
  "GMOkopovo": [
    [
      "bibizyaka",
      3
    ],
    [
      "BublkJpeg",
      3
    ],
    [
      "Grizla",
      3
    ],
    [
      "melteshonok",
      3
    ],
    [
      "rabotnik",
      3
    ],
    [
      "bugumol",
      2
    ],
    [
      "gorshochek",
      2
    ],
    [
      "Ital",
      2
    ],
    [
      "Apelcin165",
      1
    ],
    [
      "AZAZIN1337",
      1
    ]
  ],
  "GMHoliday": [
    [
      "bibizyaka",
      3
    ],
    [
      "Grizla",
      3
    ],
    [
      "melteshonok",
      2
    ],
    [
      "rabotnik",
      2
    ],
    [
      "sergei_vynaev",
      2
    ],
    [
      "Anarchy",
      1
    ],
    [
      "Apelcin165",
      1
    ],
    [
      "Bor",
      1
    ],
    [
      "BublkJpeg",
      1
    ],
    [
      "bugumol",
      1
    ]
  ]
};
