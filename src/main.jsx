
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ShoppingCart, Search, Menu, X, MessageCircle,
  Headphones, Speaker, Car, Zap, Plus, Minus,
  Trash2, ArrowRight, Music2
} from "lucide-react";
import "./style.css";

const WHATSAPP = "595971808526";

const products = [
  { id: 1, name: "Ecopower EP-603", category: "Audio", description: "Equipo de audio para tu vehículo", icon: Speaker },
  { id: 2, name: "Ecopower EP-F320", category: "Audio", description: "Audio y potencia para tu vehículo", icon: Speaker },
  { id: 3, name: "Nakamichi NSE6918", category: "Parlantes", description: "Parlantes 6x9 de 260W", icon: Headphones },
  { id: 4, name: "Booster BA1200D", category: "Amplificadores", description: "Potencia para tu sistema de sonido", icon: Zap },
  { id: 5, name: "Booster BA1500D", category: "Amplificadores", description: "Amplificador para audio automotriz", icon: Zap },
  { id: 6, name: "Luces Xenon Light", category: "Accesorios", description: "Varios modelos disponibles", icon: Car },
  { id: 7, name: "Autorradio Bluetooth", category: "Audio", description: "Bluetooth y conexión USB", icon: Music2 },
  { id: 8, name: "Accesorios para vehículos", category: "Accesorios", description: "Consultá por nuestros modelos", icon: Car }
];

function App() {
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const categories = ["Todos", "Audio", "Parlantes", "Amplificadores", "Accesorios"];

  const filtered = products.filter(p =>
    (category === "Todos" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart(old => {
      const found = old.find(item => item.id === product.id);
      if (found) return old.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
      return [...old, { ...product, qty: 1 }];
    });
  };

  const changeQty = (id, amount) => {
    setCart(old => old
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0)
    );
  };

  const sendOrder = () => {
    if (!cart.length) return;
    const message = "Hola TODO AUDIO! Quiero consultar por estos productos:\n\n" +
      cart.map(item => `• ${item.name} x${item.qty}`).join("\n") +
      "\n\n¿Me pueden pasar los precios y disponibilidad?";
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="app">
      <div className="topbar">
        <span>TODO AUDIO · PEDRO JUAN CABALLERO</span>
        <span>Audio • Electrónica • Accesorios</span>
      </div>

      <header className="header">
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X /> : <Menu />}
        </button>
        <a className="logo" href="#">
          <span className="logo-icon"><Music2 /></span>
          <span>TODO<span className="red">AUDIO</span><small>SONIDO Y TECNOLOGÍA</small></span>
        </a>
        <nav className={mobileMenu ? "nav open" : "nav"}>
          <a href="#inicio" onClick={() => setMobileMenu(false)}>Inicio</a>
          <a href="#catalogo" onClick={() => setMobileMenu(false)}>Productos</a>
          <a href="#contacto" onClick={() => setMobileMenu(false)}>Contacto</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}>
          <ShoppingCart size={20} />
          <span>Carrito</span>
          <b>{cart.reduce((n, p) => n + p.qty, 0)}</b>
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow"><span className="live-dot"></span> TU TIENDA DE CONFIANZA</span>
            <h1>EL SONIDO<br />QUE <span>TE MUEVE.</span></h1>
            <p>Equipos de audio, electrónica y accesorios para llevar tu experiencia al siguiente nivel.</p>
            <a href="#catalogo" className="primary-button">EXPLORAR PRODUCTOS <ArrowRight size={18} /></a>
            <div className="hero-info">
              <div><strong>100%</strong><small>ATENCIÓN PERSONALIZADA</small></div>
              <div><strong>PJC</strong><small>PEDRO JUAN CABALLERO</small></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-circle"></div>
            <div className="art-card">
              <Speaker size={112} strokeWidth={1} />
              <span>POWER YOUR SOUND</span>
            </div>
            <div className="art-label">TODO AUDIO®</div>
          </div>
        </section>

        <section className="benefits">
          <div><Zap /><span><b>CALIDAD</b><small>Productos seleccionados</small></span></div>
          <div><ShoppingCart /><span><b>FÁCIL COMPRA</b><small>Pedidos por WhatsApp</small></span></div>
          <div><MessageCircle /><span><b>ATENCIÓN DIRECTA</b><small>Estamos para ayudarte</small></span></div>
        </section>

        <section className="catalog" id="catalogo">
          <div className="section-heading">
            <div><span className="eyebrow">NUESTRO CATÁLOGO</span><h2>PRODUCTOS <span>DESTACADOS</span></h2></div>
            <p>Encontrá lo que necesitás para tu sonido.</p>
          </div>

          <div className="search-box">
            <Search size={19} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar productos..." />
          </div>

          <div className="filters">
            {categories.map(c => (
              <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="products-grid">
            {filtered.map(product => {
              const Icon = product.icon;
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="product-category">{product.category}</span>
                    <Icon size={76} strokeWidth={1.1} />
                    <span className="image-caption">TODO AUDIO</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-bottom">
                      <span>Consultar precio</span>
                      <button onClick={() => addToCart(product)} aria-label="Agregar al carrito"><Plus /></button>
                    </div>
                  </div>
                </article>
              );
            })}
            {filtered.length === 0 && <p className="empty">No encontramos productos con esa búsqueda.</p>}
          </div>
        </section>

        <section className="contact" id="contacto">
          <div>
            <span className="eyebrow">¿NECESITÁS AYUDA?</span>
            <h2>HABLEMOS DE<br /><span>BUEN SONIDO.</span></h2>
            <p>Consultá disponibilidad, precios y promociones. Te atendemos directamente por WhatsApp.</p>
          </div>
          <a className="whatsapp-button" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
            <MessageCircle /> CONTACTAR POR WHATSAPP
          </a>
        </section>
      </main>

      <footer>
        <a className="logo footer-logo" href="#"><span className="logo-icon"><Music2 /></span><span>TODO<span className="red">AUDIO</span><small>SONIDO Y TECNOLOGÍA</small></span></a>
        <p>Lomas Valentinas esq. Alicia Linch · Pedro Juan Caballero, Paraguay</p>
        <p>© 2026 TODO AUDIO. Todos los derechos reservados.</p>
      </footer>

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={e => e.stopPropagation()}>
            <div className="cart-heading"><h2>Tu carrito</h2><button onClick={() => setCartOpen(false)}><X /></button></div>
            {!cart.length ? <p className="empty">Todavía no agregaste productos.</p> : (
              <>
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div><b>{item.name}</b><small>Consultar precio</small></div>
                    <div className="quantity">
                      <button onClick={() => changeQty(item.id, -1)}><Minus size={15} /></button>
                      {item.qty}
                      <button onClick={() => changeQty(item.id, 1)}><Plus size={15} /></button>
                      <button onClick={() => setCart(old => old.filter(p => p.id !== item.id))}><Trash2 size={16} /></button>
                    </div>
                  </div>
                ))}
                <button className="checkout" onClick={sendOrder}><MessageCircle /> ENVIAR PEDIDO POR WHATSAPP</button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
