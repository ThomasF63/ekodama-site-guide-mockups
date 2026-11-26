/* Contact page in the mockup: fill the form from the guide, and never send anything. */
document.addEventListener("DOMContentLoaded", () => {
  const p = new URLSearchParams(location.search);
  const set = (id, v) => {
    const el = document.getElementById(id);
    if (el && v) { el.value = v; el.classList.add("ekg-prefill"); }
  };
  set("subject", p.get("subject"));
  set("message", p.get("message"));
  if (p.get("message")) {
    const m = document.getElementById("message");
    if (m) { m.rows = 9; setTimeout(() => m.scrollIntoView({ behavior: "smooth", block: "center" }), 300); }
  }
  document.querySelectorAll("form").forEach((f) =>
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const t = document.createElement("div");
      t.className = "ekg-toast";
      t.textContent = "Mockup: nothing is sent from this page. On the live site, this message would reach contact@ekodama.pro.";
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 5000);
    })
  );
});
