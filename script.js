/* -------------------------
   Product data (sample)
   ------------------------- */
const products = [
  {id:1, name:"T-Shirt", price:19.99, img:"images/tshirt.jpg", category:"Apparel & Accessories", description:"Comfortable cotton T-shirt, breathable and soft for daily wear."},
  {id:2, name:"Sneakers", price:59.99, img:"images/shoes.jpg", category:"Apparel & Accessories", description:"Stylish sneakers with cushioned sole for long walks."},
  {id:3, name:"Smartphone", price:699.99, img:"images/phone.jpg", category:"Electronics", description:"Latest smartphone with high-speed performance and great camera."},
  {id:4, name:"Laptop", price:999.99, img:"images/laptop.jpg", category:"Electronics", description:"Lightweight laptop with powerful specs for work & play."},
  {id:5, name:"Lamp", price:39.99, img:"images/lamp.jpg", category:"Home Goods & Furniture", description:"Modern bedside lamp with adjustable brightness."},
  {id:6, name:"Blender", price:49.99, img:"images/blender.jpg", category:"Home Goods & Furniture", description:"High-speed blender ideal for smoothies and sauces."},
  {id:7, name:"Face Cream", price:29.99, img:"images/cream.jpg", category:"Beauty & Health", description:"Hydrating skincare cream for daily use."},
  {id:8, name:"Vitamins", price:19.99, img:"images/vitamins.jpg", category:"Beauty & Health", description:"Daily vitamins to support overall health."},
  {id:9, name:"Dumbbells", price:59.99, img:"images/dumbbells.jpg", category:"Sports & Outdoors", description:"Adjustable dumbbells for home workouts."},
  {id:10, name:"Tent", price:129.99, img:"images/tent.jpg", category:"Sports & Outdoors", description:"Waterproof camping tent, easy to set up."},
  {id:11, name:"Board Game", price:34.99, img:"images/boardgame.jpg", category:"Toys & Games", description:"Fun family board game for 2-6 players."},
  {id:12, name:"Action Figure", price:14.99, img:"images/actionfigure.jpg", category:"Toys & Games", description:"Collector's edition action figure with movable joints."},
  {id:13, name:"Novel", price:12.99, img:"images/book.jpg", category:"Books & Media", description:"Bestselling fiction novel with gripping story."},
  {id:14, name:"Vinyl Record", price:24.99, img:"images/record.jpg", category:"Books & Media", description:"Classic vinyl record — great for collectors."},
  {id:15, name:"Coffee", price:14.99, img:"images/coffee.jpg", category:"Food & Beverages", description:"Freshly roasted coffee beans with rich aroma."},
  {id:16, name:"Snacks Pack", price:9.99, img:"images/snacks.jpg", category:"Food & Beverages", description:"Variety pack of gourmet snacks for sharing."}
];

/* -------------------------
   App state (in-memory)
   ------------------------- */
let cart = [];

/* -------------------------
   Helpers - DOM refs
   ------------------------- */
const productGrid = document.getElementById("productGrid");
const searchBar = document.getElementById("searchBar");
const categoryFilter = document.getElementById("categoryFilter");
const cartCountEl = document.getElementById("cartCount");
const productModal = document.getElementById("productModal");
const cartModal = document.getElementById("cartModal");
const modalDetails = document.getElementById("modalDetails");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const scrollBtn = document.getElementById("scrollTopBtn");

/* -------------------------
   Render products
   ------------------------- */
