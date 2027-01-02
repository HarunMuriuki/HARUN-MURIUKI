import GraphField from "@/components/GraphField";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SystemDiagram from "@/components/SystemDiagram";
import Projects from "@/components/Projects";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";
import SectionDrop from "@/components/SectionDrop";

const expertise = [
  {
    title: "Core Banking & Financial Technology",
    intro:
      "Engineering and supporting enterprise banking systems built around Infosys Finacle, with hands-on experience across production environments, banking operations, application customisation and integration with external financial systems.",
    capabilities: [
      {
        title: "Core Banking Engineering",
        description:
          "Finacle application support, module configuration, product setup, CASA and lending operations, application parameters, menus, screens and customisations.",
      },
      {
        title: "Production Operations & Reliability",
        description:
          "Incident investigation, transaction tracing, root cause analysis, system log analysis, EOD/BOD monitoring, batch execution, failure recovery, patches and vendor fixes.",
      },
      {
        title: "Banking Database Engineering",
        description:
          "Advanced Oracle SQL and PL/SQL development, stored procedures, reporting queries, query optimisation and database-level investigations across core banking data structures.",
      },
      {
        title: "Financial Reporting & Reconciliation",
        description:
          "Development of operational and regulatory reports covering interest accruals, currency processing, loan portfolios and AML-related reporting using JasperReports and MRT.",
      },
      {
        title: "Banking Integration & Payments",
        description:
          "Integration between Finacle and external applications through REST, SOAP, FIXML and C24 interfaces, including payment gateway connectivity and ISO 8583 transaction messaging.",
      },
      {
        title: "Banking Functional Domains",
        description:
          "Exposure to CASA, lending, digital channels, payments, CRM, financial institution interfaces, transaction processing and banking product configuration.",
      },
    ],
    technologies: [
      "Infosys Finacle",
      "Oracle Database",
      "SQL",
      "PL/SQL",
      "JasperReports",
      "MRT",
      "FIXML",
      "C24",
      "ISO 8583",
      "REST APIs",
      "SOAP",
      "Linux",
      "Unix Shell",
    ],
  },
  {
    title: "Software & Full-Stack Engineering",
    intro:
      "Developing business applications and software systems across frontend, backend and integration layers. My experience spans enterprise Java applications, modern JavaScript frameworks, RESTful services and database-driven application development.",
    capabilities: [
      {
        title: "Frontend Engineering",
        description:
          "Building responsive, component-driven web applications with React, Next.js and Angular, using TypeScript, JavaScript, modern CSS and Tailwind CSS to deliver structured and maintainable interfaces.",
      },
      {
        title: "Backend Engineering",
        description:
          "Developing application services and business logic with Java, Spring Boot, Python and FastAPI, including API development, data processing and integration with persistence layers.",
      },
      {
        title: "API & Systems Integration",
        description:
          "Designing and consuming RESTful APIs, connecting frontend applications with backend services, integrating external systems and implementing application-level data exchange.",
      },
      {
        title: "Database Engineering",
        description:
          "Working with Oracle Database and relational data models, writing SQL queries, developing PL/SQL routines and integrating application services with database-backed business processes.",
      },
      {
        title: "Business Application Development",
        description:
          "Building transaction-oriented applications, POS functionality, inventory and operational workflows, with experience translating business requirements into working software.",
      },
      {
        title: "Application Architecture & Delivery",
        description:
          "Working across application structure, frontend-backend communication, reusable components, service integration, deployment and ongoing application maintenance.",
      },
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "Python",
      "FastAPI",
      "Laravel",
      "PHP",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Oracle Database",
      "MySQL",
      "Git",
      "Linux",
    ],
  },
  {
    title: "AI, Graph & Data Engineering",
    intro:
      "Building applied AI systems around retrieval, knowledge representation and connected data. My work explores how locally hosted language models, vector search and graph technologies can be combined to develop intelligent applications grounded in structured and unstructured information.",
    capabilities: [
      {
        title: "Retrieval-Augmented Generation",
        description:
          "Designing retrieval pipelines that combine document processing, embedding generation, vector indexing, contextual retrieval and language model inference to ground AI responses in relevant information.",
      },
      {
        title: "Knowledge Graphs & GraphRAG",
        description:
          "Modelling entities, relationships and interconnected information in Neo4j, developing graph retrieval workflows and combining graph traversal with semantic retrieval to improve contextual understanding.",
      },
      {
        title: "Graph-Based Financial Intelligence",
        description:
          "Designing AML monitoring architectures that use transaction relationships, graph patterns and network analysis to investigate suspicious activity beyond isolated account-level alerts.",
      },
      {
        title: "Self-Hosted AI Infrastructure",
        description:
          "Working with locally hosted language models through Ollama, vector storage with Qdrant, embedding workflows and self-managed AI services without depending entirely on external model APIs.",
      },
      {
        title: "AI Backend & Application Integration",
        description:
          "Building Python and FastAPI services that connect retrieval pipelines, graph databases, language models and application interfaces through structured APIs.",
      },
      {
        title: "Data Engineering & Processing",
        description:
          "Working with relational and graph data, ingestion pipelines, data transformation, entity relationships and the movement of information between application and AI infrastructure.",
      },
    ],
    technologies: [
      "Python",
      "Neo4j",
      "Cypher",
      "Ollama",
      "Qdrant",
      "GraphRAG",
      "Knowledge Graphs",
      "Vector Search",
      "FastAPI",
      "Embeddings",
      "Oracle Database",
      "Kafka",
      "Debezium",
    ],
  },
];

