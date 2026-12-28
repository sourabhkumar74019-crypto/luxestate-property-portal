// Apna WhatsApp number: 91 ke saath, sirf digits
const WHATSAPP_NUMBER = "";

// Properties yahan badlein (price rupaye mein)
const homes = [
  { name: "Olive Garden Cottage", type: "Home", area: "Green Hills", price: 7200000, info: "3 bed · 2 bath · 1,600 sq ft", img: "home1" },
  { name: "Sea Breeze Villa", type: "Villa", area: "Seaside", price: 24000000, info: "4 bed · 5 bath · 3,900 sq ft", img: "home2" },
  { name: "Cobblestone Townhouse", type: "Home", area: "Old Town", price: 8500000, info: "3 bed · 3 bath · 1,800 sq ft", img: "home3" },
  { name: "Palm Court Villa", type: "Villa", area: "Green Hills", price: 16500000, info: "4 bed · 4 bath · 3,100 sq ft", img: "home4" },
  { name: "Sandy Shore Residences", type: "Home", area: "Seaside", price: 9800000, info: "2 bed · 2 bath · 1,300 sq ft", img: "home5" },
  { name: "Terracotta Hill Villa", type: "Villa", area: "Green Hills", price: 28000000, info: "5 bed · 5 bath · 4,500 sq ft", img: "home6" },
];

const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
let type = "All";
let saved = [];
try { saved = JSON.parse(localStorage.getItem("saved")) || []; } catch (e) {}

function render() {
  const q = $("#q").value.trim().toLowerCase();
  const list = homes.filter((h) =>
    (type === "All" || (type === "Saved" ? saved.includes(h.name) : h.type === type)) &&
    `${h.name} ${h.type} ${h.area}`.toLowerCase().includes(q));
  $("#cards").innerHTML = list.map((h) => `
    <article class="card">
      <img src="images/${h.img}.jpg" alt="${h.name}">
      <span class="tag">FOR SALE</span>
      <button class="fav" data-fav="${h.name}" aria-label="Save ${h.name}">${saved.includes(h.name) ? "♥" : "♡"}</button>
      <h3>${h.name}</h3><p>${rupees(h.price)}</p><p>${h.area} · ${h.info}</p>
      <button class="open" data-open="${h.name}">View details →</button>
    </article>`).join("");
  $("#count").textContent = list.length ? `${list.length} properties` : "No properties found. Try another search.";
  all(".filters button").forEach((b) => b.classList.toggle("on", b.textContent === type));
}

function show(value, query = "") {
  type = value;
  $("#q").value = query;
  render();
}

$(".filters").innerHTML = ["All", "Home", "Villa", "Plot", "Saved"].map((t) => `<button>${t}</button>`).join("");
$(".filters").addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") show(e.target.textContent, $("#q").value); });
$("#search").addEventListener("submit", (e) => { e.preventDefault(); type = "All"; render(); $("#listings").scrollIntoView(); });
all("[data-type]").forEach((a) => a.addEventListener("click", () => show(a.dataset.type)));
all("[data-area]").forEach((b) => b.addEventListener("click", () => { show("All", b.dataset.area); $("#listings").scrollIntoView(); }));

const dialog = $("#detail");
$("#cards").addEventListener("click", (e) => {
  const { fav, open } = e.target.dataset;
  if (fav) {
    saved = saved.includes(fav) ? saved.filter((n) => n !== fav) : [...saved, fav];
    try { localStorage.setItem("saved", JSON.stringify(saved)); } catch (err) {}
    render();
  }
  if (open) {
    const h = homes.find((x) => x.name === open);
    dialog.querySelector("img").src = `images/${h.img}.jpg`;
    dialog.querySelector("h3").textContent = h.name;
    dialog.querySelector("p").textContent = `${rupees(h.price)} · ${h.area} · ${h.info}`;
    $("#visit").elements.property.value = h.name;
    dialog.showModal();
  }
});
dialog.addEventListener("click", (e) => { if (e.target.matches(".close, .btn")) dialog.close(); });

function emi() {
  const p = +$("#p").value, r = $("#r").value / 1200, n = $("#y").value * 12;
  $("#result").textContent = p > 0 && r > 0 && n > 0 ? `${rupees(p * r / (1 - (1 + r) ** -n))} per month` : "Enter all three values.";
}
all("#emi input").forEach((i) => i.addEventListener("input", emi));

$("#menu").addEventListener("click", () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open")));
$("#nav").addEventListener("click", (e) => { if (e.target.tagName === "A") $("#nav").classList.remove("open"); });

$("#visit").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const text = `I would like to plan a site visit.\nName: ${d.name}\nPhone: ${d.phone}\nProperty: ${d.property || "Not decided"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

render();
emi();
