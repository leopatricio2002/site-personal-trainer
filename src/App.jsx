import { useState, useEffect, useRef } from "react";

const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o%20gratuita!";

/* ─── TOKENS ────────────────────────────────────────── */
// Fundo: #0a0a0a / #111 / #1a1a1a
// Acento: #b5f000 (verde limão)
// Texto: #f0f0f0 / #9a9a9a

/* ─── UTILS ─────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── NAV ────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(181,240,0,0.12)" : "none",
        transition: "all 0.4s ease",
        padding: "1rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}
    >
      <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "1.25rem", letterSpacing: "0.05em", color: "#b5f000" }}>
        LUCAS ANDRADE<span style={{ color: "#f0f0f0", fontWeight: 300 }}> · PERSONAL TRAINER</span>
      </span>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        style={{
          background: "#b5f000", color: "#0a0a0a", fontWeight: 800,
          padding: "0.5rem 1.4rem", borderRadius: "4px",
          fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase",
          textDecoration: "none", transition: "all 0.2s ease",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#d4ff00"; e.currentTarget.style.transform = "scale(1.04)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#b5f000"; e.currentTarget.style.transform = "scale(1)"; }}
      >
        Avaliação Gratuita
      </a>
    </nav>
  );
}

/* ─── HERO ───────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{
      minHeight: "100vh", background: "#0a0a0a",
      display: "flex", alignItems: "center", position: "relative", overflow: "hidden",
      padding: "6rem 2rem 4rem",
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(181,240,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(181,240,0,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", top: "-10%", right: "-5%",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(181,240,0,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", display: "flex", alignItems: "center", gap: "4rem", flexWrap: "wrap", position: "relative" }}>
        {/* Left */}
        <div style={{ flex: "1 1 480px" }}>
          <div style={{ display: "inline-block", background: "rgba(181,240,0,0.12)", border: "1px solid rgba(181,240,0,0.3)", borderRadius: "4px", padding: "0.3rem 0.9rem", marginBottom: "1.5rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Personal Trainer • São Paulo
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Black Han Sans', sans-serif",
            fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
            lineHeight: 1.05, color: "#f0f0f0", marginBottom: "1.5rem",
            animation: "slideUp 0.8s ease both",
          }}>
            Transforme Seu Corpo<br />
            <span style={{ color: "#b5f000" }}>em 90 Dias</span><br />
            Mesmo com Rotina<br />Corrida
          </h1>
          <p style={{ color: "#9a9a9a", fontSize: "1.1rem", lineHeight: 1.75, maxWidth: "520px", marginBottom: "2.5rem", animation: "slideUp 0.8s ease 0.15s both" }}>
            Método exclusivo com treinos de <strong style={{ color: "#f0f0f0" }}>45 minutos</strong>, nutrição personalizada e acompanhamento diário. Mais de <strong style={{ color: "#b5f000" }}>300 alunos transformados</strong> desde 2018.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "slideUp 0.8s ease 0.3s both" }}>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              style={{
                background: "#b5f000", color: "#0a0a0a", fontWeight: 900,
                padding: "1rem 2.2rem", borderRadius: "4px",
                fontSize: "0.9rem", letterSpacing: "0.08em", textTransform: "uppercase",
                textDecoration: "none", transition: "all 0.25s ease",
                boxShadow: "0 0 30px rgba(181,240,0,0.3)",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 0 50px rgba(181,240,0,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(181,240,0,0.3)"; }}
            >
              🎯 Avaliação Gratuita
            </a>
            <a
              href="#como-funciona"
              style={{
                background: "transparent", color: "#f0f0f0", fontWeight: 700,
                padding: "1rem 2.2rem", borderRadius: "4px",
                fontSize: "0.9rem", letterSpacing: "0.08em", textTransform: "uppercase",
                textDecoration: "none", border: "1px solid rgba(240,240,240,0.2)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#b5f000"; e.currentTarget.style.color = "#b5f000"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(240,240,240,0.2)"; e.currentTarget.style.color = "#f0f0f0"; }}
            >
              Ver Como Funciona
            </a>
          </div>
          {/* Stats */}
          <div style={{ display: "flex", gap: "2.5rem", marginTop: "3rem", flexWrap: "wrap" }}>
            {[["300+", "Alunos Transformados"], ["7", "Anos de Experiência"], ["98%", "Taxa de Satisfação"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "2rem", color: "#b5f000" }}>{n}</div>
                <div style={{ color: "#6a6a6a", fontSize: "0.8rem", letterSpacing: "0.05em" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Right – placeholder image */}
        <div style={{ flex: "1 1 320px", display: "flex", justifyContent: "center" }}>
          <div style={{
            width: "360px", height: "440px", borderRadius: "12px",
            background: "linear-gradient(135deg, #1a1a1a 0%, #222 50%, #1a1a1a 100%)",
            border: "1px solid rgba(181,240,0,0.2)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            position: "relative", overflow: "hidden",
            boxShadow: "0 0 60px rgba(181,240,0,0.08)",
            animation: "slideUp 0.8s ease 0.2s both",
          }}>
           <img
  src="/images/foto_perfil.jpg"
  alt="Lucas Andrade Personal Trainer"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover"
  }}
/>
            {/* corner accent */}
            <div style={{ position: "absolute", top: 0, right: 0, width: "80px", height: "80px", background: "rgba(181,240,0,0.06)", borderBottomLeftRadius: "80px" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, width: "80px", height: "80px", background: "rgba(181,240,0,0.06)", borderTopRightRadius: "80px" }} />
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        @keyframes slideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </section>
  );
}

/* ─── PARA QUEM É ────────────────────────────────────── */
function ForWho() {
  const profiles = [
    { icon: "⏰", title: "Profissionais Ocupados", desc: "Você tem agenda lotada mas não quer mais adiar sua saúde. Treinos de até 45 min, planejados para sua rotina." },
    { icon: "📉", title: "Quem Já Desistiu Antes", desc: "Tentou academia sozinho e largou? Com acompanhamento diário e plano individualizado você mantém o foco." },
    { icon: "🎯", title: "Foco em Resultado Real", desc: "Chega de treinar sem ver resultado. Aqui cada treino tem propósito e cada semana tem meta mensurável." },
    { icon: "🏠", title: "Presencial ou Online", desc: "Moradores de São Paulo ou qualquer estado. Online com a mesma qualidade do presencial." },
  ];
  return (
    <section style={{ background: "#0f0f0f", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Para quem é</span>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "#f0f0f0", marginTop: "0.75rem" }}>
              Este Método Foi Criado<br /><span style={{ color: "#b5f000" }}>Para Você Se</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "1.5rem" }}>
          {profiles.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div
                style={{
                  background: "#1a1a1a", border: "1px solid rgba(181,240,0,0.1)", borderRadius: "10px",
                  padding: "2rem", transition: "all 0.3s ease", cursor: "default",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(181,240,0,0.4)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(181,240,0,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{p.icon}</div>
                <h3 style={{ fontFamily: "'Black Han Sans', sans-serif", color: "#f0f0f0", fontSize: "1.1rem", marginBottom: "0.75rem" }}>{p.title}</h3>
                <p style={{ color: "#7a7a7a", fontSize: "0.9rem", lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TRANSFORMAÇÕES ─────────────────────────────────── */
function Transformations() {
  const cases = [
{
  name: "Marcos Tavares",
  result: "−18 kg em 90 dias",
  quote: "Achei que nunca conseguiria manter consistência...",
  before: "95kg",
  after: "77kg",
  image: "/images/transformacao_homem.jpg"
},

{
  name: "Juliana Costa",
  result: "+8 kg de massa magra",
  quote: "Nunca me senti tão forte na vida...",
  before: "52kg",
  after: "60kg",
  image: "/images/transformacao_mulher.jpg"
},

{
  name: "Rafael Mendes",
  result: "BF de 28% → 14%",
  quote: "Trabalhava 12h por dia...",
  before: "28%",
  after: "14%",
  image: "/images/transformacao_homem2.png"
}
  ];
  return (
    <section style={{ background: "#0a0a0a", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Resultados reais</span>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "#f0f0f0", marginTop: "0.75rem" }}>
              Transformações que<br /><span style={{ color: "#b5f000" }}>Falam por Si</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "2rem" }}>
          {cases.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.12}>
              <div style={{ background: "#141414", border: "1px solid #222", borderRadius: "12px", overflow: "hidden", transition: "all 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(181,240,0,0.3)"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={e => { e.currentTarget.style.border = "1px solid #222"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
              {/* Transformation image */}
<img
  src={c.image}
  alt={c.name}
  style={{
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderTopLeftRadius: "14px",
    borderTopRightRadius: "14px"
  }}
/>
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                    <div>
                      <div style={{ color: "#f0f0f0", fontWeight: 700, fontSize: "1rem" }}>{c.name}</div>
                      <div style={{ color: "#b5f000", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.05em" }}>{c.result}</div>
                    </div>
                    <div style={{ fontSize: "1.5rem" }}>⭐</div>
                  </div>
                  <p style={{ color: "#7a7a7a", fontSize: "0.88rem", lineHeight: 1.65, fontStyle: "italic" }}>"{c.quote}"</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMO FUNCIONA ──────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: "01", title: "Avaliação Gratuita", desc: "Análise completa do seu biotipo, histórico, objetivos e rotina. 100% online ou presencial." },
    { n: "02", title: "Plano Personalizado", desc: "Treino e nutrição 100% no seu perfil. Sem protocolos genéricos, sem desperdício de tempo." },
    { n: "03", title: "Execução com Suporte", desc: "Acompanhamento diário via WhatsApp, ajustes semanais e check-ins de progresso." },
    { n: "04", title: "Resultado Garantido", desc: "Quem segue o protocolo vê resultado em 30 dias. Sem resultado = devolvemos seu investimento." },
  ];
  return (
    <section id="como-funciona" style={{ background: "#111", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "5rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Processo</span>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "#f0f0f0", marginTop: "0.75rem" }}>
              Como Funciona na<br /><span style={{ color: "#b5f000" }}>Prática</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "0", position: "relative" }}>
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 0.12}>
              <div style={{ padding: "2rem", position: "relative" }}>
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", top: "2.5rem", right: 0, width: "50%", height: "1px", background: "linear-gradient(90deg, rgba(181,240,0,0.4), transparent)", display: "none" }} />
                )}
                <div style={{
                  fontFamily: "'Black Han Sans', sans-serif",
                  fontSize: "3.5rem", color: "rgba(181,240,0,0.12)", lineHeight: 1, marginBottom: "1rem",
                }}>{s.n}</div>
                <div style={{ width: "40px", height: "3px", background: "#b5f000", marginBottom: "1.25rem", borderRadius: "2px" }} />
                <h3 style={{ color: "#f0f0f0", fontWeight: 800, fontSize: "1.05rem", marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ color: "#6a6a6a", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PLANOS ─────────────────────────────────────────── */
function Plans() {
  const plans = [
    {
      name: "Online", price: "R$ 397", period: "/mês", tag: null,
      benefits: ["Treino personalizado semanal", "Suporte via WhatsApp (8h–20h)", "Ajuste quinzenal de treino", "Planilha de nutrição base", "Check-in semanal de fotos"],
    },
    {
      name: "Presencial", price: "R$ 890", period: "/mês", tag: "Mais Procurado",
      benefits: ["12 treinos presenciais/mês", "Supervisão técnica total", "Suporte diário WhatsApp", "Plano nutricional detalhado", "Avaliação física mensal", "App de acompanhamento"],
    },
    {
      name: "Premium", price: "R$ 1.490", period: "/mês", tag: "Resultado Garantido",
      benefits: ["Treinos ilimitados presenciais", "Disponibilidade 7 dias/semana", "Nutrição com nutricionista parceiro", "Check-in diário de performance", "Suporte emocional/motivacional", "Garantia de resultado ou reembolso"],
    },
  ];
  return (
    <section style={{ background: "#0a0a0a", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>Investimento</span>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "#f0f0f0", marginTop: "0.75rem" }}>
              Escolha Seu<br /><span style={{ color: "#b5f000" }}>Plano Ideal</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem", alignItems: "stretch" }}>
          {plans.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.1}>
              <div style={{
                background: i === 1 ? "linear-gradient(145deg,#1a2200,#1a1a1a)" : "#141414",
                border: i === 1 ? "1px solid rgba(181,240,0,0.5)" : "1px solid #222",
                borderRadius: "12px", padding: "2.5rem 2rem",
                display: "flex", flexDirection: "column",
                position: "relative", transition: "all 0.3s ease",
                boxShadow: i === 1 ? "0 0 50px rgba(181,240,0,0.08)" : "none",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {p.tag && (
                  <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", background: "#b5f000", color: "#0a0a0a", fontWeight: 800, fontSize: "0.72rem", padding: "0.3rem 1rem", borderRadius: "20px", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
                    {p.tag}
                  </div>
                )}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Plano</div>
                  <div style={{ fontFamily: "'Black Han Sans', sans-serif", color: "#f0f0f0", fontSize: "1.6rem" }}>{p.name}</div>
                </div>
                <div style={{ marginBottom: "2rem" }}>
                  <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "2.5rem", color: "#f0f0f0" }}>{p.price}</span>
                  <span style={{ color: "#666", fontSize: "0.9rem" }}>{p.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, flex: 1, marginBottom: "2rem" }}>
                  {p.benefits.map(b => (
                    <li key={b} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.9rem" }}>
                      <span style={{ color: "#b5f000", fontSize: "1rem", marginTop: "1px", flexShrink: 0 }}>✓</span>
                      <span style={{ color: "#8a8a8a", fontSize: "0.875rem", lineHeight: 1.5 }}>{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "block", textAlign: "center",
                    background: i === 1 ? "#b5f000" : "transparent",
                    color: i === 1 ? "#0a0a0a" : "#b5f000",
                    border: `1px solid ${i === 1 ? "#b5f000" : "rgba(181,240,0,0.4)"}`,
                    fontWeight: 800, padding: "0.9rem", borderRadius: "6px",
                    fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase",
                    textDecoration: "none", transition: "all 0.25s ease",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "#b5f000";
                    e.currentTarget.style.color = "#0a0a0a";
                    e.currentTarget.style.borderColor = "#b5f000";
                  }}
                  onMouseLeave={e => {
                    if (i !== 1) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#b5f000"; e.currentTarget.style.borderColor = "rgba(181,240,0,0.4)"; }
                  }}
                >
                  Quero Este Plano →
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── DEPOIMENTOS ────────────────────────────────────── */
function Testimonials() {
  const items = [
    { name: "Ana Beatriz S.", role: "Empresária", text: "Em 3 meses perdi 14kg sem passar fome e sem abrir mão da minha vida social. O Lucas entende que você tem vida fora da academia!" },
    { name: "Carlos Eduardo M.", role: "Engenheiro", text: "Já tentei 4 personal trainers antes. Nenhum chegou perto do resultado que tive com o Lucas. O suporte diário faz toda a diferença." },
    { name: "Fernanda R.", role: "Médica", text: "Trabalho 12h por dia e ainda consegui me transformar com o plano online. Os treinos de 45 min são intensos mas gerenciáveis." },
  ];
  return (
    <section style={{ background: "#111", padding: "6rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span style={{ color: "#b5f000", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>O que falam de mim</span>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", color: "#f0f0f0", marginTop: "0.75rem" }}>
              Voz dos<br /><span style={{ color: "#b5f000" }}>Alunos</span>
            </h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem" }}>
          {items.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.12}>
              <div style={{
                background: "#161616", border: "1px solid #222", borderRadius: "10px",
                padding: "2rem", transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(181,240,0,0.25)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#222"; }}
              >
                <div style={{ color: "#b5f000", fontSize: "1.8rem", marginBottom: "1rem" }}>"</div>
                <p style={{ color: "#8a8a8a", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(181,240,0,0.1)", border: "1px solid rgba(181,240,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem" }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ color: "#f0f0f0", fontWeight: 700, fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{ color: "#555", fontSize: "0.78rem" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA FINAL ──────────────────────────────────────── */
function FinalCTA() {
  return (
    <section style={{ background: "#0a0a0a", padding: "7rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(181,240,0,0.06) 0%, transparent 70%)" }} />
      <FadeIn>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative" }}>
          <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "clamp(2.2rem,5vw,3.5rem)", color: "#f0f0f0", lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Sua Transformação<br />
            <span style={{ color: "#b5f000" }}>Começa Hoje.</span><br />
            Não Amanhã.
          </h2>
          <p style={{ color: "#7a7a7a", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "3rem" }}>
            Vagas limitadas para novos alunos. Clique agora, fale comigo no WhatsApp e agende sua avaliação gratuita sem compromisso.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.75rem",
              background: "#b5f000", color: "#0a0a0a",
              fontWeight: 900, padding: "1.2rem 3rem", borderRadius: "6px",
              fontSize: "1rem", letterSpacing: "0.08em", textTransform: "uppercase",
              textDecoration: "none", transition: "all 0.25s ease",
              boxShadow: "0 0 60px rgba(181,240,0,0.3)",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px) scale(1.03)"; e.currentTarget.style.boxShadow = "0 0 80px rgba(181,240,0,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "0 0 60px rgba(181,240,0,0.3)"; }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#0a0a0a">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar no WhatsApp Agora
          </a>
          <div style={{ marginTop: "1.5rem", color: "#4a4a4a", fontSize: "0.8rem" }}>🔒 Sem compromisso · Avaliação 100% gratuita · Respondo em minutos</div>
        </div>
      </FadeIn>
    </section>
  );
}

/* ─── FLOATING BUTTON ────────────────────────────────── */
function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      title="Falar no WhatsApp"
      style={{
        position: "fixed", bottom: "2rem", right: "2rem", zIndex: 100,
        width: "60px", height: "60px", borderRadius: "50%",
        background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 20px rgba(37,211,102,0.5)",
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.5)",
        transition: "all 0.3s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(37,211,102,0.7)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.5)"; }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

/* ─── FOOTER ─────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: "#060606", borderTop: "1px solid #1a1a1a", padding: "2.5rem 2rem", textAlign: "center" }}>
      <div style={{ color: "#b5f000", fontFamily: "'Black Han Sans', sans-serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
        LUCAS ANDRADE · PERSONAL TRAINER
      </div>
      <div style={{ color: "#3a3a3a", fontSize: "0.8rem" }}>
        CREF 000000-G/SP · São Paulo, SP · {new Date().getFullYear()}
      </div>
    </footer>
  );
}

/* ─── APP ────────────────────────────────────────────── */
export default function App() {
  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#0a0a0a", color: "#f0f0f0", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0a0a0a; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #b5f000; border-radius: 3px; }
      `}</style>
      <Nav />
      <Hero />
      <ForWho />
      <Transformations />
      <HowItWorks />
      <Plans />
      <Testimonials />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}