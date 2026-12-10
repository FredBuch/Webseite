// ============================================================
//  HIER TRÄGST DU DEINE PROJEKTE EIN
//  Jedes Projekt: Titel, Jahr, Client, kurzer Text (Deutsch und Englisch),
//  Liste der Bilder.
//  Kein Client? Dann einfach  client: ""  schreiben – auf der Seite
//  steht dann „Free to edit“.
//  kachelTitel: "…"  = kürzerer Name nur unter der Kachel (kann fehlen).
//  clientLink: "https://…"  = der Kundenname wird zum Link (kann fehlen).
//  foto: "Name"  = Fotonachweis klein unter den Bildern (kann fehlen).
//  Die Bilder legst du in den Ordner "bilder".
//  Reihenfolge hier = Reihenfolge auf der Webseite.
// ============================================================

const PROJEKTE = [
  {
    titel: "Veneer Lamp",
    jahr: "2026",
    client: "",
    foto: "Frederik Buchmann",
    text: {
      de: "Veneer Lamp oder Furnier Lampe steht immer unter Spannung. Nicht nur wegen des Stroms, vielmehr wegen des Eschenfurnierblatts, das in zwei schmale Nuten eingelassen ist und mit Spannung den Lampenschirm formt. Die Maserung des dünnen Holzes ist bei jeder Lampe einzigartig und lässt das Licht sanft durchscheinen. Rückwand und Sockel bestehen aus massivem bayerischen Eschenholz und dienen zunächst nur als tragende Struktur – auch wenn das Licht die Schönheit des Holzes auf dem Sockel zur Geltung bringt. Handgemacht in München.",
      en: "The Veneer Lamp is always under tension. Not just because of the electricity, but mostly because of the thin sheet of ash veneer, slotted into two narrow grooves and bent under tension to form the shade. Every piece has a unique grain that lets the light glow softly through. The back and base are made of solid Bavarian ash – serving merely as structural support, even if the light still brings out the beauty of the wood on the base. Handmade in Munich."
    },
    bilder: ["tischleuchte-1.jpg", "tischleuchte-2.jpg", "tischleuchte-3.jpg", "tischleuchte-4.jpg"]
  },
  {
    titel: "Marcel",
    jahr: "2026",
    client: "",
    foto: "Noel Richter",
    text: { de: "", en: "" },
    bilder: ["marcel-2.jpg", "marcel-1.jpg", "marcel-3.jpg", "marcel-4.jpg", "marcel-5.jpg"]
  },
  {
    titel: "Strandad Floor and Table Lamp",
    kachelTitel: "Strandad Lamps",
    jahr: "2025",
    client: "IKEA",
    clientLink: "https://www.ikea.com/de/de/p/strandad-standleuchte-weiss-schwarz-30566737/",
    text: {
      de: "Ultraflach verpackbare Papierleuchte mit einer Konstruktion aus Metalldraht. Als Steh- und als Tischleuchte erhältlich.",
      en: "Ultra-flat-pack paper lamp with a metal wire construction. Available as a floor and a table version."
    },
    bilder: ["strandad-2.jpg", "strandad-1.jpg", "strandad-3.jpg", "strandad-4.jpg"]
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

// ------------------------------------------------------------
//  Ab hier nichts ändern: Jedes Projekt bekommt automatisch eine
//  eigene Adresse, z. B. projekt.html#tischleuchte
// ------------------------------------------------------------
{
  const vergeben = {};
  PROJEKTE.forEach(p => {
    const name = (p.titel && typeof p.titel === "object") ? (p.titel.de || p.titel.en) : p.titel;
    let s = String(name || "projekt").toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "projekt";
    if (vergeben[s]) { vergeben[s]++; s = s + "-" + vergeben[s]; } else vergeben[s] = 1;
    p.slug = s;
  });
}
