// ============================================================
//  HIER TRÄGST DU DEINE PROJEKTE EIN
//  Jedes Projekt: Titel, Jahr, Client, kurzer Text (Deutsch und Englisch),
//  Liste der Bilder.
//  Kein Client? Dann einfach  client: ""  schreiben.
//  Die Bilder legst du in den Ordner "bilder".
//  Reihenfolge hier = Reihenfolge auf der Webseite.
// ============================================================

const PROJEKTE = [
  {
    titel: "Tischleuchte",
    jahr: "2026",
    client: "",
    text: {
      de: "Tischleuchte aus Massivholz mit gebogenem Furnierschirm.",
      en: "Table lamp in solid wood with a bent veneer shade."
    },
    bilder: ["tischleuchte-1.jpg", "tischleuchte-2.jpg", "tischleuchte-3.jpg"]
  },
  {
    titel: "Hocker",
    jahr: "2026",
    client: "Beispielkunde",
    text: {
      de: "Dreibeiniger Hocker aus Eschenholz.",
      en: "Three-legged stool in ash wood."
    },
    bilder: ["hocker-1.jpg", "hocker-2.jpg", "hocker-3.jpg"]
  },
  {
    titel: "Leuchte",
    jahr: "2025",
    client: "Beispielkunde",
    text: {
      de: "Tischleuchte mit Schirm aus Aluminium.",
      en: "Table lamp with an aluminium shade."
    },
    bilder: ["leuchte-1.jpg", "leuchte-2.jpg", "leuchte-3.jpg"]
  },
  {
    titel: "Kanne",
    jahr: "2025",
    client: "Beispielkunde",
    text: {
      de: "Teekanne aus Steinzeug.",
      en: "Stoneware teapot."
    },
    bilder: ["kanne-1.jpg", "kanne-2.jpg", "kanne-3.jpg"]
  },
  {
    titel: "Regal",
    jahr: "2024",
    client: "Beispielkunde",
    text: {
      de: "Steckregal ohne Schrauben.",
      en: "Plug-together shelf without screws."
    },
    bilder: ["regal-1.jpg", "regal-2.jpg", "regal-3.jpg"]
  },
  {
    titel: "Stuhl",
    jahr: "2024",
    client: "Beispielkunde",
    text: {
      de: "Stapelstuhl aus Formholz.",
      en: "Stacking chair in moulded plywood."
    },
    bilder: ["stuhl-1.jpg", "stuhl-2.jpg", "stuhl-3.jpg"]
  },
  {
    titel: "Uhr",
    jahr: "2023",
    client: "Beispielkunde",
    text: {
      de: "Wanduhr aus Beton.",
      en: "Concrete wall clock."
    },
    bilder: ["uhr-1.jpg", "uhr-2.jpg", "uhr-3.jpg"]
  },
  {
    titel: "Vase",
    jahr: "2023",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["hocker-1.jpg"]
  },
  {
    titel: "Tisch",
    jahr: "2023",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["leuchte-2.jpg"]
  },
  {
    titel: "Spiegel",
    jahr: "2022",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["kanne-3.jpg"]
  },
  {
    titel: "Garderobe",
    jahr: "2022",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["regal-1.jpg"]
  },
  {
    titel: "Bank",
    jahr: "2022",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["stuhl-2.jpg"]
  },
  {
    titel: "Lautsprecher",
    jahr: "2021",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["uhr-3.jpg"]
  },
  {
    titel: "Schale",
    jahr: "2021",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["hocker-1.jpg"]
  },
  {
    titel: "Kerzenhalter",
    jahr: "2020",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["leuchte-2.jpg"]
  },
  {
    titel: "Bürste",
    jahr: "2020",
    client: "Beispielkunde",
    text: {
      de: "Beispielprojekt.",
      en: "Sample project."
    },
    bilder: ["kanne-3.jpg"]
  }
];
