
const materials = [
  {
    id: 1,
    title: "Matematika fanidan dars ishlanmasi",
    category: "Matematika",
    type: "Dars ishlanmasi",
    icon: "📐",
    description: "Matematika darslarini samarali tashkil etish.",
    content: `DARS MAVZUSI: Natural sonlar.

DARSNING MAQSADI:
O'quvchilarga natural sonlar haqida tushuncha berish.

DARSNING VAZIFALARI:
1. Sonlarni to'g'ri o'qish va yozish.
2. Matematik fikrlashni rivojlantirish.
3. Mustaqil ishlash ko'nikmasini shakllantirish.

DARS METODLARI:
Savol-javob, tushuntirish, amaliy mashq.

DARSNING BORISHI:
1. Tashkiliy qism.
2. O'tilgan mavzuni takrorlash.
3. Yangi mavzuni tushuntirish.
4. Mustahkamlash.
5. Baholash va uyga vazifa.`
  },
  {
    id: 2,
    title: "Ona tili fanidan dars ishlanmasi",
    category: "Ona tili",
    type: "Dars ishlanmasi",
    icon: "📖",
    description: "Ona tili darslari uchun metodik material.",
    content: `DARS MAVZUSI: So'z turkumlari.

MAQSAD:
O'quvchilarga so'z turkumlari haqida bilim berish.

ASOSIY TUSHUNCHALAR:
Ot, sifat, son, olmosh, fe'l.

DARS METODLARI:
Aqliy hujum, guruhlarda ishlash, savol-javob.

DARS JARAYONI:
1. Salomlashish.
2. Davomatni aniqlash.
3. Yangi mavzuni tushuntirish.
4. Misollar bilan ishlash.
5. Mustahkamlash.

UYGA VAZIFA:
So'z turkumlariga 5 tadan misol yozish.`
  },
  {
    id: 3,
    title: "Informatika fanidan test savollari",
    category: "Informatika",
    type: "Test",
    icon: "💻",
    description: "Informatika fanidan namunaviy test.",
    content: `INFORMATIKA FANIDAN TEST

1. Kompyuterning asosiy qurilmasi qaysi?
A) Monitor
B) Sistemali blok
C) Sichqoncha
D) Printer

2. Internet nima?
A) Matn muharriri
B) Global tarmoq
C) O'yin
D) Dastur

3. Klaviatura nima uchun ishlatiladi?
A) Ma'lumot kiritish
B) Chop etish
C) Ovoz chiqarish
D) Tasvir ko'rsatish

JAVOBLAR:
1-B, 2-B, 3-A`
  },
  {
    id: 4,
    title: "Tarix fanini o'qitish metodikasi",
    category: "Tarix",
    type: "Metodik qo'llanma",
    icon: "🏛️",
    description: "Tarix darslarini tashkil etish usullari.",
    content: `METODIK TAVSIYA

MAVZU: Tarix fanini samarali o'qitish.

TAVSIYALAR:
1. Tarixiy xaritalardan foydalanish.
2. Tarixiy manbalarni tahlil qilish.
3. Guruhli munozaralar tashkil etish.
4. Voqealar ketma-ketligini o'rganish.
5. Savol-javob usulidan foydalanish.

KUTILAYOTGAN NATIJA:
O'quvchilarning tarixiy tafakkuri va mustaqil fikrlashi rivojlanadi.`
  },
  {
    id: 5,
    title: "Biologiya fanidan ochiq dars",
    category: "Biologiya",
    type: "Dars ishlanmasi",
    icon: "🌿",
    description: "O'simliklar dunyosiga bag'ishlangan dars.",
    content: `DARS MAVZUSI: O'simliklar dunyosi.

MAQSAD:
O'quvchilarga o'simliklarning tuzilishi haqida bilim berish.

ASOSIY QISMLARI:
1. Ildiz.
2. Poya.
3. Barg.
4. Gul.
5. Meva.

METODLAR:
Kuzatish, savol-javob va amaliy mashg'ulot.

MUSTAHKAMLASH:
O'simlik qismlarini rasmlar orqali aniqlash.`
  },
  {
    id: 6,
    title: "Fizika fanidan dars ishlanmasi",
    category: "Fizika",
    type: "Dars ishlanmasi",
    icon: "⚛️",
    description: "Fizika fanidan namunaviy mashg'ulot.",
    content: `DARS MAVZUSI: Mexanik harakat.

MAQSAD:
Mexanik harakat haqida tushuncha berish.

ASOSIY TUSHUNCHALAR:
Harakat, tezlik, vaqt, masofa.

FORMULA:
S = V × t

BU YERDA:
S — masofa.
V — tezlik.
t — vaqt.

MUSTAHKAMLASH:
Amaliy masalalar yechish va savol-javob o'tkazish.`
  },
  {
    id: 7,
    title: "Kimyo fanidan test savollari",
    category: "Kimyo",
    type: "Test",
    icon: "🧪",
    description: "Kimyo fanidan bilimlarni tekshirish.",
    content: `KIMYO FANIDAN TEST

1. Suvning kimyoviy formulasi?
A) CO2
B) H2O
C) O2
D) NaCl

2. Kislorod belgisi qaysi?
A) O
B) H
C) N
D) C

3. Osh tuzining formulasi?
A) H2O
B) CO2
C) NaCl
D) O2

JAVOBLAR:
1-B, 2-A, 3-C`
  },
  {
    id: 8,
    title: "Boshlang'ich ta'lim metodikasi",
    category: "Boshlang'ich ta'lim",
    type: "Metodik qo'llanma",
    icon: "🎓",
    description: "Boshlang'ich sinf o'qituvchilari uchun tavsiyalar.",
    content: `METODIK QO'LLANMA

MAVZU: Boshlang'ich sinflarda interaktiv metodlar.

TAVSIYALAR:
1. Didaktik o'yinlardan foydalanish.
2. Ko'rgazmali materiallar tayyorlash.
3. O'quvchilarni rag'batlantirish.
4. Juftlikda ishlashni tashkil etish.
5. Mustaqil topshiriqlar berish.

NATIJA:
Dars samaradorligi va o'quvchilar faolligi oshadi.`
  },
  {
    id: 9,
    title: "Matematika fanidan nazorat testi",
    category: "Matematika",
    type: "Test",
    icon: "📝",
    description: "Matematika fanidan namunaviy nazorat.",
    content: `MATEMATIKA TESTI

1. 15 + 25 = ?
A) 30
B) 40
C) 45
D) 50

2. 8 × 7 = ?
A) 54
B) 56
C) 64
D) 48

3. 100 - 35 = ?
A) 55
B) 65
C) 75
D) 85

JAVOBLAR:
1-B, 2-B, 3-B`
  }
];

