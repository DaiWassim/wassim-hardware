/*
  Shop catalogue.
  To change a price: edit "price" and update "source" so visitors can see where it came from.
  To use your own photo: put it in assets/img/ and set photo: { src: "assets/img/name.jpg", exact: true }.
*/

const SHOP = {
  name: "Wassim Hardware",
  // Fill these in when you want orders to reach you. Leave empty to keep demo mode.
  orderEmail: "",
  pricesChecked: "5 December 2026"
};

const CATEGORIES = [
  { id: "gpu", name: "Graphics cards", one: "Graphics card" },
  { id: "cpu", name: "Processors", one: "Processor" },
  { id: "motherboard", name: "Motherboards", one: "Motherboard" },
  { id: "memory", name: "Memory", one: "Memory" },
  { id: "storage", name: "Storage", one: "Storage" },
  { id: "psu", name: "Power supplies", one: "Power supply" },
  { id: "cooler", name: "CPU coolers", one: "CPU cooler" },
  { id: "case", name: "Cases", one: "Case" },
  { id: "monitor", name: "Monitors", one: "Monitor" },
  { id: "mouse", name: "Mice", one: "Mouse" },
  { id: "keyboard", name: "Keyboards", one: "Keyboard" },
  { id: "headset", name: "Headsets", one: "Headset" }
];

const src = (label, url, date, note) => ({ label, url, date, note: note || "" });

