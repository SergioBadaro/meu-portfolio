import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  PanelsTopLeft,
  ShoppingCart,
  Workflow,
  Database,
  Smartphone,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  Monitor,
  Terminal,
  Layers3,
} from "lucide-react";
import LiveTech from "./LiveTech.jsx";

const whatsappNumber = "5511970447821";
const createWhatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const whatsapp = createWhatsappLink(
  "Olá, Sérgio! Conheci seu portfólio e gostaria de conversar sobre um projeto.",
);

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Início", "#inicio"],
    ["Sobre", "#sobre"],
    ["Serviços", "#servicos"],
    ["Processo", "#processo"],
    ["Projetos", "#projetos"],
    ["LIVE TECH", "#live-tech"],
    ["Dúvidas", "#duvidas"],
    ["Contato", "#contato"],
  ];
  return (
    <header className="navbar">
      <a className="brand" href="#inicio">
        <span className="brand-mark">S</span>
        <span>
          SÉRGIO<span className="brand-light"> BADARÓ</span>
          <small>DESENVOLVEDOR WEB</small>
        </span>
      </a>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        className={open ? "nav-links open" : "nav-links"}
        id="primary-navigation"
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contato" onClick={() => setOpen(false)}>
          Vamos conversar <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> DISPONÍVEL PARA NOVOS PROJETOS
        </div>
        <h1>
          Transformo ideias em{" "}
          <span className="gradient-text">experiências digitais.</span>
        </h1>
        <p className="hero-description">
          Desenvolvimento de sites modernos, landing pages e soluções web
          pensadas para fortalecer marcas e gerar resultados.
        </p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Falar sobre meu projeto
          </a>
          <a className="button button-ghost" href="#projetos">
            Explorar projetos <ArrowDown size={17} />
          </a>
        </div>
        <div className="hero-trust">
          <span>
            <CheckCircle2 size={15} /> Conversa direta com o desenvolvedor
          </span>
          <span>
            <CheckCircle2 size={15} /> Experiência pensada para celular
          </span>
          <span>
            <CheckCircle2 size={15} /> Escopo alinhado antes de começar
          </span>
        </div>
        <div className="hero-stack">
          <span>PENSADO PARA O SEU NEGÓCIO</span>
          <b>Design estratégico</b>
          <b>Experiência intuitiva</b>
          <b>Foco em conversão</b>
        </div>
      </div>
      <div
        className="hero-art"
        aria-label="Ilustração abstrata de desenvolvimento web"
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="code-window">
          <div className="window-top">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>solution.jsx</span>
            <span className="window-lock">● LIVE</span>
          </div>
          <div className="code-content">
            <div>
              <span className="code-muted">01</span>{" "}
              <span className="code-purple">const</span>{" "}
              <span className="code-blue">solution</span> = {"{"}
            </div>
            <div>
              <span className="code-muted">02</span> &nbsp;idea:{" "}
              <span className="code-green">"sua ideia"</span>,
            </div>
            <div>
              <span className="code-muted">03</span> &nbsp;design:{" "}
              <span className="code-green">"experiência"</span>,
            </div>
            <div>
              <span className="code-muted">04</span> &nbsp;code:{" "}
              <span className="code-green">"tecnologia"</span>,
            </div>
            <div>
              <span className="code-muted">05</span> &nbsp;result:{" "}
              <span className="code-orange">true</span>
            </div>
            <div>
              <span className="code-muted">06</span> {"}"};
            </div>
            <div className="code-spacer" />
            <div>
              <span className="code-purple">build</span>(solution);{" "}
              <span className="cursor" />
            </div>
          </div>
          <div className="window-footer">
            <span>
              <CheckCircle2 size={13} /> Build concluído
            </span>
            <span>100%</span>
          </div>
        </div>
        <div className="floating-chip chip-top">
          <Code2 size={16} /> Código com propósito
        </div>
        <div className="floating-chip chip-bottom">
          <Sparkles size={16} /> Ideia → Solução
        </div>
      </div>
      <a className="scroll-hint" href="#sobre">
        <span /> ROLE PARA DESCOBRIR
      </a>
    </section>
  );
}

