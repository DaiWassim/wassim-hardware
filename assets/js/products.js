/*
  Shop catalogue. This file can be edited by hand or written by the admin page (admin.html).
  Each product: id, category, brand, condition (new or used), name, price in euros with VAT,
  summary, specs, source {label, url, date, note}, photo {file or src, exact, shows}.
  Photos: file = a Wikimedia Commons file name, src = your own image (https address or assets/img/...).
  Set hidden: true to keep a product here without showing it in the shop.
*/

const SHOP = {
  "name": "Wassim Hardware",
  "orderEmail": "",
  "pricesChecked": "5 December 2026"
};

const CATEGORIES = [
  {"id":"gpu","name":"Graphics cards","one":"Graphics card"},
  {"id":"cpu","name":"Processors","one":"Processor"},
  {"id":"motherboard","name":"Motherboards","one":"Motherboard"},
  {"id":"memory","name":"Memory","one":"Memory"},
  {"id":"storage","name":"Storage","one":"Storage"},
  {"id":"psu","name":"Power supplies","one":"Power supply"},
  {"id":"cooler","name":"CPU coolers","one":"CPU cooler"},
  {"id":"case","name":"Cases","one":"Case"},
  {"id":"monitor","name":"Monitors","one":"Monitor"},
  {"id":"mouse","name":"Mice","one":"Mouse"},
  {"id":"keyboard","name":"Keyboards","one":"Keyboard"},
  {"id":"headset","name":"Headsets","one":"Headset"}
];

