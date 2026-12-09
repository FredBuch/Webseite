// ============================================================
//  SPRACHEN: Englisch und Deutsch
//  Texte mit  data-t="name"  werden hier übersetzt.
// ============================================================

const TEXTE = {
  impressum: { de: "Impressum", en: "Imprint" },
  ueber: {
    de: "Frederik Buchmann ist Industriedesigner. Er entwirft Möbel, Leuchten und Gegenstände für den Alltag.",
    en: "Frederik Buchmann is an industrial designer. He designs furniture, lighting and everyday objects."
  },
  beispiel: {
    de: "(Beispieltext – hier schreibst du ein paar Sätze über dich.)",
    en: "(Sample text – a few sentences about you go here.)"
  },
  kontakt: { de: "Kontakt", en: "Contact" },
  foto: { de: "Foto", en: "Photo" },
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
