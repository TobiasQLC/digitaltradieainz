export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', color: '#111' }}>

      {/* Nav */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #eee' }}>
        <div style={{ fontSize: 18, fontWeight: 500 }}>Digital<span style={{ color: '#1D9E75' }}>Tradie</span></div>
        <button style={{ background: '#1D9E75', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>Get early access</button>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '4rem 2rem 3rem', maxWidth: 640, margin: '0 auto' }}>
        <div style={{ display: 'inline-block', background: '#E1F5EE', color: '#0F6E56', fontSize: 12, padding: '4px 12px', borderRadius: 20, marginBottom: '1.5rem' }}>Built for NZ tradies</div>
        <h1 style={{ fontSize: 36, fontWeight: 500, lineHeight: 1.2, marginBottom: '1rem' }}>
          Run your trade business <span style={{ color: '#1D9E75' }}>smarter</span>
        </h1>
        <p style={{ fontSize: 16, color: '#666', lineHeight: 1.7, marginBottom: '2rem' }}>
          AI tools that write your quotes, handle customer emails, answer trade questions, and help you stay on top of jobs — all in one place.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{ background: '#1D9E75', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 15, cursor: 'pointer' }}>Get early access</button>
          <button style={{ background: 'transparent', border: '1px solid #ccc', padding: '12px 24px', borderRadius: 8, fontSize: 15, cursor: 'pointer' }}>See how it works</button>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '3rem 2rem', maxWidth: 700, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: 22, fontWeight: 500, marginBottom: '2rem' }}>Everything a tradie needs</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 16 }}>
          {[
            { title: 'Quotes & invoices', desc: 'Generate professional quotes in seconds. Just describe the job.' },
            { title: 'Customer emails', desc: 'Reply to customers fast with AI-drafted messages in your tone.' },
            { title: 'Job scheduling', desc: 'Keep track of jobs, deadlines, and follow-ups without the hassle.' },
            { title: 'Trade knowledge', desc: 'Ask anything — compliance, materials, pricing. Get straight answers.' },
          ].map((f) => (
            <div key={f.title} style={{ background: '#fff', border: '1px solid #eee', borderRadius: 12, padding: '1.25rem' }}>
              <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: '#666', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: '#f7f7f5', borderRadius: 12, margin: '1rem 2rem 3rem', padding: '2.5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: '0.75rem' }}>Be first in line</h2>
        <p style={{ fontSize: 15, color: '#666', marginBottom: '1.5rem' }}>We&apos;re building this for NZ tradies. Sign up for early access and help shape the product.</p>
        <button style={{ background: '#1D9E75', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 8, fontSize: 15, cursor: 'pointer' }}>Join the waitlist</button>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '1.5rem', fontSize: 13, color: '#999', borderTop: '1px solid #eee' }}>
        © 2025 Digital Tradie · digitaltradie.co.nz
      </footer>

    </main>
  );
}