import { Link } from "react-router-dom";

export default function HomeNeo() {
  const css = `
  :root{
    --bg:#0b0e14;--ink:#e7e7ea;--muted:#9aa0aa;--card:#121622;--ring:#2a3040;
    --c-animo:#1f3b73;--c-mujer:#7a4a3b;--c-vision:#29524a;--c-metabolico:#4b2b5a;--c-hepatico:#6a511f;--c-sueno:#0f1e3a;
  }
  *{box-sizing:border-box} html,body,#root{height:100%}
  body{margin:0;background:linear-gradient(180deg,#0b0e14 0%, #0f1320 100%);color:var(--ink);font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,Arial}
  a{color:inherit;text-decoration:none}
  .wrap{max-width:1200px;margin:0 auto;padding:24px}

  .hero{display:grid;gap:14px;margin:10px 0 28px}
  .brand{display:flex;align-items:center;gap:12px}
  .logo{width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#2a3040,#4a5166)}
  .title{font-weight:700;letter-spacing:.4px}
  .tag{font-size:14px;color:var(--muted)}
  .hero-copy{padding:16px;border:1px solid var(--ring);border-radius:14px;background:rgba(255,255,255,.02)}
  .hero-copy h1{margin:.2rem 0;font-size:clamp(20px,3.5vw,32px)}
  .hero-copy p{margin:.3rem 0 .6rem}
  .note{font-size:12px;color:var(--muted)}

  .grid{display:grid;gap:14px}
  @media(min-width:700px){.grid{grid-template-columns:repeat(6,1fr)}}
  @media(min-width:700px){.card.featured{grid-column:span 3;min-height:320px}.card{grid-column:span 3}}
  @media(min-width:960px){.card.featured{grid-column:span 4}.card{grid-column:span 2}}

  .card{position:relative;min-height:220px;border-radius:18px;overflow:hidden;border:1px solid var(--ring);background:var(--card);isolation:isolate}
  .card:focus-within{outline:3px solid #7aa2ff;outline-offset:2px}
  .card .tone{position:absolute;inset:0;opacity:.9;mix-blend:lighten;transition:transform .45s ease,opacity .3s ease}
  .card .glass{position:absolute;inset:0;background:radial-gradient(120% 100% at 100% 0%, rgba(255,255,255,.08), rgba(255,255,255,0) 55%)}
  .card .content{position:absolute;inset:0;padding:18px;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;z-index:2}
  .card h3{margin:0;font-size:clamp(16px,2.2vw,20px)}
  .card p{margin:0;color:#cbd0d9;font-size:13px}
  .card .cta{margin-top:6px;font-size:13px;display:inline-flex;gap:8px;align-items:center}
  .card:hover .tone{transform:scale(1.06);opacity:1}
  .badge{position:absolute;top:10px;right:10px;font-size:11px;padding:6px 8px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}

  .tone.animo{background:linear-gradient(140deg, rgba(255,255,255,.06), transparent 40%),radial-gradient(120% 80% at 0% 100%, rgba(255,255,255,.08), transparent 50%),var(--c-animo)}
  .tone.mujer{background:linear-gradient(130deg, rgba(255,255,255,.05), transparent 45%),radial-gradient(100% 70% at 10% 10%, rgba(255,255,255,.09), transparent 50%),var(--c-mujer)}
  .tone.vision{background:linear-gradient(145deg, rgba(255,255,255,.05), transparent 50%),radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,.10), transparent 60%),var(--c-vision)}
  .tone.metabolico{background:linear-gradient(145deg, rgba(255,255,255,.05), transparent 50%),radial-gradient(120% 80% at 0% 0%, rgba(255,255,255,.10), transparent 60%),var(--c-metabolico)}
  .tone.hepatico{background:linear-gradient(160deg, rgba(255,255,255,.05), transparent 50%),radial-gradient(130% 80% at 100% 100%, rgba(255,255,255,.09), transparent 60%),var(--c-hepatico)}
  .tone.sueno{background:linear-gradient(150deg, rgba(255,255,255,.05), transparent 50%),radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,.10), transparent 60%),var(--c-sueno)}

  footer{margin:32px 0 8px;color:var(--muted);font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:12px}
  .seal{display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;border:1px solid var(--ring);background:rgba(255,255,255,.03)}
  .dot{width:6px;height:6px;border-radius:999px;background:#67e8f9}
  `;

  return (
    <div style={{background:"linear-gradient(180deg,#0b0e14 0%, #0f1320 100%)", minHeight:"100vh"}}>
      <style>{css}</style>
      <div className="wrap">
        {/* Header / Hero */}
        <header className="hero" aria-label="Encabezado Nutraceutics">
          <div className="brand" role="banner">
            <div className="logo" aria-hidden="true"></div>
            <div>
              <div className="title">Nutraceutics S.A.</div>
              <div className="tag">Innovando la medicina con ciencia y propósito</div>
            </div>
          </div>
          <div className="hero-copy">
            <h1>Fórmulas DUO · TRI · TETRA con sello Lactobacilos</h1>
            <p>Desarrollamos nutracéuticos que integran microbiota y fitonutracéuticos para un impacto real en la salud. Cada producto mantiene un diseño sobrio, evidencia clara y experiencia de uso superior.</p>
            <p className="note">*Sello social: “Este producto apoya al movimiento CreSer”.*</p>
          </div>
        </header>

        {/* GRID DE LÍNEAS */}
        <main className="grid" aria-label="Líneas de producto">
          {/* SUEÑO / Conzilia (destacado) */}
          <section className="card featured" aria-labelledby="l-sueno">
            <span className="badge" aria-label="Producto destacado">Destacado</span>
            <div className="tone sueno" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-sueno">Sueño / Ansiedad — Conzilia®</h3>
              <p>Descanso profundo con ciencia y acompañamiento digital.</p>
              <Link className="cta" to="/conzilia" aria-label="Ir a Conzilia, producto de sueño y ansiedad">
                Ver producto →
              </Link>
            </div>
          </section>

          {/* Ánimo / Depresión */}
          <section className="card" aria-labelledby="l-animo">
            <div className="tone animo" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-animo">Ánimo / Depresión</h3>
              <p>DUO: Lactobacilo + Agastache mexicana.</p>
              <Link className="cta" to="/animo">Ver productos →</Link>
            </div>
          </section>

          {/* Mujer */}
          <section className="card" aria-labelledby="l-mujer">
            <div className="tone mujer" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-mujer">Mujer</h3>
              <p>DUO: Lactobacilo + Isoflavonas (phytosoma).</p>
              <Link className="cta" to="/mujer">Ver productos →</Link>
            </div>
          </section>

          {/* Visión / Estrés Digital */}
          <section className="card" aria-labelledby="l-vision">
            <div className="tone vision" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-vision">Visión / Estrés Digital</h3>
              <p>TRI: Lactobacilo + Luteína + Zeaxantina.</p>
              <Link className="cta" to="/vision">Ver productos →</Link>
            </div>
          </section>

          {/* Metabólico / Diabetes */}
          <section className="card" aria-labelledby="l-metabolico">
            <div className="tone metabolico" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-metabolico">Metabólico / Diabetes</h3>
              <p>TRI: Lactobacilo + Berberina + EGCG.</p>
              <Link className="cta" to="/metabolico">Ver productos →</Link>
            </div>
          </section>

          {/* Hepático / Gastro */}
          <section className="card" aria-labelledby="l-hepatico">
            <div className="tone hepatico" aria-hidden="true"></div>
            <div className="glass" aria-hidden="true"></div>
            <div className="content">
              <h3 id="l-hepatico">Hepático / Gastro</h3>
              <p>TETRA: Lacto + Curcumina + Glucorafanina + Piperina.</p>
              <Link className="cta" to="/hepatico">Ver productos →</Link>
            </div>
          </section>
        </main>

        <footer>
          <div className="seal"><span className="dot" aria-hidden="true"></span> Este producto apoya al movimiento CreSer</div>
          <div>© Nutraceutics S.A.</div>
        </footer>
      </div>
    </div>
  );
}

