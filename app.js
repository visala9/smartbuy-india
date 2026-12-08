/*
 * SmartBuy India starter storefront
 * IMPORTANT: Replace YOUR_ASSOCIATE_TAG with your approved Amazon.in tracking ID.
 * Demo product ideas link to Amazon search results, not verified product listings.
 */
const ASSOCIATE_TAG = "YOUR_ASSOCIATE_TAG"; // Example format: yourstore-21
const products = [
  {id:1,name:"Wireless earbuds",category:"Electronics",emoji:"🎧",tag:"Popular tech pick",tint:"#e9efff",description:"Compare battery life, comfort, microphone quality and warranty before choosing." ,keywords:"bluetooth audio headphones"},
  {id:2,name:"Smart watch",category:"Electronics",emoji:"⌚",tag:"Everyday tech",tint:"#edf1f4",description:"Look at phone compatibility, battery life, health features and display quality.",keywords:"fitness tracker wearable"},
  {id:3,name:"Air fryer",category:"Home & Kitchen",emoji:"🍟",tag:"Kitchen favourite",tint:"#fff0e4",description:"Compare basket capacity, power, cleaning ease and available cooking presets.",keywords:"air fryer kitchen appliance"},
  {id:4,name:"Mixer grinder",category:"Home & Kitchen",emoji:"🥣",tag:"Home essential",tint:"#eaf5ed",description:"Check motor power, jar sizes, warranty and whether spare parts are available.",keywords:"mixer grinder blender"},
  {id:5,name:"Robot vacuum cleaner",category:"Home & Living",emoji:"🤖",tag:"Smart home",tint:"#e8f4f5",description:"Compare navigation, suction, mapping, service support and replacement-part costs.",keywords:"robot vacuum cleaner"},
  {id:6,name:"Skincare essentials",category:"Beauty",emoji:"🧴",tag:"Self-care pick",tint:"#f8eaf0",description:"Check ingredients, skin suitability, pack size and seller authenticity.",keywords:"beauty skincare personal care"},
  {id:7,name:"Everyday backpack",category:"Fashion",emoji:"🎒",tag:"Daily use",tint:"#f2eee7",description:"Review capacity, laptop compartment, material, zips and comfort.",keywords:"bag backpack travel"},
  {id:8,name:"Educational building blocks",category:"Baby & Kids",emoji:"🧩",tag:"Kids' pick",tint:"#fff5d9",description:"Check the recommended age, material, piece size and applicable safety information.",keywords:"toys learning educational kids"},
  {id:9,name:"LED desk lamp",category:"Home & Living",emoji:"💡",tag:"Study corner",tint:"#f7f2df",description:"Compare brightness levels, colour temperature, adjustability and power source.",keywords:"lamp lighting study table"},
  {id:10,name:"Electric toothbrush",category:"Beauty",emoji:"🪥",tag:"Personal care",tint:"#e9f4f4",description:"Check brush-head availability, battery type, modes and replacement costs.",keywords:"oral care toothbrush"},
  {id:11,name:"Power bank",category:"Electronics",emoji:"🔋",tag:"Travel essential",tint:"#edf0f8",description:"Confirm capacity, output wattage, charging ports and airline carry-on rules.",keywords:"charger battery mobile"},
  {id:12,name:"Storage organisers",category:"Home & Kitchen",emoji:"🧺",tag:"Organise better",tint:"#f2eee9",description:"Measure your available space and compare dimensions, material and pack quantity.",keywords:"storage home organisation"}
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let activeCategory = "All";
let query = "";

function amazonSearchUrl(product) {
  const search = encodeURIComponent(product.name);
  const tag = ASSOCIATE_TAG && ASSOCIATE_TAG !== "YOUR_ASSOCIATE_TAG" ? `&tag=${encodeURIComponent(ASSOCIATE_TAG)}` : "";
  return `https://www.amazon.in/s?k=${search}${tag}`;
}
function renderProducts() {
  let visible = products.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const haystack = `${p.name} ${p.category} ${p.description} ${p.keywords}`.toLowerCase();
    return categoryMatch && haystack.includes(query.toLowerCase());
  });
  if (sortSelect.value === "az") visible.sort((a,b)=>a.name.localeCompare(b.name));
  if (sortSelect.value === "za") visible.sort((a,b)=>b.name.localeCompare(a.name));
  grid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-visual" style="--tint:${p.tint}">
        <span class="product-tag">${p.tag}</span><span class="product-emoji" aria-hidden="true">${p.emoji}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-actions">
          <a class="amazon-button" href="${amazonSearchUrl(p)}" target="_blank" rel="sponsored nofollow noopener">Find on Amazon.in ↗</a>
          <a class="learn-link" href="${amazonSearchUrl(p)}" target="_blank" rel="sponsored nofollow noopener">Compare listings</a>
        </div>
        <span class="card-footnote">Price and availability shown by Amazon.in</span>
      </div>
    </article>`).join("");
  resultCount.textContent = `Showing ${visible.length} of ${products.length} picks`;
  emptyState.classList.toggle("hidden", visible.length !== 0);
  grid.classList.toggle("hidden", visible.length === 0);
}
document.getElementById("searchForm").addEventListener("submit", e => {e.preventDefault();query=searchInput.value.trim();renderProducts();});
searchInput.addEventListener("input", () => {query=searchInput.value.trim();renderProducts();});
sortSelect.addEventListener("change",renderProducts);
document.getElementById("categoryNav").addEventListener("click", e => {
  const btn=e.target.closest("[data-category]"); if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".category-link").forEach(el=>el.classList.toggle("active",el===btn));
  renderProducts();
});
function resetFilters(){activeCategory="All";query="";searchInput.value="";sortSelect.value="featured";document.querySelectorAll(".category-link").forEach(el=>el.classList.toggle("active",el.dataset.category==="All"));renderProducts();}
document.getElementById("clearFilters").addEventListener("click",resetFilters);
document.getElementById("resetSearch").addEventListener("click",resetFilters);
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