const PRODUCTS = [
  {
    "id": "palit-rtx-5090-gamerock",
    "category": "gpu",
    "brand": "Palit",
    "condition": "new",
    "name": "Palit GeForce RTX 5090 GameRock 32 GB",
    "price": 9796.12,
    "summary": "The fastest GeForce card you can buy. It makes sense for 4K at high refresh rates or for heavy 3D and AI work. It is large and hungry, so check your case length and use a 1000 W power supply.",
    "specs": [
      [
        "Memory",
        "32 GB GDDR7"
      ],
      [
        "Board power",
        "575 W"
      ],
      [
        "Power supply advised",
        "1000 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "Pixmania",
      "url": "https://www.pixmania.com/fr/fr/palit-geforce-rtx-5090-gamerock-nvidia-32-go-gddr7-373977.html",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png",
      "exact": true
    },
    "gallery": [
      "Zusatz_Palit_GeForce_RTX_5090_20250531_HOF4277_RAW-Export.png"
    ],
    "short": "RTX 5090",
    "vram": "32 GB GDDR7",
    "power": 575,
    "psuNeed": 1000
  },
  {
    "id": "rtx-5080",
    "category": "gpu",
    "brand": "NVIDIA",
    "condition": "new",
    "name": "GeForce RTX 5080 16 GB",
    "price": 2322.18,
    "summary": "A strong 4K card at about a quarter of the price of a 5090. We supply the MSI Inspire 3X OC version.",
    "specs": [
      [
        "Model supplied",
        "MSI Inspire 3X OC"
      ],
      [
        "Memory",
        "16 GB GDDR7"
      ],
      [
        "Board power",
        "360 W"
      ],
      [
        "Power supply advised",
        "850 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "PC Componentes via La Bonne Config",
      "url": "https://labonneconfig.fr/prix-gpu/msi-nvidia-geforce-rtx-5080-16g-inspire-3x-oc-black",
      "date": "5 Dec 2026",
      "note": "Price of the MSI RTX 5080 Inspire 3X OC."
    },
    "photo": {
      "file": "RTX_5080_FE%E9%A6%96%E5%8F%91%E8%AF%84%E6%B5%8B%EF%BC%9A%E8%B5%9B%E5%8D%9A%E5%B7%A5%E8%89%BA%E5%93%81_(2160p_60fps_VP9-128kbit_AAC)-00.02.11.124.png",
      "exact": false,
      "shows": "NVIDIA's Founders Edition, from a review video"
    },
    "gallery": [],
    "short": "RTX 5080",
    "vram": "16 GB GDDR7",
    "power": 360,
    "psuNeed": 850
  },
  {
    "id": "zotac-rtx-5070-solid",
    "category": "gpu",
    "brand": "Zotac",
    "condition": "new",
    "name": "Zotac GeForce RTX 5070 Solid OC 12 GB",
    "price": 949.99,
    "summary": "The sensible new card for 1440p. It draws far less power than the bigger models and fits most builds.",
    "specs": [
      [
        "Memory",
        "12 GB GDDR7"
      ],
      [
        "Board power",
        "250 W"
      ],
      [
        "Power supply advised",
        "650 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "Joybuy via La Bonne Config",
      "url": "https://labonneconfig.fr/cartes-graphiques/rtx-5070",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "KXRORS_S300_SFF_PC_with_GeForce_RTX_5070_Founders_Edition_next_to_NVIDIA_DGX_Spark_2026_dllu.jpg",
      "exact": false,
      "shows": "an RTX 5070 Founders Edition in a small PC build"
    },
    "gallery": [],
    "short": "RTX 5070",
    "vram": "12 GB GDDR7",
    "power": 250,
    "psuNeed": 650
  },
  {
    "id": "rtx-4070-ti",
    "category": "gpu",
    "brand": "NVIDIA",
    "condition": "used",
    "name": "GeForce RTX 4070 Ti 12 GB",
    "price": 750,
    "summary": "A very capable 1440p card bought second-hand. Ask to see it running a benchmark before you pay.",
    "specs": [
      [
        "Memory",
        "12 GB GDDR6X"
      ],
      [
        "Board power",
        "285 W"
      ],
      [
        "Power supply advised",
        "700 W"
      ],
      [
        "Architecture",
        "Ada Lovelace"
      ]
    ],
    "source": {
      "label": "FlipDeal used-price median",
      "url": "https://flipdeal.fr/prix/carte-graphique/rtx-4070",
      "date": "5 Dec 2026",
      "note": "Median asking price of second-hand listings."
    },
    "photo": {
      "file": "RTX_4070_Ti_SUPER_im_Vergleich_mit_anderen_RTX_40er-Karten_(%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan)_001.png",
      "exact": false,
      "shows": "a comparison of RTX 40 series cards, including the 4070 Ti Super"
    },
    "gallery": [],
    "short": "RTX 4070 Ti",
    "vram": "12 GB GDDR6X",
    "power": 285,
    "psuNeed": 700
  },
  {
    "id": "gigabyte-rtx-4070-aero",
    "category": "gpu",
    "brand": "Gigabyte",
    "condition": "used",
    "name": "Gigabyte GeForce RTX 4070 Aero OC 12 GB",
    "price": 650,
    "summary": "White cooler, low power draw and good 1440p performance. A popular second-hand pick.",
    "specs": [
      [
        "Memory",
        "12 GB GDDR6X"
      ],
      [
        "Board power",
        "200 W"
      ],
      [
        "Power supply advised",
        "650 W"
      ],
      [
        "Architecture",
        "Ada Lovelace"
      ]
    ],
    "source": {
      "label": "FlipDeal used-price median",
      "url": "https://flipdeal.fr/prix/carte-graphique/rtx-4070",
      "date": "5 Dec 2026",
      "note": "Median asking price for any second-hand RTX 4070."
    },
    "photo": {
      "file": "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(1).jpg",
      "exact": true
    },
    "gallery": [
      "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(2).jpg",
      "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(3).jpg",
      "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(4).jpg"
    ],
    "short": "RTX 4070",
    "vram": "12 GB GDDR6X",
    "power": 200,
    "psuNeed": 650
  },
  {
    "id": "rtx-3070-ti",
    "category": "gpu",
    "brand": "NVIDIA",
    "condition": "used",
    "name": "GeForce RTX 3070 Ti 8 GB",
    "price": 380,
    "summary": "Still quick at 1080p and 1440p. Its 8 GB of memory is the limit in the newest games, and it uses more power than an RTX 4070.",
    "specs": [
      [
        "Memory",
        "8 GB GDDR6X"
      ],
      [
        "Board power",
        "290 W"
      ],
      [
        "Power supply advised",
        "750 W"
      ],
      [
        "Architecture",
        "Ampere"
      ]
    ],
    "source": {
      "label": "RacingTech used-price median",
      "url": "https://www.racingtech.fr/en/gpu/rtx-3070-ti",
      "date": "5 Dec 2026",
      "note": "30-day median of 136 Leboncoin listings."
    },
    "photo": {
      "file": "MSI_GeForce_RTX_3070_VENTUS_3X_OC.jpg",
      "exact": false,
      "shows": "the MSI RTX 3070 Ventus 3X, the non-Ti card"
    },
    "gallery": [],
    "short": "RTX 3070 Ti",
    "vram": "8 GB GDDR6X",
    "power": 290,
    "psuNeed": 750
  },
  {
    "id": "msi-rtx-3070-ventus",
    "category": "gpu",
    "brand": "MSI",
    "condition": "used",
    "name": "MSI GeForce RTX 3070 Ventus 3X OC 8 GB",
    "price": 335,
    "summary": "A good value 1080p card with a quiet three-fan cooler.",
    "specs": [
      [
        "Memory",
        "8 GB GDDR6"
      ],
      [
        "Board power",
        "220 W"
      ],
      [
        "Power supply advised",
        "650 W"
      ],
      [
        "Architecture",
        "Ampere"
      ]
    ],
    "source": {
      "label": "OKAZ used-price median",
      "url": "https://www.okaz-ia.fr/prix/rtx-3070",
      "date": "5 Dec 2026",
      "note": "Median asking price for any second-hand RTX 3070."
    },
    "photo": {
      "file": "MSI_GeForce_RTX_3070_VENTUS_3X_OC.jpg",
      "exact": true
    },
    "gallery": [],
    "short": "RTX 3070",
    "vram": "8 GB GDDR6",
    "power": 220,
    "psuNeed": 650
  },
  {
    "id": "rtx-3060-ti",
    "category": "gpu",
    "brand": "NVIDIA",
    "condition": "used",
    "name": "GeForce RTX 3060 Ti 8 GB",
    "price": 240,
    "summary": "The cheapest way into this list. Fine for 1080p gaming on a tight budget.",
    "specs": [
      [
        "Memory",
        "8 GB GDDR6"
      ],
      [
        "Board power",
        "200 W"
      ],
      [
        "Power supply advised",
        "600 W"
      ],
      [
        "Architecture",
        "Ampere"
      ]
    ],
    "source": {
      "label": "RacingTech used-price median",
      "url": "https://www.racingtech.fr/fr/gpu/rtx-3060-ti",
      "date": "22 Oct 2026",
      "note": "30-day median of 289 Leboncoin listings."
    },
    "photo": {
      "file": "Zotac_GeForce_RTX_3060_12GB_VRAM_LHR_video_card.jpg",
      "exact": false,
      "shows": "a Zotac RTX 3060 12 GB"
    },
    "gallery": [],
    "short": "RTX 3060 Ti",
    "vram": "8 GB GDDR6",
    "power": 200,
    "psuNeed": 600
  },
  {
    "id": "msi-rtx-5090-gaming-trio",
    "category": "gpu",
    "brand": "MSI",
    "condition": "new",
    "name": "MSI GeForce RTX 5090 Gaming Trio OC 32 GB",
    "price": 8858,
    "summary": "The same RTX 5090 chip as the Palit, with MSI's three-fan cooler. Prices for this chip differ a lot between sellers, so compare before you buy.",
    "specs": [
      [
        "Memory",
        "32 GB GDDR7"
      ],
      [
        "Board power",
        "575 W"
      ],
      [
        "Power supply advised",
        "1000 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "Amazon.fr via La Bonne Config",
      "url": "https://labonneconfig.fr/cartes-graphiques/nvidia-geforce-rtx",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png",
      "exact": false,
      "shows": "the Palit RTX 5090 GameRock, a different make of the same chip"
    },
    "gallery": [],
    "short": "RTX 5090",
    "vram": "32 GB GDDR7",
    "power": 575,
    "psuNeed": 1000
  },
  {
    "id": "inno3d-rtx-5060-ti-16gb-x3",
    "category": "gpu",
    "brand": "INNO3D",
    "condition": "new",
    "name": "INNO3D GeForce RTX 5060 Ti 16 GB X3 OC",
    "price": 915,
    "summary": "The 16 GB version of the 5060 Ti has room for high texture settings at 1080p and 1440p. Three fans keep it quiet.",
    "specs": [
      [
        "Memory",
        "16 GB GDDR7"
      ],
      [
        "Board power",
        "180 W"
      ],
      [
        "Power supply advised",
        "600 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "Alternate via La Bonne Config",
      "url": "https://labonneconfig.fr/cartes-graphiques/nvidia-geforce-rtx",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Nvidia_GeForce_RTX_5060_Ti_16GB,_PNY_Overclocked_Dual_Fan,_front.jpg",
      "exact": false,
      "shows": "a PNY RTX 5060 Ti 16 GB, a different make of the same chip"
    },
    "gallery": [],
    "short": "RTX 5060 Ti",
    "vram": "16 GB GDDR7",
    "power": 180,
    "psuNeed": 600
  },
  {
    "id": "asus-rtx-5060-dual-oc",
    "category": "gpu",
    "brand": "ASUS",
    "condition": "new",
    "name": "ASUS Dual GeForce RTX 5060 OC 8 GB",
    "price": 563,
    "summary": "An entry-level new card for 1080p. It supports DLSS 4, which the older RTX 30 cards do not, but it has the same 8 GB of memory.",
    "specs": [
      [
        "Memory",
        "8 GB GDDR7"
      ],
      [
        "Board power",
        "145 W"
      ],
      [
        "Power supply advised",
        "550 W"
      ],
      [
        "Architecture",
        "Blackwell"
      ]
    ],
    "source": {
      "label": "Alternate via La Bonne Config",
      "url": "https://labonneconfig.fr/cartes-graphiques/nvidia-geforce-rtx",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": null,
    "gallery": [],
    "short": "RTX 5060",
    "vram": "8 GB GDDR7",
    "power": 145,
    "psuNeed": 550
  },
  {
    "id": "sapphire-rx-9070-xt-pulse",
    "category": "gpu",
    "brand": "Sapphire",
    "condition": "new",
    "name": "Sapphire Pulse Radeon RX 9070 XT 16 GB",
    "price": 1230,
    "summary": "AMD's fast card for 1440p and 4K, and the one non-NVIDIA graphics card in this shop.",
    "specs": [
      [
        "Memory",
        "16 GB GDDR6"
      ],
      [
        "Board power",
        "304 W"
      ],
      [
        "Power supply advised",
        "750 W"
      ],
      [
        "Architecture",
        "RDNA 4"
      ]
    ],
    "source": {
      "label": "Pixmania, marketplace seller AGEM",
      "url": "https://www.pixmania.com/fr/fr/sapphire-pulse-radeon-rx-9070-xt-amd-16-go-gddr6-396537.html",
      "date": "5 Dec 2026",
      "note": "Delivery adds 4.99 euros. A promo code shown on the page is not counted."
    },
    "photo": {
      "file": "Sapphire_Pulse_Radeon_RX_9070_XT_-_L%C3%BCfter_1.jpg",
      "exact": true
    },
    "gallery": [],
    "short": "RX 9070 XT",
    "vram": "16 GB GDDR6",
    "power": 304,
    "psuNeed": 750
  },
  {
    "id": "ryzen-7-9800x3d",
    "category": "cpu",
    "brand": "AMD",
    "condition": "new",
    "name": "AMD Ryzen 7 9800X3D",
    "price": 389,
    "summary": "Eight cores with extra cache. One of the best processors for games. It comes without a cooler.",
    "specs": [
      [
        "Cores / threads",
        "8 / 16"
      ],
      [
        "Socket",
        "AM5"
      ],
      [
        "TDP",
        "120 W"
      ],
      [
        "Cooler included",
        "No"
      ]
    ],
    "source": {
      "label": "Amazon.fr, reported by GinjFo",
      "url": "https://www.ginjfo.com/actualites/composants/processeurs/cyber-monday-2026-le-ryzen-7-9800x3d-est-a-359-e-20261130",
      "date": "4 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Video_zum_AMD_Ryzen_7_9800X3D_(ZMASLO)_14.png",
      "exact": false,
      "shows": "a frame from a video review of this processor"
    },
    "gallery": [],
    "socket": "AM5",
    "power": 120
  },
  {
    "id": "ryzen-7-7800x3d",
    "category": "cpu",
    "brand": "AMD",
    "condition": "new",
    "name": "AMD Ryzen 7 7800X3D",
    "price": 299,
    "summary": "The previous gaming Ryzen with extra cache. Still excellent in games, and cheaper than the 9800X3D. It comes without a cooler.",
    "specs": [
      [
        "Cores / threads",
        "8 / 16"
      ],
      [
        "Socket",
        "AM5"
      ],
      [
        "TDP",
        "120 W"
      ],
      [
        "Cooler included",
        "No"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer, lowest of 9 merchants",
      "url": "https://www.comparateur-gamer.fr/processeur/ryzen-7-7800x3d",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Ryzen_7_7800_X3D,_unlocked.jpg",
      "exact": false,
      "shows": "a Ryzen 7 7800X3D chip out of its box"
    },
    "gallery": [],
    "socket": "AM5",
    "power": 120
  },
  {
    "id": "ryzen-5-9600x",
    "category": "cpu",
    "brand": "AMD",
    "condition": "new",
    "name": "AMD Ryzen 5 9600X",
    "price": 149,
    "summary": "Six fast cores for a budget AM5 build. Plenty for an RTX 5060 or RTX 5070. It comes without a cooler.",
    "specs": [
      [
        "Cores / threads",
        "6 / 12"
      ],
      [
        "Socket",
        "AM5"
      ],
      [
        "TDP",
        "65 W"
      ],
      [
        "Cooler included",
        "No"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/amd-ryzen-5-9600x-730143315609",
      "date": "4 Dec 2026",
      "note": "Delivery not stated."
    },
    "photo": {
      "file": "AMD_Ryzen_5_7600_top_IMGP6773_smial_wp.jpg",
      "exact": false,
      "shows": "a Ryzen 5 7600, the previous generation"
    },
    "gallery": [],
    "socket": "AM5",
    "power": 65
  },
  {
    "id": "intel-core-i7-14700k",
    "category": "cpu",
    "brand": "Intel",
    "condition": "new",
    "name": "Intel Core i7-14700K",
    "price": 394.99,
    "summary": "Twenty cores on Intel's LGA1700 socket. Good for games and for work that uses many cores. It runs hot, so give it a large cooler. It comes without one.",
    "specs": [
      [
        "Cores / threads",
        "20 (8 fast, 12 efficient) / 28"
      ],
      [
        "Socket",
        "LGA1700"
      ],
      [
        "Base power",
        "125 W"
      ],
      [
        "Cooler included",
        "No"
      ]
    ],
    "source": {
      "label": "Grosbill via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/intel-core-i7-14700k-3-4-ghz-5032037278485",
      "date": "26 Nov 2026",
      "note": "Free delivery."
    },
    "photo": {
      "file": "Intel_Core_i7-14700K_(INVADERPC).png",
      "exact": true
    },
    "gallery": [],
    "socket": "LGA1700",
    "power": 125
  },
  {
    "id": "msi-b850-tomahawk",
    "category": "motherboard",
    "brand": "MSI",
    "condition": "new",
    "name": "MSI MAG B850 Tomahawk Max WiFi",
    "price": 319.99,
    "summary": "A solid ATX board for Ryzen 7000 and 9000 processors, with Wi-Fi on board.",
    "specs": [
      [
        "Socket",
        "AM5"
      ],
      [
        "Chipset",
        "B850"
      ],
      [
        "Memory",
        "DDR5"
      ],
      [
        "Format",
        "ATX"
      ],
      [
        "Wi-Fi",
        "Yes"
      ]
    ],
    "source": {
      "label": "RueDuCommerce via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/msi+mag+b850+tomahawk+max+wifi.html",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg",
      "exact": false,
      "shows": "an ASUS ROG Strix Z690-A motherboard"
    },
    "gallery": [],
    "socket": "AM5",
    "ramType": "DDR5"
  },
  {
    "id": "msi-pro-z790-p-wifi",
    "category": "motherboard",
    "brand": "MSI",
    "condition": "new",
    "name": "MSI PRO Z790-P WIFI (DDR5)",
    "price": 191.99,
    "summary": "An ATX board for 12th, 13th and 14th generation Intel processors, with DDR5 memory and Wi-Fi.",
    "specs": [
      [
        "Socket",
        "LGA1700"
      ],
      [
        "Chipset",
        "Z790"
      ],
      [
        "Memory",
        "DDR5"
      ],
      [
        "Format",
        "ATX"
      ],
      [
        "Wi-Fi",
        "Yes"
      ]
    ],
    "source": {
      "label": "Fnac via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/msi+pro+z790+p+wifi+ddr5.html",
      "date": "5 Dec 2026",
      "note": "Free delivery at Fnac. Darty lists the same price."
    },
    "photo": {
      "file": "2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg",
      "exact": false,
      "shows": "an ASUS ROG Strix Z690-A motherboard"
    },
    "gallery": [],
    "socket": "LGA1700",
    "ramType": "DDR5"
  },
  {
    "id": "gigabyte-x870-eagle-wifi7",
    "category": "motherboard",
    "brand": "Gigabyte",
    "condition": "new",
    "name": "Gigabyte X870 Eagle WiFi7",
    "price": 219.99,
    "summary": "A current AM5 board with Wi-Fi 7, for Ryzen 7000, 8000 and 9000 processors.",
    "specs": [
      [
        "Socket",
        "AM5"
      ],
      [
        "Chipset",
        "X870"
      ],
      [
        "Memory",
        "DDR5"
      ],
      [
        "Format",
        "ATX"
      ],
      [
        "Wi-Fi",
        "Wi-Fi 7"
      ]
    ],
    "source": {
      "label": "Fnac via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/gigabyte-x870-eagle-wifi7-4719331864996",
      "date": "2 Dec 2026",
      "note": "Free delivery at Fnac. Darty lists the same price."
    },
    "photo": {
      "file": "2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg",
      "exact": false,
      "shows": "an ASUS ROG Strix Z690-A motherboard"
    },
    "gallery": [],
    "socket": "AM5",
    "ramType": "DDR5"
  },
  {
    "id": "corsair-vengeance-rgb-32",
    "category": "memory",
    "brand": "Corsair",
    "condition": "new",
    "name": "Corsair Vengeance RGB 32 GB (2 x 16) DDR5-6000",
    "price": 756.66,
    "summary": "Lit memory at the speed Ryzen likes. RAM prices are very high this year.",
    "specs": [
      [
        "Capacity",
        "32 GB (2 x 16 GB)"
      ],
      [
        "Type",
        "DDR5"
      ],
      [
        "Speed",
        "6000 MT/s"
      ],
      [
        "Lighting",
        "RGB"
      ]
    ],
    "source": {
      "label": "PC Componentes via La Bonne Config",
      "url": "https://labonneconfig.fr/prix-ram/corsair-vengeance-rgb-32-go-kit-2x16go-ddr5-6000-mhz-496069",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "2023_Pami%C4%99ci_Corsair_Vengeance_RGB.jpg",
      "exact": false,
      "shows": "Corsair Vengeance RGB modules, possibly another version"
    },
    "gallery": [],
    "ramType": "DDR5"
  },
  {
    "id": "corsair-vengeance-32-cl30",
    "category": "memory",
    "brand": "Corsair",
    "condition": "new",
    "name": "Corsair Vengeance 32 GB (2 x 16) DDR5-6000 CL30",
    "price": 654.5,
    "summary": "Lower latency and a lower price than the lit kit.",
    "specs": [
      [
        "Capacity",
        "32 GB (2 x 16 GB)"
      ],
      [
        "Type",
        "DDR5"
      ],
      [
        "Speed",
        "6000 MT/s"
      ],
      [
        "Latency",
        "CL30"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/ddr5-corsair-vengeance-32-go-2x16go-6000-mhz-cas-30-840006673293",
      "date": "4 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "2023_Pami%C4%99ci_Corsair_Vengeance_RGB.jpg",
      "exact": false,
      "shows": "Corsair Vengeance RGB modules"
    },
    "gallery": [],
    "ramType": "DDR5"
  },
  {
    "id": "kingston-fury-beast-32-cl36",
    "category": "memory",
    "brand": "Kingston",
    "condition": "new",
    "name": "Kingston Fury Beast 32 GB (2 x 16) DDR5-6000 CL36",
    "price": 703.58,
    "summary": "A plain kit at the speed Ryzen likes. Memory prices are very high at the moment, so compare sellers and check again before you order.",
    "specs": [
      [
        "Capacity",
        "32 GB (2 x 16 GB)"
      ],
      [
        "Type",
        "DDR5"
      ],
      [
        "Speed",
        "6000 MT/s"
      ],
      [
        "Latency",
        "CL36"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/kingston-fury-beast-2x16go-32-go-ddr5-6000-mhz-cl36-740617345841",
      "date": "2 Dec 2026",
      "note": "Delivery not stated."
    },
    "photo": null,
    "gallery": [],
    "ramType": "DDR5"
  },
  {
    "id": "kingston-fury-beast-32-cl30",
    "category": "memory",
    "brand": "Kingston",
    "condition": "new",
    "name": "Kingston Fury Beast 32 GB (2 x 16) DDR5-6000 CL30",
    "price": 799,
    "summary": "The lower-latency version of the same kit.",
    "specs": [
      [
        "Capacity",
        "32 GB (2 x 16 GB)"
      ],
      [
        "Type",
        "DDR5"
      ],
      [
        "Speed",
        "6000 MT/s"
      ],
      [
        "Latency",
        "CL30"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/kingston-fury-beast-2x16go-32-go-ddr5-6000-mhz-cl30-740617342994",
      "date": "5 Dec 2026",
      "note": "Delivery not stated. Fnac lists 799.99 euros with free delivery."
    },
    "photo": null,
    "gallery": [],
    "ramType": "DDR5"
  },
  {
    "id": "samsung-990-pro-2tb",
    "category": "storage",
    "brand": "Samsung",
    "condition": "new",
    "name": "Samsung 990 PRO 2 TB NVMe SSD",
    "price": 491.99,
    "summary": "A fast PCIe 4.0 drive with room for a big game library.",
    "specs": [
      [
        "Capacity",
        "2 TB"
      ],
      [
        "Interface",
        "PCIe 4.0 x4 NVMe"
      ],
      [
        "Format",
        "M.2 2280"
      ]
    ],
    "source": {
      "label": "PC Componentes",
      "url": "https://www.pccomponentes.fr/disque-dur-ssd-samsung-990-pro-2-to-pcie-4-0-nvme-m-2",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Samsung_MZ-V6P2T0_20170427.jpg",
      "exact": false,
      "shows": "an older Samsung M.2 SSD"
    },
    "gallery": []
  },
  {
    "id": "samsung-990-evo-plus-1tb",
    "category": "storage",
    "brand": "Samsung",
    "condition": "new",
    "name": "Samsung 990 EVO Plus 1 TB NVMe SSD",
    "price": 209.99,
    "summary": "A good-value drive for the system and a few big games.",
    "specs": [
      [
        "Capacity",
        "1 TB"
      ],
      [
        "Interface",
        "PCIe 4.0 x4 NVMe"
      ],
      [
        "Format",
        "M.2 2280"
      ]
    ],
    "source": {
      "label": "Cdiscount via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/samsung-1-to-nvme-gen4-m-2-990-evo-plus-8806095575674",
      "date": "4 Dec 2026",
      "note": "Delivery adds 1.99 euros."
    },
    "photo": {
      "file": "Samsung_MZ-V6P2T0_20170427.jpg",
      "exact": false,
      "shows": "an older Samsung M.2 SSD"
    },
    "gallery": []
  },
  {
    "id": "wd-black-sn850x-2tb",
    "category": "storage",
    "brand": "Western Digital",
    "condition": "new",
    "name": "WD Black SN850X 2 TB NVMe SSD",
    "price": 446.56,
    "summary": "A fast PCIe 4.0 drive made for games. Sellers' prices vary a lot, so compare before you order.",
    "specs": [
      [
        "Capacity",
        "2 TB"
      ],
      [
        "Interface",
        "PCIe 4.0 x4 NVMe"
      ],
      [
        "Format",
        "M.2 2280"
      ],
      [
        "Read speed",
        "up to 7,300 MB/s"
      ]
    ],
    "source": {
      "label": "Pixmania marketplace via Kulturegeek",
      "url": "https://kulturegeek.fr/comparateur/produit/wd-black-sn850x-nvme-ssd-2-to-jusqu-a-7300-6600-mo-s-m-2-2280-pcie-gen-4-0-haute-performance-gaming-40147",
      "date": "5 Dec 2026",
      "note": "Other sellers on that page ask 487.60 to 613.87 euros."
    },
    "photo": {
      "file": "Western_Digital_SN850X_NVME_solid_state_drive_8TB_front_side.jpg",
      "exact": false,
      "shows": "the 8 TB version of this drive"
    },
    "gallery": []
  },
  {
    "id": "bequiet-pp13m-850",
    "category": "psu",
    "brand": "be quiet!",
    "condition": "new",
    "name": "be quiet! Pure Power 13 M 850 W",
    "price": 118.73,
    "summary": "Modular, 80 Plus Gold and quiet. Enough for every card here except the RTX 5090.",
    "specs": [
      [
        "Power",
        "850 W"
      ],
      [
        "Efficiency",
        "80 Plus Gold"
      ],
      [
        "Cables",
        "Modular"
      ],
      [
        "Standard",
        "ATX 3.1"
      ]
    ],
    "source": {
      "label": "Amazon.fr via leDénicheur",
      "url": "https://ledenicheur.fr/product.php?p=14967362",
      "date": "seen 5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Be_quiet!_BQT_S6-SYS-UA-550W-1196.jpg",
      "exact": false,
      "shows": "an older be quiet! power supply"
    },
    "gallery": [],
    "watts": 850
  },
  {
    "id": "bequiet-pp13m-1000",
    "category": "psu",
    "brand": "be quiet!",
    "condition": "new",
    "name": "be quiet! Pure Power 13 M 1000 W",
    "price": 137.74,
    "summary": "The one to take with an RTX 5090.",
    "specs": [
      [
        "Power",
        "1000 W"
      ],
      [
        "Efficiency",
        "80 Plus Gold"
      ],
      [
        "Cables",
        "Modular"
      ],
      [
        "Standard",
        "ATX 3.1"
      ]
    ],
    "source": {
      "label": "leDénicheur",
      "url": "https://ledenicheur.fr/product.php?p=14967524",
      "date": "seen 5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Full_modular_ATX_power_supply_unit.jpg",
      "exact": false,
      "shows": "a generic modular power supply"
    },
    "gallery": [],
    "watts": 1000
  },
  {
    "id": "corsair-rm750e-2025",
    "category": "psu",
    "brand": "Corsair",
    "condition": "new",
    "name": "Corsair RM750e (2025) 750 W",
    "price": 104.99,
    "summary": "Fully modular and quiet. Enough for an RTX 5070 or an RX 9070 XT. Too small for an RTX 5080 or 5090.",
    "specs": [
      [
        "Power",
        "750 W"
      ],
      [
        "Efficiency",
        "80 Plus Gold"
      ],
      [
        "Cables",
        "Fully modular"
      ],
      [
        "Standard",
        "ATX 3.1"
      ]
    ],
    "source": {
      "label": "RueDuCommerce via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/corsair-rm750e-2025-black-840006691082",
      "date": "4 Dec 2026",
      "note": "Free delivery."
    },
    "photo": null,
    "gallery": [],
    "watts": 750
  },
  {
    "id": "noctua-nh-d15-g2",
    "category": "cooler",
    "brand": "Noctua",
    "condition": "new",
    "name": "Noctua NH-D15 G2",
    "price": 152.99,
    "summary": "A big dual-tower air cooler. Check that your case has the height for it.",
    "specs": [
      [
        "Type",
        "Air, dual tower"
      ],
      [
        "Fans",
        "2 x 140 mm"
      ],
      [
        "Height",
        "168 mm"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/noctua-nh-d15-g2-9010018000405",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "NH-D15_with_classic_fans.jpg",
      "exact": false,
      "shows": "the first NH-D15"
    },
    "gallery": []
  },
  {
    "id": "thermalright-peerless-assassin-120-se",
    "category": "cooler",
    "brand": "Thermalright",
    "condition": "new",
    "name": "Thermalright Peerless Assassin 120 SE, black",
    "price": 44.99,
    "summary": "A twin-tower air cooler at a fraction of the price of the big names. Check that your case has the height for it.",
    "specs": [
      [
        "Type",
        "Air, dual tower"
      ],
      [
        "Fan size",
        "120 mm"
      ],
      [
        "Sockets",
        "AM5, AM4, LGA1700"
      ]
    ],
    "source": {
      "label": "RueDuCommerce via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/thermalright-peerless-assassin-120-se-black-814256003759",
      "date": "5 Dec 2026",
      "note": "Free delivery."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "arctic-liquid-freezer-iii-pro-360",
    "category": "cooler",
    "brand": "Arctic",
    "condition": "new",
    "name": "Arctic Liquid Freezer III Pro 360, black",
    "price": 84.29,
    "summary": "A 360 mm all-in-one liquid cooler for processors that run hot. The case needs room for the radiator at the front or top.",
    "specs": [
      [
        "Type",
        "Liquid, 360 mm radiator"
      ],
      [
        "Fans",
        "3 x 120 mm"
      ],
      [
        "Sockets",
        "AM5, LGA1700"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://comparateur-gamer.fr/prix/arctic+liquid+freezer+iii+360.html",
      "date": "5 Dec 2026",
      "note": "Delivery not stated. Grosbill lists 84.99 euros with free delivery."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "fractal-pop-silent",
    "category": "case",
    "brand": "Fractal Design",
    "condition": "new",
    "name": "Fractal Design Pop Silent Solid, black",
    "price": 99.95,
    "summary": "A plain, quiet mid tower with a solid side panel. Check card length before pairing it with a very large GPU.",
    "specs": [
      [
        "Format",
        "Mid tower"
      ],
      [
        "Side panel",
        "Solid"
      ],
      [
        "Colour",
        "Black"
      ]
    ],
    "source": {
      "label": "LDLC",
      "url": "https://www.ldlc.com/fiche/PB00503062.html",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Black_mid_tower_case.jpg",
      "exact": false,
      "shows": "a generic black mid tower"
    },
    "gallery": []
  },
  {
    "id": "nzxt-h5-flow-2024",
    "category": "case",
    "brand": "NZXT",
    "condition": "new",
    "name": "NZXT H5 Flow, black (2024)",
    "price": 79.95,
    "summary": "A mid tower with a mesh front for airflow and a glass side panel. It takes graphics cards up to 410 mm long.",
    "specs": [
      [
        "Format",
        "Mid tower"
      ],
      [
        "Side panel",
        "Tempered glass"
      ],
      [
        "Max graphics card length",
        "410 mm"
      ],
      [
        "Max cooler height",
        "170 mm"
      ],
      [
        "Fans included",
        "2 x 120 mm"
      ]
    ],
    "source": {
      "label": "LDLC",
      "url": "https://www.ldlc.com/fiche/PB00650335.html",
      "date": "6 Dec 2026",
      "note": "In stock when checked."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "asus-xg27acs",
    "category": "monitor",
    "brand": "ASUS",
    "condition": "new",
    "name": "ASUS ROG Strix XG27ACS 27\" QHD",
    "price": 199,
    "summary": "A fast 1440p screen at a very fair price.",
    "specs": [
      [
        "Size",
        "27 inches"
      ],
      [
        "Resolution",
        "2560 x 1440"
      ],
      [
        "Panel",
        "Fast IPS"
      ],
      [
        "Inputs",
        "HDMI, DisplayPort, USB-C"
      ]
    ],
    "source": {
      "label": "Amazon.fr via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/asus-ecran-pc-asus-rog-strix-xg27acs-gen2-27-quad-hd-220hz-4711636382458",
      "date": "27 Nov 2026",
      "note": ""
    },
    "photo": {
      "file": "ASUS_ROG_Strix_XG32VQR_monitor.jpg",
      "exact": false,
      "shows": "the ASUS ROG Strix XG32VQR"
    },
    "gallery": []
  },
  {
    "id": "asus-xg27acmeg",
    "category": "monitor",
    "brand": "ASUS",
    "condition": "new",
    "name": "ASUS ROG Strix XG27ACMEG 27\" QHD 260 Hz",
    "price": 297.16,
    "summary": "For competitive games where refresh rate matters. The stand adjusts in height and pivots.",
    "specs": [
      [
        "Size",
        "27 inches"
      ],
      [
        "Resolution",
        "2560 x 1440"
      ],
      [
        "Refresh rate",
        "260 Hz"
      ],
      [
        "Panel",
        "Fast IPS"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/asus-ecran-pc-asus-rog-strix-xg27acmeg-27-wqhd-260hz-fast-4711636073011",
      "date": "3 Nov 2026",
      "note": ""
    },
    "photo": {
      "file": "ASUS_ROG_Strix_XG32VQR_monitor.jpg",
      "exact": false,
      "shows": "the ASUS ROG Strix XG32VQR"
    },
    "gallery": []
  },
  {
    "id": "msi-mag-274qrfw-e20",
    "category": "monitor",
    "brand": "MSI",
    "condition": "new",
    "name": "MSI MAG 274QRFW E20 27\" QHD 200 Hz, white",
    "price": 209.99,
    "summary": "A white 1440p screen with a fast Rapid IPS panel and a stand that adjusts in height.",
    "specs": [
      [
        "Size",
        "27 inches"
      ],
      [
        "Resolution",
        "2560 x 1440"
      ],
      [
        "Refresh rate",
        "200 Hz"
      ],
      [
        "Panel",
        "Rapid IPS"
      ],
      [
        "Inputs",
        "2 x HDMI, DisplayPort"
      ]
    ],
    "source": {
      "label": "Darty via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/msi-ecran-pc-msi-mag-274qrfw-e20-27-quad-hd-200hz-rapid-4711377368162",
      "date": "2 Dec 2026",
      "note": "Fnac lists the same price with free delivery."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "lg-ultragear-27gs85q-b",
    "category": "monitor",
    "brand": "LG",
    "condition": "new",
    "name": "LG UltraGear 27GS85Q-B 27\" QHD Nano IPS",
    "price": 271.99,
    "summary": "A 1440p Nano IPS screen with wide colour and a height-adjustable stand.",
    "specs": [
      [
        "Size",
        "27 inches"
      ],
      [
        "Resolution",
        "2560 x 1440"
      ],
      [
        "Panel",
        "Nano IPS"
      ],
      [
        "Response time",
        "1 ms"
      ],
      [
        "Inputs",
        "2 x HDMI, DisplayPort"
      ]
    ],
    "source": {
      "label": "PC Componentes via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/lg-ultragear-27gs85q-b-8806096087817",
      "date": "4 Nov 2026",
      "note": "Delivery not stated. This is an older check."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "logitech-g502-hero",
    "category": "mouse",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G502 HERO",
    "price": 35.49,
    "summary": "A wired classic with plenty of buttons and adjustable weights.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Sensor",
        "HERO 25K"
      ],
      [
        "Weights",
        "Adjustable"
      ]
    ],
    "source": {
      "label": "Amazon.fr via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/logitech-g502-hero-filaire-noir-5099206080263",
      "date": "4 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "G502_Hero.jpg",
      "exact": true
    },
    "gallery": [
      "Logitech_G502_Hero.jpg"
    ]
  },
  {
    "id": "razer-deathadder-v3-hs",
    "category": "mouse",
    "brand": "Razer",
    "condition": "new",
    "name": "Razer DeathAdder V3 HyperSpeed",
    "price": 64.99,
    "summary": "A light wireless mouse with a comfortable right-handed shape.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Shape",
        "Right-handed ergonomic"
      ]
    ],
    "source": {
      "label": "Amazon.fr via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/razer-deathadder-v3-hyperspeed-black-8886419334552",
      "date": "16 Nov 2026",
      "note": ""
    },
    "photo": {
      "file": "Razer_abyssus_gaming_mouse_.jpg",
      "exact": false,
      "shows": "the Razer Abyssus"
    },
    "gallery": []
  },
  {
    "id": "razer-naga-v3-pro",
    "category": "mouse",
    "brand": "Razer",
    "condition": "new",
    "name": "Razer Naga V3 Pro",
    "price": 199.95,
    "summary": "For MMO players who want a keypad under the thumb.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Use",
        "MMO and macro heavy games"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/razer+naga+pro.html",
      "date": "5 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Razer_Naga_2014_MMO_Gaming_Mouse_(14714867599).jpg",
      "exact": false,
      "shows": "the 2014 Razer Naga"
    },
    "gallery": []
  },
  {
    "id": "logitech-g-pro-x-superlight-2",
    "category": "mouse",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G PRO X Superlight 2, black",
    "price": 89.99,
    "summary": "A very light wireless mouse for fast shooters.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Weight",
        "About 60 g"
      ],
      [
        "Sensor",
        "HERO 2"
      ]
    ],
    "source": {
      "label": "Boulanger via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/logitech-g-pro-x-superlight-2-black-5099206104532",
      "date": "27 Nov 2026",
      "note": "Free delivery."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "logitech-g305-lightspeed",
    "category": "mouse",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G305 Lightspeed Wireless, black",
    "price": 28.89,
    "summary": "An inexpensive wireless mouse that runs for months on one AA battery.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Sensor",
        "HERO 12K"
      ],
      [
        "Power",
        "1 AA battery"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/souris?marque=Logitech+G",
      "date": "20 Nov 2026",
      "note": "Lowest of 10 offers. Delivery not included."
    },
    "photo": {
      "file": "Une_souris_Logitech_G305..jpg",
      "exact": true
    },
    "gallery": []
  },
  {
    "id": "logitech-g203-lightsync",
    "category": "mouse",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G203 LightSync, black",
    "price": 18.89,
    "summary": "The cheapest mouse in the shop. Simple, wired and lit.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Sensor",
        "8,000 DPI"
      ],
      [
        "Buttons",
        "6"
      ],
      [
        "Lighting",
        "RGB"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/souris?marque=Logitech+G",
      "date": "20 Nov 2026",
      "note": "Lowest of 8 offers. Delivery not included."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "keychron-k4",
    "category": "keyboard",
    "brand": "Keychron",
    "condition": "new",
    "name": "Keychron K4 mechanical keyboard",
    "price": 114.99,
    "summary": "A compact layout that keeps the arrow keys and number pad.",
    "specs": [
      [
        "Layout",
        "96%"
      ],
      [
        "Connection",
        "Wireless and USB-C"
      ],
      [
        "Switches",
        "Mechanical"
      ]
    ],
    "source": {
      "label": "Keychron France",
      "url": "https://keychron.fr/fr/products/keychron-k4-qmk-wireless-mechanical-keyboard-version-3us-ansi-layout",
      "date": "5 Dec 2026",
      "note": "Starting price. Some versions cost more."
    },
    "photo": {
      "file": "Keychron_K4_mechanical_keyboard.jpg",
      "exact": true
    },
    "gallery": []
  },
  {
    "id": "logitech-g915x",
    "category": "keyboard",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G915 X Lightspeed",
    "price": 154.99,
    "summary": "A thin wireless mechanical keyboard with low-profile keys.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Switches",
        "Low-profile mechanical"
      ],
      [
        "Layout",
        "Full size"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/clavier?marque=logitech",
      "date": "16 Oct 2026",
      "note": ""
    },
    "photo": {
      "file": "Logitech_g710+_Gaming_Keybord.JPG",
      "exact": false,
      "shows": "the older Logitech G710+"
    },
    "gallery": []
  },
  {
    "id": "logitech-g512",
    "category": "keyboard",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G512, GX Brown",
    "price": 89.99,
    "summary": "A wired mechanical keyboard with tactile switches.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Switches",
        "GX Brown, tactile"
      ],
      [
        "Layout",
        "Full size"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/clavier?marque=logitech",
      "date": "16 Oct 2026",
      "note": ""
    },
    "photo": {
      "file": "Logitech_Gaming-Keyboard_G15.jpg",
      "exact": false,
      "shows": "the older Logitech G15"
    },
    "gallery": []
  },
  {
    "id": "logitech-g413-tkl-se",
    "category": "keyboard",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G413 TKL SE",
    "price": 46.99,
    "summary": "A compact mechanical keyboard without the number pad, which leaves more desk space for the mouse.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Switches",
        "Kaihua Brown, tactile"
      ],
      [
        "Layout",
        "Tenkeyless"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/clavier?marque=logitech",
      "date": "16 Oct 2026",
      "note": "Kaihua Brown switches. This is an older check."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "logitech-g213",
    "category": "keyboard",
    "brand": "Logitech",
    "condition": "new",
    "name": "Logitech G213 Prodigy",
    "price": 41.99,
    "summary": "A quiet membrane keyboard with a palm rest. Not mechanical.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Switches",
        "Membrane, not mechanical"
      ],
      [
        "Layout",
        "Full size"
      ]
    ],
    "source": {
      "label": "Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/clavier?marque=logitech",
      "date": "16 Oct 2026",
      "note": "This is an older check."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "razer-blackwidow-v4-x",
    "category": "keyboard",
    "brand": "Razer",
    "condition": "new",
    "name": "Razer BlackWidow V4 X, Green switches",
    "price": 109.99,
    "summary": "A full-size mechanical keyboard with loud, clicky switches and six macro keys.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Switches",
        "Razer Green, clicky"
      ],
      [
        "Layout",
        "Full size with 6 macro keys"
      ]
    ],
    "source": {
      "label": "RueDuCommerce via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/razer-blackwidow-v4-x-razer-green-8887910072738",
      "date": "27 Oct 2026",
      "note": "Free delivery. This is an older check."
    },
    "photo": {
      "file": "Razer_Blackwidow_Chroma_1_2017-01-01.jpg",
      "exact": false,
      "shows": "an older Razer BlackWidow Chroma"
    },
    "gallery": []
  },
  {
    "id": "steelseries-nova-7",
    "category": "headset",
    "brand": "SteelSeries",
    "condition": "new",
    "name": "SteelSeries Arctis Nova 7 Wireless Gen 2",
    "price": 139.99,
    "summary": "Wireless headset for PC and consoles.",
    "specs": [
      [
        "Connection",
        "Wireless"
      ],
      [
        "Microphone",
        "Yes"
      ]
    ],
    "source": {
      "label": "Fnac via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/steelseries-arctis-nova-7-wireless-gen-2-black-5707119065597",
      "date": "1 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "SteelSeries_4h.JPG",
      "exact": false,
      "shows": "an older SteelSeries headset"
    },
    "gallery": []
  },
  {
    "id": "hyperx-cloud-iii",
    "category": "headset",
    "brand": "HyperX",
    "condition": "new",
    "name": "HyperX Cloud III, red",
    "price": 59.99,
    "summary": "A comfortable wired headset with a good microphone.",
    "specs": [
      [
        "Connection",
        "Wired"
      ],
      [
        "Microphone",
        "Detachable"
      ]
    ],
    "source": {
      "label": "Cdiscount via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/hyperx+cloud+iii+red.html",
      "date": "4 Dec 2026",
      "note": ""
    },
    "photo": {
      "file": "Sound_BlasterX_H5_Gaming_Headset.jpg",
      "exact": false,
      "shows": "the Creative Sound BlasterX H5"
    },
    "gallery": []
  },
  {
    "id": "corsair-hs80-rgb-usb",
    "category": "headset",
    "brand": "Corsair",
    "condition": "new",
    "name": "Corsair HS80 RGB USB, black",
    "price": 59.99,
    "summary": "A wired USB headset with surround sound and a comfortable fit.",
    "specs": [
      [
        "Connection",
        "Wired USB"
      ],
      [
        "Surround",
        "Dolby Audio 7.1"
      ],
      [
        "Microphone",
        "Yes"
      ]
    ],
    "source": {
      "label": "Amazon.fr via Comparateur-Gamer",
      "url": "https://www.comparateur-gamer.fr/prix/corsair-hs80-rgb-usb-black-840006644484",
      "date": "27 Nov 2026",
      "note": "Delivery cost not stated."
    },
    "photo": null,
    "gallery": []
  },
  {
    "id": "razer-blackshark-v2-x",
    "category": "headset",
    "brand": "Razer",
    "condition": "new",
    "name": "Razer BlackShark V2 X",
    "price": 31.97,
    "summary": "A light wired headset with large 50 mm drivers. A long-time budget pick for competitive games.",
    "specs": [
      [
        "Connection",
        "Wired, 3.5 mm"
      ],
      [
        "Drivers",
        "50 mm"
      ],
      [
        "Microphone",
        "Yes"
      ]
    ],
    "source": {
      "label": "Cdiscount Marketplace via Kulturegeek",
      "url": "https://kulturegeek.fr/comparateur/produit/casque-micro-gamer-razer-blackshark-v2-x-43711",
      "date": "15 Oct 2026",
      "note": "Free delivery. This is an older check."
    },
    "photo": null,
    "gallery": []
  }
];
