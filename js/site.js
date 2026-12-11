/* =========================================================
   STUDIO CONFIG – change studio data ONLY here.
   (The same text is also in the HTML as fallback without JavaScript.)
   ========================================================= */
const STUDIO = {
  name: "Two Pines Games",
  short: "Two Pines",
  owner: "Alessandro P.",                // <- name in the imprint (Impressum)
  steamUrl: "",                      // <- Steam store page; empty = "coming soon", no link
  contact: "contact@twopinesgames.com",
  year: 2026,
  release: "2027"
};

document.addEventListener("DOMContentLoaded", () => {
  const fill = (key, val) =>
    document.querySelectorAll(`[data-studio="${key}"]`).forEach(el => { el.textContent = val; });
  fill("name", STUDIO.name);
  fill("short", STUDIO.short);
  fill("suffix", STUDIO.name.replace(STUDIO.short, "").trim());
  fill("owner", STUDIO.owner);
  fill("contact", STUDIO.contact);
  fill("year", STUDIO.year);
  fill("release", STUDIO.release);
  document.querySelectorAll("[data-mail]").forEach(a => { a.href = "mailto:" + STUDIO.contact; });

  // Steam: as soon as steamUrl is set, the "coming soon" labels become real links
  if (STUDIO.steamUrl) {
    document.querySelectorAll("[data-steam]").forEach(el => {
      const a = document.createElement("a");
      a.href = STUDIO.steamUrl;
      a.className = el.className.replace("is-soon", "").replace("soon", "").trim();
      a.textContent = el.dataset.steam || "Wishlist on Steam";
      el.replaceWith(a);
    });
  }

  // mark current page in nav
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".s-nav a").forEach(a => {
    if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
  });
});

/* Discord-Einladung ohne Absendernamen: frischen Link aus dem Server-Widget holen
   (Widget-Links laufen nach 24 h ab und werden von Discord erneuert). */
(function () {
  fetch("https://discord.com/api/guilds/1577627630218514442/widget.json")
    .then(r => r.ok ? r.json() : null)
    .then(d => {
      if (!d || !d.instant_invite) return;
      document.querySelectorAll('a[href*="discord.com/invite/"]').forEach(a => {
        a.setAttribute("href", d.instant_invite);
      });
    })
    .catch(() => {});
})();