const grid = document.getElementById("materialsGrid");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("materialModal");

let activeCategory = "all";
let favoritesOnly = false;

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("ustozFavorites") || "[]");
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem("ustozFavorites", JSON.stringify(list));
}

function renderMaterials() {
  const search = searchInput.value.toLowerCase().trim();
  const type = typeFilter.value;
  const favorites = getFavorites();

  const filtered = materials.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search);

    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const matchesType = type === "all" || item.type === type;
    const matchesFavorite = !favoritesOnly || favorites.includes(item.id);

    return matchesSearch && matchesCategory &&
      matchesType && matchesFavorite;
  });

  grid.innerHTML = filtered.map(item => {
    const liked = favorites.includes(item.id);

    return `
      <article class="material-card">
        <div class="material-icon">${item.icon}</div>

        <div class="material-meta">
          <span>${item.category}</span>
          <span>${item.type}</span>
        </div>

        <h3>${item.title}</h3>
        <p>${item.description}</p>

        <div class="card-bottom">
          <small><i class="fa fa-book"></i> Elektron material</small>

          <div class="card-actions">
            <button class="${liked ? "liked" : ""}"
              onclick="toggleFavorite(${item.id})"
              aria-label="Sevimlilarga qo'shish">
              <i class="fa fa-heart"></i>
            </button>

            <button onclick="showDetails(${item.id})"
              aria-label="Materialni o'qish">
              <i class="fa fa-book-open"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  emptyState.hidden = filtered.length > 0;

  document.getElementById("totalMaterials").textContent =
    materials.length;
}

function toggleFavorite(id) {
  let favorites = getFavorites();

  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];

  saveFavorites(favorites);
  renderMaterials();
}

function showDetails(id) {
  const item = materials.find(m => m.id === id);
  if (!item) return;

  const body = document.getElementById("modalBody");

  body.innerHTML = `
    <div style="font-size:55px">${item.icon}</div>

    <span class="eyebrow">
      ${item.category} · ${item.type}
    </span>

    <h2>${item.title}</h2>

    <p>${item.description}</p>

    <div style="
      background:#f5f7fc;
      padding:20px;
      border-radius:12px;
      margin-top:20px;
      white-space:pre-line;
      line-height:1.9;
      font-size:13px;
      color:#26334d;
    "></div>

    <button class="download-link" id="printMaterial">
      <i class="fa fa-print"></i> Chop etish
    </button>
  `;

  body.querySelector("div[style]").textContent = item.content;

  body.querySelector("#printMaterial").addEventListener("click", () => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Chop etish oynasini ochishga ruxsat bering.");
      return;
    }

    const safeTitle = item.title.replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="uz">
      <head>
        <meta charset="UTF-8">
        <title>${safeTitle}</title>
        <style>
          body { font-family:Arial,sans-serif; padding:40px; line-height:1.8; }
          h1 { color:#243c80; }
          pre { white-space:pre-wrap; font:16px/1.8 Arial; }
        </style>
      </head>
      <body>
        <h1>${safeTitle}</h1>
        <pre>${item.content.replace(/[&<>"']/g, char => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[char])}</pre>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  });

  modal.classList.add("open");
}

document.getElementById("modalClose").addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("open");
  }
});

searchInput.addEventListener("input", renderMaterials);
typeFilter.addEventListener("change", renderMaterials);

document.getElementById("filterTags").addEventListener("click", event => {
  const button = event.target.closest(".tag");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".tag").forEach(tag => {
    tag.classList.toggle("active", tag === button);
  });

  renderMaterials();
});

document.getElementById("categoryGrid").addEventListener("click", event => {
  const button = event.target.closest(".category-card");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".tag").forEach(tag => {
    tag.classList.toggle(
      "active",
      tag.dataset.category === activeCategory
    );
  });

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle("selected", card === button);
  });

  document.getElementById("materials").scrollIntoView({
    behavior: "smooth"
  });

  renderMaterials();
});

document.getElementById("favoriteFilter").addEventListener("click", event => {
  favoritesOnly = !favoritesOnly;
  event.currentTarget.classList.toggle("active", favoritesOnly);
  renderMaterials();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector(".header nav").classList.toggle("show");
});

document.querySelectorAll(".header nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".header nav").classList.remove("show");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

renderMaterials();
