"use strict";

const cards = [...document.querySelectorAll("[data-product]")];
const filters = [...document.querySelectorAll(".filters button")];
const bagButton = document.querySelector(".bag-button");
const menuButton = document.querySelector(".mobile-menu");
const dialog = document.querySelector("dialog");
const title = document.querySelector("#dialog-title");
const content = document.querySelector("#panel-content");
const storageKey = "rua85-sacola-v1";
const limit = 99;
const sizes = ["P", "M", "G", "GG"];
const colors = {
  Preto: "#222222", Areia: "#e5dac1", Cinza: "#90908d",
  Laranja: "#ff5029", "Verde ácido": "#d8fa36",
};
const catalog = new Map([
  ["01", "Camisetas", 12990, ["Preto", "Cinza"], sizes, "Modelagem ampla e assinatura de peito inspirada nas placas da cidade."],
  ["02", "Camisetas", 14990, ["Areia", "Preto"], sizes, "Uma frase de cartaz em uma camiseta de algodão com gola firme."],
  ["03", "Camisetas", 13990, ["Laranja", "Areia"], sizes, "Estampa tipográfica que leva o DDD de Fortaleza para a rua."],
  ["04", "Moletons", 25990, ["Preto", "Cinza"], sizes, "Capuz amplo, bolso canguru e um corte pensado para sobreposições."],
  ["05", "Acessórios", 8990, ["Preto", "Verde ácido"], [], "Seis painéis, aba curva e fecho ajustável."],
  ["06", "Acessórios", 7990, ["Areia", "Preto"], [], "Bolsa de lona com alças longas e estampa inspirada nos lambe-lambes."],
].map(([id, category, price, choices, grades, description], index) => [
  id, { id, category, price, choices, grades, description, name: cards[index].querySelector("h3").textContent, art: cards[index].querySelector(".garment") },
]));
const frames = [
  { src: "public/editorial-01.webp", alt: "Modelo de camiseta preta sob um viaduto de concreto", caption: "Sob o viaduto" },
  ...[...document.querySelectorAll(".look-grid figure")].map(figure => {
    const image = figure.querySelector("img");
    return { src: image.getAttribute("src"), alt: image.alt, caption: figure.querySelector("figcaption").textContent.split(" / ")[1] };
  }),
];
const formatter = new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"});
const money = cents => formatter.format(cents / 100);
const lineKey = ({ productId, color, size }) => [productId, color, size].join("/");
const lineLabel = ({ productId, color, size }) => [catalog.get(productId).name, color, size].filter(Boolean).join(" ");
let bag = readBag();
let panel = "";
let opener = null;
let look = 0;
let productId = "";

function readBag() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(line => {
      const item = catalog.get(line?.productId);
      return item && item.choices.includes(line.color) &&
        (item.grades.length ? item.grades.includes(line.size) : line.size === "") &&
        Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= limit;
    });
  } catch {
    return [];
  }
}

function updateCounter() {
  const count = bag.reduce((sum, item) => sum + item.quantity, 0);
  bagButton.querySelector("span").textContent = "(" + count + ")";
  bagButton.setAttribute("aria-label", "Sacola, " + count + (count === 1 ? " item" : " itens"));
}

function saveBag() {
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* Mantém o estado da sessão. */ }
  updateCounter();
}

function showPanel(type, name, trigger) {
  if (!dialog.open) opener = trigger ?? document.activeElement;
  panel = type;
  title.textContent = name;
  dialog.className = type === "menu" || type === "bag" ? "drawer" : "modal";
  menuButton.setAttribute("aria-expanded", String(type === "menu"));
  if (!dialog.open) dialog.showModal();
  title.focus();
}

function artwork(id, color) {
  const item = catalog.get(id);
  const svg = item.art.cloneNode(true);
  svg.querySelector("g").setAttribute("fill", colors[color]);
  svg.querySelector("text").setAttribute("fill", ["Preto", "Cinza"].includes(color) ? "#f5f1e8" : "#161616");
  svg.setAttribute("aria-label", item.name + " em " + color.toLowerCase());
  return svg;
}