function SectionHeading({ tag, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-tag">{tag}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section-wrap section-block" id="sobre">
      <SectionHeading
        tag="01 / SOBRE MIM"
        title={
          <>
            Tecnologia com foco em{" "}
            <span className="gradient-text">pessoas e resultados.</span>
          </>
        }
      />
      <div className="about-grid">
        <div className="about-text">
          <p>
            Sou Sérgio Badaró, desenvolvedor web com formação em Análise e
            Desenvolvimento de Sistemas e experiência profissional em
            implantação de sistemas, suporte técnico e relacionamento com
            clientes.
          </p>
          <p>
            Uno conhecimento técnico e visão de negócio para entender
            necessidades, resolver problemas e desenvolver experiências digitais
            funcionais, intuitivas e alinhadas aos objetivos de cada projeto.
          </p>
          <a className="text-link" href="#contato">
            Vamos tirar sua ideia do papel <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <span className="stat-icon">
              <Terminal />
            </span>
            <strong>Web</strong>
            <small>Desenvolvimento de interfaces e aplicações</small>
          </div>
          <div className="stat-card">
            <span className="stat-icon">
              <Workflow />
            </span>
            <strong>Implantação</strong>
            <small>Configuração de sistemas e processos</small>
          </div>
          <div className="stat-card">
            <span className="stat-icon">
              <MessageCircle />
            </span>
            <strong>Experiência</strong>
            <small>Comunicação e foco nas necessidades do cliente</small>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: Monitor,
    number: "01",
    title: "Sites para pequenas empresas",
    text: "Apresente sua empresa com credibilidade, design profissional e uma experiência clara para seus visitantes.",
    tags: ["Responsivo", "SEO básico"],
  },
  {
    icon: PanelsTopLeft,
    number: "02",
    title: "Landing pages",
    text: "Páginas estratégicas para divulgar serviços, captar contatos e destacar campanhas ou produtos.",
    tags: ["Conversão", "Formulários"],
  },
  {
    icon: ShoppingCart,
    number: "03",
    title: "Lojas virtuais de pequeno porte",
    text: "Apresente produtos e receba pelo WhatsApp os pedidos selecionados pelo cliente, sem pagamentos ou validação de transações no site.",
    tags: ["Catálogo", "Pedidos via WhatsApp"],
  },
  {
    icon: Code2,
    number: "04",
    title: "Soluções personalizadas",
    text: "Interfaces e funcionalidades web desenvolvidas de acordo com o fluxo e a necessidade do seu negócio.",
    tags: ["React", "Integrações"],
  },
  {
    icon: Smartphone,
    number: "05",
    title: "Manutenção e melhorias",
    text: "Ajustes visuais, correções, otimização e evolução de páginas e aplicações existentes.",
    tags: ["Performance", "Evolução"],
  },
  {
    icon: Database,
    number: "06",
    title: "Integrações e dados",
    text: "Conexão com APIs e bancos de dados para tornar aplicações mais completas e úteis.",
    tags: ["APIs REST", "SQL"],
  },
];

