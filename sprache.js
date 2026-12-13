// ============================================================
//  SPRACHEN: Englisch und Deutsch
//  Texte mit  data-t="name"  werden hier übersetzt.
// ============================================================

const TEXTE = {
  impressum: { de: "Impressum", en: "Legal Note" },
  datenschutz: { de: "Datenschutz", en: "Privacy" },
  rechte: { de: "© 2026 Frederik Buchmann – Alle Rechte vorbehalten", en: "© 2026 Frederik Buchmann – All Rights Reserved" },
  ueber1: {
    de: "Frederik Buchmann ist ein französisch-deutscher Industriedesigner mit Sitz in München.",
    en: "Frederik Buchmann is a French-German industrial designer based in Munich."
  },
  ueber2: {
    de: "Nach seinem Studium an der ECAL in Lausanne sammelte er Erfahrung in verschiedenen Designstudios, darunter als Designer bei IKEA in Älmhult, Schweden. Seit 2023 leitet er sein eigenes Studio in München, wo er an einer Vielzahl von Projekten arbeitet – von Möbeln und Leuchten über Raum- und Setdesign bis hin zu privaten Auftragsarbeiten.",
    en: "After studying at ECAL in Lausanne, he gained experience at various design studios, including as a designer at IKEA in Älmhult, Sweden. Since 2023 he has been running his own studio in Munich, where he works on a wide range of projects – from furniture and lighting to spatial and set design and private commissions."
  },
  ueber3: {
    de: "Seine Arbeit ist vielfältig und umfasst sowohl private Aufträge als auch Kooperationen mit Unternehmen sowie selbst initiierte Projekte in Zusammenarbeit mit Galerien. Einfache und ehrliche Formen und Materialien sind ein zentrales Merkmal seiner Arbeit.",
    en: "His work is diverse, spanning private commissions, collaborations with companies and self-initiated projects with galleries. Simple, honest forms and materials are central to his work."
  },
  ueber4: {
    de: "Zusätzlich zu seiner Tätigkeit als Designer führt er seit einigen Jahren sein eigenes Pizza-Catering „Pizza Fred“.",
    en: "Alongside his work as a designer, he has been running his own pizza catering business, “Pizza Fred”, for several years."
  },
  ueber5: {
    de: "Falls Ihnen seine Designs nicht gefallen und Sie lieber ein Event planen, bei dem es exzellente Pizza geben soll, schreiben Sie Pizza Fred gerne eine Anfrage per Mail:",
    en: "If his designs aren’t for you and you would rather plan an event with excellent pizza, feel free to send Pizza Fred a request by email:"
  },
  kontakt: { de: "Kontakt", en: "Contact" },
  foto: { de: "Foto", en: "Photo" },
  preisAnfrage: { de: "Preis auf Anfrage", en: "Price on request" },
  mwst: { de: "(inkl. MwSt.)", en: "(incl. VAT)" },
  kaufen: { de: "Kaufen", en: "Buy" },
  anfragen: { de: "Anfragen", en: "Enquire" },
  kunde: { de: "Kunde", en: "Client" },
  partner: { de: "In Zusammenarbeit mit", en: "In collaboration with" },
  ohneKunde: { de: "Free to edit", en: "Free to edit" },
  weiter: { de: "Nächstes Bild", en: "Next image" },
  zurueck: { de: "Vorheriges Bild", en: "Previous image" },
  suchen: { de: "Suchen …", en: "Search …" },
  lupe: { de: "Suche", en: "Search" },
  leer: { de: "Nichts gefunden.", en: "Nothing found." },
  inInfo: { de: "Gefunden auf der Info-Seite →", en: "Found on the Info page →" }
};

const SPRACHEN = ["en", "de"];

// Gewählte Sprache: gespeichert, sonst Browsersprache, sonst Englisch
let SPRACHE = "en";
try {
  const gespeichert = localStorage.getItem("sprache");
  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  SPRACHE = SPRACHEN.includes(gespeichert) ? gespeichert : SPRACHEN.includes(browser) ? browser : "en";
} catch (e) {}

// Text in der gewählten Sprache holen (für Projekttexte: einfacher Text oder {de, en})
function uebersetze(wert) {
  if (wert && typeof wert === "object") return wert[SPRACHE] || wert.en || wert.de || "";
  return wert || "";
}

function wendeSpracheAn() {
  document.documentElement.lang = SPRACHE;
  document.querySelectorAll("[data-t]").forEach(el => {
    el.textContent = uebersetze(TEXTE[el.dataset.t]);
  });
  document.querySelectorAll("[data-t-ph]").forEach(el => {
    el.setAttribute("placeholder", uebersetze(TEXTE[el.dataset.tPh]));
  });
  document.querySelectorAll("[data-t-label]").forEach(el => {
    el.setAttribute("aria-label", uebersetze(TEXTE[el.dataset.tLabel]));
  });
  document.querySelectorAll(".sprachen button").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.sprache === SPRACHE ? "true" : "false");
  });
  document.dispatchEvent(new Event("sprache"));
}

{
  // Knöpfe EN DE unter All / Random / Info einsetzen
  const nav = document.querySelector("header nav");
  if (nav) {
    const rechts = document.createElement("div");
    rechts.className = "rechts";
    nav.replaceWith(rechts);
    rechts.appendChild(nav);
    const leiste = document.createElement("div");
    leiste.className = "sprachen";
    leiste.innerHTML = SPRACHEN.map(s => '<button type="button" data-sprache="' + s + '">' + s.toUpperCase() + "</button>").join("");
    rechts.appendChild(leiste);
    leiste.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      SPRACHE = b.dataset.sprache;
      try { localStorage.setItem("sprache", SPRACHE); } catch (e) {}
      wendeSpracheAn();
    });
  }
  wendeSpracheAn();
}

// Zeile unter jedem Projekt: Titel – Jahr – Kunde: …
function projektZeile(p, mitTitel = true) {
  const kunde = uebersetze(TEXTE.kunde) + ": " + (p.client ? p.client : uebersetze(TEXTE.ohneKunde));
  return [mitTitel ? uebersetze(p.titel) : "", p.jahr, kunde].filter(Boolean).join(" – ");
}

// Dieselbe Zeile, aber der Kundenname als Link (wenn clientLink gesetzt ist)
function zeigeProjektZeile(el, p) {
  el.textContent = "";
  const teile = [uebersetze(p.titel), p.jahr].filter(Boolean).join(" – ");
  el.append(teile + " – " + uebersetze(TEXTE.kunde) + ": ");
  if (p.client && p.clientLink) {
    const a = document.createElement("a");
    a.href = p.clientLink; a.target = "_blank"; a.rel = "noopener";
    a.textContent = p.client; a.className = "kundenlink";
    el.append(a);
  } else {
    el.append(p.client ? p.client : uebersetze(TEXTE.ohneKunde));
  }
}
