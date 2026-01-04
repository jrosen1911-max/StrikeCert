import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <header className="flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight">StrikeCert</div>
          <nav className="hidden gap-6 md:flex text-sm text-slate-300">
            <Link href="#features" className="hover:text-white">Features</Link>
            <Link href="#how-it-works" className="hover:text-white">How it works</Link>
            <Link href="#faq" className="hover:text-white">FAQ</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-md px-4 py-2 text-sm text-slate-200 hover:text-white">Log in</Link>
            <Link
              href="/request-demo"
              className="rounded-md bg-teal-500 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-teal-400"
            >
              Get a demo
            </Link>
          </div>
        </header>

        <section className="mt-24 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            COIs issued in minutes—<span className="text-teal-400">accurate by design</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-slate-300">
            StrikeCert ingests contracts, interprets insurance requirements, maps to ACORD fields, and produces a
            compliant Certificate of Insurance—escalating edge cases with auditable rationale.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/start"
              className="rounded-md bg-white px-5 py-3 text-slate-900 font-medium hover:bg-slate-200"
            >
              Start free
            </Link>
            <Link
              href="/request-demo"
              className="rounded-md border border-slate-700 px-5 py-3 font-medium text-white hover:bg-slate-800"
            >
              Request demo
            </Link>
          </div>
          <div className="mt-10 text-xs uppercase tracking-wide text-slate-400">
            ACORD® mappings, audit logs, RBAC, tenant isolation. No legal advice. ACORD licensing required.
          </div>
        </section>

        <section id="features" className="mx-auto mt-28 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { title: "Contract → COI", body: "LLM extraction + deterministic rules choose ACORD forms and fill fields." },
            { title: "Flag Reports", body: "When requirements exceed authority, halt and escalate with reason codes." },
            { title: "Enterprise-grade", body: "SSO, encryption, audit logs, data retention, SOC 2 roadmap." },
          ].map((f) => (
            <div key={f.title} className="rounded-lg border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-teal-300 font-medium">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{f.body}</p>
            </div>
          ))}
        </section>

        <section id="how-it-works" className="mx-auto mt-28 max-w-5xl">
          <h2 className="text-2xl font-semibold">How it works</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-300">
            <li>Upload contract; extract requirements.</li>
            <li>Apply carrier/account rules; map to ACORD fields.</li>
            <li>Generate COI PDF; route flags for human review.</li>
          </ol>
        </section>

        <section id="faq" className="mx-auto mt-28 max-w-4xl">
          <h2 className="text-2xl font-semibold">FAQ</h2>
          <details className="mt-4 rounded-md border border-slate-800 p-4">
            <summary className="cursor-pointer font-medium text-teal-300">Do you issue endorsements?</summary>
            <p className="mt-2 text-slate-300">No. StrikeCert never fabricates endorsements or legal language. If a requirement exceeds authority, we halt and escalate with clear reason codes.</p>
          </details>
          <details className="mt-3 rounded-md border border-slate-800 p-4">
            <summary className="cursor-pointer font-medium text-teal-300">Which ACORD forms?</summary>
            <p className="mt-2 text-slate-300">We select forms based on requirements and carrier rules; ACORD license required by the customer.</p>
          </details>
        </section>

        <footer className="mt-28 border-t border-slate-800 py-8 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} StrikeCert. ACORD® is a registered trademark of ACORD Corporation.
        </footer>
      </div>
    </main>
  );
}

