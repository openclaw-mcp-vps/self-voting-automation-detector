export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Platform Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Fake Engagement &amp; Self-Voting
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          AI-powered analysis of voting patterns, timing, and behavioral signals to expose automated self-voting, coordinated manipulation, and fake engagement — before it damages your platform.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Detecting — $49/mo
        </a>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          {[
            ["Rapid Vote Detection", "Flags sequential votes within milliseconds from the same account or IP cluster."],
            ["Timing Correlation", "Identifies suspicious vote bursts and unnatural engagement timing patterns."],
            ["Account Clustering", "Groups related accounts by behavior fingerprint to surface coordinated rings."]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-left">
              <div className="text-[#58a6ff] font-semibold mb-1">{title}</div>
              <div className="text-[#8b949e]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$49</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              "Unlimited vote pattern scans",
              "Real-time anomaly alerts",
              "API access for platform integration",
              "Account clustering reports",
              "CSV & JSON export",
              "Email support"
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "How does VoteGuard detect self-voting?",
              "VoteGuard analyzes vote timestamps, IP addresses, device fingerprints, and account metadata to identify patterns consistent with automated or coordinated self-voting. Machine learning models flag anomalies that deviate from organic engagement baselines."
            ],
            [
              "Which platforms does it integrate with?",
              "VoteGuard provides a REST API that connects to any platform — Reddit-style communities, review sites, forums, marketplaces, and custom apps. Setup takes minutes with our documented endpoints."
            ],
            [
              "What happens when suspicious activity is detected?",
              "You receive real-time alerts with a detailed report showing the flagged accounts, vote sequences, and confidence scores. You decide the action — VoteGuard surfaces the evidence, your team enforces policy."
            ]
          ].map(([q, a]) => (
            <details key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] ml-4">+</span>
              </summary>
              <p className="mt-3 text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} VoteGuard. All rights reserved.
      </footer>
    </main>
  )
}
