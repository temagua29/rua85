"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Menu, Plus, ShoppingBag, X } from "lucide-react";
import { LazyMotion, domAnimation, m, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { colors, looks, money, products, type Color, type Product } from "./catalog";

type Line = { productId: string; color: Color; size: string; quantity: number };
type Panel = "menu" | "bag" | "product" | "look" | null;
const storage = "rua85-sacola-v1";
const filters = ["Tudo", "Camisetas", "Moletons", "Acessórios"];
const links = [["colecao", "Coleção"], ["lookbook", "Lookbook"], ["manifesto", "Manifesto"]];
const keyOf = (line: Line) => [line.productId, line.color, line.size].join("/");
const pack = (id: string) => products.find((product) => product.id === id)!;
const maxQuantity = 99;

function validLine(value: unknown): value is Line {
  if (!value || typeof value !== "object") return false;
  const line = value as Line;
  const product = products.find((item) => item.id === line.productId);
  return !!product && product.colors.includes(line.color) &&
    (product.sizes.length ? product.sizes.includes(line.size) : line.size === "") &&
    Number.isInteger(line.quantity) && line.quantity > 0 && line.quantity <= maxQuantity;
}

function ProductArt({ product, color }: { product: Product; color: Color }) {
  const dark = color === "Preto" || color === "Cinza";
  return (
    <svg className="garment" viewBox="0 0 300 258" role="img" aria-label={product.name + " em " + color.toLowerCase()}>
      <ellipse cx="150" cy="227" rx="91" ry="11" fill="#161616" opacity=".10"/>
      <g fill={colors[color]} stroke="#161616" strokeWidth="2" strokeLinejoin="round">
        {product.shape === "tee" && <>
          <path d="M116 47Q150 63 184 47L222 58 264 109 223 140 204 119 208 218Q149 228 92 218L96 119 77 140 36 109 78 58Z"/>
          <path d="M116 47Q120 87 150 86Q180 87 184 47Q153 64 116 47Z" fill="#161616" opacity=".63"/>
          <path d="M44 104L82 132M256 104L218 132M94 210Q150 219 206 210" fill="none" opacity=".3"/>
          <path d="M84 58L97 117M216 58L203 117" fill="none" opacity=".35"/>
        </>}
        {product.shape === "hoodie" && <>
          <path d="M112 64Q111 30 131 22Q148 16 170 22Q190 31 188 64L219 79 245 204 211 216 193 132 199 225H101L107 132 89 216 55 204 81 79Z"/>
          <path d="M112 64Q150 89 188 64Q180 43 169 35L150 68 131 35Q120 43 112 64Z" fill="#161616" opacity=".6"/>
          <path d="M135 71V111M165 71V111M102 214H198M133 166H167L183 195 174 204H126L117 195Z" fill="none" opacity=".65"/>
        </>}
        {product.shape === "cap" && <>
          <path d="M68 158Q62 94 112 78Q151 62 192 90Q223 106 228 158L143 184Z"/>
          <path d="M67 153Q114 148 151 173Q194 183 230 156Q266 164 265 181Q258 215 181 199L136 182Z"/>
          <path d="M116 153Q110 101 142 75M209 155Q206 104 168 77" fill="none" opacity=".55"/>
        </>}
        {product.shape === "tote" && <>
          <path d="M113 109V72Q113 34 150 34Q187 34 187 72V109H176V72Q176 47 150 47Q124 47 124 72V109Z"/>
          <path d="M89 92H211L206 219Q150 235 94 219Z"/>
          <path d="M93 102H207M103 208Q150 219 197 208M113 94V116H124V94M176 94V116H187V94" fill="none" opacity=".5"/>
        </>}
      </g>
      <text x={product.shape === "cap" ? 163 : 150} y={product.shape === "tote" ? 164 : product.shape === "cap" ? 137 : 124} textAnchor="middle" fill={dark ? "#f5f1e8" : "#161616"} fontFamily="Barlow Condensed, sans-serif" fontSize={product.shape === "cap" ? 37 : product.id === "01" ? 16 : 24} fontWeight="900">{product.print}</text>
    </svg>
  );
}

function Qty({ value, update, label }: { value: number; update: (n: number) => void; label: string }) {
  return <div className="qty" role="group" aria-label={label}>
    <button type="button" disabled={value <= 1} onClick={() => update(value - 1)} aria-label={"Diminuir " + label}>−</button>
    <output aria-label={label}>{value}</output>
    <button type="button" disabled={value >= maxQuantity} onClick={() => update(value + 1)} aria-label={"Aumentar " + label}>+</button>
  </div>;
}

function ProductDetails({ item, add }: { item: Product; add: (line: Line) => void }) {
  const [color, setColor] = useState(item.colors[0]);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  return <div className="detail">
    <div className="art"><ProductArt product={item} color={color}/></div>
    <form className="detail-options" onSubmit={(event) => {
      event.preventDefault();
      add({ productId: item.id, color, size, quantity });
    }}>
      <p>{item.description}</p><strong>{money(item.price)}</strong>
      <fieldset><legend>Cor</legend><div className="picks">{item.colors.map((choice) =>
        <label key={choice}><input type="radio" name="cor" checked={color === choice} onChange={() => setColor(choice)}/><span className="swatch" style={{ background: colors[choice] }}/>{choice}</label>)}</div></fieldset>
      {item.sizes.length > 0 && <fieldset><legend>Tamanho</legend><div className="picks">{item.sizes.map((choice) =>
        <label key={choice}><input type="radio" name="tamanho" required checked={size === choice} onChange={() => setSize(choice)}/>{choice}</label>)}</div></fieldset>}
      <Qty value={quantity} update={setQuantity} label="quantidade do produto"/>
      <button className="action orange" type="submit">Adicionar à sacola <ShoppingBag size={18}/></button>
    </form>
  </div>;
}

function Dialog({ panel, close, children, title }: { panel: Panel; close: () => void; children: ReactNode; title: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const open = panel !== null;
  useEffect(() => {
    const dialog = ref.current!;
    if (open) {
      const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      return () => { dialog.close(); trigger?.focus(); };
    }
  }, [open]);
  useEffect(() => { if (panel) heading.current?.focus(); }, [panel]);
  return <dialog ref={ref} className={panel === "bag" || panel === "menu" ? "drawer" : "modal"} aria-labelledby="dialog-title"
    onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-body">
      <div className="dialog-top"><h2 id="dialog-title" tabIndex={-1} ref={heading}>{title}</h2><button type="button" className="square" onClick={close} aria-label="Fechar"><X/></button></div>
      {children}
    </div>
  </dialog>;
}

export default function Home() {
  const [category, setCategory] = useState("Tudo");
  const [panel, setPanel] = useState<Panel>(null);
  const [product, setProduct] = useState(products[0]);
  const [look, setLook] = useState(0);
  const [bag, setBag] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [checkout, setCheckout] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const restore = () => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(storage) ?? "[]");
        if (Array.isArray(saved)) setBag(saved.filter(validLine));
      } catch { /* Armazenamento pode estar indisponível. */ }
      setReady(true);
    };
    restore();
    const sync = (event: StorageEvent) => {
      if (event.key === storage || event.key === null) restore();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      const serialized = JSON.stringify(bag);
      if (localStorage.getItem(storage) !== serialized) localStorage.setItem(storage, serialized);
    } catch { /* A sessão mantém a sacola em memória. */ }
  }, [bag, ready]);

  const count = bag.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = bag.reduce((sum, line) => sum + line.quantity * pack(line.productId).price, 0);
  const visible = category === "Tudo" ? products : products.filter((item) => item.category === category);
  const moveLook = (direction: number) => setLook((index) => (index + direction + looks.length) % looks.length);
  const close = () => setPanel(null);
  const add = (line: Line) => {
    const existing = bag.find((item) => keyOf(item) === keyOf(line));
    setBag((previous) => existing ? previous.map((item) => keyOf(item) === keyOf(line) ? { ...item, quantity: Math.min(item.quantity + line.quantity, maxQuantity) } : item) : [...previous, line]);
    setNotice(existing && existing.quantity + line.quantity > maxQuantity ? "Esta variação tem limite de 99 unidades na sacola." : "Adicionado à sacola: " + pack(line.productId).name + ".");
    setCheckout(false);
    setPanel("bag");
  };
  const edit = (line: Line, quantity: number) => {
    setBag((previous) => quantity ? previous.map((item) => keyOf(item) === keyOf(line) ? { ...item, quantity } : item) : previous.filter((item) => keyOf(item) !== keyOf(line)));
    setNotice("");
    setCheckout(false);
  };

  return <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation}>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <div id="topo" className="ticker">DESIGN BRASILEIRO. CULTURA DE RUA. IDENTIDADE PRÓPRIA.</div>
    <header className="header">
      <a className="logo" translate="no" href="#topo" aria-label="RUA 85, início">RUA{" "}<span>85</span></a>
      <nav className="desktop-nav" aria-label="Principal">{links.map(([id, name]) => <a key={id} href={"#" + id}>{name}</a>)}</nav>
      <div className="header-controls">
        <button className="bag-button" aria-haspopup="dialog" onClick={() => { setNotice(""); setCheckout(false); setPanel("bag"); }} aria-label={"Sacola, " + count + " itens"}><ShoppingBag size={17}/> Sacola <span>({count})</span></button>
        <button className="square mobile-menu" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={panel === "menu"} onClick={() => setPanel("menu")}><Menu size={20}/></button>
      </div>
    </header>
    <main id="conteudo" tabIndex={-1}>
      <section className="hero" data-enter aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="stamp">DROP 01 <span> / </span> TERRITÓRIO</span>
          <h1 id="hero-title">A RUA NÃO<br/>PEDE<br/><em>LICENÇA.</em></h1>
          <p>Vista sua identidade.<br/>O resto é uniforme.</p>
          <div className="hero-actions"><a className="action orange" href="#colecao">Explorar coleção <ArrowDown size={18}/></a><a className="action outline" href="#lookbook">Ver lookbook <ArrowUpRight size={18}/></a></div>
        </div>
        <figure className="hero-photo">
          <Image src={looks[0].src} alt={looks[0].alt} fill preload sizes="(max-width: 680px) 100vw, 52vw"/>
          <div className="photo-cross" aria-hidden="true">⊕</div><span className="hero-sticker" aria-hidden="true">DDD<br/><b>85</b></span>
          <figcaption><span>FORTALEZA, CE</span><span>EDITORIAL / 01</span></figcaption>
        </figure>
      </section>

      <section id="colecao" className="section">
        <div className="section-title"><div><p className="eyebrow">LOJA / DROP 01</p><h2>COLEÇÃO.</h2></div>
          <div className="filters" role="group" aria-label="Filtrar produtos">{filters.map((filter) => <button key={filter} onClick={() => setCategory(filter)} aria-pressed={category === filter}>{filter}</button>)}</div>
        </div>
        <p className="sr-only" role="status">{visible.length} produtos</p>
        <div className="grid-products">{visible.map((item) => <article className="product" key={item.id}>
          <div className="art product-art">
            <span className="product-ref" aria-hidden="true">R85 / {item.id}</span>
            <ProductArt product={item} color={item.colors[0]}/>
            <button className="product-open" aria-haspopup="dialog" aria-label={"Visualização rápida: " + item.name} onClick={() => { setProduct(item); setPanel("product"); }}>
              <span className="plus" aria-hidden="true"><Plus size={23}/></span>
            </button>
          </div>
          <div className="product-meta">
            <div><h3>{item.name}</h3><strong>{money(item.price)}</strong></div>
            <p>{item.colors.join(" / ")}{item.sizes.length > 0 && " · " + item.sizes.join(" ")}</p>
          </div>
        </article>)}</div>
      </section>

      <section id="lookbook" className="section editorial">
        <div className="section-title"><div><p className="eyebrow">EDITORIAL / FORTALEZA</p><h2>LOOKBOOK.</h2></div><p>Do concreto pra rua.</p></div>
        <div className="look-grid">
          {[1, 2, 3].map((index) => <m.figure key={index} initial={false} whileInView={{ scale: [0.985, 1] }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: .4 }}>
            <button onClick={() => { setLook(index); setPanel("look"); }} aria-label={"Ampliar foto: " + looks[index].caption}>
              <Image src={looks[index].src} alt={looks[index].alt} fill sizes="(max-width: 680px) 100vw, 48vw"/><span className="plus"><Plus size={23}/></span>
            </button><figcaption>{String(index + 1).padStart(2, "0")} / {looks[index].caption}</figcaption>
          </m.figure>)}
        </div>
      </section>

      <section id="manifesto" className="section manifesto">
        <p className="eyebrow">MANIFESTO / RUA 85</p>
        <h2>Nossa origem<br/>não é tendência.<br/><em>É identidade.</em></h2>
        <p className="body-copy">A gente vem de Fortaleza, do som que atravessa a calçada e do cartaz que muda a cara do muro. Criamos com a liberdade de quem aprendeu na rua a fazer muito com pouco. Cada peça carrega um pedaço daqui e deixa espaço pra você escrever o resto.</p>
      </section>

      <section id="drop" className="drop">
        <div className="drop-image"><Image src={looks[3].src} alt={looks[3].alt} fill sizes="(max-width: 680px) 100vw, 50vw"/></div>
        <div className="drop-copy"><p className="eyebrow">O PRIMEIRO LANÇAMENTO</p><h2>DROP 01<br/>TERRITÓRIO.</h2><p>Malha encorpada, silhuetas amplas e estampas que puxam a linguagem dos cartazes de rua. Seis peças com o DDD 85 na origem.</p><a href="#colecao" className="action outline">Ver as seis peças <ArrowUpRight size={18}/></a></div>
      </section>

      <section className="section newsletter" aria-labelledby="newsletter-title">
        <div><p className="eyebrow">BOLETIM RUA 85</p><h2 id="newsletter-title">Receba o próximo movimento.</h2></div>
        <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true); event.currentTarget.reset(); }}>
          <label htmlFor="email">Seu e-mail</label>
          <div><input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com…" spellCheck={false} required aria-describedby="email-info" onChange={() => setSubscribed(false)}/><button className="action orange" type="submit">Inscrever</button></div>
          <p id="email-info">Formulário demonstrativo. O e-mail não é enviado nem armazenado.</p>
          <p role="status">{subscribed && "Inscrição simulada com sucesso."}</p>
        </form>
      </section>
    </main>
    <footer className="section footer">
      <div className="footer-top"><p>FORTALEZA, CE / BRASIL<br/>MARCA FICTÍCIA · PROJETO DE PORTFÓLIO</p><nav aria-label="Rodapé">{links.map(([id, name]) => <a key={id} href={"#" + id}>{name}</a>)}</nav><a href="#topo">Voltar ao topo ↑</a></div>
      <a className="footer-logo" href="#topo" aria-label="RUA 85, início">RUA 85</a>
      <p>© RUA 85 · CATÁLOGO E COMPRA DEMONSTRATIVOS</p>
    </footer>

    <Dialog panel={panel} close={close} title={panel === "bag" ? "Sua sacola" : panel === "product" ? product.name : panel === "look" ? "Lookbook / Território" : "Menu"}>
      {panel === "menu" && <nav className="drawer-nav" aria-label="Menu móvel">{links.map(([id, name]) => <a key={id} href={"#" + id} onClick={close}>{name}</a>)}</nav>}
      {panel === "product" && <ProductDetails key={product.id} item={product} add={add}/>}
      {panel === "bag" && <div className="cart">
        <p role="status" className={notice ? "notice" : "sr-only"}>{notice}</p>
        {bag.length === 0 ? <div className="empty"><ShoppingBag size={38}/><p>Sua sacola está vazia.</p><a className="action orange" href="#colecao" onClick={close}>Explorar coleção</a></div> : <>
          <ul>{bag.map((line) => { const item = pack(line.productId); return <li key={keyOf(line)}>
            <div className="art"><ProductArt product={item} color={line.color}/></div>
            <div><h3>{item.name}</h3><p>{line.color}{line.size && " / " + line.size}</p><strong>{money(line.quantity * item.price)}</strong>
            <div className="line-actions"><Qty value={line.quantity} update={(n) => edit(line, n)} label={"quantidade de " + item.name + " " + line.color + " " + line.size}/><button className="remove" onClick={() => edit(line, 0)} aria-label={"Remover " + item.name + " " + line.color + " " + line.size}>Remover</button></div></div>
          </li>; })}</ul>
          <div className="cart-total"><p><strong>Subtotal</strong><strong>{money(subtotal)}</strong></p><button className="action orange" onClick={() => setCheckout(true)}>Simular finalização</button><p role="status">{checkout ? "Simulação concluída. Nenhum pedido foi enviado e nenhum pagamento foi realizado." : "Compra demonstrativa, sem cobrança."}</p></div>
        </>}
      </div>}
      {panel === "look" && <div className="gallery" onKeyDown={(event) => {
        if (event.key === "ArrowLeft") moveLook(-1);
        if (event.key === "ArrowRight") moveLook(1);
      }}>
        <div className="gallery-image"><Image src={looks[look].src} alt={looks[look].alt} fill sizes="(max-width: 680px) 100vw, 700px"/></div>
        <div className="gallery-bar"><button className="square" aria-label="Foto anterior" onClick={() => moveLook(-1)}><ChevronLeft/></button><p aria-live="polite">{look + 1}/{looks.length} · {looks[look].caption}</p><button className="square" aria-label="Próxima foto" onClick={() => moveLook(1)}><ChevronRight/></button></div>
      </div>}
    </Dialog>
  </LazyMotion></MotionConfig>;
}
