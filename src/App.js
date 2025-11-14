import React from "react";
import Header from "./components/Header";
import HomeSection from "./components/HomeSection";

import "./styles/global.css";
import "./styles/home.css";
import "./styles/cards.css";
import "./styles/galeria.css";
import "./styles/contacto.css";
import "./styles/responsive.css";

function App() {
  const navConfig = {
    logoSrc: "/img/logorosart.png",
    logoAlt: "Rosart logo",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Quiénes somos", href: "#about" },
      { label: "Productos", href: "#cards" },
      { label: "Galería", href: "#galeria" },
      { label: "Contacto", href: "#contacto" },
    ],
  };

  const homeConfig = {
    id: "home",
    heroImageSrc: "/img/iniciorosart.png",
    heroImageAlt: "Rosas eternas Rosart en caja premium",
    titleMain: "Rosart",
    titleLine: "Regalos que florecen para siempre",
    highlightWord: "florecen",
    subtitle:
      "Detalles artesanales y elegantes para celebrar momentos que perduran.",
    ctaLabel: "Ver catálogo",
    ctaHref: "#cards",
  };

  return (
    <>
      <Header navConfig={navConfig} />
   <main>
      <HomeSection {...homeConfig} />

   
        {/* ABOUT */}
        <section id="about" className="about">
          <h2>Quiénes somos</h2>
          <p>
            En <strong>Rosart</strong> diseñamos regalos artesanales exclusivos y
            de calidad premium: Rosas eternas, cuadros florales, acuarelas.{" "}
            <strong>"Aniversarios, Cumpleaños, Eventos especiales"</strong>
          </p>
          <p>Creemos en la belleza duradera y en el cuidado por cada detalle.</p>
          <p>
            <strong>Enviá amor</strong>, pero no cualquier amor: un amor que dure
            para siempre. Nuestras cajas de rosas eternas duran años sin
            marchitarse y sin necesidad de mantenimiento.
          </p>
          <div className="pago-icons">
            <span>
              <i className="bi bi-credit-card-2-front"></i> Pagos seguros
            </span>
            <span>
              <i className="bi bi-bank"></i> Transferencia
            </span>
            <span>
              <i className="bi bi-shield-check"></i> Garantía
            </span>
          </div>
        </section>

        {/* CARDS */}
        <section id="cards" className="cards-section">
          <h2>Nuestros productos</h2>
          <div className="cards">
            <article className="card">
              <div className="card-media">
                <img
                  src="/img/exclusiva.webp"
                  alt="Caja individual de rosa eterna"
                />
              </div>
              <div className="card-body">
                <h3>Caja Rosa Eterna</h3>
                <p>
                  Caja minimalista redonda. Ideal para ocasiones especiales.
                  Expresa una disculpa con gracia y refinamiento.
                </p>
                <a href="#galeria" className="card-link">
                  Ver fotos
                </a>
              </div>
            </article>

            <article className="card">
              <div className="card-media">
                <img
                  src="/img/rosaseternas2.jpg"
                  alt="Bouquet de rosas eternas"
                />
              </div>
              <div className="card-body">
                <h3>Bouquet Premium</h3>
                <p>
                  Selección de rosas eternas en globo transparente
                  personalizable con nombre, inicial o fecha.
                </p>
                <a href="#galeria" className="card-link">
                  Ver fotos
                </a>
              </div>
            </article>

            <article className="card">
              <div className="card-media">
                <img src="/img/blanco.jpg" alt="Cuadro floral Rosart" />
              </div>
              <div className="card-body">
                <h3>Cuadro Floral</h3>
                <p>
                  Composición enmarcada con flores de cartulina premium, un
                  hermoso presente totalmente personalizado.
                </p>
                <a href="#galeria" className="card-link">
                  Ver fotos
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* GALERÍA */}
        <section id="galeria" className="galeria-section">
          <h2>Galería</h2>
          <div className="galeria-grid">
            <div className="tile">
              <img src="/img/imagenredonda.webp" alt="Detalle floral 1" />
            </div>
            <div className="tile">
              <img src="/img/mia.jpg" alt="Detalle floral 2" />
            </div>
            <div className="tile">
              <img src="/img/ramos3.jpg" alt="Detalle floral 3" />
            </div>
            <div className="tile">
              <img src="/img/Acuarella2.jpg" alt="Detalle floral 4" />
            </div>
            <div className="tile">
              <img src="/img/florespapel1.jpg" alt="Detalle floral 5" />
            </div>
            <div className="tile">
              <img src="/img/cuadro.jpg" alt="Detalle floral 6" />
            </div>
            <div className="tile">
              <img src="/img/florespapel3.jpg" alt="Detalle floral 7" />
            </div>
            <div className="tile">
              <img src="/img/Acuarella1.jpg" alt="Detalle floral 8" />
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="contacto-section">
          <h2>Contacto</h2>
          <form className="contact-form" action="#" method="post">
            <div className="form-row">
              <label htmlFor="nombre">Nombre y apellido</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                required
                placeholder="Tu nombre completo"
              />
            </div>

            <div className="form-row">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="tucorreo@ejemplo.com"
              />
            </div>

            <div className="form-row">
              <label htmlFor="telefono">Teléfono</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                placeholder="+54 9 ..."
              />
            </div>

            <div className="form-row">
              <label htmlFor="motivo">Motivo de contacto</label>
              <select id="motivo" name="motivo" required>
                <option value="">Seleccioná una opción</option>
                <option value="consulta">Consulta general</option>
                <option value="pedido">Pedido personalizado</option>
                <option value="mayorista">Mayorista</option>
              </select>
            </div>

            <fieldset className="form-row">
              <legend>Preferencia de contacto</legend>
              <label>
                <input
                  type="radio"
                  name="pref"
                  value="email"
                  defaultChecked
                />{" "}
                Email
              </label>
              <label>
                <input type="radio" name="pref" value="whatsapp" /> WhatsApp
              </label>
            </fieldset>

            <div className="form-row">
              <label htmlFor="mensaje">Comentario</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                placeholder="Contanos qué te gustaría..."
              ></textarea>
            </div>

            <div className="form-row checks">
              <label>
                <input type="checkbox" name="tyc" required /> Acepto términos y
                condiciones
              </label>
              <label>
                <input type="checkbox" name="novedades" /> Quiero recibir
                novedades
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                Enviar
              </button>
              <button
                type="reset"
                className="btn-reset"
                aria-label="Limpiar formulario"
              >
                Reset
              </button>
            </div>

            <div
              className="contacto-directo"
              style={{
                marginTop: "10px",
                display: "flex",
                gap: "14px",
                justifyContent: "center",
              }}
            >
              <a
                href="https://wa.me/5491150518502?text=Hola%20Rosart,%20Quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <i className="bi bi-whatsapp"></i> WhatsApp
              </a>

              <a href="mailto:hola@rosart.com">
                <i className="bi bi-envelope"></i> hola@rosart.com
              </a>

              <a
                href="https://instagram.com/tu_instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-instagram"></i> Instagram
              </a>
            </div>
          </form>
        </section>
      </main>

      {/* Botón flotante WhatsApp */}
      <a
        className="whatsapp-fab"
        href="https://wa.me/5491150518502?text=Hola%20Rosart,%20quiero%20hacer%20un%20pedido"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp"
      >
        <i className="bi bi-whatsapp"></i>
      </a>

      {/* FOOTER */}
      <footer className="site-footer">
        <small>
          © {new Date().getFullYear()} Rosart · Regalos que florecen para
          siempre · Azideas &amp; diseño
        </small>
      </footer>
    </>
  );
}

export default App;

