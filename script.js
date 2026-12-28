function hideLoader(){
  document.getElementById("loader")?.classList.add("hide");
}
document.addEventListener("DOMContentLoaded", () => setTimeout(hideLoader, 600));
setTimeout(hideLoader, 2500);
let items = [];

const bar = document.createElement("div");
bar.className = "cart-bar";
bar.textContent = "طلبك فاضي، زود حاجة من المنيو";
document.body.appendChild(bar);

function update() {
  const total = items.reduce((sum, i) => sum + i.price, 0);
  bar.textContent = items.length
    ? `طلبك: ${items.length} صنف | ${total} جنيه | دوس هنا للطلب واتساب`
    : "طلبك فاضي، زود حاجة من المنيو";
}

document.querySelectorAll(".card").forEach(card => {
  const btn = card.querySelector("button");
  if(!btn) return;
  btn.onclick = () => {
    items.push({
      name: card.querySelector("h3").textContent,
      price: parseInt(card.querySelector("b").textContent)
    });
    update();
  };
  card.appendChild(btn);
});

bar.onclick = () => {
  if (!items.length) return;
  const total = items.reduce((sum, i) => sum + i.price, 0);
  const text = "أهلا نكهة، عايز أطلب:\n" +
    items.map(i => `- ${i.name} (${i.price} جنيه)`).join("\n") +
    `\nالإجمالي: ${total} جنيه`;
  window.open("https://wa.me/201210221265?text=" + encodeURIComponent(text));
};
document.getElementById("search")?.addEventListener("input", e => {
  const word = e.target.value.trim();
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = card.textContent.includes(word) ? "" : "none";
  });
});
const photos = {
  "أمريكانو": "photo-1551030173-122aabc4489c",
  "آيس أمريكانو": "photo-1517959105821-eaf2591984ca",
  "سبانيش لاتيه": "photo-1517701604599-bb29b565090c",
  "آيس لاتيه": "photo-1578314675249-a6910f80cc4e",
  "لاتيه": "photo-1541167760496-1628856ab772",
  "كابتشينو": "photo-1572442388796-11668a67e53d",
  "آيس موكا": "photo-1577805947697-89e18249d767",
  "فلات وايت": "photo-1509042239860-f550ce710b93",
  "تركي": "photo-1544787219-7f47ccb76574",
  "كولد برو": "photo-1461023058943-07fcbe16d735",
  "فرابتشينو": "photo-1572490122747-3968b75cc699",
  "مانجا": "photo-1546173159-315724a31696",
    "موكا": "photo-1485808191679-5f86510681a2",
  "ليمون": "photo-1536935338788-846bb9981813",
  "ماتشا": "photo-1582793988951-9aed5569eb97",
  "ميلك شيك": "photo-1563805042-7684c019e1cb",
  "هوت شوكليت": "photo-1517578239113-b03992dcdd25",
  "سحلب": "photo-1550583724-b2692b85b150",
  "كرواسون": "photo-1555507036-ab1f4038808a",
  "تشيز كيك": "photo-1533134242443-d4fd215305ad",
  "براونيز": "photo-1606313564200-e75d5e30476c",
  "سينابون": "photo-1509365465985-25d11c17e812"
};

