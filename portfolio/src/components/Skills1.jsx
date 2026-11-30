
import React from 'react';

const Skills1 = () => {
  const skillGroups = [
    {
      title: 'Languages & Frameworks',
      skills: [
        ['Python', 95],
        ['JavaScript / TypeScript', 90],
        ['React.js / Node.js / NestJS', 90],
        ['Java / C', 85],
        ['PHP / Symfony', 80],
        ['HTML / CSS', 90],
        ['SQL / PL/SQL', 85],
      ],
    },
    {
      title: 'Platforms & Tools',
      skills: [
        ['Git / GitHub / GitHub Actions', 95],
        ['FastAPI / Swagger', 85],
        ['PostgreSQL / MongoDB / Neo4j', 85],
        ['NoSQL / Prisma / Redis', 85],
        ['Docker / Docker Compose / Nginx', 85],
        ['Linux', 80],
        ['Bootstrap / Tailwind CSS', 85],
        ['Power BI', 80],
        ['Kafka', 70],
        ['Prometheus / Grafana / Sentry', 75],
        ['Stripe', 75],
      ],
    },
    {
      title: 'Design & AI',
      skills: [
        ['UI/UX Design', 85],
        ['Adobe Photoshop / Illustrator', 80],
        ['SDXL + LoRA', 80],
        ['BERT / TunBERT', 80],
      ],
    },
    {
      title: 'AI Domains',
      skills: [
        ['Multimodal AI', 85],
        ['Recommendation Systems', 75],
        ['Natural Language Processing (NLP)', 85],
        ['Time Series Forecasting', 85],
        ['Sentiment Analysis', 80],
        ['RAG', 85],
        ['LangChain / LangGraph', 80],
        ['LLM Agents', 80],
        ['Prompt Engineering', 85],
        ['Conversational AI', 85],
      ],
    },
  ];

  const renderSkill = (name, percentage) => (
    <div className="progress mb-3" key={name}>
      <span className="skill">
        <span style={{ fontSize: '15px' }}>{name}</span>
        <i className="val" style={{ fontSize: '15px' }}>{percentage}%</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar bg-primary"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="skills section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p>
          Core competencies across programming, technologies, design, and
          advanced AI domains
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row skills-content skills-animation">

          {/* Column 1: Languages & Frameworks */}
          <div className="col-lg-4">
            <h5 className="mb-3">{skillGroups[0].title}</h5>
            {skillGroups[0].skills.map(([name, percentage]) =>
              renderSkill(name, percentage)
            )}

            <h5 className="mb-3 mt-4">{skillGroups[2].title}</h5>
            {skillGroups[2].skills.map(([name, percentage]) =>
              renderSkill(name, percentage)
            )}
          </div>

          {/* Column 2: Platforms & Tools */}
          <div className="col-lg-4">
            <h5 className="mb-3">{skillGroups[1].title}</h5>
            {skillGroups[1].skills.map(([name, percentage]) =>
              renderSkill(name, percentage)
            )}
          </div>

          {/* Column 3: Design & AI / AI Domains */}
          <div className="col-lg-4">
            <h5 className="mb-3">{skillGroups[3].title}</h5>
            {skillGroups[3].skills.map(([name, percentage]) =>
              renderSkill(name, percentage)
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills1;