function displayProducts(list){
  productGrid.innerHTML = "";
  if(!list.length){
    productGrid.innerHTML = `<p style="color:#fff">No products found.</p>`;
    return;
  }
  list.forEach(p=>{
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
      <h3>${escapeHtml(p.name)}</h3>
      <p class="price">$${p.price.toFixed(2)}</p>
      <p class="muted" style="color:${getComputedStyle(document.documentElement).getPropertyValue('--muted')||'#666'}; margin:0 0 6px;">${p.category}</p>
      <div class="product-actions">
        <button class="add-btn" aria-label="Add ${escapeHtml(p.name)} to cart">Add to Cart</button>
        <button class="details-btn" aria-label="View details for ${escapeHtml(p.name)}">View Details</button>
      </div>
    `;
    // button events
    card.querySelector(".add-btn").addEventListener("click", ()=> addToCart(p.id));
    card.querySelector(".details-btn").addEventListener("click", ()=> showDetails(p.id));
    productGrid.appendChild(card);
  });
}

/* -------------------------
   Utility
   ------------------------- */
function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[s]));
}

/* -------------------------
   Show product modal
   ------------------------- */
function showDetails(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  modalDetails.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start;">
      <div style="flex:1 1 260px; min-width:220px;">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" style="width:100%; border-radius:8px; box-shadow:0 10px 30px rgba(0,0,0,0.12)">
      </div>
      <div style="flex:1 1 260px; min-width:220px;">
        <h2 style="margin-top:0">${escapeHtml(p.name)}</h2>
        <p style="color:#555"><b>Category:</b> ${escapeHtml(p.category)}</p>
        <p style="color:#333">${escapeHtml(p.description)}</p>
        <p style="font-weight:700; color:var(--accent); font-size:1.1rem">$${p.price.toFixed(2)}</p>
        <div style="display:flex; gap:8px; margin-top:10px; align-items:center;">
          <label style="display:flex; gap:6px; align-items:center;">
            Qty:
            <input type="number" id="modalQty" min="1" value="1" style="width:72px; padding:6px; border-radius:6px; border:1px solid #ddd;">
          </label>
          <button class="add-btn" id="modalAdd">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("modalAdd").addEventListener("click", ()=>{
    const qty = Math.max(1, parseInt(document.getElementById("modalQty").value||1));
    addToCart(p.id, qty);
    closeModal();
  });
  productModal.setAttribute("aria-hidden","false");
  productModal.style.display = "flex";
}

/* -------------------------
   Close/open modals
   ------------------------- */
function closeModal(){
  productModal.setAttribute("aria-hidden","true");
  productModal.style.display = "none";
}
function closeCart(){
  cartModal.setAttribute("aria-hidden","true");
  cartModal.style.display = "none";
}

/* -------------------------
   Cart functions
   ------------------------- */
function addToCart(id, qty = 1){
  const product = products.find(p=>p.id===id);
  if(!product) return;
  // store item with qty in in-memory cart (combine quantities)
  const existing = cart.find(i=>i.id===id);
  if(existing) existing.qty += qty;
  else cart.push({ ...product, qty });
  updateCartCount();
  // small animation-like feedback
  flashCartButton();
}

function flashCartButton(){
  const btn = document.getElementById("cartBtn");
  btn.animate([{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 250 });
}

function updateCartCount(){
  const totalItems = cart.reduce((s,i)=>s + (i.qty||1), 0);
  cartCountEl.innerText = totalItems;
}

/* render cart modal contents */
function renderCart(){
  if(!cartItemsEl) return;
  cartItemsEl.innerHTML = "";
  let total = 0;
  if(cart.length === 0){
    cartItemsEl.innerHTML = `<li style="padding:8px 0;color:#333">Your cart is empty.</li>`;
  } else {
    cart.forEach(item=>{
      const li = document.createElement("li");
      const itemTotal = (item.price * (item.qty||1));
      total += itemTotal;
      li.innerHTML = `
        <div style="display:flex;gap:12px;align-items:center;width:100%;">
          <div style="flex:1;">
            <strong>${escapeHtml(item.name)}</strong><br>
            <small style="color:#666">${escapeHtml(item.category)}</small>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="number" min="1" value="${item.qty||1}" style="width:64px;padding:6px;border-radius:6px;border:1px solid #ddd" />
            <span style="min-width:72px;text-align:right;">$${itemTotal.toFixed(2)}</span>
            <button class="clear-btn" style="padding:6px 8px;margin-left:8px">Remove</button>
          </div>
        </div>
      `;
      // qty change
      li.querySelector('input').addEventListener('change', (e)=>{
        const newQty = Math.max(1, parseInt(e.target.value||1));
        item.qty = newQty;
        renderCart();
        updateCartCount();
      });
      // remove
      li.querySelector('.clear-btn').addEventListener('click', ()=>{
        cart = cart.filter(c=>c.id !== item.id);
        renderCart();
        updateCartCount();
      });

      cartItemsEl.appendChild(li);
    });
  }
  cartTotalEl.innerText = total.toFixed(2);
}

/* Clear cart */
function clearCart(){
  if(!confirm("Clear the cart?")) return;
  cart = [];
  renderCart();
  updateCartCount();
}

/* Checkout stub */
function checkout(){
  if(cart.length === 0){
    alert("Your cart is empty.");
    return;
  }
  // simulate simple checkout flow (no backend)
  let summary = "Order Summary:\n\n";
  cart.forEach(i => summary += `${i.name} x${i.qty||1}  — $${(i.price*(i.qty||1)).toFixed(2)}\n`);
  const total = cart.reduce((s,i)=> s + i.price*(i.qty||1), 0);
  summary += `\nTotal: $${total.toFixed(2)}\n\n`;
  summary += "Checkout is simulated in this demo. Press OK to complete the order.";
  if(confirm(summary)){
    alert("Order placed! (demo)");
    cart = [];
    closeCart();
    updateCartCount();
  }
}

/* -------------------------
   Filtering & search
   ------------------------- */
function filterProducts(){
  const q = (searchBar.value || "").trim().toLowerCase();
  const category = categoryFilter.value;
  const filtered = products.filter(p=>{
    const matchesSearch = p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchesCategory = (category === "all") || (p.category === category);
    return matchesSearch && matchesCategory;
  });
  displayProducts(filtered);
}

/* -------------------------
   Small UX helpers
   ------------------------- */
document.getElementById("cartBtn").addEventListener("click", ()=>{
  cartModal.setAttribute("aria-hidden","false");
  cartModal.style.display = "flex";
  renderCart();
});
searchBar.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

/* Scroll to top */
window.addEventListener("scroll", ()=> {
  if(window.scrollY > 300) scrollBtn.style.display = "block";
  else scrollBtn.style.display = "none";
});
scrollBtn.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}) );

/* Close modals when clicking outside content */
document.addEventListener("click", (e)=>{
  if(e.target === productModal) closeModal();
  if(e.target === cartModal) closeCart();
});

/* Keyboard accessibility: Esc to close */
document.addEventListener("keydown", (e)=> {
  if(e.key === "Escape") {
    closeModal();
    closeCart();
  }
});

/* Initialize page with all products */
displayProducts(products);
updateCartCount();
