import React, { useState } from "react";
import {
  ShoppingCart, ShieldCheck, Clock, Leaf, Sparkles,
  Check, Headphones, Play, HeartHandshake, Dumbbell
} from "lucide-react";

export default function ConziliaLanding() {
  const [tab, setTab] = useState("meditaciones");
  const [faqOpen, setFaqOpen] = useState({});
  const [showRedeem, setShowRedeem] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 grid place-items-center text-white font-bold">N</div>
            <span className="font-semibold tracking-tight">Nutraceutics SA</span>
            <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs">Conzilia®</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#producto" className="hover:text-indigo-600">Producto</a>
            <a href="#ficha" className="hover:text-indigo-600">Ficha técnica</a>
            <a href="#programa" className="hover:text-indigo-600">Programa</a>
            <a href="#planes" className="hover:text-indigo-600">Planes</a>
            <a href="#acceso" className="hover:text-indigo-600">Acceso</a>
            <a href="#faq" className="hover:text-indigo-600">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={()=>setShowLogin(true)} className="hidden sm:inline-flex rounded-2xl px-3 py-2 hover:bg-slate-100">Iniciar sesión</button>
            <a href="#planes" className="rounded-2xl bg-indigo-600 text-white px-4 py-2">Comprar Conzilia</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200 via-white to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block mb-4 rounded-full bg-indigo-600 text-white text-xs px-2 py-1">Nuevo</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Duerme mejor. Vive mejor. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Conzilia®</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-prose">
              Tu compra desbloquea <strong>meditaciones diarias</strong>, <strong>clases de yoga</strong> y <strong>playlists</strong> mientras dure el tratamiento.
              Luego puedes continuar con <strong>membresía</strong> o <strong>renovando el producto</strong>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#planes" className="rounded-2xl px-5 py-3 bg-indigo-600 text-white inline-flex items-center"><ShoppingCart className="mr-2 h-4 w-4"/>Comprar ahora</a>
              <a href="#programa" className="rounded-2xl px-5 py-3 border border-slate-200">Ver programa</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Calidad certificada</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4"/> Envío 24–72h</div>
              <div className="flex items-center gap-2"><Leaf className="h-4 w-4"/> Ingredientes naturales</div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl bg-white shadow-xl p-6 grid place-items-center">
              <div className="w-full h-full rounded-2xl border border-slate-200 grid place-items-center text-center">
                <div>
                  <div className="text-6xl">🛌</div>
                  <p className="mt-2 text-slate-500">Aquí irá el render del estuche Conzilia®</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white shadow-lg rounded-2xl px-4 py-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600"/><span className="text-sm">Acceso a contenidos incluido</span>
            </div>
          </div>
        </div>
      </section>

      {/* Producto */}
      <section id="producto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {t:"¿Qué es Conzilia®?", d:"Fórmula nutracéutica para apoyar la conciliación del sueño y el descanso reparador. Integrado con hábitos saludables y psicoeducación."},
            {t:"¿Cómo funciona?", d:"Principios activos + acompañamiento digital (meditaciones, yoga suave, playlists) para reforzar higiene del sueño."},
            {t:"¿Qué incluye la compra?", d:"Meditaciones diarias, 1 clase de yoga a la semana y playlists durante el período del tratamiento."},
          ].map((c,i)=>(
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-lg">{c.t}</h3>
              <p className="mt-2 text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Beneficios (Tabs) */}
      <section id="beneficios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold tracking-tight">Beneficios integrados</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">Enfoque 360°: producto + hábitos + guía.</p>

        <div className="mt-6">
          <div className="inline-flex rounded-2xl border border-slate-200 overflow-hidden">
            <button onClick={()=>setTab("meditaciones")} className={`px-4 py-2 flex items-center gap-2 ${tab==="meditaciones"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><Headphones className="h-4 w-4"/> Meditaciones</button>
            <button onClick={()=>setTab("yoga")} className={`px-4 py-2 flex items-center gap-2 ${tab==="yoga"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><Dumbbell className="h-4 w-4"/> Yoga</button>
            <button onClick={()=>setTab("playlists")} className={`px-4 py-2 flex items-center gap-2 ${tab==="playlists"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><Play className="h-4 w-4"/> Playlists</button>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
            {tab==="meditaciones" && <p>Series 21/30/60 días (5–12 min) centradas en respiración, higiene del sueño y psicoeducación.</p>}
            {tab==="yoga" && <p>Yoga suave 20–35 min para tarde-noche (movilidad + respiración diafragmática + relajación SNA).</p>}
            {tab==="playlists" && <p>Ritmos lentos y atmósferas nocturnas. Listas internas sin derechos y enlaces externos.</p>}
          </div>
        </div>
      </section>

      {/* Programa (pasos) */}
      <section id="programa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {step:"1", title:"Compra Conzilia®", desc:"Recibe tu código de acceso para el período del tratamiento."},
            {step:"2", title:"Activa tu programa", desc:"Crea tu cuenta y elige 21/30/60 días."},
            {step:"3", title:"Sigue la guía", desc:"Meditaciones diarias, yoga semanal y playlists nocturnas."},
          ].map((s)=>(
            <div key={s.step} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-lg flex items-center gap-3">
                <span className="rounded-full w-8 h-8 grid place-items-center bg-indigo-600 text-white">{s.step}</span>{s.title}
              </h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ficha técnica */}
      <section id="ficha" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold tracking-tight">Ficha técnica de Conzilia®</h2>
        <div className="grid lg:grid-cols-5 gap-6 mt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <h3 className="font-semibold text-lg">Ingredientes (por porción)</h3>
            <ul className="mt-2 text-sm text-slate-600 list-disc pl-5 space-y-1">
              <li>Melatonina 1 mg</li>
              <li>Magnesio (bisglicinato) 120 mg</li>
              <li>L-Teanina 200 mg</li>
              <li>GABA 100 mg</li>
              <li>Passiflora ext. estandarizado 100 mg</li>
            </ul>
            <p className="text-xs text-slate-500 mt-2">*Ejemplo. Sustituir por fórmula definitiva.</p>
          </div>
          {[
            {t:"Modo de uso", d:"1–2 cápsulas 30–45 min antes de dormir. No conducir ni operar maquinaria tras su consumo."},
            {t:"Indicaciones", d:"Apoyo a la conciliación del sueño e higiene del descanso en adultos sanos."},
            {t:"Contraindicaciones", d:"Embarazo, lactancia, hipersensibilidad. Evitar con sedantes/hipnóticos salvo indicación médica."},
          ].map((c,i)=>(
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold text-lg">{c.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <h3 className="font-semibold text-lg">Advertencias</h3>
            <ul className="mt-2 text-sm text-slate-600 list-disc pl-5 space-y-1">
              <li>No exceder la dosis. Mantener fuera del alcance de los niños.</li>
              <li>Si está bajo tratamiento o padece una condición, consulte a su profesional de salud.</li>
              <li>Este producto no diagnostica, trata, cura ni previene enfermedades.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-lg">Conservación</h3>
            <p className="mt-2 text-sm text-slate-600">Lugar fresco y seco (15–25°C), protegido de la luz.</p>
          </div>
        </div>
      </section>

      {/* Planes */}
      <section id="planes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold tracking-tight">Planes y acceso</h2>
        <p className="mt-2 text-slate-600">Acceso incluido con cada compra. Luego continúa con membresía o renovando el producto.</p>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {/* Incluido */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-lg">Incluido con tu compra</h3>
            <p className="text-3xl font-bold mt-1">Q0 <span className="text-base font-normal text-slate-500">/ 21–60 días</span></p>
            <ul className="mt-2 text-slate-600 space-y-2 text-sm">
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Meditaciones diarias</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> 1 clase yoga/semana</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Playlists curadas</li>
            </ul>
            <button onClick={()=>setShowRedeem(true)} className="w-full rounded-2xl mt-4 border border-slate-200 py-2">Canjear acceso</button>
          </div>

          {/* Membresía */}
          <div className="rounded-2xl shadow-lg bg-white p-6">
            <h3 className="font-semibold text-lg">
              Membresía Bienestar
              <span className="ml-2 rounded-full bg-indigo-600 text-white text-xs px-2 py-0.5">Popular</span>
            </h3>
            <p className="text-3xl font-bold mt-1">Q79 <span className="text-base font-normal text-slate-500">/ mes</span></p>
            <ul className="mt-2 text-slate-600 space-y-2 text-sm">
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Todas las meditaciones + avanzadas</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> 2 clases yoga/semana</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Biblioteca completa de playlists</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Descuentos en próximos productos</li>
            </ul>
            <a href="#acceso" className="w-full inline-block text-center rounded-2xl mt-4 bg-indigo-600 text-white py-2">
              Suscribirme
            </a>
          </div>

          {/* Renovando */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-lg">Renovando Conzilia®</h3>
            <p className="text-3xl font-bold mt-1">Incluido <span className="text-base font-normal text-slate-500">con tu compra</span></p>
            <ul className="mt-2 text-slate-600 space-y-2 text-sm">
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Reactivas acceso 21–60 días</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Mantén tu progreso</li>
              <li className="flex gap-2"><Check className="h-5 w-5 text-indigo-600"/> Soporte prioritario</li>
            </ul>
            <a href="#planes" className="w-full inline-block text-center rounded-2xl mt-4 bg-slate-900 text-white py-2">
              Comprar Conzilia®
            </a>
          </div>
        </div>
      </section>

      {/* Acceso */}
      <section id="acceso" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-lg">Canjear acceso con tu compra</h3>
            <p className="text-slate-600 text-sm mt-2">Ingresa el código que recibiste al comprar Conzilia®.</p>
            <button onClick={()=>setShowRedeem(true)} className="rounded-2xl mt-4 bg-indigo-600 text-white px-4 py-2">Canjear acceso</button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold text-lg">Iniciar sesión</h3>
            <p className="text-slate-600 text-sm mt-2">Si ya tienes cuenta, entra para continuar tus series.</p>
            <button onClick={()=>setShowLogin(true)} className="rounded-2xl mt-4 border border-slate-200 px-4 py-2">Iniciar sesión</button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="text-3xl font-bold tracking-tight">Preguntas frecuentes</h2>
        <div className="mt-6 space-y-2">
          {[
            {q:"¿Cuánto dura el acceso incluido?", a:"21/30/60 días según el plan que elijas al activar tu programa."},
            {q:"¿Necesito experiencia previa?", a:"No. Todo el contenido es para principiantes con variantes seguras."},
            {q:"¿Cómo recibo mi acceso?", a:"Con tu compra llega un código y enlace para crear tu cuenta."},
            {q:"¿Conzilia® reemplaza tratamiento médico?", a:"No. Es apoyo nutracéutico y de hábitos. Consulta a un profesional si tienes una condición médica."},
          ].map((item, i)=>(
            <div key={i} className="rounded-xl border border-slate-200 bg-white">
              <button
                onClick={()=>setFaqOpen(v=>({...v,[i]:!v[i]}))}
                className="w-full text-left px-4 py-3 font-medium"
              >
                {item.q}
              </button>
              {faqOpen[i] && <div className="px-4 pb-4 text-slate-600 text-sm">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 grid place-items-center text-white font-bold">N</div>
              <span className="font-semibold">Nutraceutics SA</span>
            </div>
            <p className="mt-3 text-slate-600">Ciencia, educación y hábitos para un descanso real.</p>
          </div>
          <div>
            <p className="font-semibold">Navegación</p>
            <ul className="mt-2 space-y-2 text-slate-600">
              <li><a href="#producto">Producto</a></li>
              <li><a href="#ficha">Ficha técnica</a></li>
              <li><a href="#programa">Programa</a></li>
              <li><a href="#planes">Planes</a></li>
              <li><a href="#acceso">Acceso</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Legal</p>
            <ul className="mt-2 space-y-2 text-slate-600">
              <li>Política de privacidad</li>
              <li>Términos y condiciones</li>
              <li>Disclaimer médico</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contacto</p>
            <ul className="mt-2 space-y-2 text-slate-600">
              <li>soporte@nutraceutics.com</li>
              <li>+502 • Guatemala</li>
              <li className="flex items-center gap-2"><HeartHandshake className="h-4 w-4"/> CreSer Guatemala</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} Nutraceutics SA. Conzilia® es una marca registrada.</div>
      </footer>

      {/* Modal Canjear */}
      {showRedeem && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h3 className="font-semibold text-lg">Activar programa</h3>
            <div className="grid gap-3 mt-4">
              <label className="text-sm">Código de acceso</label>
              <input className="border rounded-xl px-3 py-2" placeholder="XXXX-XXXX-XXXX" />
              <label className="text-sm">Correo</label>
              <input className="border rounded-xl px-3 py-2" type="email" placeholder="tu@correo.com" />
              <button className="rounded-2xl bg-indigo-600 text-white px-4 py-2 mt-2">Activar</button>
              <button onClick={()=>setShowRedeem(false)} className="rounded-2xl border border-slate-200 px-4 py-2">Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Login */}
      {showLogin && (
        <div className="fixed inset-0 z-50 bg-black/40 grid place-items-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h3 className="font-semibold text-lg">Bienvenido de nuevo</h3>
            <div className="grid gap-3 mt-4">
              <label className="text-sm">Correo</label>
              <input className="border rounded-xl px-3 py-2" type="email" placeholder="tu@correo.com" />
              <label className="text-sm">Contraseña</label>
              <input className="border rounded-xl px-3 py-2" type="password" placeholder="••••••••" />
              <button className="rounded-2xl bg-indigo-600 text-white px-4 py-2 mt-2">Entrar</button>
              <button onClick={()=>setShowLogin(false)} className="rounded-2xl border border-slate-200 px-4 py-2">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