function quantity(value, label) {
  return `<div class="qty" role="group" aria-label="${label}">
    <button type="button" data-step="-1" aria-label="Diminuir ${label}" ${value <= 1 ? "disabled" : ""}>−</button>
    <output aria-label="${label}">${value}</output>
    <button type="button" data-step="1" aria-label="Aumentar ${label}" ${value >= limit ? "disabled" : ""}>+</button>
  </div>`;
}

function showProduct(id, trigger) {
  const item = catalog.get(id);
  if (!item) return;
  productId = id;
  content.innerHTML = `<div class="detail"><div class="art"></div><form class="detail-options">
    <p>${item.description}</p><strong>${money(item.price)}</strong>
    <fieldset><legend>Cor</legend><div class="picks">${item.choices.map((color, index) =>
      `<label><input type="radio" name="cor" value="${color}" ${index === 0 ? "checked" : ""}><span class="swatch" style="background:${colors[color]}"></span>${color}</label>`).join("")}</div></fieldset>
    ${item.grades.length ? `<fieldset><legend>Tamanho</legend><div class="picks">${item.grades.map(size =>
      `<label><input type="radio" name="tamanho" value="${size}" required>${size}</label>`).join("")}</div></fieldset>` : ""}
    ${quantity(1, "quantidade do produto")}
    <button class="action orange" type="submit">Adicionar à sacola</button>
  </form></div>`;
  content.querySelector(".art").append(artwork(id, item.choices[0]));
  showPanel("product", item.name, trigger);
}

function updateBagPanel(notice = "") {
  const subtotal = bag.reduce((sum, line) => sum + line.quantity * catalog.get(line.productId).price, 0);
  content.innerHTML = `<div class="cart"><p role="status" class="${notice ? "notice" : "sr-only"}">${notice}</p>
    ${bag.length === 0 ? '<div class="empty"><p>Sua sacola está vazia.</p><a class="action orange" href="#colecao">Explorar coleção</a></div>' :
      `<ul>${bag.map((line, index) => {
        const item = catalog.get(line.productId);
        return `<li data-line="${index}"><div class="art"></div><div>
          <h3>${item.name}</h3><p>${line.color}${line.size ? " / " + line.size : ""}</p>
          <strong>${money(item.price * line.quantity)}</strong>
          <div class="line-actions">${quantity(line.quantity, "quantidade de " + lineLabel(line))}
          <button type="button" class="remove" aria-label="Remover ${lineLabel(line)}">Remover</button></div>
        </div></li>`;
      }).join("")}</ul><div class="cart-total"><p><strong>Subtotal</strong><strong>${money(subtotal)}</strong></p>
      <button class="action orange" type="button" data-checkout>Simular finalização</button>
      <p role="status">Compra demonstrativa, sem cobrança.</p></div>`}</div>`;
  content.querySelectorAll("[data-line]").forEach((row, index) => {
    const line = bag[index];
    row.querySelector(".art").append(artwork(line.productId, line.color));
  });
}

function showBag(trigger, notice) {
  updateBagPanel(notice);
  showPanel("bag", "Sua sacola", trigger);
}

function showGallery(index, trigger) {
  look = index;
  content.innerHTML = `<div class="gallery">
    <div class="gallery-image"><img width="623" height="630" alt=""></div>
    <div class="gallery-bar">
      <button class="square" type="button" aria-label="Foto anterior" data-direction="-1">‹</button>
      <p aria-live="polite"></p>
      <button class="square" type="button" aria-label="Próxima foto" data-direction="1">›</button>
    </div>
  </div>`;
  setFrame(0);
  showPanel("look", "Lookbook / Território", trigger);
}

function setFrame(delta) {
  look = (look + delta + frames.length) % frames.length;
  const frame = frames[look];
  const image = content.querySelector(".gallery-image img");
  image.alt = frame.alt;
  image.src = frame.src;
  content.querySelector(".gallery-bar p").textContent = (look + 1) + "/" + frames.length + " · " + frame.caption;
}

filters.forEach(button => button.addEventListener("click", () => {
  const category = button.textContent.trim();
  filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
  cards.forEach(card => { card.hidden = category !== "Tudo" && catalog.get(card.dataset.product).category !== category; });
  document.querySelector("#catalog-status").textContent = cards.filter(card => !card.hidden).length + " produtos";
}));