document.querySelectorAll(".card").forEach(card => {
  const name = card.querySelector("h3").textContent;
 const key = Object.keys(photos)
  .sort((a, b) => b.length - a.length)
  .find(k => name.includes(k));
  if (!key) return;
  const img = document.createElement("img");
  img.src = `https://images.unsplash.com/${photos[key]}?w=600`;
  card.prepend(img);
});
document.getElementById("reserveForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = rName.value.trim();
  const phone = rPhone.value.trim();
  const err = msg => { rError.textContent = msg; rOk.textContent = ""; };

  if (name.length < 3) return err("اكتب اسمك صح");
  if (!/^01[0-9]{9}$/.test(phone)) return err("رقم الموبايل لازم 11 رقم ويبدأ بـ 01");
  if (!rDate.value) return err("اختار يوم الحجز");
  if (new Date(rDate.value) < new Date(new Date().toDateString()))
    return err("اليوم ده عدى، اختار يوم جاي");
  if (!rTime.value) return err("اختار معاد الحجز");
  if (rGuests.value < 1 || rGuests.value > 20)
    return err("عدد الأفراد من 1 لـ 20");

  rError.textContent = "";
  rOk.textContent = `تمام يا ${name}، حجزك اتسجل يوم ${rDate.value} الساعة ${rTime.value} لـ ${rGuests.value} أفراد ✅`;
  e.target.reset();
});
const lightbox = document.getElementById("lightbox");

document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    document.getElementById("lightImg").src = img.src;
    lightbox.classList.add("open");
  });
});

lightbox?.addEventListener("click", () => {
  lightbox.classList.remove("open");
});
document.getElementById("menuBtn")?.addEventListener("click", () => {
  document.querySelector("header nav").classList.toggle("open");
});

document.querySelectorAll("header nav a").forEach(a => {
  a.addEventListener("click", () => {
    document.querySelector("header nav").classList.remove("open");
  });
});
const statusEl = document.getElementById("openStatus");
if (statusEl) {
  const now = new Date();
  const hour = now.getHours();
  const isFriday = now.getDay() === 5;
  const openHour = isFriday ? 14 : 8;
  const isOpen = hour >= openHour && hour < 24;

  statusEl.textContent = isOpen ? "🟢 مفتوح دلوقتي" : "🔴 مقفول دلوقتي";
  statusEl.style.fontWeight = "bold";
  statusEl.style.color = isOpen ? "#1e8e3e" : "#c5221f";
}
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.dataset.filter;
    document.querySelectorAll(".card").forEach(card => {
      card.style.display = (cat === "all" || card.dataset.cat === cat) ? "" : "none";
    });
  });
});
const cats = {
  coffee: ["قهوة", "إسبريسو", "اسبرسو", "لاتيه", "كابتشينو", "موكا", "أمريكانو", "تركي"],
  cold: ["آيس", "ايس", "عصير", "سموذي", "ليمون", "موهيتو", "فرابيه", "ميلك شيك"],
  dessert: ["كيك", "تشيز", "براوني", "كرواسون", "وافل", "بان كيك", "تيراميسو", "كوكيز"]
};

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.dataset.filter;
    document.querySelectorAll(".card").forEach(card => {
      const name = card.querySelector("h3")?.textContent || "";
      const match = cat === "all" || cats[cat].some(word => name.includes(word));
      card.style.display = match ? "" : "none";
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const topBtn = document.getElementById("topBtn");
  if (!topBtn) return;

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 200 ? "block" : "none";
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top:0, behavior:"smooth" });
  });
});
document.getElementById("closeOffer")?.addEventListener("click", () => {
  document.querySelector(".offer-bar").style.display = "none";
});
document.querySelectorAll("section, .card").forEach(el => {
  el.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hide");
  }, 1200);
});
   let cart = JSON.parse(localStorage.getItem("cart") || "[]")
  .filter(item => item.name && item.price > 0);

function renderCart(){
  const box = document.getElementById("cartItems");
  if(!box) return;
    localStorage.setItem("cart", JSON.stringify(cart));
  if(cart.length === 0)
    {
    
    box.innerHTML = "<p>السلة فاضية، اختار حاجة من المنيو</p>";
  } else {
    box.innerHTML = cart.map((item, i) =>
      `<div class="cart-item">
         <span>${item.name}</span>
         <span>
           <button onclick="changeQty(${i},-1)">-</button>
           ${item.qty}
           <button onclick="changeQty(${i},1)">+</button>
         </span>
         <span>${item.price * item.qty} جنيه</span>
       </div>`
    ).join("");
  }
  document.getElementById("cartTotal").textContent =
    cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const fab = document.querySelector(".cart-fab");
  if(fab) fab.textContent = "🛒 " + cart.reduce((s,i)=>s+i.qty,0);
}

