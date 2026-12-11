// ============================================================
//  Kacheln: Beim Darüberfahren mit der Maus wird die Kachel
//  etwas größer und rückt ein Stück Richtung Bildschirmmitte.
//  (Nur auf der Seite „All“, nur am Computer mit Maus.)
// ============================================================
{
  const mitMaus = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raster = document.getElementById("kacheln");
  if (raster && mitMaus && !ruhig) {
    raster.addEventListener("mouseover", e => {
      const k = e.target.closest(".kachel");
      if (!k || k.classList.contains("platzhalter") || k.classList.contains("gross")) return;
      const r = k.getBoundingClientRect();
      const dx = (window.innerWidth / 2) - (r.left + r.width / 2);
      const dy = (window.innerHeight / 2) - (r.top + r.height / 2);
      const max = 14; // höchstens so viele Pixel Richtung Mitte
      const x = Math.max(-max, Math.min(max, dx * 0.05));
      const y = Math.max(-max, Math.min(max, dy * 0.05));
      k.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(1.05)";
      k.classList.add("gross");
    });
    raster.addEventListener("mouseout", e => {
      const k = e.target.closest(".kachel");
      if (!k || k.contains(e.relatedTarget)) return;
      k.style.transform = "";
      k.classList.remove("gross");
    });
  }
}
