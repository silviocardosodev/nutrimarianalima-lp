const services = [
  {
    title: "Emagrecimento Saudável",
    description:
      "Plano alimentar individualizado para reduzir gordura com segurança, sem extremismos e com foco em manutenção de resultados.",
  },
  {
    title: "Reeducação Alimentar",
    description:
      "Organização da rotina, estratégias comportamentais e ajustes práticos para você comer bem sem culpa e sem efeito sanfona.",
  },
  {
    title: "Nutrição Clínica",
    description:
      "Acompanhamento para sintomas digestivos, inflamação, exames alterados e melhora global da sua saúde metabólica.",
  },
];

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
        <nav className="container nav">
          <p className="logo">Mariana Lima Santos • CRN XXXXXXXX</p>
          <div className="nav-links" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#metodo">Método</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#faq">FAQ</a>
            <a href="#contato">Contato</a>
          </div>
        </nav>

        <div className="container hero-grid">
          <div>
            <p className="badge">Nutricionista clínica e comportamental</p>
            <h1>
              Transforme sua alimentação com um plano leve, estratégico e
              totalmente personalizado.
            </h1>
            <p className="lead">
              Atendimento para mulheres que desejam emagrecer com saúde,
              recuperar energia e construir resultados reais sem viver em
              dietas restritivas.
            </p>
            <p className="lead">Mariana Lima Santos • CRN XXXXXXXX • São Paulo</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#contato">
                Agendar avaliação
              </a>
              <a className="btn btn-secondary" href="#metodo">
                Como funciona
              </a>
            </div>
          </div>
          <div className="hero-card" aria-hidden="true">
            <div className="portrait" />
            <div className="hero-card-text">
              <p className="small">Atendimento online e presencial • São Paulo</p>
              <p className="highlight">Foco em saúde, resultado e constância</p>
            </div>
          </div>
        </div>
      </header>

      <section className="container section" id="servicos">
        <div className="section-head">
          <p>Serviços</p>
          <h2>Áreas de atuação</h2>
        </div>
        <div className="cards-3">
          {services.map((service) => (
            <article key={service.title} className="card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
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
