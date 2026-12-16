// ============================================================
//  HIER TRÄGST DU DEINE PROJEKTE EIN
//  Jedes Projekt: Titel, Jahr, Client, kurzer Text (Deutsch und Englisch),
//  Liste der Bilder.
//  Kein Client? Dann einfach  client: ""  schreiben – auf der Seite
//  steht dann „Free to edit“.
//  kachelTitel: "…"  = kürzerer Name nur unter der Kachel (kann fehlen).
//  clientLink: "https://…"  = der Kundenname wird zum Link (kann fehlen).
//  foto: "Name"  = Fotonachweis klein unter den Bildern (kann fehlen).
//  fotoBild: { "bild.jpg": "Name" } = anderer Fotonachweis nur für einzelne Bilder.
//  Die Bilder legst du in den Ordner "bilder".
//  Reihenfolge hier = Reihenfolge auf der Webseite.
// ============================================================

const PROJEKTE = [
  {
    titel: "Veneer Lamp",
    jahr: "2026",
    client: "",
    text: {
      de: "Veneer Lamp oder Furnier Lampe steht immer unter Spannung. Nicht nur wegen des Stroms, vielmehr wegen des Eschenfurnierblatts, das in zwei schmale Nuten eingelassen ist und mit Spannung den Lampenschirm formt. Die Maserung des dünnen Holzes ist bei jeder Lampe einzigartig und lässt das Licht sanft durchscheinen. Rückwand und Sockel bestehen aus massivem bayerischen Eschenholz und dienen zunächst nur als tragende Struktur – auch wenn das Licht die Schönheit des Holzes auf dem Sockel zur Geltung bringt. Handgemacht in München.",
      en: "The Veneer Lamp is always under tension. Not just because of the electricity, but mostly because of the thin sheet of ash veneer, slotted into two narrow grooves and bent under tension to form the shade. Every piece has a unique grain that lets the light glow softly through. The back and base are made of solid Bavarian ash – serving merely as structural support, even if the light still brings out the beauty of the wood on the base. Handmade in Munich."
    },
    bilder: ["tischleuchte-1.jpg", "tischleuchte-2.jpg", "tischleuchte-3.jpg", "tischleuchte-4.jpg"]
  },
  {
    titel: "Marcel 2.0",
    jahr: "2026",
    client: "",
    foto: "Noel Richter",
    text: {
      de: "Puffy Marcel bietet maximalen Komfort ohne klassische Polstertechnik. Vier farblich variierende, kissenartige Elemente liegen auf einem schlichten Unterbau aus Massivholz und Aluminiumrohr – der Körper berührt keine harte Struktur. Eine Sonderanfertigung für die Munich Design Days in Kollaboration mit Kvadrat.",
      en: "Puffy Marcel offers maximum comfort without traditional upholstery. Four cushion-like elements in varying colours rest on a simple base of solid wood and aluminium tubing – the body never touches a hard structure. A special edition for Munich Design Days in collaboration with Kvadrat."
    },
    bilder: ["marcel-2.jpg", "marcel-1.jpg", "marcel-3.jpg", "marcel-4.jpg", "marcel-5.jpg"]
  },
  {
    titel: "Beam Chair",
    jahr: "2026",
    client: "",
    text: {
      de: "Schnelles, experimentelles Projekt aus einem vorhandenen gebogenen Stahlträger. Sitz- und Rückenschale stammen aus früheren Projekten. Entstanden für die Ausstellung „Because you can't sit on a JPEG“ im Zirka.",
      en: "A quick, experimental project built from an existing curved steel beam. The seat and back shells come from earlier projects. Made for the exhibition “Because you can't sit on a JPEG” at Zirka."
    },
    bilder: ["beam-chair-1.jpg", "beam-chair-2.jpg", "beam-chair-3.jpg", "beam-chair-4.jpg"]
  },
  {
    titel: "Roof Lamp",
    jahr: "2025",
    client: "",
    partner: "Guillaume Gindrat",
    partnerLink: "https://guillaumegindrat.ch",
    text: {
      de: "Kleine Holzleuchte aus formgepresstem Furnier für ein gemütliches, warmes Licht. Entstanden für den Raawi Christmas Market in Kopenhagen.",
      en: "A small wooden lamp made of moulded veneer for a cosy, warm light. Made for the Raawi Christmas Market in Copenhagen."
    },
    bilder: ["roof-lamp-1.jpg", "roof-lamp-2.jpg", "roof-lamp-3.jpg", "roof-lamp-4.jpg", "roof-lamp-5.jpg"]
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
    fotoBild: { "strandad-4.jpg": "IKEA" },
    bilder: ["strandad-2.jpg", "strandad-1.jpg", "strandad-3.jpg", "strandad-4.jpg"]
  },
  {
    titel: "Big Round Table",
    jahr: "2025",
    client: "Adidas",
    text: {
      de: "Ein riesiger runder Tisch für 45 Personen, gebaut in den Goldberg Studios für Adidas zum Champions-League-Finale 2025.",
      en: "A huge round table for 45 guests, built at Goldberg Studios for Adidas for the 2025 Champions League final."
    },
    bilder: ["round-table-1.jpg", "round-table-2.jpg", "round-table-3.jpg", "round-table-4.jpg", "round-table-5.jpg", "round-table-6.jpg"]
  },
  {
    titel: "Marcel 1.0",
    jahr: "2023",
    client: "ECAL",
    text: { de: "", en: "" },
    bilder: ["marcel-1-0-1.jpg", "marcel-1-0-2.jpg", "marcel-1-0-3.jpg", "marcel-1-0-4.jpg", "marcel-1-0-5.jpg", "marcel-1-0-6.jpg", "marcel-1-0-7.jpg", "marcel-1-0-8.jpg", "marcel-1-0-9.jpg", "marcel-1-0-10.jpg", "marcel-1-0-11.jpg", "marcel-1-0-12.jpg"]
  },
  {
    titel: "Simon Chair",
    jahr: "2022",
    client: "ECAL",
    text: { de: "", en: "" },
    bilder: ["simon-chair-1.jpg", "simon-chair-2.jpg", "simon-chair-3.jpg", "simon-chair-4.jpg", "simon-chair-5.jpg", "simon-chair-6.jpg", "simon-chair-7.jpg", "simon-chair-8.jpg"]
  },
  {
    titel: "Groove Ladder",
    jahr: "2021",
    client: "ECAL",
    text: { de: "", en: "" },
    bilder: ["groove-ladder-1.jpg", "groove-ladder-2.jpg", "groove-ladder-3.jpg", "groove-ladder-4.jpg", "groove-ladder-5.jpg"]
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