cards.forEach(card => {
  const trigger = card.querySelector(".product-open");
  trigger.addEventListener("click", () => showProduct(card.dataset.product, trigger));
});
document.querySelectorAll(".look-grid button").forEach((trigger, index) => {
  trigger.addEventListener("click", () => showGallery(index + 1, trigger));
});
bagButton.addEventListener("click", () => showBag(bagButton));
menuButton.addEventListener("click", () => {
  const links = document.querySelector(".desktop-nav").cloneNode(true);
  links.className = "drawer-nav";
  links.setAttribute("aria-label", "Menu móvel");
  content.replaceChildren(links);
  showPanel("menu", "Menu", menuButton);
});

dialog.querySelector(".dialog-top button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  panel = "";
  menuButton.setAttribute("aria-expanded", "false");
  opener?.focus({ preventScroll: true });
  content.replaceChildren();
});
dialog.addEventListener("keydown", event => {
  if (panel !== "look" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  setFrame(event.key === "ArrowLeft" ? -1 : 1);
});
content.addEventListener("click", event => {
  if (event.target.closest("a[href^='#']")) { dialog.close(); return; }
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.direction) { setFrame(Number(button.dataset.direction)); return; }
  if (button.hasAttribute("data-checkout")) {
    content.querySelector(".cart-total [role='status']").textContent = "Simulação concluída. Nenhum pedido foi enviado e nenhum pagamento foi realizado.";
    return;
  }
  if (panel === "product" && button.dataset.step) {
    const output = button.parentElement.querySelector("output");
    const total = Number(output.value) + Number(button.dataset.step);
    output.value = total;
    const controls = button.parentElement.querySelectorAll("button");
    controls[0].disabled = total <= 1;
    controls[1].disabled = total >= limit;
    if (button.disabled) controls[button === controls[0] ? 1 : 0].focus();
    return;
  }
  const row = button.closest("[data-line]");
  if (!row) return;
  const index = Number(row.dataset.line);
  if (button.classList.contains("remove")) {
    bag.splice(index, 1);
    updateBagPanel();
    const buttons = content.querySelectorAll(".remove");
    (buttons[Math.min(index, buttons.length - 1)] ?? content.querySelector(".empty a"))?.focus();
  } else if (button.dataset.step) {
    bag[index].quantity += Number(button.dataset.step);
    updateBagPanel();
    const newRow = content.querySelector(`[data-line="${index}"]`);
    (newRow.querySelector(`[data-step="${button.dataset.step}"]:enabled`) ?? newRow.querySelector("[data-step]:enabled"))?.focus();
  }
  saveBag();
});
content.addEventListener("change", event => {
  if (panel === "product" && event.target.name === "cor") {
    content.querySelector(".art").replaceChildren(artwork(productId, event.target.value));
  }
});
content.addEventListener("submit", event => {
  if (panel !== "product") return;
  event.preventDefault();
  const fields = new FormData(event.target);
  const line = {
    productId, color: fields.get("cor"), size: fields.get("tamanho") ?? "",
    quantity: Number(event.target.querySelector("output").value),
  };
  const match = bag.find(item => lineKey(item) === lineKey(line));
  const capped = match && match.quantity + line.quantity > limit;
  if (match) match.quantity = Math.min(match.quantity + line.quantity, limit);
  else bag.push(line);
  saveBag();
  showBag(null, capped ? "Esta variação tem limite de 99 unidades na sacola." : "Adicionado à sacola: " + catalog.get(productId).name + ".");
});
window.addEventListener("storage", event => {
  if (event.key !== storageKey && event.key !== null) return;
  bag = readBag();
  updateCounter();
  if (panel === "bag") updateBagPanel();
});

const newsletter = document.querySelector(".newsletter form");
const feedback = newsletter.querySelector("[role='status']");
newsletter.addEventListener("input", () => { feedback.textContent = ""; });
newsletter.addEventListener("submit", event => {
  event.preventDefault();
  newsletter.reset();
  feedback.textContent = "Inscrição simulada com sucesso.";
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      reveal.unobserve(entry.target);
    });
  }, {threshold: .2});
  document.querySelectorAll(".look-grid figure").forEach(figure => reveal.observe(figure));
}
updateCounter();
