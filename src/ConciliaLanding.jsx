import React, { useState } from "react";
import { ShoppingCart, ShieldCheck, Clock, Leaf, Sparkles, Check, Headphones, Play, HeartHandshake } from "lucide-react";

export default function ConciliaLanding() {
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
            <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs">Concilia®</span>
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
            <a href="#planes" className="rounded-2xl bg-indigo-600 text-white px-4 py-2">Comprar Concilia</a>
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
              Duerme mejor. Vive mejor. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Concilia®</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-prose">
              Concilia® es nuestro suplemento para higiene del sueño. Tu compra desbloquea acceso a <strong>meditaciones diarias</strong>,
              <strong> clases de yoga</strong> y <strong>playlists</strong> mientras dure tu tratamiento. Luego puedes suscribirte o renovar el producto para mantener los beneficios.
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
              <div className="w-full h-full rounded-2xl border border-slate-200 grid place-items-center">
                <div className="text-center">
                  <div className="text-6xl">🛌</div>
                  <p className="mt-2 text-slate-500">Render del estuche Concilia®</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white shadow-lg rounded-2xl px-4 py-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600"/><span className="text-sm">Acceso a contenidos incluido</span>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios Tabs */}
      <section id="beneficios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold tracking-tight">Beneficios integrados</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">Enfoque 360°: producto + hábitos + guía.</p>

        <div className="mt-6">
          <div className="inline-flex rounded-2xl border border-slate-200 overflow-hidden">
            <button onClick={()=>setTab("meditaciones")} className={`px-4 py-2 flex items-center gap-2 ${tab==="meditaciones"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><Headphones className="h-4 w-4"/> Meditaciones</button>
            <button onClick={()=>setTab("yoga")} className={`px-4 py-2 flex items-center gap-2 ${tab==="yoga"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><span className="inline-block w-4">🧘</span> Yoga</button>
            <button onClick={()=>setTab("playlists")} className={`px-4 py-2 flex items-center gap-2 ${tab==="playlists"?"bg-indigo-600 text-white":"bg-white hover:bg-slate-50"}`}><Play className="h-4 w-4"/> Playlists</button>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
            {tab==="meditaciones" && <p>Serie de 21/30/60 días con meditaciones breves (5–12 min) centradas en respiración, higiene del sueño y psicoeducación.</p>}
            {tab==="yoga" && <p>Clases de yoga suave (20–35 min) para la tarde-noche. Movilidad, respiración diafragmática y relajación del SNA.</p>}
            {tab==="playlists" && <p>Playlists con ritmos lentos y atmósferas nocturnas. Listas internas libres de derechos y enlaces externos.</p>}
          </div>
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
        <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} Nutraceutics SA. Concilia® es una marca registrada.</div>
      </footer>
    </div>
  );
}

