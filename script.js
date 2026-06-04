const pages = Array.from({ length: 9 }, (_, index) => ({
  number: index + 1,
  src: `assets/pages/page-${index + 1}.jpg`,
  thumb: `assets/thumbs/page-${index + 1}.jpg`,
}));

const products = [
  {
    id: "yubai",
    base: "yubai",
    name: "嶼白",
    code: "LV61211",
    finish: "霧面",
    type: "matte",
    page: 5,
    swatch: "assets/swatches/yubai.jpg",
    tone: "柔白石紋",
  },
  {
    id: "yubai-r",
    base: "yubai",
    name: "嶼白 — 線刻面",
    code: "LV61211R",
    finish: "線刻面",
    type: "ribbed",
    page: 7,
    swatch: "assets/swatches/yubai-r.jpg",
    tone: "直紋肌理",
  },
  {
    id: "yuemi",
    base: "yuemi",
    name: "月米",
    code: "LV61212",
    finish: "霧面",
    type: "matte",
    page: 4,
    swatch: "assets/swatches/yuemi.jpg",
    tone: "暖米石紋",
  },
  {
    id: "yuemi-r",
    base: "yuemi",
    name: "月米 — 線刻面",
    code: "LV61212R",
    finish: "線刻面",
    type: "ribbed",
    page: 7,
    swatch: "assets/swatches/yuemi-r.jpg",
    tone: "細直紋",
  },
  {
    id: "zehui",
    base: "zehui",
    name: "澤灰",
    code: "LV61213",
    finish: "霧面",
    type: "matte",
    page: 3,
    swatch: "assets/swatches/zehui.jpg",
    tone: "冷灰石紋",
  },
  {
    id: "zehui-r",
    base: "zehui",
    name: "澤灰 — 線刻面",
    code: "LV61213R",
    finish: "線刻面",
    type: "ribbed",
    page: 8,
    swatch: "assets/swatches/zehui-r.jpg",
    tone: "霧灰直紋",
  },
  {
    id: "shimo",
    base: "shimo",
    name: "石墨",
    code: "LV61214",
    finish: "霧面",
    type: "matte",
    page: 6,
    swatch: "assets/swatches/shimo.jpg",
    tone: "深墨石紋",
  },
  {
    id: "shimo-r",
    base: "shimo",
    name: "石墨 — 線刻面",
    code: "LV61214R",
    finish: "線刻面",
    type: "ribbed",
    page: 8,
    swatch: "assets/swatches/shimo-r.jpg",
    tone: "深色直紋",
  },
];

