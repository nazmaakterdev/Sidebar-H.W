let sidebarBtn =  document.querySelector('.sidebarBtn');
let closeSidebar = document.querySelector('.sidebar .closeSidebar');
let sidebar = document.querySelector('.sidebar');

function openSidebar (){
sidebar.classList.add('active')
}

function hideSidebar (event){
const {target} = event

if(target.classList.contains('closeSidebar') || target.classList.contains('sidebar')){
sidebar.classList.remove('active')
}
}


sidebarBtn.addEventListener('click',openSidebar)
sidebar.addEventListener('click',hideSidebar)

// carausel style

const products = [
    { name: "Wireless Headphones ", category: "Electronics",  price: 2499, icon: "ti-headphones",    bg: "#E6F1FB", iconColor: "#185FA5" },
    { name: "Running Shoes",       category: "Footwear",     price: 3200, icon: "ti-shoe",           bg: "#EAF3DE", iconColor: "#3B6D11" },
    { name: "Leather Wallet",      category: "Accessories",  price:  850, icon: "ti-wallet",         bg: "#FAEEDA", iconColor: "#854F0B" },
    { name: "Smart Watch",         category: "Electronics",  price: 5500, icon: "ti-device-watch",   bg: "#EEEDFE", iconColor: "#534AB7" },
    { name: "Sunglasses",          category: "Fashion",      price: 1200, icon: "ti-eyeglass",       bg: "#FAECE7", iconColor: "#993C1D" },
    { name: "Coffee Maker",        category: "Kitchen",      price: 4100, icon: "ti-coffee",         bg: "#FBEAF0", iconColor: "#993556" },
    { name: "Yoga Mat",            category: "Sports",       price:  650, icon: "ti-activity",       bg: "#E1F5EE", iconColor: "#0F6E56" },
    { name: "Backpack",            category: "Bags",         price: 1800, icon: "ti-backpack",       bg: "#F1EFE8", iconColor: "#5F5E5A" },
  ];
 
  const VISIBLE = 3;
  const qty     = products.map(() => 1);
  const added   = products.map(() => false);
  let current   = 0;
  let autoTimer;
 
  const track        = document.getElementById('track');
  const dotsEl       = document.getElementById('dots');
  const prevBtn      = document.getElementById('prevBtn');
  const nextBtn      = document.getElementById('nextBtn');
  const cartSummary  = document.getElementById('cartSummary');
  const summaryCount = document.getElementById('summaryCount');
  const summaryTotal = document.getElementById('summaryTotal');
 
  /* ---------- Build cards ---------- */
  function buildCards() {
    track.innerHTML = '';
    dotsEl.innerHTML = '';
 
    products.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
      
        <div class="product-img"style="background:${p.bg}">
        
          <i class="ti ${p.icon}" style="color:${p.iconColor}"></i>
          <i class="bi bi-headset"></i>
           
        </div>
        <div class="product-name">${p.name} </div>
        
        <div class="product-category">${p.category} </div>
        <div class="unit-price">Unit price: <span>৳${p.price.toLocaleString()}</span></div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${i}, -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-val" id="qty${i}">1</span>
          <button class="qty-btn" onclick="changeQty(${i}, 1)"  aria-label="Increase quantity">+</button>
          
        </div>
        <button class="add-btn" id="btn${i}" onclick="toggleCart(${i})">
          <i class="ti ti-shopping-cart"></i> Add to cart
        </button>
        <div class="total-row" id="total${i}">
          <span class="total-label">Total</span>
          <span class="total-val"  id="totalVal${i}">৳0</span>
        </div>`;
      track.appendChild(card);
    });
 
    /* Dots */
    const pageCount = products.length - VISIBLE + 1;
    for (let i = 0; i < pageCount; i++) {
      const d = document.createElement('div');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.onclick = () => { resetAuto(); goTo(i); };
      dotsEl.appendChild(d);
    }
  }
 
  /* ---------- Quantity ---------- */
  function changeQty(i, delta) {
    qty[i] = Math.max(1, qty[i] + delta);
    document.getElementById('qty' + i).textContent = qty[i];
    if (added[i]) updateTotal(i);
  }
 
  /* ---------- Add / remove ---------- */
  function toggleCart(i) {
    added[i] = !added[i];
    const btn      = document.getElementById('btn' + i);
    const totalRow = document.getElementById('total' + i);
 
    if (added[i]) {
      btn.classList.add('added');
      btn.innerHTML = '<i class="ti ti-check"></i> Added';
      totalRow.classList.add('visible');
      updateTotal(i);
    } else {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="ti ti-shopping-cart"></i> Add to cart';
      totalRow.classList.remove('visible');
    }
    updateSummary();
  }
 
  function updateTotal(i) {
    document.getElementById('totalVal' + i).textContent =
      '৳' + (products[i].price * qty[i]).toLocaleString();
  }
 
  function updateSummary() {
    const items = added.filter(Boolean).length;
    let total = 0;
    added.forEach((a, i) => { if (a) total += products[i].price * qty[i]; });
 
    if (items > 0) {
      cartSummary.classList.add('visible');
      summaryCount.textContent = items + ' item' + (items > 1 ? 's' : '');
      summaryTotal.textContent = '৳' + total.toLocaleString();
    } else {
      cartSummary.classList.remove('visible');
    }
  }
 
  /* ---------- Carousel navigation ---------- */
  function goTo(idx) {
    const max = products.length - VISIBLE;
    current = Math.max(0, Math.min(idx, max));
    const cardW = 200 + 16;
    track.style.transform = `translateX(-${current * cardW}px)`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= max;
    document.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
  }
 
  prevBtn.onclick = () => { resetAuto(); goTo(current - 1); };
  nextBtn.onclick = () => { resetAuto(); goTo(current + 1); };
 
  function startAuto() {
    autoTimer = setInterval(() => {
      const max = products.length - VISIBLE;
      goTo(current < max ? current + 1 : 0);
    }, 2800);
  }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }
 
  /* ---------- Init ---------- */
  buildCards();
  goTo(0);
  startAuto();


  // offer
  const deadline = new Date("Dec 31, 2027 23:59:59").getTime();

const x = setInterval(function() {
  const now = new Date().getTime();
  const t = deadline - now;

  // Math for days, hours, minutes and seconds
  const days = Math.floor(t / (1000 * 60 * 60 * 24));
  const hours = Math.floor((t % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((t % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((t % (1000 * 60)) / 1000);

  // Output the result in the elements with id="days", etc.
  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("mins").innerHTML = minutes;
  document.getElementById("secs").innerHTML = seconds;

  if (t < 0) {
    clearInterval(x);
    document.querySelector(".timer").innerHTML = "EXPIRED";
  }
}, 1000);



// footer section start
document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.querySelector(".footer-bottom p");
  const currentYear = new Date().getFullYear();
  // Replace the placeholder year if needed
  yearSpan.innerHTML = yearSpan.innerHTML.replace("2026", currentYear);
});

