import CurrencyConvertor from "./components/currency-convertor";
import ThemeToggle from "./components/theme-toggle";

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_22%)] opacity-100 dark:bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.16),transparent_24%)]" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15" />
      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-fuchsia-500/12 blur-3xl dark:bg-fuchsia-500/15" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10">
        <header className="rounded-[36px] border border-slate-200/10 bg-white/80 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur-xl transition duration-500 dark:border-slate-700/40 dark:bg-slate-900/90">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-500">Modern Currency Converter</p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                Instantly convert currencies with live market rates.
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
                Sleek, fast, and precise conversion for travel, shopping, and global planning. The theme toggle updates the entire page instantly.
              </p>
            </div>
            <ThemeToggle />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/10 bg-slate-100/80 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:-translate-y-1 dark:border-slate-700/40 dark:bg-slate-900/80">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-500">Fast</p>
              <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Instant conversions.</p>
            </div>
            <div className="rounded-3xl border border-slate-200/10 bg-slate-100/80 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:-translate-y-1 dark:border-slate-700/40 dark:bg-slate-900/80">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-500">Accurate</p>
              <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Live market rates.</p>
            </div>
            <div className="rounded-3xl border border-slate-200/10 bg-slate-100/80 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:-translate-y-1 dark:border-slate-700/40 dark:bg-slate-900/80">
              <p className="text-xs uppercase tracking-[0.35em] text-sky-500">Responsive</p>
              <p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">Beautiful on every device.</p>
            </div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <section className="rounded-[36px] border border-slate-200/10 bg-white/80 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur-xl transition duration-500 dark:border-slate-700/40 dark:bg-slate-900/90">
            <div className="flex flex-col gap-4">
              <p className="text-sm uppercase tracking-[0.35em] text-sky-500">Your web partner</p>
              <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">A clean, modern interface built for global conversions.</h2>
              <p className="max-w-3xl text-slate-600 dark:text-slate-400">
                This website is designed with a crisp UI, soft illumination, and strong contrast. Use the theme switcher to move between light, dark, and system mode instantly.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200/10 bg-slate-50/90 p-5 text-slate-950 shadow-sm dark:border-slate-700/40 dark:bg-slate-950/90 dark:text-slate-100">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-500">UI Focus</p>
                <p className="mt-2 text-base font-semibold">Sharp glassmorphism panels.</p>
              </div>
              <div className="rounded-3xl border border-slate-200/10 bg-slate-50/90 p-5 text-slate-950 shadow-sm dark:border-slate-700/40 dark:bg-slate-950/90 dark:text-slate-100">
                <p className="text-sm uppercase tracking-[0.35em] text-sky-500">Live API</p>
                <p className="mt-2 text-base font-semibold">Real exchange rates from Frankfurter.</p>
              </div>
            </div>
          </section>

          <CurrencyConvertor />
        </div>
      </div>
    </div>
  );
}

export default App;


//bg-gradient-to-r from-blue-700 via-purple-600 to-indigo-800 h-screen