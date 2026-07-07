const modules = [
  "Ventas en mostrador",
  "Control de stock",
  "Caja diaria",
  "Productos y precios",
  "Reportes básicos",
  "Acceso desde la app",
];

const steps = [
  {
    title: "1. Estamos preparando la base",
    text: "FoxPoint está en etapa inicial de desarrollo y pruebas para comercios reales.",
  },
  {
    title: "2. Próximamente beta privada",
    text: "La primera versión estará orientada a probar ventas, stock y caja con clientes seleccionados.",
  },
  {
    title: "3. Landing oficial",
    text: "Este dominio será la presentación comercial del sistema y la app funcionará por separado.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero-card">
        <header className="topbar">
          <div className="brand-mark">
            <span>FP</span>
          </div>

          <div>
            <p className="brand-name">FoxPoint</p>
            <p className="brand-subtitle">Sistema POS para comercios</p>
          </div>
        </header>

        <div className="hero-grid">
          <div className="hero-content">
            <div className="brand-pill">Beta en preparación</div>

            <p className="eyebrow">foxpoint.com.ar</p>

            <h1>
              Un punto de venta simple para comercios que necesitan controlar
              mejor su día a día.
            </h1>

            <p className="hero-description">
              Estamos desarrollando una herramienta para administrar ventas,
              productos, stock, caja y movimientos diarios desde una plataforma
              clara, rápida y pensada para negocios que atienden en mostrador.
            </p>

            <div className="feature-list">
              {modules.map((module) => (
                <span key={module}>{module}</span>
              ))}
            </div>
          </div>

          <aside className="preview-panel" aria-label="Vista previa FoxPoint">
            <div className="preview-header">
              <span />
              <span />
              <span />
            </div>

            <div className="metric-card primary">
              <p>Ventas de hoy</p>
              <strong>$ 128.400</strong>
            </div>

            <div className="preview-row">
              <div>
                <p>Stock bajo</p>
                <strong>8</strong>
              </div>
              <div>
                <p>Caja abierta</p>
                <strong>Activa</strong>
              </div>
            </div>

            <div className="preview-list">
              <p>Últimos movimientos</p>
              <span>Venta mostrador · $ 12.500</span>
              <span>Ingreso de stock · 24 unidades</span>
              <span>Cierre parcial · Efectivo</span>
            </div>
          </aside>
        </div>

        <section className="info-grid">
          {steps.map((step) => (
            <article key={step.title}>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </article>
          ))}
        </section>

        <div className="status-box">
          <div>
            <strong>Próximamente</strong>
            <p>
              La landing oficial estará disponible en{" "}
              <span>foxpoint.com.ar</span>. La aplicación operativa se alojará
              en <span>app.foxpoint.com.ar</span>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