function Services() {
  return (
    <section className="section-wrap section-block" id="servicos">
      <SectionHeading
        tag="02 / SERVIÇOS"
        title={
          <>
            Soluções digitais para{" "}
            <span className="gradient-text">seu negócio.</span>
          </>
        }
        description="Do primeiro contato à entrega, cada projeto é pensado para resolver uma necessidade real."
      />
      <div className="services-grid">
        {services.map(({ icon: Icon, number, title, text, tags }) => (
          <article className="service-card" key={number}>
            <div className="service-top">
              <span className="service-icon">
                <Icon size={21} />
              </span>
              <span>{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <div className="tag-list">
              {tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const projectSteps = [
  {
    icon: MessageCircle,
    title: "Conversa inicial",
    description:
      "Entendo seu negócio, o público que você quer alcançar e o que o site precisa resolver.",
  },
  {
    icon: Workflow,
    title: "Escopo e proposta",
    description:
      "Alinhamos páginas, funcionalidades, prazo e investimento antes de iniciar o desenvolvimento.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    description:
      "Construo a experiência para desktop e celular, mantendo você informado durante o processo.",
  },
  {
    icon: CheckCircle2,
    title: "Revisão e entrega",
    description:
      "Revisamos o resultado juntos e organizo os próximos passos para colocar o projeto no ar.",
  },
];

function Process() {
  return (
    <section className="section-wrap section-block" id="processo">
      <SectionHeading
        tag="03 / COMO FUNCIONA"
        title={
          <>
            Do primeiro papo à{" "}
            <span className="gradient-text">entrega do seu site.</span>
          </>
        }
        description="Você sabe o que acontece em cada etapa e participa das decisões importantes do projeto."
      />
      <div className="process-grid">
        {projectSteps.map(({ icon: Icon, title, description }, index) => (
          <article className="process-card" key={title}>
            <div className="process-card-top">
              <span className="process-icon">
                <Icon size={20} />
              </span>
              <span className="process-number">0{index + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <a className="text-link process-link" href="#contato">
        Vamos conversar sobre o seu projeto <ArrowUpRight size={17} />
      </a>
    </section>
  );
}

const projects = [
  {
    name: "Zeta Tech - Soluções em tecnologia",
    type: "Plataforma web / Projeto próprio",
    desc: "Plataforma web para registro e gestão de chamados, com recursos para organizar solicitações de atendimento.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    code: "01",
    status: "SITE NO AR",
    url: "https://zetatechsolutions.netlify.app/",
    image: "/images/zeta-tech-cover.jpe",
  },
  {
    name: "Ateliê Doce Afeto",
    type: "Confeitaria / Projeto publicado",
    desc: "Site criado para a confeitaria Ateliê Doce Afeto, com identidade visual delicada para apresentar a marca e seus produtos.",
    stack: ["Confeitaria", "Vitrine digital", "Design responsivo"],
    code: "02",
    status: "SITE NO AR",
    url: "https://atelie-doce-afeto.netlify.app/",
    image: "/images/atelie-doce-afeto-cover.png",
    containImage: true,
  },
  {
    name: "Clínica de Estética Dra. Clara Mendes",
    type: "Estética e bem-estar / Projeto publicado",
    desc: "Site profissional para apresentar a clínica, os procedimentos estéticos, valores e informações para agendar uma avaliação.",
    stack: ["Estética", "Procedimentos", "Agendamento"],
    code: "03",
    status: "SITE NO AR",
    url: "https://clara-mendes-estetica-beleza.netlify.app/",
    image: "/images/clara-mendes-estetica-cover.png",
  },
  {
    name: "Brasa & Fogo Burger",
    type: "Hamburgueria artesanal / Projeto publicado",
    desc: "Site de hamburgueria com cardápio interativo, categorias de produtos, combos e sacola para montar pedidos e enviar pelo WhatsApp.",
    stack: ["Cardápio interativo", "Combos", "Pedidos via WhatsApp"],
    code: "04",
    status: "SITE NO AR",
    url: "https://brasa-fogo-artesanal.netlify.app/",
    image: "/images/brasa-fogo-cover.png",
    containImage: true,
  },
  {
    name: "Vortex Growth Studio",
    type: "Agência de marketing digital / Projeto publicado",
    desc: "Site de agência focado em presença digital e conversão, apresentando criação de sites, SEO local, tráfego pago, analytics e integração com WhatsApp.",
    stack: ["Marketing digital", "SEO e tráfego", "WhatsApp e analytics"],
    code: "05",
    status: "SITE NO AR",
    url: "https://vortex-growth-studio.netlify.app/",
    image: "/images/vortex-growth-studio-cover.png",
    containImage: true,
    darkCover: true,
  },
  {
    name: "Atelier Flor & Pétala",
    type: "Floricultura / Projeto publicado",
    desc: "Site de ateliê floral com buquês e arranjos feitos à mão, catálogo de flores e presentes, além de encomendas personalizadas pelo WhatsApp.",
    stack: ["Ateliê floral", "Catálogo de produtos", "Encomendas via WhatsApp"],
    code: "06",
    status: "SITE NO AR",
    url: "https://atelier-flor-e-petala.netlify.app/",
    image: "/images/atelier-flor-e-petala-cover.png",
    containImage: true,
  },
];

function Projects() {
  return (
    <section className="section-wrap section-block" id="projetos">
      <SectionHeading
        tag="04 / PORTFÓLIO"
        title={
          <>
            Ideias e conceitos para{" "}
            <span className="gradient-text">conhecer meu trabalho.</span>
          </>
        }
        description="Conheça projetos publicados e conceitos demonstrativos. Cada cartão informa seu status e permite visitar os sites que já estão no ar."
      />
      <div className="projects-grid">
        {projects.map((p) => (
          <article className="project-card" key={p.code}>
            <div
              className={`project-preview preview-${p.code}${p.image ? " has-cover" : ""}${p.containImage ? " cover-contain" : ""}${p.darkCover ? " cover-dark" : ""}`}
            >
              {p.image ? (
                <img
                  className={`project-cover${p.containImage ? " image-contain" : ""}`}
                  src={p.image}
                  alt={`Capa do projeto ${p.name}`}
                  loading="lazy"
                />
              ) : (
                <>
                  <div className="preview-bar">
                    <span />
                    <span />
                    <span />
                    <small>
                      {p.name.toLowerCase().replaceAll(" ", "-")}.dev
                    </small>
                  </div>
                  <div className="preview-content">
                    <span className="preview-kicker">
                      DIGITAL EXPERIENCE / {p.code}
                    </span>
                    <strong>{p.name}</strong>
                    <i />
                    <i />
                    <i />
                  </div>
                  <span className="preview-index">{p.code}</span>
                </>
              )}
            </div>
            <div className="project-info">
              <div className="project-meta">
                <span>{p.type}</span>
                <span className="project-status">{p.status}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="tag-list">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              {p.url && (
                <a
                  className="project-link"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visitar o projeto ${p.name} (abre em nova aba)`}
                >
                  Visitar projeto <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="project-note">
        <Sparkles size={15} /> Projetos próprios publicados e conceitos
        demonstrativos, identificados com transparência.
      </p>
    </section>
  );
}

const projectStack = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Vite",
  "Git",
  "GitHub",
  "React DOM",
  "Lucide React",
  "Node.js",
  "npm",
  "GitHub REST API",
  "Open-Meteo API",
  "CoinGecko API",
  "AwesomeAPI",
  "Google Fonts",
];

const projectIntegrations = [
  {
    icon: MessageCircle,
    title: "Pedidos pelo WhatsApp",
    description:
      "Carrinho simples que organiza os itens escolhidos e prepara o pedido para envio ao WhatsApp da empresa, sem pagamento no site.",
  },
  {
    icon: Mail,
    title: "Formulários de contato",
    description:
      "Formulários para receber solicitações e orçamentos, com envio por WhatsApp ou por um serviço de e-mail.",
  },
  {
    icon: MapPin,
    title: "Localização e mapas",
    description:
      "Links para rotas e mapas para ajudar clientes a encontrar a loja ou o endereço da empresa.",
  },
  {
    icon: Workflow,
    title: "APIs e ferramentas externas",
    description:
      "Conexões avaliadas conforme o objetivo do projeto, como dados de serviços externos, agenda ou ferramentas de atendimento.",
  },
];

function Skills() {
  return (
    <section className="section-wrap section-block skills-section">
      <SectionHeading
        tag="05 / TECNOLOGIAS"
        title={
          <>
            Uma stack enxuta,{" "}
            <span className="gradient-text">pensada para o seu projeto.</span>
          </>
        }
        description="Tecnologias e integrações escolhidas de acordo com o que seu site precisa fazer — sem adicionar complexidade desnecessária."
      />
      <div className="technology-layout">
        <div className="stack-panel">
          <div className="technology-heading">
            <span className="technology-icon">
              <Layers3 size={21} />
            </span>
            <div>
              <h3>Stack principal</h3>
              <p>Para interfaces rápidas, responsivas e fáceis de usar.</p>
            </div>
          </div>
          <div className="skills-list">
            {projectStack.map((technology, index) => (
              <span
                className={
                  index < 5 ? "skill-chip skill-chip-primary" : "skill-chip"
                }
                key={technology}
              >
                {technology}
              </span>
            ))}
          </div>
          <div className="stack-note">
            <Smartphone size={17} />
            <span>
              Layout adaptado para celular, tablet e computador desde o início.
            </span>
          </div>
        </div>
        <div className="integrations-panel">
          <div className="technology-heading integrations-heading">
            <span className="technology-icon">
              <Workflow size={21} />
            </span>
            <div>
              <h3>Integrações possíveis</h3>
              <p>Definidas conforme a necessidade de cada negócio.</p>
            </div>
          </div>
          <div className="integration-list">
            {projectIntegrations.map(({ icon: Icon, title, description }) => (
              <article className="integration-item" key={title}>
                <Icon size={18} />
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <p className="technology-disclaimer">
        A stack e os serviços externos são definidos no escopo de cada projeto.
        Lojas virtuais de pequeno porte podem enviar os pedidos pelo WhatsApp;
        não incluem checkout nem validação de pagamento no site.
      </p>
    </section>
  );
}

const frequentlyAskedQuestions = [
  {
    question: "Quanto custa desenvolver um site?",
    answer:
      "O investimento depende do número de páginas, funcionalidades e conteúdo. Depois de entender o que você precisa, preparo uma proposta com escopo e valores alinhados ao projeto.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "O prazo varia conforme o escopo e o envio de textos, imagens e outros materiais. Com esses detalhes definidos, combinamos um cronograma antes de começar.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. A experiência responsiva faz parte do planejamento para que o conteúdo e a navegação se adaptem a telas de celulares, tablets e computadores.",
  },
  {
    question: "Preciso ter tudo pronto antes de entrar em contato?",
    answer:
      "Não. Você pode começar contando sua ideia e seus objetivos. Se já tiver referências, identidade visual ou conteúdo, isso ajuda a orientar a conversa.",
  },
];

function FAQ() {
  return (
    <section className="section-wrap section-block faq-section" id="duvidas">
      <SectionHeading
        tag="06 / DÚVIDAS FREQUENTES"
        title={
          <>
            Antes de começar,{" "}
            <span className="gradient-text">tudo às claras.</span>
          </>
        }
        description="Algumas respostas para você dar o próximo passo com mais segurança."
      />
      <div className="faq-list">
        {frequentlyAskedQuestions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function handleContactSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") || "").trim();
  const service = String(formData.get("service") || "").trim();
  const details = String(formData.get("details") || "").trim();
  const message = [
    "Olá, Sérgio! Vim pelo seu portfólio e gostaria de conversar sobre um projeto.",
    "",
    `Meu nome: ${name}`,
    `O que estou buscando: ${service}`,
    "",
    "Um pouco sobre o projeto:",
    details,
  ].join("\n");

  window.open(createWhatsappLink(message), "_blank", "noopener,noreferrer");
}

function Contact() {
  return (
    <section
      className="section-wrap section-block contact-section"
      id="contato"
    >
      <div className="contact-panel">
        <div className="contact-glow" />
        <div className="contact-layout">
          <div className="contact-copy">
            <span className="section-tag">07 / VAMOS CONVERSAR</span>
            <h2>
              Seu próximo site começa com{" "}
              <span className="gradient-text">uma conversa.</span>
            </h2>
            <p>
              Conte o que você está planejando. A mensagem será preparada no
              WhatsApp para você revisar e enviar quando quiser.
            </p>
            <div className="contact-reassurance">
              <CheckCircle2 size={17} />
              <span>
                Seus dados não são salvos por este site. Você só compartilha a
                mensagem se decidir enviá-la pelo WhatsApp.
              </span>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label>
              Como posso te chamar?
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Seu nome"
                required
              />
            </label>
            <label>
              O que você precisa?
              <select name="service" defaultValue="" required>
                <option value="" disabled>
                  Selecione uma opção
                </option>
                <option>Landing page</option>
                <option>Site para pequenas empresas</option>
                <option>
                  Loja virtual de pequeno porte (pedidos pelo WhatsApp, sem
                  pagamento online)
                </option>
              </select>
            </label>
            <label className="form-message">
              Conte um pouco sobre a ideia
              <textarea
                name="details"
                placeholder="Qual é o objetivo do site? Tem algo que já sabe que precisa?"
                rows="4"
                required
              />
            </label>
            <button className="button button-primary form-submit" type="submit">
              Preparar mensagem no WhatsApp <ArrowUpRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="brand" href="#inicio">
        <span className="brand-mark">S</span>
        <span>
          SÉRGIO<span className="brand-light"> BADARÓ</span>
          <small>DESENVOLVEDOR WEB</small>
        </span>
      </a>
      <span>
        © {new Date().getFullYear()} Sérgio Badaró. Todos os direitos
        reservados.
      </span>
      <div className="social-links">
        <a
          href="https://github.com/SergioBadaro"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Github />
        </a>
        <a
          href="https://linkedin.com/in/sergiobadaro"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Linkedin />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Projects />
        <LiveTech />
        <Skills />
        <FAQ />
        <Contact />
      </main>
      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar pelo WhatsApp"
      >
        <MessageCircle size={21} />
        <span>Vamos conversar?</span>
      </a>
      <Footer />
    </>
  );
}