const PRODUCTS = [
  /* Graphics cards */
  {
    id: "palit-rtx-5090-gamerock", category: "gpu", brand: "Palit", condition: "new",
    name: "Palit GeForce RTX 5090 GameRock 32 GB", short: "RTX 5090", price: 9796.12,
    source: src("Pixmania", "https://www.pixmania.com/fr/fr/palit-geforce-rtx-5090-gamerock-nvidia-32-go-gddr7-373977.html", "5 Dec 2026"),
    photo: { file: "Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png", exact: true },
    gallery: ["Zusatz_Palit_GeForce_RTX_5090_20250531_HOF4277_RAW-Export.png"],
    vram: "32 GB GDDR7", power: 575, psuNeed: 1000,
    summary: "The fastest GeForce card you can buy. It makes sense for 4K at high refresh rates or for heavy 3D and AI work. It is large and hungry, so check your case length and use a 1000 W power supply.",
    specs: [["Memory", "32 GB GDDR7"], ["Board power", "575 W"], ["Power supply advised", "1000 W"], ["Architecture", "Blackwell"]]
  },
  {
    id: "rtx-5080", category: "gpu", brand: "NVIDIA", condition: "new",
    name: "GeForce RTX 5080 16 GB", short: "RTX 5080", price: 2322.18,
    source: src("PC Componentes via La Bonne Config", "https://labonneconfig.fr/prix-gpu/msi-nvidia-geforce-rtx-5080-16g-inspire-3x-oc-black", "5 Dec 2026", "Price of the MSI RTX 5080 Inspire 3X OC."),
    photo: { file: "RTX_5080_FE%E9%A6%96%E5%8F%91%E8%AF%84%E6%B5%8B%EF%BC%9A%E8%B5%9B%E5%8D%9A%E5%B7%A5%E8%89%BA%E5%93%81_(2160p_60fps_VP9-128kbit_AAC)-00.02.11.124.png", exact: false, shows: "NVIDIA's Founders Edition, from a review video" },
    vram: "16 GB GDDR7", power: 360, psuNeed: 850,
    summary: "A strong 4K card at about a quarter of the price of a 5090. We supply the MSI Inspire 3X OC version.",
    specs: [["Model supplied", "MSI Inspire 3X OC"], ["Memory", "16 GB GDDR7"], ["Board power", "360 W"], ["Power supply advised", "850 W"], ["Architecture", "Blackwell"]]
  },
  {
    id: "zotac-rtx-5070-solid", category: "gpu", brand: "Zotac", condition: "new",
    name: "Zotac GeForce RTX 5070 Solid OC 12 GB", short: "RTX 5070", price: 949.99,
    source: src("Joybuy via La Bonne Config", "https://labonneconfig.fr/cartes-graphiques/rtx-5070", "5 Dec 2026"),
    photo: { file: "KXRORS_S300_SFF_PC_with_GeForce_RTX_5070_Founders_Edition_next_to_NVIDIA_DGX_Spark_2026_dllu.jpg", exact: false, shows: "an RTX 5070 Founders Edition in a small PC build" },
    vram: "12 GB GDDR7", power: 250, psuNeed: 650,
    summary: "The sensible new card for 1440p. It draws far less power than the bigger models and fits most builds.",
    specs: [["Memory", "12 GB GDDR7"], ["Board power", "250 W"], ["Power supply advised", "650 W"], ["Architecture", "Blackwell"]]
  },
  {
    id: "rtx-4070-ti", category: "gpu", brand: "NVIDIA", condition: "used",
    name: "GeForce RTX 4070 Ti 12 GB", short: "RTX 4070 Ti", price: 750,
    source: src("FlipDeal used-price median", "https://flipdeal.fr/prix/carte-graphique/rtx-4070", "5 Dec 2026", "Median asking price of second-hand listings."),
    photo: { file: "RTX_4070_Ti_SUPER_im_Vergleich_mit_anderen_RTX_40er-Karten_(%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan)_001.png", exact: false, shows: "a comparison of RTX 40 series cards, including the 4070 Ti Super" },
    vram: "12 GB GDDR6X", power: 285, psuNeed: 700,
    summary: "A very capable 1440p card bought second-hand. Ask to see it running a benchmark before you pay.",
    specs: [["Memory", "12 GB GDDR6X"], ["Board power", "285 W"], ["Power supply advised", "700 W"], ["Architecture", "Ada Lovelace"]]
  },
  {
    id: "gigabyte-rtx-4070-aero", category: "gpu", brand: "Gigabyte", condition: "used",
    name: "Gigabyte GeForce RTX 4070 Aero OC 12 GB", short: "RTX 4070", price: 650,
    source: src("FlipDeal used-price median", "https://flipdeal.fr/prix/carte-graphique/rtx-4070", "5 Dec 2026", "Median asking price for any second-hand RTX 4070."),
    photo: { file: "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(1).jpg", exact: true },
    gallery: ["2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(2).jpg", "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(3).jpg", "2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_(4).jpg"],
    vram: "12 GB GDDR6X", power: 200, psuNeed: 650,
    summary: "White cooler, low power draw and good 1440p performance. A popular second-hand pick.",
    specs: [["Memory", "12 GB GDDR6X"], ["Board power", "200 W"], ["Power supply advised", "650 W"], ["Architecture", "Ada Lovelace"]]
  },
  {
    id: "rtx-3070-ti", category: "gpu", brand: "NVIDIA", condition: "used",
    name: "GeForce RTX 3070 Ti 8 GB", short: "RTX 3070 Ti", price: 380,
    source: src("RacingTech used-price median", "https://www.racingtech.fr/en/gpu/rtx-3070-ti", "5 Dec 2026", "30-day median of 136 Leboncoin listings."),
    photo: { file: "MSI_GeForce_RTX_3070_VENTUS_3X_OC.jpg", exact: false, shows: "the MSI RTX 3070 Ventus 3X, the non-Ti card" },
    vram: "8 GB GDDR6X", power: 290, psuNeed: 750,
    summary: "Still quick at 1080p and 1440p. Its 8 GB of memory is the limit in the newest games, and it uses more power than an RTX 4070.",
    specs: [["Memory", "8 GB GDDR6X"], ["Board power", "290 W"], ["Power supply advised", "750 W"], ["Architecture", "Ampere"]]
  },
  {
    id: "msi-rtx-3070-ventus", category: "gpu", brand: "MSI", condition: "used",
    name: "MSI GeForce RTX 3070 Ventus 3X OC 8 GB", short: "RTX 3070", price: 335,
    source: src("OKAZ used-price median", "https://www.okaz-ia.fr/prix/rtx-3070", "5 Dec 2026", "Median asking price for any second-hand RTX 3070."),
    photo: { file: "MSI_GeForce_RTX_3070_VENTUS_3X_OC.jpg", exact: true },
    vram: "8 GB GDDR6", power: 220, psuNeed: 650,
    summary: "A good value 1080p card with a quiet three-fan cooler.",
    specs: [["Memory", "8 GB GDDR6"], ["Board power", "220 W"], ["Power supply advised", "650 W"], ["Architecture", "Ampere"]]
  },
  {
    id: "rtx-3060-ti", category: "gpu", brand: "NVIDIA", condition: "used",
    name: "GeForce RTX 3060 Ti 8 GB", short: "RTX 3060 Ti", price: 240,
    source: src("RacingTech used-price median", "https://www.racingtech.fr/fr/gpu/rtx-3060-ti", "22 Oct 2026", "30-day median of 289 Leboncoin listings."),
    photo: { file: "Zotac_GeForce_RTX_3060_12GB_VRAM_LHR_video_card.jpg", exact: false, shows: "a Zotac RTX 3060 12 GB" },
    vram: "8 GB GDDR6", power: 200, psuNeed: 600,
    summary: "The cheapest way into this list. Fine for 1080p gaming on a tight budget.",
    specs: [["Memory", "8 GB GDDR6"], ["Board power", "200 W"], ["Power supply advised", "600 W"], ["Architecture", "Ampere"]]
  },

  /* Components */
  {
    id: "ryzen-7-9800x3d", category: "cpu", brand: "AMD", condition: "new",
    name: "AMD Ryzen 7 9800X3D", price: 389, socket: "AM5", power: 120,
    source: src("Amazon.fr, reported by GinjFo", "https://www.ginjfo.com/actualites/composants/processeurs/cyber-monday-2026-le-ryzen-7-9800x3d-est-a-359-e-20261130", "4 Dec 2026"),
    photo: { file: "Video_zum_AMD_Ryzen_7_9800X3D_(ZMASLO)_14.png", exact: false, shows: "a frame from a video review of this processor" },
    summary: "Eight cores with extra cache. One of the best processors for games. It comes without a cooler.",
    specs: [["Cores / threads", "8 / 16"], ["Socket", "AM5"], ["TDP", "120 W"], ["Cooler included", "No"]]
  },
  {
    id: "msi-b850-tomahawk", category: "motherboard", brand: "MSI", condition: "new",
    name: "MSI MAG B850 Tomahawk Max WiFi", price: 319.99, socket: "AM5", ramType: "DDR5",
    source: src("RueDuCommerce via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/msi+mag+b850+tomahawk+max+wifi.html", "5 Dec 2026"),
    photo: { file: "2023_P%C5%82yta_g%C5%82%C3%B3wna_Asus_ROG_STRIX_Z690-A_GAMING_WIFI.jpg", exact: false, shows: "an ASUS ROG Strix Z690-A motherboard" },
    summary: "A solid ATX board for Ryzen 7000 and 9000 processors, with Wi-Fi on board.",
    specs: [["Socket", "AM5"], ["Chipset", "B850"], ["Memory", "DDR5"], ["Format", "ATX"], ["Wi-Fi", "Yes"]]
  },
  {
    id: "corsair-vengeance-rgb-32", category: "memory", brand: "Corsair", condition: "new",
    name: "Corsair Vengeance RGB 32 GB (2 x 16) DDR5-6000", price: 756.66, ramType: "DDR5",
    source: src("PC Componentes via La Bonne Config", "https://labonneconfig.fr/prix-ram/corsair-vengeance-rgb-32-go-kit-2x16go-ddr5-6000-mhz-496069", "5 Dec 2026"),
    photo: { file: "2023_Pami%C4%99ci_Corsair_Vengeance_RGB.jpg", exact: false, shows: "Corsair Vengeance RGB modules, possibly another version" },
    summary: "Lit memory at the speed Ryzen likes. RAM prices are very high this year.",
    specs: [["Capacity", "32 GB (2 x 16 GB)"], ["Type", "DDR5"], ["Speed", "6000 MT/s"], ["Lighting", "RGB"]]
  },
  {
    id: "corsair-vengeance-32-cl30", category: "memory", brand: "Corsair", condition: "new",
    name: "Corsair Vengeance 32 GB (2 x 16) DDR5-6000 CL30", price: 654.5, ramType: "DDR5",
    source: src("PC Componentes via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/ddr5-corsair-vengeance-32-go-2x16go-6000-mhz-cas-30-840006673293", "4 Dec 2026"),
    photo: { file: "2023_Pami%C4%99ci_Corsair_Vengeance_RGB.jpg", exact: false, shows: "Corsair Vengeance RGB modules" },
    summary: "Lower latency and a lower price than the lit kit.",
    specs: [["Capacity", "32 GB (2 x 16 GB)"], ["Type", "DDR5"], ["Speed", "6000 MT/s"], ["Latency", "CL30"]]
  },
  {
    id: "samsung-990-pro-2tb", category: "storage", brand: "Samsung", condition: "new",
    name: "Samsung 990 PRO 2 TB NVMe SSD", price: 491.99,
    source: src("PC Componentes", "https://www.pccomponentes.fr/disque-dur-ssd-samsung-990-pro-2-to-pcie-4-0-nvme-m-2", "5 Dec 2026"),
    photo: { file: "Samsung_MZ-V6P2T0_20170427.jpg", exact: false, shows: "an older Samsung M.2 SSD" },
    summary: "A fast PCIe 4.0 drive with room for a big game library.",
    specs: [["Capacity", "2 TB"], ["Interface", "PCIe 4.0 x4 NVMe"], ["Format", "M.2 2280"]]
  },
  {
    id: "bequiet-pp13m-850", category: "psu", brand: "be quiet!", condition: "new",
    name: "be quiet! Pure Power 13 M 850 W", price: 118.73, watts: 850,
    source: src("Amazon.fr via leDénicheur", "https://ledenicheur.fr/product.php?p=14967362", "seen 5 Dec 2026"),
    photo: { file: "Be_quiet!_BQT_S6-SYS-UA-550W-1196.jpg", exact: false, shows: "an older be quiet! power supply" },
    summary: "Modular, 80 Plus Gold and quiet. Enough for every card here except the RTX 5090.",
    specs: [["Power", "850 W"], ["Efficiency", "80 Plus Gold"], ["Cables", "Modular"], ["Standard", "ATX 3.1"]]
  },
  {
    id: "bequiet-pp13m-1000", category: "psu", brand: "be quiet!", condition: "new",
    name: "be quiet! Pure Power 13 M 1000 W", price: 137.74, watts: 1000,
    source: src("leDénicheur", "https://ledenicheur.fr/product.php?p=14967524", "seen 5 Dec 2026"),
    photo: { file: "Full_modular_ATX_power_supply_unit.jpg", exact: false, shows: "a generic modular power supply" },
    summary: "The one to take with an RTX 5090.",
    specs: [["Power", "1000 W"], ["Efficiency", "80 Plus Gold"], ["Cables", "Modular"], ["Standard", "ATX 3.1"]]
  },
  {
    id: "noctua-nh-d15-g2", category: "cooler", brand: "Noctua", condition: "new",
    name: "Noctua NH-D15 G2", price: 152.99,
    source: src("PC Componentes via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/noctua-nh-d15-g2-9010018000405", "5 Dec 2026"),
    photo: { file: "NH-D15_with_classic_fans.jpg", exact: false, shows: "the first NH-D15" },
    summary: "A big dual-tower air cooler. Check that your case has the height for it.",
    specs: [["Type", "Air, dual tower"], ["Fans", "2 x 140 mm"], ["Height", "168 mm"]]
  },
  {
    id: "fractal-pop-silent", category: "case", brand: "Fractal Design", condition: "new",
    name: "Fractal Design Pop Silent Solid, black", price: 99.95,
    source: src("LDLC", "https://www.ldlc.com/fiche/PB00503062.html", "5 Dec 2026"),
    photo: { file: "Black_mid_tower_case.jpg", exact: false, shows: "a generic black mid tower" },
    summary: "A plain, quiet mid tower with a solid side panel. Check card length before pairing it with a very large GPU.",
    specs: [["Format", "Mid tower"], ["Side panel", "Solid"], ["Colour", "Black"]]
  },

  /* Screens and peripherals */
  {
    id: "asus-xg27acs", category: "monitor", brand: "ASUS", condition: "new",
    name: "ASUS ROG Strix XG27ACS 27\" QHD", price: 199,
    source: src("Amazon.fr via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/asus-ecran-pc-asus-rog-strix-xg27acs-gen2-27-quad-hd-220hz-4711636382458", "27 Nov 2026"),
    photo: { file: "ASUS_ROG_Strix_XG32VQR_monitor.jpg", exact: false, shows: "the ASUS ROG Strix XG32VQR" },
    summary: "A fast 1440p screen at a very fair price.",
    specs: [["Size", "27 inches"], ["Resolution", "2560 x 1440"], ["Panel", "Fast IPS"], ["Inputs", "HDMI, DisplayPort, USB-C"]]
  },
  {
    id: "asus-xg27acmeg", category: "monitor", brand: "ASUS", condition: "new",
    name: "ASUS ROG Strix XG27ACMEG 27\" QHD 260 Hz", price: 297.16,
    source: src("PC Componentes via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/asus-ecran-pc-asus-rog-strix-xg27acmeg-27-wqhd-260hz-fast-4711636073011", "3 Nov 2026"),
    photo: { file: "ASUS_ROG_Strix_XG32VQR_monitor.jpg", exact: false, shows: "the ASUS ROG Strix XG32VQR" },
    summary: "For competitive games where refresh rate matters. The stand adjusts in height and pivots.",
    specs: [["Size", "27 inches"], ["Resolution", "2560 x 1440"], ["Refresh rate", "260 Hz"], ["Panel", "Fast IPS"]]
  },
  {
    id: "logitech-g502-hero", category: "mouse", brand: "Logitech", condition: "new",
    name: "Logitech G502 HERO", price: 35.49,
    source: src("Amazon.fr via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/logitech-g502-hero-filaire-noir-5099206080263", "4 Dec 2026"),
    photo: { file: "G502_Hero.jpg", exact: true }, gallery: ["Logitech_G502_Hero.jpg"],
    summary: "A wired classic with plenty of buttons and adjustable weights.",
    specs: [["Connection", "Wired USB"], ["Sensor", "HERO 25K"], ["Weights", "Adjustable"]]
  },
  {
    id: "razer-deathadder-v3-hs", category: "mouse", brand: "Razer", condition: "new",
    name: "Razer DeathAdder V3 HyperSpeed", price: 64.99,
    source: src("Amazon.fr via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/razer-deathadder-v3-hyperspeed-black-8886419334552", "16 Nov 2026"),
    photo: { file: "Razer_abyssus_gaming_mouse_.jpg", exact: false, shows: "the Razer Abyssus" },
    summary: "A light wireless mouse with a comfortable right-handed shape.",
    specs: [["Connection", "Wireless"], ["Shape", "Right-handed ergonomic"]]
  },
  {
    id: "razer-naga-v3-pro", category: "mouse", brand: "Razer", condition: "new",
    name: "Razer Naga V3 Pro", price: 199.95,
    source: src("Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/razer+naga+pro.html", "5 Dec 2026"),
    photo: { file: "Razer_Naga_2014_MMO_Gaming_Mouse_(14714867599).jpg", exact: false, shows: "the 2014 Razer Naga" },
    summary: "For MMO players who want a keypad under the thumb.",
    specs: [["Connection", "Wireless"], ["Use", "MMO and macro heavy games"]]
  },
  {
    id: "keychron-k4", category: "keyboard", brand: "Keychron", condition: "new",
    name: "Keychron K4 mechanical keyboard", price: 114.99,
    source: src("Keychron France", "https://keychron.fr/fr/products/keychron-k4-qmk-wireless-mechanical-keyboard-version-3us-ansi-layout", "5 Dec 2026", "Starting price. Some versions cost more."),
    photo: { file: "Keychron_K4_mechanical_keyboard.jpg", exact: true },
    summary: "A compact layout that keeps the arrow keys and number pad.",
    specs: [["Layout", "96%"], ["Connection", "Wireless and USB-C"], ["Switches", "Mechanical"]]
  },
  {
    id: "logitech-g915x", category: "keyboard", brand: "Logitech", condition: "new",
    name: "Logitech G915 X Lightspeed", price: 154.99,
    source: src("Comparateur-Gamer", "https://www.comparateur-gamer.fr/clavier?marque=logitech", "16 Oct 2026"),
    photo: { file: "Logitech_g710+_Gaming_Keybord.JPG", exact: false, shows: "the older Logitech G710+" },
    summary: "A thin wireless mechanical keyboard with low-profile keys.",
    specs: [["Connection", "Wireless"], ["Switches", "Low-profile mechanical"], ["Layout", "Full size"]]
  },
  {
    id: "logitech-g512", category: "keyboard", brand: "Logitech", condition: "new",
    name: "Logitech G512, GX Brown", price: 89.99,
    source: src("Comparateur-Gamer", "https://www.comparateur-gamer.fr/clavier?marque=logitech", "16 Oct 2026"),
    photo: { file: "Logitech_Gaming-Keyboard_G15.jpg", exact: false, shows: "the older Logitech G15" },
    summary: "A wired mechanical keyboard with tactile switches.",
    specs: [["Connection", "Wired USB"], ["Switches", "GX Brown, tactile"], ["Layout", "Full size"]]
  },
  {
    id: "steelseries-nova-7", category: "headset", brand: "SteelSeries", condition: "new",
    name: "SteelSeries Arctis Nova 7 Wireless Gen 2", price: 139.99,
    source: src("Fnac via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/steelseries-arctis-nova-7-wireless-gen-2-black-5707119065597", "1 Dec 2026"),
    photo: { file: "SteelSeries_4h.JPG", exact: false, shows: "an older SteelSeries headset" },
    summary: "Wireless headset for PC and consoles.",
    specs: [["Connection", "Wireless"], ["Microphone", "Yes"]]
  },
  {
    id: "hyperx-cloud-iii", category: "headset", brand: "HyperX", condition: "new",
    name: "HyperX Cloud III, red", price: 59.99,
    source: src("Cdiscount via Comparateur-Gamer", "https://www.comparateur-gamer.fr/prix/hyperx+cloud+iii+red.html", "4 Dec 2026"),
    photo: { file: "Sound_BlasterX_H5_Gaming_Headset.jpg", exact: false, shows: "the Creative Sound BlasterX H5" },
    summary: "A comfortable wired headset with a good microphone.",
    specs: [["Connection", "Wired"], ["Microphone", "Detachable"]]
  }
];
