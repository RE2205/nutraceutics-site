import { Link } from "react-router-dom";

const LINES = [
  { slug: "animo",      label: "Ánimo",              color: "from-sky-500 to-indigo-600",   emoji: "🧠" },
  { slug: "mujer",      label: "Mujer",              color: "from-amber-500 to-rose-500",   emoji: "👩‍🦰" },
  { slug: "vision",     label: "Visión",             color: "from-emerald-500 to-teal-700", emoji: "👁️" },
  { slug: "metabolico", label: "Metabólico",         color: "from-violet-500 to-fuchsia-700", emoji: "⚖️" },
  { slug: "hepatico",   label: "Hepático",           color: "from-amber-600 to-yellow-700", emoji: "🩺" },
  { slug: "conzilia",   label: "Sueño (Conzilia®)",  color: "from-indigo-700 to-slate-900", emoji: "😴", featured: true },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header simple */}
      <header className="sticky top-0 bg-white/70 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-semibold">Nutraceutics SA</div>
          <nav className="text-sm">
            <Link to="/conzilia" className="px-3 py-1 rounded-xl bg-indigo-600 text-white">Conzilia®</Link>
          </nav>
        </div>
      </header>

      {/* Hero breve */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold">Innovamos la medicina con ciencia + hábitos</h1>
        <p className="text-slate-600 mt-2">
          Explora nuestras líneas y descubre Conzilia® como programa insignia de sueño.
        </p>
      </section>

      {/* Grid 2x3 de líneas */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {LINES.map((l) => (
            <Link
              key={l.slug}
              to={`/${l.slug}`}
              className={`relative rounded-2xl overflow-hidden border border-slate-200 group ${l.featured ? "md:col-span-2" : ""}`}
            >
              <div className={`h-40 md:h-56 bg-gradient-to-br ${l.color} opacity-90`} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white drop-shadow">
                  <div className="text-4xl">{l.emoji}</div>
                  <div className="mt-1 font-semibold">{l.label}</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-slate-500">
          © {new Date().getFullYear()} Nutraceutics SA • Ciencia, educación y hábitos
        </div>
      </footer>
    </div>
  );
}

