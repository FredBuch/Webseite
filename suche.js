// ============================================================
//  SUCHE: Lupe links neben "All".
//  Auf der Seite "All" öffnet sie das Suchfeld,
//  auf allen anderen Seiten springt sie dorthin.
// ============================================================
{
  const nav = document.querySelector("header nav");
  if (nav) {
    const lupe = document.createElement("a");
    lupe.href = "uebersicht.html#suche";
    lupe.className = "lupe";
    lupe.dataset.tLabel = "lupe";
    lupe.setAttribute("aria-label", "Suche");
    lupe.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10.2" y1="10.2" x2="15" y2="15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    nav.insertBefore(lupe, nav.firstChild);
    if (typeof wendeSpracheAn === "function") wendeSpracheAn();

    const leiste = document.getElementById("suchleiste");
    if (leiste) {
      lupe.addEventListener("click", e => {
        e.preventDefault();
        const auf = leiste.hidden;
        leiste.hidden = !auf;
        if (auf) document.getElementById("suchfeld").focus({ preventScroll: true });
        else { document.getElementById("suchfeld").value = ""; document.dispatchEvent(new Event("suche")); }
      });
    }
  }
}
