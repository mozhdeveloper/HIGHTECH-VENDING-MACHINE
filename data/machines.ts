// The machine range. Specs come from the manufacturer's catalog (November 2026).
// `payment`: null = not stated in the catalog; [] = paid at the main machine it is attached to.
// `standing` and `floor` say how much of the photo the machine fills, so photos can be shown to scale.

export type Family = "drinks" | "cabinets" | "lockers" | "attractions";
export type Payment = "QR code" | "Card" | "Cash";
export type Photo = {
  finish: string;
  src: string;
  width: number;
  height: number;
  standing: number;
  floor: number;
  size: string;
  weight: string;
};
export type Machine = {
  slug: string;
  code: string;
  name: string;
  family: Family;
  photos: Photo[];
  capacity: string;
  stock: string | null;
  payment: Payment[] | null;
  screen: string | null;
  temperature: string | null;
  extra: [string, string][];
};

export const FAMILIES: { id: Family; name: string; summary: string }[] = [
  {
    id: "drinks",
    name: "Snack and drink machines",
    summary: "Spring lanes behind glass for bottles, cans, boxes and bags. Chilled, with optional cash payment and add-on cabinets.",
  },
  {
    id: "cabinets",
    name: "Smart cabinets and freezers",
    summary: "Fridge-style cabinets with a door customers open themselves. Freezer versions hold ice cream.",
  },
  {
    id: "lockers",
    name: "Lockers",
    summary: "Separate doors for items that don't fit a spring lane, from medical supplies to groceries.",
  },
  {
    id: "attractions",
    name: "Attractions",
    summary: "A fortune-telling machine and a newspaper photo booth for scenic and visitor areas.",
  },
];