const scenes = [
  { title: "澤灰", page: 3 },
  { title: "月米", page: 4 },
  { title: "嶼白", page: 5 },
  { title: "石墨", page: 6 },
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const sceneStrip = document.querySelector("#scene-strip");
const thumbRail = document.querySelector("#thumb-rail");
const activePage = document.querySelector("#active-page");
const pageStatus = document.querySelector("#page-status");
const prevPageButton = document.querySelector("#prev-page");
const nextPageButton = document.querySelector("#next-page");
const openLightboxButton = document.querySelector("#open-lightbox");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxTitle = document.querySelector("#lightbox-title");
const closeLightboxButton = document.querySelector("#close-lightbox");
const zoomInButton = document.querySelector("#zoom-in");
const zoomOutButton = document.querySelector("#zoom-out");
const zoomResetButton = document.querySelector("#zoom-reset");
const lightboxPrevButton = document.querySelector("#lightbox-prev");
const lightboxNextButton = document.querySelector("#lightbox-next");

let currentPage = 0;
let currentFilter = "all";
let zoom = 1;
let lightboxMode = "page";

function setPage(index, scrollToViewer = false) {
  currentPage = (index + pages.length) % pages.length;
  const page = pages[currentPage];

  activePage.src = page.src;
  activePage.alt = `LAVA 岩沐目錄第 ${page.number} 頁`;
  pageStatus.textContent = `Page ${page.number} / ${pages.length}`;

  document.querySelectorAll(".thumb-button").forEach((button) => {
    const isActive = Number(button.dataset.page) === currentPage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-current", isActive ? "page" : "false");
  });

  if (!lightbox.hidden && lightboxMode === "page") {
    setLightboxImage(page.src, `LAVA 岩沐目錄第 ${page.number} 頁`);
  }

  if (scrollToViewer) {
    document.querySelector("#viewer").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderThumbs() {
  thumbRail.innerHTML = "";
  pages.forEach((page, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumb-button";
    button.dataset.page = String(index);
    button.setAttribute("aria-label", `第 ${page.number} 頁`);
    button.innerHTML = `<img src="${page.thumb}" alt="" loading="lazy" /><span>${page.number}</span>`;
    button.addEventListener("click", () => setPage(index));
    thumbRail.append(button);
  });
}

function productMatches(product, term) {
  if (!term) return true;
  const haystack = `${product.name} ${product.code} ${product.finish} ${product.tone}`.toLowerCase();
  return haystack.includes(term.toLowerCase());
}

function renderProducts() {
  const term = searchInput.value.trim();
  const visible = products.filter((product) => {
    const filterMatch = currentFilter === "all" || product.type === currentFilter;
    return filterMatch && productMatches(product, term);
  });

  if (!visible.length) {
    productGrid.innerHTML = `<div class="empty-state">沒有符合的色款</div>`;
    return;
  }

  productGrid.innerHTML = visible
    .map(
      (product) => `
        <article class="product-card" data-product-id="${product.id}" data-base="${product.base}">
          <div class="swatch-wrap">
            <img src="${product.swatch}" alt="${product.name} ${product.finish} 樣本" loading="lazy" />
            <span class="finish-badge">${product.finish}</span>
          </div>
          <div class="product-body">
            <div class="product-title">
              <h3>${product.name}</h3>
              <span class="code">${product.code}</span>
            </div>
            <div class="product-meta">
              <span>60x120 cm</span>
              <span>${product.tone}</span>
            </div>
            <div class="product-actions">
              <button type="button" data-action="catalog" data-id="${product.id}">目錄頁</button>
              <button type="button" data-action="swatch" data-id="${product.id}">放大</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderScenes() {
  sceneStrip.innerHTML = scenes
    .map(
      (scene) => `
        <button type="button" class="scene-card" data-scene-page="${scene.page}">
          <img src="assets/pages/page-${scene.page}.jpg" alt="${scene.title} 情境頁" loading="lazy" />
          <span>${scene.title}<strong>Page ${scene.page}</strong></span>
        </button>
      `
    )
    .join("");
}

function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
  renderProducts();
}

function setLightboxImage(src, title) {
  lightboxImage.src = src;
  lightboxImage.alt = title;
  lightboxTitle.textContent = title;
}

function setZoom(nextZoom) {
  zoom = Math.min(2.2, Math.max(0.75, nextZoom));
  lightboxImage.style.setProperty("--zoom", String(zoom));
}

function openLightboxForPage() {
  lightboxMode = "page";
  lightboxPrevButton.hidden = false;
  lightboxNextButton.hidden = false;
  setLightboxImage(pages[currentPage].src, `LAVA 岩沐目錄第 ${pages[currentPage].number} 頁`);
  openLightbox();
}

function openLightboxForImage(src, title) {
  lightboxMode = "image";
  lightboxPrevButton.hidden = true;
  lightboxNextButton.hidden = true;
  setLightboxImage(src, title);
  openLightbox();
}

function openLightbox() {
  lightbox.hidden = false;
  document.body.classList.add("modal-open");
  setZoom(1);
  closeLightboxButton.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("modal-open");
}

function focusProduct(baseId) {
  setFilter("all");
  searchInput.value = "";
  renderProducts();
  document.querySelector("#products").scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    const card = document.querySelector(`[data-product-id="${baseId}"]`);
    if (!card) return;
    card.animate(
      [
        { outlineColor: "rgba(154, 87, 63, 0)", outlineWidth: "0" },
        { outlineColor: "rgba(154, 87, 63, 0.9)", outlineWidth: "4px" },
        { outlineColor: "rgba(154, 87, 63, 0)", outlineWidth: "0" },
      ],
      { duration: 1100, easing: "ease-out" }
    );
  }, 320);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton) return;
  const product = products.find((item) => item.id === actionButton.dataset.id);
  if (!product) return;

  if (actionButton.dataset.action === "catalog") {
    setPage(product.page - 1, true);
  } else {
    openLightboxForImage(product.swatch, `${product.name} ${product.code}`);
  }
});

sceneStrip.addEventListener("click", (event) => {
  const sceneButton = event.target.closest("[data-scene-page]");
  if (!sceneButton) return;
  setPage(Number(sceneButton.dataset.scenePage) - 1, true);
});

document.querySelectorAll("[data-jump-product]").forEach((button) => {
  button.addEventListener("click", () => focusProduct(button.dataset.jumpProduct));
});

prevPageButton.addEventListener("click", () => setPage(currentPage - 1));
nextPageButton.addEventListener("click", () => setPage(currentPage + 1));
openLightboxButton.addEventListener("click", openLightboxForPage);
closeLightboxButton.addEventListener("click", closeLightbox);
zoomInButton.addEventListener("click", () => setZoom(zoom + 0.18));
zoomOutButton.addEventListener("click", () => setZoom(zoom - 0.18));
zoomResetButton.addEventListener("click", () => setZoom(1));
lightboxPrevButton.addEventListener("click", () => setPage(currentPage - 1));
lightboxNextButton.addEventListener("click", () => setPage(currentPage + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) {
    closeLightbox();
    return;
  }

  if (event.key === "ArrowLeft") {
    setPage(currentPage - 1);
  }

  if (event.key === "ArrowRight") {
    setPage(currentPage + 1);
  }
});

renderThumbs();
renderProducts();
renderScenes();
setPage(0);
