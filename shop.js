// ============================================================
//  HIER TRÄGST DU DEINE SHOP-ARTIKEL EIN
//  titel:  Name des Artikels
//  preis:  z. B. "480 €"  – leer lassen ("") = „Preis auf Anfrage“
//  text:   Beschreibung auf Deutsch (de) und Englisch (en)
//  bilder: Bilder aus dem Ordner "bilder", das erste ist das Kachelbild
//  foto:   Fotonachweis (kann fehlen)
//  link:   Bezahl-Link (z. B. Stripe-Zahlungslink oder PayPal.me).
//          Leer lassen ("") = Knopf „Anfragen“ öffnet eine E-Mail an dich.
//  Reihenfolge hier = Reihenfolge im Shop.
// ============================================================

const SHOP = [
  {
    titel: "Veneer Lamp",
    preis: "320 €",
    text: {
      de: "Tischleuchte aus massiver bayerischer Esche mit gebogenem Eschenfurnier-Schirm. Jedes Stück ist ein Unikat. Handgemacht in München.",
      en: "Table lamp in solid Bavarian ash with a bent ash veneer shade. Every piece is unique. Handmade in Munich."
    },
    bilder: ["tischleuchte-1.jpg", "tischleuchte-2.jpg", "tischleuchte-3.jpg", "tischleuchte-4.jpg"],
    foto: "Frederik Buchmann",
    link: ""
  }
];

// E-Mail-Adresse für Anfragen
const SHOP_MAIL = "contact@fredpizzaservices.de";

// ------------------------------------------------------------
//  Ab hier nichts ändern: jeder Artikel bekommt eine eigene Adresse,
//  z. B. artikel.html#veneer-lamp
// ------------------------------------------------------------
{
  const vergeben = {};
  SHOP.forEach(p => {
    const name = (p.titel && typeof p.titel === "object") ? (p.titel.de || p.titel.en) : p.titel;
    let s = String(name || "artikel").toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "artikel";
    if (vergeben[s]) { vergeben[s]++; s = s + "-" + vergeben[s]; } else vergeben[s] = 1;
    p.slug = s;
  });
}