export const MACHINES: Machine[] = [
  {
    "slug": "ht-n36",
    "code": "HT-N36",
    "name": "36-lane machine with card reader",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n36-black.webp",
        "width": 476,
        "height": 1000,
        "standing": 0.936,
        "floor": 0.033,
        "size": "605 × 835 × 2020 mm",
        "weight": "188 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n36-blue.webp",
        "width": 469,
        "height": 1000,
        "standing": 0.936,
        "floor": 0.031,
        "size": "600 × 832 × 2020 mm",
        "weight": "171 kg"
      }
    ],
    "capacity": "180–360 items",
    "stock": "36 lanes",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "Card reader screen",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n36-s8",
    "code": "HT-N36-S8",
    "name": "36-lane machine with 8″ screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n36-s8-black.webp",
        "width": 473,
        "height": 1000,
        "standing": 0.928,
        "floor": 0.034,
        "size": "605 × 835 × 2020 mm",
        "weight": "188 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n36-s8-blue.webp",
        "width": 475,
        "height": 1000,
        "standing": 0.934,
        "floor": 0.032,
        "size": "600 × 832 × 2020 mm",
        "weight": "171 kg"
      }
    ],
    "capacity": "180–360 items",
    "stock": "36 lanes",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "8″",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n36-s10",
    "code": "HT-N36-S10",
    "name": "36-lane machine with 10″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n36-s10-black.webp",
        "width": 481,
        "height": 1000,
        "standing": 0.932,
        "floor": 0.034,
        "size": "605 × 835 × 2020 mm",
        "weight": "188 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n36-s10-blue.webp",
        "width": 475,
        "height": 1000,
        "standing": 0.932,
        "floor": 0.033,
        "size": "600 × 832 × 2020 mm",
        "weight": "171 kg"
      }
    ],
    "capacity": "180–360 items",
    "stock": "36 lanes",
    "payment": [
      "QR code"
    ],
    "screen": "10″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n36-s8c",
    "code": "HT-N36-S8C",
    "name": "36-lane machine that takes cash",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n36-s8c-black.webp",
        "width": 561,
        "height": 1000,
        "standing": 0.929,
        "floor": 0.035,
        "size": "820 × 835 × 2008 mm",
        "weight": "204 kg"
      }
    ],
    "capacity": "180–360 items",
    "stock": "36 lanes",
    "payment": [
      "QR code",
      "Card",
      "Cash"
    ],
    "screen": "8″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n36-a",
    "code": "HT-N36-A",
    "name": "36-lane add-on cabinet",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n36-a-black.webp",
        "width": 473,
        "height": 1000,
        "standing": 0.933,
        "floor": 0.034,
        "size": "605 × 825 × 2015 mm",
        "weight": "188 kg"
      }
    ],
    "capacity": "180–360 items",
    "stock": "36 lanes",
    "payment": [],
    "screen": null,
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60",
    "code": "HT-N60",
    "name": "60-lane machine with card reader",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-black.webp",
        "width": 619,
        "height": 1000,
        "standing": 0.926,
        "floor": 0.037,
        "size": "935 × 835 × 2020 mm",
        "weight": "222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-blue.webp",
        "width": 622,
        "height": 1000,
        "standing": 0.925,
        "floor": 0.036,
        "size": "930 × 832 × 1980 mm",
        "weight": "202 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "Card reader screen",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60-s8",
    "code": "HT-N60-S8",
    "name": "60-lane machine with 8″ screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-s8-black.webp",
        "width": 647,
        "height": 1000,
        "standing": 0.935,
        "floor": 0.031,
        "size": "935 × 835 × 2020 mm",
        "weight": "222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-s8-blue.webp",
        "width": 632,
        "height": 1000,
        "standing": 0.966,
        "floor": 0.034,
        "size": "930 × 832 × 1980 mm",
        "weight": "202 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "8″",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60-s10",
    "code": "HT-N60-S10",
    "name": "60-lane machine with 10″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-s10-black.webp",
        "width": 615,
        "height": 1000,
        "standing": 0.931,
        "floor": 0.036,
        "size": "933 × 833 × 1980 mm",
        "weight": "222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-s10-blue.webp",
        "width": 615,
        "height": 1000,
        "standing": 0.931,
        "floor": 0.036,
        "size": "930 × 832 × 1980 mm",
        "weight": "202 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [
      "QR code"
    ],
    "screen": "10″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60-s15-6",
    "code": "HT-N60-S15.6",
    "name": "60-lane machine with 15.6″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-s15-6-black.webp",
        "width": 751,
        "height": 1000,
        "standing": 0.927,
        "floor": 0.037,
        "size": "1235 × 830 × 1970 mm",
        "weight": "266 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-s15-6-blue.webp",
        "width": 763,
        "height": 1000,
        "standing": 0.92,
        "floor": 0.041,
        "size": "1235 × 835 × 1970 mm",
        "weight": "210 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [
      "QR code",
      "Card",
      "Cash"
    ],
    "screen": "15.6″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "45 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60-s21-5",
    "code": "HT-N60-S21.5",
    "name": "60-lane machine with 21.5″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-s21-5-black.webp",
        "width": 808,
        "height": 1000,
        "standing": 0.926,
        "floor": 0.033,
        "size": "1355 × 830 × 1970 mm",
        "weight": "305 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-s21-5-blue.webp",
        "width": 786,
        "height": 948,
        "standing": 0.918,
        "floor": 0.044,
        "size": "1355 × 835 × 1970 mm",
        "weight": "270.5 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [
      "QR code",
      "Card",
      "Cash"
    ],
    "screen": "21.5″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "45 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n60-a",
    "code": "HT-N60-A",
    "name": "60-lane add-on cabinet",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n60-a-black.webp",
        "width": 613,
        "height": 1000,
        "standing": 0.932,
        "floor": 0.035,
        "size": "933 × 822 × 1975 mm",
        "weight": "222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n60-a-blue.webp",
        "width": 613,
        "height": 1000,
        "standing": 0.927,
        "floor": 0.039,
        "size": "930 × 825 × 1970 mm",
        "weight": "202 kg"
      }
    ],
    "capacity": "300–600 items",
    "stock": "60 lanes",
    "payment": [],
    "screen": null,
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n120-s10",
    "code": "HT-N120-S10",
    "name": "120-lane pair with 10″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n120-s10-black.webp",
        "width": 1011,
        "height": 1000,
        "standing": 0.914,
        "floor": 0.043,
        "size": "1866 × 833 × 1980 mm",
        "weight": "222 + 222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n120-s10-blue.webp",
        "width": 1023,
        "height": 1000,
        "standing": 0.916,
        "floor": 0.04,
        "size": "1860 × 832 × 1980 mm",
        "weight": "202 + 202 kg"
      }
    ],
    "capacity": "600–1,200 items",
    "stock": "120 lanes",
    "payment": [
      "QR code"
    ],
    "screen": "10″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 + 35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n120-s15-6",
    "code": "HT-N120-S15.6",
    "name": "120-lane pair with 15.6″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n120-s15-6-black.webp",
        "width": 1092,
        "height": 966,
        "standing": 0.907,
        "floor": 0.05,
        "size": "2168 × 830 × 1975 mm",
        "weight": "266 + 222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n120-s15-6-blue.webp",
        "width": 1056,
        "height": 912,
        "standing": 0.905,
        "floor": 0.049,
        "size": "2165 × 835 × 1970 mm",
        "weight": "210 + 202 kg"
      }
    ],
    "capacity": "600–1,200 items",
    "stock": "120 lanes",
    "payment": [
      "QR code",
      "Card",
      "Cash"
    ],
    "screen": "15.6″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "45 + 35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-n120-s21-5",
    "code": "HT-N120-S21.5",
    "name": "120-lane pair with 21.5″ touch screen",
    "family": "drinks",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-n120-s21-5-black.webp",
        "width": 1122,
        "height": 936,
        "standing": 0.904,
        "floor": 0.048,
        "size": "2288 × 830 × 1975 mm",
        "weight": "305 + 222 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-n120-s21-5-blue.webp",
        "width": 1056,
        "height": 876,
        "standing": 0.901,
        "floor": 0.051,
        "size": "2285 × 835 × 1970 mm",
        "weight": "270.5 + 202 kg"
      }
    ],
    "capacity": "600–1,200 items",
    "stock": "120 lanes",
    "payment": [
      "QR code",
      "Card",
      "Cash"
    ],
    "screen": "21.5″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C, 500 W"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "45 + 35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c520",
    "code": "HT-C520",
    "name": "520 L smart cabinet",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Blue",
        "src": "/machines/ht-c520-blue.webp",
        "width": 526,
        "height": 1000,
        "standing": 0.92,
        "floor": 0.043,
        "size": "700 × 725 × 2010 mm",
        "weight": "106 kg"
      }
    ],
    "capacity": "432 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c520-s8",
    "code": "HT-C520-S8",
    "name": "520 L smart cabinet with 8″ touch screen",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Blue",
        "src": "/machines/ht-c520-s8-blue.webp",
        "width": 495,
        "height": 1000,
        "standing": 0.924,
        "floor": 0.036,
        "size": "700 × 725 × 2010 mm",
        "weight": "106 kg"
      }
    ],
    "capacity": "432 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "8″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c570",
    "code": "HT-C570",
    "name": "570 L smart cabinet",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-c570-black.webp",
        "width": 509,
        "height": 1000,
        "standing": 0.916,
        "floor": 0.042,
        "size": "700 × 730 × 2005 mm",
        "weight": "105 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-c570-blue.webp",
        "width": 504,
        "height": 984,
        "standing": 0.915,
        "floor": 0.043,
        "size": "700 × 730 × 2005 mm",
        "weight": "105 kg"
      }
    ],
    "capacity": "432 bottles",
    "stock": "6 shelves",
    "payment": [
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "40 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c570-s10",
    "code": "HT-C570-S10",
    "name": "570 L smart cabinet with 10.1″ touch screen",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-c570-s10-black.webp",
        "width": 507,
        "height": 987,
        "standing": 0.906,
        "floor": 0.052,
        "size": "700 × 730 × 2005 mm",
        "weight": "105 kg"
      },
      {
        "finish": "Blue",
        "src": "/machines/ht-c570-s10-blue.webp",
        "width": 495,
        "height": 957,
        "standing": 0.903,
        "floor": 0.06,
        "size": "700 × 730 × 2005 mm",
        "weight": "105 kg"
      }
    ],
    "capacity": "432 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "10.1″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "360 W"
      ],
      [
        "Power at room temperature",
        "40 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c1000",
    "code": "HT-C1000",
    "name": "1000 L two-door smart cabinet",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Blue",
        "src": "/machines/ht-c1000-blue.webp",
        "width": 791,
        "height": 1000,
        "standing": 0.92,
        "floor": 0.04,
        "size": "1400 × 725 × 2010 mm",
        "weight": "206 kg"
      }
    ],
    "capacity": "864 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "720 W"
      ],
      [
        "Power at room temperature",
        "70 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c1000-s8",
    "code": "HT-C1000-S8",
    "name": "1000 L two-door smart cabinet with 8″ touch screen",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Blue",
        "src": "/machines/ht-c1000-s8-blue.webp",
        "width": 797,
        "height": 1000,
        "standing": 0.913,
        "floor": 0.044,
        "size": "1400 × 725 × 2010 mm",
        "weight": "197 kg"
      }
    ],
    "capacity": "864 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "8″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "720 W"
      ],
      [
        "Power at room temperature",
        "70 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c1130",
    "code": "HT-C1130",
    "name": "1130 L two-door smart cabinet",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-c1130-black.webp",
        "width": 763,
        "height": 1000,
        "standing": 0.918,
        "floor": 0.04,
        "size": "1300 × 730 × 2005 mm",
        "weight": "181 kg"
      }
    ],
    "capacity": "768 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "550 W"
      ],
      [
        "Power at room temperature",
        "70 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c1130-s8",
    "code": "HT-C1130-S8",
    "name": "1130 L two-door smart cabinet with 8″ touch screen",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-c1130-s8-black.webp",
        "width": 761,
        "height": 1000,
        "standing": 0.918,
        "floor": 0.043,
        "size": "1300 × 730 × 2005 mm",
        "weight": "181 kg"
      }
    ],
    "capacity": "768 bottles",
    "stock": "6 shelves",
    "payment": [
      "QR code",
      "Card"
    ],
    "screen": "8″ touch",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "550 W"
      ],
      [
        "Power at room temperature",
        "70 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-c1130-m",
    "code": "HT-C1130-M",
    "name": "1130 L two-door smart cabinet, one shared terminal",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-c1130-m-black.webp",
        "width": 755,
        "height": 1000,
        "standing": 0.918,
        "floor": 0.041,
        "size": "1300 × 730 × 2005 mm",
        "weight": "180 kg"
      }
    ],
    "capacity": "864 bottles",
    "stock": "6 shelves",
    "payment": [
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "4–10 °C",
    "extra": [
      [
        "Heating",
        "20–30 °C"
      ],
      [
        "Cooling power",
        "550 W"
      ],
      [
        "Power at room temperature",
        "70 W"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-f270",
    "code": "HT-F270",
    "name": "270 L freezer cabinet",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Black",
        "src": "/machines/ht-f270-black.webp",
        "width": 443,
        "height": 1000,
        "standing": 0.911,
        "floor": 0.049,
        "size": "600 × 650 × 1960 mm",
        "weight": "125 kg"
      },
      {
        "finish": "Mint",
        "src": "/machines/ht-f270-mint.webp",
        "width": 451,
        "height": 1000,
        "standing": 0.902,
        "floor": 0.055,
        "size": "600 × 650 × 1960 mm",
        "weight": "125 kg"
      }
    ],
    "capacity": "300 items",
    "stock": "6 shelves",
    "payment": [
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "−25 to −18 °C",
    "extra": [
      [
        "Cooling power",
        "600 W"
      ],
      [
        "Power at room temperature",
        "35 W"
      ],
      [
        "Made for",
        "Ice cream"
      ]
    ]
  },
  {
    "slug": "ht-f120",
    "code": "HT-F120",
    "name": "120 L ice cream chest",
    "family": "cabinets",
    "photos": [
      {
        "finish": "Printed",
        "src": "/machines/ht-f120-printed.webp",
        "width": 739,
        "height": 1000,
        "standing": 0.935,
        "floor": 0.043,
        "size": "600 × 720 × 1130 mm",
        "weight": "43 kg"
      }
    ],
    "capacity": "100 items",
    "stock": null,
    "payment": [
      "Card"
    ],
    "screen": "Payment terminal",
    "temperature": "−23 to 0 °C",
    "extra": [
      [
        "Cooling power",
        "180 W"
      ],
      [
        "Power at room temperature",
        "45 W"
      ],
      [
        "Made for",
        "Ice cream"
      ]
    ]
  },
  {
    "slug": "ht-l18",
    "code": "HT-L18",
    "name": "18-door locker",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l18-white.webp",
        "width": 640,
        "height": 1000,
        "standing": 0.93,
        "floor": 0.036,
        "size": "1125 × 330 × 1955 mm",
        "weight": "89 kg"
      }
    ],
    "capacity": "18 compartments",
    "stock": null,
    "payment": null,
    "screen": null,
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "245 × 280 × 394, 356 × 285 × 394, 318 × 285 × 228, 232 × 285 × 215 and 232 × 285 × 293 mm"
      ],
      [
        "Power at room temperature",
        "50 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-l27",
    "code": "HT-L27",
    "name": "27-door locker",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l27-white.webp",
        "width": 630,
        "height": 1000,
        "standing": 0.925,
        "floor": 0.041,
        "size": "1125 × 330 × 1955 mm",
        "weight": "99 kg"
      }
    ],
    "capacity": "27 compartments",
    "stock": null,
    "payment": null,
    "screen": null,
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "230 × 280 × 175 and 318 × 285 × 280 mm"
      ],
      [
        "Power at room temperature",
        "50 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-l35-s8",
    "code": "HT-L35-S8",
    "name": "35-door locker with 8″ screen",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l35-s8-white.webp",
        "width": 720,
        "height": 1000,
        "standing": 0.924,
        "floor": 0.035,
        "size": "1200 × 400 × 1817 mm",
        "weight": "99 kg"
      }
    ],
    "capacity": "35 compartments",
    "stock": null,
    "payment": [
      "QR code"
    ],
    "screen": "8″",
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "257 × 372 × 155, 131 × 372 × 143, 200 × 372 × 153 and 351 × 372 × 213 mm"
      ],
      [
        "Power at room temperature",
        "115 W"
      ],
      [
        "Card payment",
        "Optional"
      ],
      [
        "Made for",
        "Medical supplies"
      ]
    ]
  },
  {
    "slug": "ht-l35-s15-6",
    "code": "HT-L35-S15.6",
    "name": "35-door locker with 15.6″ screen",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l35-s15-6-white.webp",
        "width": 733,
        "height": 1000,
        "standing": 0.923,
        "floor": 0.037,
        "size": "1200 × 400 × 1817 mm",
        "weight": "99 kg"
      }
    ],
    "capacity": "35 compartments",
    "stock": null,
    "payment": [
      "QR code"
    ],
    "screen": "15.6″",
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "257 × 372 × 155, 131 × 372 × 143, 200 × 372 × 153 and 351 × 372 × 213 mm"
      ],
      [
        "Power at room temperature",
        "115 W"
      ],
      [
        "Card payment",
        "Optional"
      ],
      [
        "Made for",
        "Medical supplies"
      ]
    ]
  },
  {
    "slug": "ht-l40",
    "code": "HT-L40",
    "name": "40-door locker",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l40-white.webp",
        "width": 627,
        "height": 1000,
        "standing": 0.936,
        "floor": 0.033,
        "size": "1125 × 330 × 1955 mm",
        "weight": "110 kg"
      }
    ],
    "capacity": "40 compartments",
    "stock": null,
    "payment": null,
    "screen": null,
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "180 × 285 × 160 mm"
      ],
      [
        "Power at room temperature",
        "80 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-l40-c",
    "code": "HT-L40-C",
    "name": "40-door locker with clear doors",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l40-c-white.webp",
        "width": 538,
        "height": 1000,
        "standing": 0.939,
        "floor": 0.032,
        "size": "900 × 330 × 1955 mm",
        "weight": "87 kg"
      }
    ],
    "capacity": "40 compartments",
    "stock": null,
    "payment": null,
    "screen": null,
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "180 × 280 × 125 mm"
      ],
      [
        "Power at room temperature",
        "100 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-l60-c",
    "code": "HT-L60-C",
    "name": "60-door locker with clear doors",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l60-c-white.webp",
        "width": 525,
        "height": 1000,
        "standing": 0.938,
        "floor": 0.03,
        "size": "900 × 330 × 1955 mm",
        "weight": "96 kg"
      }
    ],
    "capacity": "60 compartments",
    "stock": null,
    "payment": null,
    "screen": null,
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "80 × 280 × 105 and 180 × 280 × 125 mm"
      ],
      [
        "Power at room temperature",
        "110 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-l27-s21-5",
    "code": "HT-L27-S21.5",
    "name": "27-door locker wall with 21.5″ touch screen",
    "family": "lockers",
    "photos": [
      {
        "finish": "White",
        "src": "/machines/ht-l27-s21-5-white.webp",
        "width": 1186,
        "height": 1000,
        "standing": 0.94,
        "floor": 0.014,
        "size": "2220 × 524 × 1860 mm",
        "weight": "70 + 105 + 105 kg"
      }
    ],
    "capacity": "27 compartments",
    "stock": null,
    "payment": [
      "QR code"
    ],
    "screen": "21.5″ touch",
    "temperature": null,
    "extra": [
      [
        "Compartment sizes (W × D × H)",
        "339 × 350 × 426, 339 × 190 × 426 and 337 × 350 × 426 mm"
      ],
      [
        "Power at room temperature",
        "35 W main cabinet, 60 W each side cabinet"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Face recognition payment",
        "Optional"
      ]
    ]
  },
  {
    "slug": "ht-a1",
    "code": "HT-A1",
    "name": "Fortune-telling machine",
    "family": "attractions",
    "photos": [
      {
        "finish": "Red",
        "src": "/machines/ht-a1-red.webp",
        "width": 496,
        "height": 1000,
        "standing": 0.927,
        "floor": 0.038,
        "size": "600 × 895 × 1980 mm",
        "weight": "90 kg"
      }
    ],
    "capacity": "800 fortune sticks",
    "stock": null,
    "payment": [
      "QR code"
    ],
    "screen": "10.1″ touch",
    "temperature": null,
    "extra": [
      [
        "Rated power",
        "100 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  },
  {
    "slug": "ht-a2",
    "code": "HT-A2",
    "name": "Newspaper photo booth",
    "family": "attractions",
    "photos": [
      {
        "finish": "Yellow",
        "src": "/machines/ht-a2-yellow.webp",
        "width": 877,
        "height": 1000,
        "standing": 0.919,
        "floor": 0.045,
        "size": "1040 × 875 × 2180 mm",
        "weight": "200 kg"
      }
    ],
    "capacity": "200 sheets of A3 paper",
    "stock": null,
    "payment": [
      "Card"
    ],
    "screen": "27″",
    "temperature": null,
    "extra": [
      [
        "Heating",
        "12–22 °C, 500 W"
      ],
      [
        "Standby power",
        "200 W"
      ],
      [
        "Power while printing",
        "1000 W"
      ],
      [
        "Voltage",
        "220 V, 50 Hz"
      ],
      [
        "Works in",
        "5–32 °C"
      ]
    ]
  }
];

export const findMachine = (slug: string) => MACHINES.find((m) => m.slug === slug);
export const inFamily = (family: Family) => MACHINES.filter((m) => m.family === family);