function changeQty(i, amount){
  cart[i].qty += amount;
  if(cart[i].qty <= 0) cart.splice(i, 1);
  renderCart();
      showToast(`اتزود ${name} ✅`);
}
renderCart();
document.querySelectorAll(".card").forEach(card => {
    if(!card.querySelector("h3") || !/\d+\s*جنيه/.test(card.textContent)) return;
  const btn = document.createElement("button");
  btn.textContent = "أضف للسلة";
  btn.className = "add-btn";
  card.appendChild(btn);
  btn.addEventListener("click", () => {
    const name = card.querySelector("h3").textContent.trim();
    const priceMatch = card.textContent.match(/(\d+)\s*جنيه/);
    const price = priceMatch ? parseInt(priceMatch[1]) : 0;
    const found = cart.find(item => item.name === name);
    if(found) found.qty++;
    else cart.push({ name, price, qty:1 });
    renderCart();
        btn.textContent = "اتضاف ✓";
    setTimeout(() => btn.textContent = "أضف للسلة", 1000);
  });
});
const cartBtn = document.createElement("button");
cartBtn.className = "cart-fab";
cartBtn.textContent = "🛒 0";
document.body.appendChild(cartBtn);
cartBtn.addEventListener("click", () => {
  document.querySelector(".cart-box")?.scrollIntoView({ behavior:"smooth" });
});
document.querySelectorAll("body *").forEach(el => {
  if(el.children.length === 0 && el.textContent.includes("طلبك فاضي")){
    el.closest("div").remove();
  }
});
const orderBtn = document.createElement("button");
orderBtn.className = "wa-order-btn";
orderBtn.textContent = "ابعت الطلب واتساب 📲";
document.querySelector(".cart-box")?.appendChild(orderBtn);

orderBtn.addEventListener("click", () => {
  if(cart.length === 0){ alert("السلة فاضية"); return; }
  if(!nameInput.value.trim()){ alert("اكتب اسمك الأول"); nameInput.focus(); return; }
  if(!addressInput.value.trim()){ alert("اكتب عنوانك الأول"); addressInput.focus(); return; }
  let msg = "طلب جديد:\n";
  let total = 0;
  cart.forEach(item => {
    msg += `- ${item.name} × ${item.qty} = ${item.price * item.qty} جنيه\n`;
    total += item.price * item.qty;
  });
  msg += `الإجمالي: ${total} جنيه\n`;
  msg += `التوصيل: ${DELIVERY} جنيه\n`;
  msg += `الإجمالي بالتوصيل: ${total + DELIVERY} جنيه\n`;
  msg += `الاسم: ${nameInput.value}\n`;
  msg += `العنوان: ${addressInput.value}`;
  window.open("https://wa.me/201210221265?text=" + encodeURIComponent(msg));
    cart = [];
  renderCart();
    nameInput.value = "";
  addressInput.value = "";
});

renderCart();
const DELIVERY = 20;
const cartBox = document.querySelector(".cart-box");

const nameInput = document.createElement("input");
nameInput.placeholder = "الاسم";
nameInput.className = "order-input";

const addressInput = document.createElement("input");
addressInput.placeholder = "العنوان";
addressInput.className = "order-input";

const deliveryLine = document.createElement("p");
deliveryLine.className = "delivery-line";

cartBox?.insertBefore(nameInput, orderBtn);
cartBox?.insertBefore(addressInput, orderBtn);
cartBox?.insertBefore(deliveryLine, orderBtn);

setInterval(() => {
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  deliveryLine.textContent = sub
    ? `التوصيل: ${DELIVERY} جنيه | الإجمالي بالتوصيل: ${sub + DELIVERY} جنيه`
    : "";
}, 500);
const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);
let toastTimer;
function showToast(text){
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}