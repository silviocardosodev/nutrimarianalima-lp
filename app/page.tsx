const processSteps = [
  {
    step: "01",
    title: "Consulta Inicial",
    text: "Avaliação completa de rotina, histórico, sinais clínicos, exames e objetivo principal.",
  },
  {
    step: "02",
    title: "Plano Personalizado",
    text: "Estratégia alimentar com cardápio flexível, substituições e orientações para sua realidade.",
  },
  {
    step: "03",
    title: "Acompanhamento",
    text: "Retornos periódicos para ajustes, evolução de metas e suporte contínuo de adesão.",
  },
];

const results = [
  "Mais energia e disposição no dia a dia",
  "Redução de medidas com consistência",
  "Melhora da digestão e do intestino",
  "Controle de fome emocional e compulsão",
  "Organização alimentar para rotina corrida",
  "Resultados sustentáveis no longo prazo",
];

const testimonials = [
  {
    name: "Patrícia, 38 anos",
    quote:
      "Consegui emagrecer sem cortar tudo. O plano foi feito para minha rotina e ficou fácil manter.",
  },
  {
    name: "Camila, 31 anos",
    quote:
      "Meu intestino melhorou muito e minha energia voltou. Atendimento acolhedor e extremamente técnico.",
  },
  {
    name: "Fernanda, 43 anos",
    quote:
      "Foi a primeira vez que tive resultado sem radicalizar. Me sinto mais confiante e saudável.",
  },
];

const faqs = [
  {
    q: "O atendimento é online?",
    a: "Sim. O atendimento online segue a mesma estrutura técnica do presencial, com plano personalizado e retornos.",
  },
  {
    q: "Vou precisar seguir dieta restritiva?",
    a: "Não. O foco é ajuste inteligente da rotina alimentar, com equilíbrio e consistência.",
  },
  {
    q: "Em quanto tempo vejo resultados?",
    a: "Depende do objetivo e da adesão, mas muitas pacientes percebem melhora nas primeiras semanas.",
  },
  {
    q: "O plano inclui lista de substituições?",
    a: "Sim. Você recebe substituições e orientações práticas para conseguir manter o plano no dia a dia.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="hero" id="inicio">
        <div className="hero-frame">
          <div className="hero-top-strip" aria-hidden="true" />
          <div className="hero-shell">
            <div className="hero-copy">
              <div className="hero-kicker-wrap">
                <span className="hero-kicker">Desafio 21 Dias</span>
                <strong>Participe agora</strong>
              </div>

              <h1>QUEM CONTROLA O QUE COME, CONTROLA QUALQUER ÁREA DA VIDA</h1>

              <p className="lead">
                A nutrição vai muito além do corpo. Ela ensina disciplina,
                consciência e domínio emocional,pilares de uma vida
                verdadeiramente próspera. Meus atendimentos nutricionais são
                para quem deseja uma evolução profunda e duradoura.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary hero-main-cta" href="#contato">
                  Agendar consulta
                </a>
                <span className="hero-cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>

              <p className="hero-presential-note">◉ Presencial e online</p>
            </div>

            <div className="hero-media">
              <img
                src="/mariana-lima-nutri.png"
                alt="Profissional sorrindo em consultório"
              />

              <div className="hero-floating-card">
                <span className="hero-floating-avatar" aria-hidden="true" />
                <div>
                  <p>Mariana Lima</p>
                  <small>Nutricionista</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="about-section" id="sobre">
        <div className="container about-grid">
          <div className="about-video-card" aria-hidden="true">
            <img src="/mariana-lima-nutri.png" alt="" />
            <span className="about-play">▶</span>
          </div>

          <article className="about-copy">
            <p className="about-kicker">Sobre</p>
            <h2>Quem é Mariana Lima?</h2>

            <p>
              Sou nutricionista formada, apaixonada por ajudar pessoas a
              conquistarem uma relação mais saudável com a alimentação, sem
              dietas restritivas ou soluções milagrosas.
            </p>

            <p>
              Acredito em uma nutrição realista, sustentável e individualizada,
              respeitando sua rotina, preferências e objetivos.
            </p>

            <p>
              Meu compromisso é te guiar com conhecimento, acolhimento e
              estratégia para alcançar resultados duradouros.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-alt" id="metodo">
        <div className="container">
          <div className="section-head">
            <p>Método</p>
            <h2>Um processo claro para gerar resultado sustentável</h2>
          </div>
          <div className="steps">
            {processSteps.map((item) => (
              <article key={item.step} className="step-card">
                <span>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="resultados">
        <div className="section-head">
          <p>Resultados esperados</p>
          <h2>O que você pode conquistar no acompanhamento</h2>
        </div>
        <div className="results-grid">
          {results.map((result) => (
            <article key={result} className="result-item">
              <span aria-hidden="true">✓</span>
              <p>{result}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="depoimentos">
        <div className="container">
          <div className="section-head">
            <p>Depoimentos</p>
            <h2>Pacientes que já transformaram a rotina alimentar</h2>
          </div>
          <div className="cards-3">
            {testimonials.map((item) => (
              <article key={item.name} className="card testimonial">
                <p>“{item.quote}”</p>
                <strong>{item.name}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="faq">
        <div className="section-head">
          <p>Perguntas frequentes</p>
          <h2>Dúvidas comuns antes de começar</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container contact" id="contato">
        <h2>Vamos montar seu plano nutricional com estratégia e leveza?</h2>
        <p>
          Clique no botão abaixo e fale comigo no WhatsApp para receber sua
          orientação inicial.
        </p>
        <a
          className="btn btn-primary"
          href="https://wa.me/5500000000000"
          target="_blank"
          rel="noreferrer"
        >
          Falar com Mariana
        </a>
      </section>
    </main>
  );
}