const experience = [
  {
    role: "Finacle Engineer",
    org: "E&M Technology House",
    place: "Nairobi, Kenya",
    when: "February 2025 – Present",
    engagements: [
      {
        client: "Victoria Commercial Bank",
        when: "March 2026 – Present",
        points: [
          "Provide production support for Infosys Finacle, investigating and resolving complex application issues through system logs, Oracle PL/SQL analysis, transaction tracing and root cause analysis.",
          "Develop and optimise Oracle SQL and PL/SQL reports supporting AML monitoring, interest accrual, currency processing and loan portfolio analysis.",
          "Work on integrations between Finacle and external banking systems, including payment gateway connectivity through C24 ISO 8583 and Finacle FIXML interfaces.",
          "Develop and maintain fintech applications for transaction processing and inventory tracking, integrating backend services through REST APIs.",
          "Configure and maintain Finacle modules, products, parameters and application components to support banking operations and business requirements.",
          "Develop custom interfaces, reports and application functionality using Finacle scripting, APIs, JasperReports and MRT.",
          "Support EOD/BOD operations, batch monitoring, failure investigation and recovery, ensuring the reliability of critical banking processes.",
          "Automate operational monitoring and support activities using Linux and Unix shell scripting.",
        ],
      },
      {
        client: "Equity Bank",
        when: "May 2025 – March 2026",
        points: [
          "Supported Infosys Finacle core banking applications, handling production incidents, application troubleshooting and technical investigations.",
          "Developed and maintained interfaces connecting Finacle with external applications and banking systems.",
          "Monitored EOD/BOD batch processes, investigated execution failures and supported recovery of critical banking operations.",
          "Participated in Finacle upgrades, patches and vendor fixes, including technical validation and post-deployment troubleshooting.",
          "Performed SQL and PL/SQL investigations, query optimisation and database-level analysis to resolve application issues and improve system performance.",
          "Provided technical support across core banking modules, documenting incidents, resolutions and operational procedures.",
        ],
      },
      {
        client: "ABC Capital Uganda",
        when: "February 2025 – May 2025",
        points: [
          "Worked on Infosys Finacle customisation and application support, including CRM module configuration and functional enhancements.",
          "Developed and maintained JASPER and MRT reports to support operational reporting and business requirements.",
          "Supported Finacle FI inbound and outbound interfaces, investigating integration issues and ensuring reliable data exchange.",
          "Developed custom menus, batches and banking products to support institution-specific operational requirements.",
          "Performed Oracle SQL and PL/SQL development, database investigations and query optimisation.",
          "Supported application configuration, troubleshooting and customisation across Finacle modules.",
        ],
      },
    ],
    skills: [
      "Infosys Finacle",
      "Oracle SQL",
      "PL/SQL",
      "JasperReports",
      "MRT",
      "Finacle FI",
      "FIXML",
      "C24",
      "ISO 8583",
      "REST APIs",
      "Linux",
      "Unix Shell Scripting",
      "Core Banking",
      "EOD/BOD Operations",
    ],
  },
  {
    role: "Full-Stack Developer",
    org: "E&M Technology House",
    place: "Nairobi, Kenya",
    when: "February 2025 – Present",
    projects: [
      {
        client: "Point-of-Sale (POS) System",
        area: "POS & Transaction Application Development",
        points: [
          "Contributed to the development of point-of-sale software, implementing application functionality for transaction processing and day-to-day business operations.",
          "Worked on application features and workflows supporting sales transactions and the movement of transaction data between application components.",
          "Developed and maintained application functionality with a focus on reliable transaction handling and integration with supporting backend services.",
          "Worked across frontend and backend components to implement application requirements and connect user-facing functionality with underlying business logic.",
        ],
      },
      {
        client: "Mazao Agrovet",
        area: "Full-Stack Application Development",
        points: [
          "Contributed to the development of the Mazao Agrovet application, building its frontend using Angular and implementing application interfaces for its business workflows.",
          "Developed frontend components and application functionality using Angular, TypeScript and modern frontend development practices.",
          "Worked on the Java backend, implementing application functionality and supporting communication between frontend components and backend services.",
          "Integrated frontend functionality with backend application logic, ensuring data exchange and consistency across application layers.",
          "Worked across the application stack, translating business requirements into functional interfaces and backend capabilities.",
        ],
      },
    ],
    skills: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Frontend Development",
      "Full-Stack Development",
      "API Integration",
      "Git",
    ],
  },
  {
    role: "Marketing and IT Specialist",
    org: "Greenwise Travels",
    place: "Nairobi, Kenya",
    when: "June 2024 – February 2025",
    points: [
      "Designed, developed and deployed the company's website using Next.js and Laravel, delivering a full-stack web application tailored to its business and marketing operations.",
      "Developed frontend interfaces and interactive website components using Next.js, focusing on usability, responsive layouts and clear presentation of travel services.",
      "Implemented backend functionality with Laravel to support lead capture, booking workflows and communication between the website and its supporting application services.",
      "Integrated automated lead capture and booking workflows to streamline the handling of customer enquiries and potential reservations.",
      "Worked across frontend and backend components, connecting user interactions with server-side functionality and application data.",
      "Improved website architecture, performance and search engine visibility through frontend and technical SEO improvements.",
      "Supported the company's digital presence through website maintenance, technical improvements and IT-related activities.",
    ],
    skills: [
      "Next.js",
      "React",
      "JavaScript",
      "Laravel",
      "PHP",
      "REST APIs",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "MySQL",
      "Technical SEO",
      "Full-Stack Development",
    ],
  },
  {
    role: "Engineering Intern",
    org: "Nakuja Project",
    place: "Juja, Kenya",
    when: "September 2023 – January 2024",
    points: [
      "Participated in the development of experimental IoT-based rocket systems, contributing to engineering work involving embedded electronics and hardware integration.",
      "Worked on embedded systems development, supporting the integration of electronic components and control systems within the rocket project.",
      "Participated in PCB fabrication and hardware development, gaining practical experience in electronic circuit implementation and prototyping.",
      "Contributed to the engineering and testing activities associated with the project's rocket development programme.",
      "Participated in the preparation and launch activities of experimental rockets in Isiolo, gaining exposure to multidisciplinary engineering and applied hardware development.",
    ],
    skills: [
      "Embedded Systems",
      "Internet of Things (IoT)",
      "PCB Fabrication",
      "Electronics",
      "Hardware Integration",
      "Prototyping",
    ],
  },
  {
    role: "Web Developer Intern",
    org: "Niko Green",
    place: "Kenya",
    when: "June 2023 – September 2023",
    points: [
      "Developed the company's website using Next.js and Laravel, contributing to both the frontend experience and backend application functionality.",
      "Built frontend interfaces using Next.js and React, translating website requirements into structured and responsive user-facing components.",
      "Worked with Laravel to support backend functionality and integration between the website and server-side application services.",
      "Connected frontend components with backend functionality, gaining practical experience in full-stack application development.",
      "Contributed to the implementation and refinement of website features, improving the organisation and presentation of the company's digital presence.",
    ],
    skills: [
      "Next.js",
      "React",
      "JavaScript",
      "Laravel",
      "PHP",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Full-Stack Development",
    ],
  },
];

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen">
      <GraphField />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />

          {/* Experience */}
          <SectionDrop>
          <section id="experience" className="border-t border-paper/10">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <h2 className="border-b border-paper/15 pb-0 font-cinzel text-2xl font-medium leading-none text-paper">
                Professional experience
              </h2>
              <div>
                {experience.map((job) => (
                  <article
                    key={job.role + job.org}
                    className="grid gap-4 border-b border-paper/10 py-10 md:grid-cols-[210px_minmax(0,1fr)]  md:gap-10"
                  >
                    <div>
                      <h3 className="font-cinzel text-xl font-bold leading-snug text-paper">
                        {job.org}
                      </h3>
                      <p className="mt-1 text-[13px] text-paper/45">
                        {job.when}
                      </p>
                      {job.place && (
                        <p className="text-[13px] text-paper/45">{job.place}</p>
                      )}
                    </div>
                    <div>
                      <h3 className="font-calibri text-[20px] font-semibold text-coral">
                        {job.role}
                      </h3>
                      {"engagements" in job && job.engagements ? (
                        <div className="mt-4 space-y-6">
                          {job.engagements.map((engagement) => (
                            <section
                              key={engagement.client}
                              className="border-l border-paper/15 pl-4 sm:pl-5 "
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h4 className="font-calibri text-small font-black tracking-wide text-paper">
                                  {engagement.client}
                                </h4>
                                <p className="text-[12px] text-paper/45">
                                  {engagement.when}
                                </p>
                              </div>
                              <ul className="mt-3 space-y-2">
                                {engagement.points.map((point) => (
                                  <li
                                    key={point}
                                    className="flex max-w-[68ch] gap-3 text-[15px] leading-relaxed text-paper/65"
                                  >
                                    <span
                                      aria-hidden
                                      className="mt-[11px] h-px w-3 shrink-0 bg-paper/35"
                                    />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>
                      ) : "projects" in job && job.projects ? (
                        <div className="mt-4 space-y-6">
                          {job.projects.map((project) => (
                            <section
                              key={project.client}
                              className="border-l border-paper/15 pl-4 sm:pl-5"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <h4 className="font-calibri text-xl font-black text-paper">
                                  {project.client}
                                </h4>
                                <p className="text-[12px] text-paper/45">
                                  {project.area}
                                </p>
                              </div>
                              <ul className="mt-3 space-y-2">
                                {project.points.map((point) => (
                                  <li
                                    key={point}
                                    className="flex max-w-[68ch] gap-3 text-[15px] leading-relaxed text-paper/65"
                                  >
                                    <span
                                      aria-hidden
                                      className="mt-[11px] h-px w-3 shrink-0 bg-paper/35"
                                    />
                                    {point}
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>
                      ) : (
                        <ul className="mt-3 space-y-2">
                          {job.points.map((point) => (
                            <li
                              key={point}
                              className="flex max-w-[68ch] gap-3 text-[15px] leading-relaxed text-paper/65"
                            >
                              <span
                                aria-hidden
                                className="mt-[11px] h-px w-3 shrink-0 bg-paper/35"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                      {"skills" in job && (
                        <div className="mt-5 border-t border-paper/10 pt-3">
                          <span className="mr-3 text-[11px] font-medium uppercase tracking-[0.12em] text-coral/80">
                            Skills
                          </span>
                          <ul className="inline-flex flex-wrap gap-x-2 text-[12px] leading-relaxed text-paper/50">
                            {job.skills.map((skill, index) => (
                              <li key={skill}>
                                {skill}
                                {index < job.skills.length - 1 ? " ·" : ""}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          </SectionDrop>

          {/* About */}
          <SectionDrop>
          <section id="about" className="border-t border-paper/10">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <h2 className="border-b border-paper/15 pb-0 font-cinzel text-2xl font-medium leading-none text-paper">
                About Harun
              </h2>
              <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
                <figure className="w-full max-w-[260px] lg:self-start">
                  <div className="border border-paper/20 bg-panel p-2 shadow-[6px_6px_0_rgba(237,234,228,0.14)]">
                    <div className="relative aspect-[4/5] overflow-hidden border border-paper/10 bg-night">
                      <img
                        src="/images/harun-graduation.jpg"
                        alt="Harun Njihia Muriuki at his graduation"
                        width={960}
                        height={747}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-paper/10 pt-2 text-[10px] uppercase tracking-[0.12em] text-paper/40">
                    <span>JKUAT · 2024</span>
                    <span>Nairobi, Kenya</span>
                  </figcaption>
                </figure>
                <div className="max-w-[68ch] space-y-4 text-[16px] leading-[1.7] text-paper/70">
                  <p>
                    My work is rooted in enterprise software engineering,
                    particularly the systems that underpin financial
                    institutions. I work with
                    Infosys Finacle across banking engagements in Kenya and
                    Uganda, supporting core banking applications and their
                    surrounding infrastructure. This involves working across
                    application configuration, production issues, transaction
                    processing, batch operations and Oracle database systems,
                    where understanding how different components interact is
                    essential to resolving complex problems.
                  </p>

                  <p>
                    Beyond enterprise banking, I have a strong interest in
                    applying AI to problems involving complex and interconnected
                    data. I build and explore retrieval systems, knowledge
                    graphs and locally hosted AI architectures, using
                    technologies such as Neo4j, Ollama and Qdrant. My work in
                    this area includes GraphRAG and graph-based approaches to
                    financial intelligence, with an emphasis on understanding
                    relationships within data rather than treating information
                    as isolated documents.
                  </p>

                  <p>
                    Across these areas, I work with a broad range of
                    technologies, including Oracle SQL and PL/SQL, Java, Spring
                    Boot, Python, FastAPI, React and Next.js. I enjoy working
                    across system boundaries — from database structures and
                    backend services to integrations and user-facing
                    applications — and understanding how the pieces come
                    together to form reliable, useful software.
                  </p>
                  <div className="grid gap-x-8 gap-y-3 border-t border-paper/10 pt-5 text-[14px] sm:grid-cols-2">
                    <div>
                      <span className="text-paper/45">Education</span>
                      <p className="mt-0.5 text-paper/80">
                        BSc Mathematics and Computer Science, JKUAT, 2024
                      </p>
                    </div>
                    <div>
                      <span className="text-paper/45">Since</span>
                      <p className="mt-0.5 text-paper/80">
                        February 2025 at E&amp;M Technology House
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          </SectionDrop>

          {/* Expertise */}
          <SectionDrop>
          <section id="expertise" className="border-t border-paper/10">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <h2 className="border-b border-paper/15 pb-0 font-cinzel text-2xl font-medium leading-none text-paper">
                Engineering expertise
              </h2>
              <div className="mt-8 grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
                <div aria-hidden="true" className="hidden lg:block" />
                <div>
                  {expertise.map((group) => (
                    <div
                      key={group.title}
                      className="border-t border-paper/10 py-7 first:border-t-0 first:pt-0 last:pb-0"
                    >
                      <div className="grid gap-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
                        <div>
                          <h3 className="font-cinzel text-xl font-medium text-paper">
                            {group.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-relaxed text-paper/55">
                            {group.intro}
                          </p>
                        </div>
                        <div>
                          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                            {group.capabilities.map((capability) => (
                              <article key={capability.title}>
                                <h4 className="font-calibri underline text-[14px] font-bold text-paper/90">
                                  {capability.title}
                                </h4>
                                <p className="mt-1.5 text-[13px] leading-relaxed text-paper/55">
                                  {capability.description}
                                </p>
                              </article>
                            ))}
                          </div>
                          <div className="mt-6 border-t border-paper/10 pt-3">
                            <span className="mr-3 text-[11px] font-medium uppercase tracking-[0.12em] text-coral/80">
                              Technologies
                            </span>
                            <ul className="inline-flex flex-wrap gap-x-2 text-[12px] leading-relaxed text-paper/50">
                              {group.technologies.map((technology, index) => (
                                <li key={technology}>
                                  {technology}
                                  {index < group.technologies.length - 1
                                    ? " ·"
                                    : ""}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          </SectionDrop>

          {/* Projects */}
          <SectionDrop>
          <section id="projects" className="border-t border-paper/10">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <div className="grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
                <h2 className="col-span-full border-b border-paper/15 pb-0 font-cinzel text-2xl font-medium leading-none text-paper">
                  Selected projects
                </h2>
                <div>
                  <p className="mt-3 text-[14px] leading-relaxed text-paper/55">
                    Case notes on systems I have designed or built, including
                    the problem, architecture and current status.
                  </p>
                </div>
                <div>
                  {/* Featured case study */}
                  <article className="border border-paper/15 bg-night/70 p-5 sm:p-8">
                    <p className="text-[12px] text-coral/90">
                      Featured case study: graph intelligence for
                      anti-money-laundering
                    </p>
                    <h3 className="mt-2 max-w-[22ch] font-serif text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-[1.1] text-paper">
                      Graph-based AML monitoring on Finacle and Oracle
                    </h3>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                      <div className="space-y-7">
                        <div>
                          <h4 className="font-serif text-2xl font-bold text-paper">
                            The problem
                          </h4>
                          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-paper/65">
                            In Finacle, a single posting fans out across many
                            tables. Investigators looking for suspicious account
                            relationships have to reconstruct those links from
                            ledger rows, so layering and fan-in patterns are
                            slow to see and easy to miss.
                          </p>
                          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-paper/65">
                            Also running large joins in large tables becomes a
                            highly resource-intensive operation, so in most
                            times hinders real-time analysis and detection
                          </p>
                        </div>
                        <div>
                          <h4 className="font-serif text-2xl font-bold text-paper">
                            Architecture
                          </h4>
                          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-paper/65">
                            Debezium captures committed changes from any
                            database logs. The changes move through Kafka as
                            ordered events into Neo4j, where accounts,
                            transactions and counterparties are modelled as
                            nodes and relationships. Graph analytics identify
                            suspicious structures, and graph plus vector
                            retrieval lets an LLM explain them in plain
                            language.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-serif text-2xl font-bold text-paper">
                            Engineering decisions
                          </h4>
                          <ul className="mt-2 space-y-2.5">
                            {[
                              "Used log-based change data capture rather than polling windows or end-of-day extracts, allowing the downstream graph to follow committed core banking activity.",
                              "Placed Kafka between Oracle and downstream processing to decouple database change extraction from graph construction and analytical workloads.",
                              "Modelled the graph around Finacle's underlying data structures and posting behaviour, preserving the relationships between accounts, transactions, customers and counterparties.",
                              "Used graph traversal to investigate connected accounts and multi-hop transaction paths, exposing relationships that are difficult to understand from isolated ledger records.",
                              "Analysed AML/CFT typologies including fan-in and fan-out, structuring (smurfing), layering, funnel accounts, rapid movement of funds, circular transactions, transaction velocity and unusual third-party or cross-border flows.",
                              "Designed analysis around transaction direction, value, frequency, velocity, counterparties and temporal relationships to identify potentially suspicious money movement patterns.",
                              "Combined graph traversal with vector retrieval so investigative explanations can draw on both connected transaction evidence and relevant document context.",
                              "Designed the processing flow to reduce dependence on repeated, resource-intensive joins against large core banking transaction tables.",
                            ].map((d) => (
                              <li
                                key={d}
                                className="flex max-w-[64ch] gap-3 text-[15px] leading-relaxed text-paper/65"
                              >
                                <span
                                  aria-hidden
                                  className="mt-[11px] h-px w-3 shrink-0 bg-sun"
                                />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-serif text-2xl font-bold text-paper">
                            Implementation and status
                          </h4>
                          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-paper/65">
                            The work includes the Oracle change-capture design,
                            Kafka event-processing architecture, Finacle-aware
                            Neo4j graph model and graph-based investigation
                            capabilities. The transaction streaming and Neo4j
                            investigation components have been developed
                            separately. Integration of the streaming pipeline
                            with the investigation service, together with the
                            remaining real-time processing work, is ongoing. The
                            overall solution is not yet deployed in a production
                            banking environment.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <SystemDiagram />
                        <div className="border border-paper/15 bg-night/70 px-5 py-5">
                          <h4 className="font-cinzel text-lg font-medium text-paper">
                            Technology
                          </h4>
                          <p className="mt-2 text-[14px] leading-relaxed text-paper/60">
                            Infosys Finacle, Oracle 19c, Debezium, Kafka, Neo4j,
                            graph and vector retrieval, LLM explanation layer.
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>

                  <div className="mt-14">
                    <h3 className="font-cinzel text-2xl font-medium text-paper">
                      Other Projects
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-paper/55">
                      Open any project for the problem, approach, engineering
                      decisions, stack and status.
                    </p>
                    <div className="mt-5">
                      <Projects />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          </SectionDrop>

          {/* Contact */}
          <SectionDrop>
          <section id="contact" className="border-t border-paper/10">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
              <h2 className="border-b border-paper/15 pb-0 font-cinzel text-3xl font-medium leading-none text-paper sm:text-4xl">
                Let’s talk
              </h2>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
                <div>
                  <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-paper/65">
                    Have a project or opportunity in core banking, fintech,
                    applied AI or software engineering? Send me a note.
                  </p>
                  <div className="mt-6">
                    <CopyEmail />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                    <a
                      href="https://github.com/HarunMuriuki"
                      target="_blank"
                      rel="noreferrer"
                      className="text-paper/65 underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://linkedin.com/in/harun-njihia"
                      target="_blank"
                      rel="noreferrer"
                      className="text-paper/65 underline decoration-paper/20 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>

                <div className="border-t border-paper/10 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <ContactForm />
                </div>
              </div>
            </div>
          </section>
          </SectionDrop>
        </main>

        <footer className="border-t border-paper/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-[12px] text-paper/40 sm:px-8">
            <span>© {new Date().getFullYear()} Harun Njihia Muriuki</span>
            <div className="flex items-center gap-4">
              <span>Made in Nairobi, Kenya.</span>
              <a
                href="https://github.com/HarunMuriuki"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="text-paper/45 transition-colors hover:text-paper"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.7 2.32 3.27 1.64.1-.72.4-1.21.72-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.71.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/harun-njihia"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="text-paper/45 transition-colors hover:text-paper"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.7H4.98V9.2h2.95v9.5ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19.02 18.7h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.82V9.2h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.56 1.96 3.56 4.5v5.22Z" />
                </svg>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
