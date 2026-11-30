import { useState } from "react";

const certifs = [
  {
    title: "CONVOLUTIONAL NEURAL NETWORKS (CNN)",
    desc: "Deep learning techniques for image recognition, feature extraction, and computer vision systems.",
    provider: "DeepLearning.AI – Coursera",
    image: "/assets/img/cnn.png",
    link: "https://coursera.org/share/b13875cbef2eed6de390f45b0d561027"
  },
  {
    title: "TRANSFORMER-BASED NATURAL LANGUAGE PROCESSING",
    desc: "Implementation of transformer architectures for text understanding, language modeling, and NLP applications.",
    provider: "NVIDIA",
    image: "/assets/img/building-nvidia.png",
    link: "https://learn.nvidia.com/certificates?id=mmgFaQsMQnW_i_Xeqoiwfg#"
  },
  {
    title: "HASHGRAPH DEVELOPER COURSE",
    desc: "Development of decentralized applications using Hashgraph consensus and Hedera network infrastructure.",
    provider: "The Hashgraph Association / Hedera",
    image: "/assets/img/hashgraph.png",
    link: "https://hedera.com"
  },
  {
    title: "FUNDAMENTALS OF DEEP LEARNING",
    desc: "Core deep learning concepts including neural networks, backpropagation, and model optimization using modern frameworks.",
    provider: "NVIDIA",
    image: "/assets/img/fundamentals-nvidia.png",
    link: "https://learn.nvidia.com/certificates?id=q0OY-MHGS420B0f5_D9cGA#"
  },
  {
    title: "APPLICATIONS OF AI FOR ANOMALY DETECTION",
    desc: "Design and deployment of AI models to identify abnormal patterns in data for predictive monitoring and risk detection.",
    provider: "NVIDIA",
    image: "/assets/img/applications-nvidia.png",
    link: "https://learn.nvidia.com/certificates?id=7Q7DvqmHT4ucc-aNuKIdmQ"
  },
  {
    title: "ADOBE PHOTOSHOP",
    desc: "Advanced image editing, photo manipulation, and visual composition for digital and creative projects.",
    provider: "Adobe",
    image: "/assets/img/cnn.png",
    link: "https://adobe.com"
  },
  {
    title: "ADOBE ILLUSTRATOR",
    desc: "Vector-based graphic design for logos, branding systems, icons, and scalable illustrations.",
    provider: "Adobe",
    image: "/assets/img/cnn.png",
    link: "https://adobe.com"
  },
  {
    title: "STATISTICS",
    desc: "Statistical foundations, probability distributions, descriptive statistics, and data analysis techniques.",
    provider: "365 Data Science",
    image: "/assets/img/statistics.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-BA505B061C/"
  },
  {
    title: "ADVANCED SQL FOR DATA ENGINEERING",
    desc: "Advanced SQL queries, data manipulation, database management, and techniques for building efficient data workflows.",
    provider: "365 Data Science",
    image: "/assets/img/advanced_sql.png",
    link: "https://learn.365datascience.com/certificates/CC-504458C4E2/"
  },
  {
    title: "MACHINE LEARNING DEEP DIVE: BUSINESS APPLICATIONS AND CODING WALKTHROUGHS",
    desc: "Practical machine learning concepts, algorithms, model development, and business applications through coding exercises.",
    provider: "365 Data Science",
    image: "/assets/img/ml_deep_dive.png",
    link: "https://learn.365datascience.com/certificates/CC-F17CC12DBF/"
  },
  {
    title: "WEB SCRAPING AND API FUNDAMENTALS IN PYTHON",
    desc: "Extracting data from websites and integrating external APIs using Python for automated data collection.",
    provider: "365 Data Science",
    image: "/assets/img/web_scraping.png",
    link: "https://learn.365datascience.com/certificates/CC-0C09C7A2B2/"
  },
  {
    title: "ADVANCED TIME SERIES ANALYSIS WITH PYTHON",
    desc: "Time series forecasting, trend analysis, seasonality, and statistical modeling using Python.",
    provider: "365 Data Science",
    image: "/assets/img/advanced_time_series.png",
    link: "https://learn.365datascience.com/certificates/CC-5730BB99F9/"
  },
  {
    title: "BUILDING DATA & AI SOLUTIONS ON GOOGLE CLOUD",
    desc: "Developing and deploying data processing and artificial intelligence solutions using Google Cloud services.",
    provider: "365 Data Science",
    image: "/assets/img/building_data_ai.png",
    link: "https://learn.365datascience.com/certificates/CC-94FF93855E/"
  },
  {
    title: "AI MODEL DEPLOYMENT ON AWS",
    desc: "Deploying machine learning and AI models using AWS cloud infrastructure and production deployment workflows.",
    provider: "365 Data Science",
    image: "/assets/img/ai_model_deployment_on_aws.png",
    link: "https://learn.365datascience.com/certificates/CC-B09B5B45AE/"
  },
  {
    title: "FINETUNING WITH LLAMA",
    desc: "Adapting and fine-tuning Llama language models for specialized tasks and domain-specific applications.",
    provider: "365 Data Science",
    image: "/assets/img/finetuning_with_llama.png",
    link: "https://learn.365datascience.com/certificates/CC-08183DC28E/"
  },
  {
    title: "LLM ENGINEERING IN PRACTICE WITH STREAMLIT AND OPENAI",
    desc: "Building practical LLM-powered applications using OpenAI APIs and Streamlit for interactive AI solutions.",
    provider: "365 Data Science",
    image: "/assets/img/llm_engineering_in_practice.png",
    link: "https://learn.365datascience.com/certificates/CC-3F863BDEA4/"
  },
  {
    title: "BUILD CHAT APPLICATIONS WITH OPENAI AND LANGCHAIN",
    desc: "Developing conversational AI applications by integrating OpenAI language models with LangChain.",
    provider: "365 Data Science",
    image: "/assets/img/build_chat_app.png",
    link: "https://learn.365datascience.com/certificates/CC-D35886D998/"
  },
  {
    title: "INTRODUCTION TO AMAZON REDSHIFT",
    desc: "Understanding cloud-based data warehousing, analytical databases, and large-scale data querying with Amazon Redshift.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_amazon_redshift.png",
    link: "https://learn.365datascience.com/certificates/CC-C32D4F3D01/"
  },
  {
    title: "INTRO TO GOOGLE CLOUD",
    desc: "Introduction to Google Cloud infrastructure, core services, cloud computing concepts, and data solutions.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_google_cloud.png",
    link: "https://learn.365datascience.com/certificates/CC-549C6A8F47/"
  },
  {
    title: "INTRO TO MICROSOFT AZURE",
    desc: "Fundamentals of Microsoft Azure, cloud computing services, infrastructure, and enterprise cloud solutions.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_mic_azure.png",
    link: "https://learn.365datascience.com/certificates/CC-5ECEC583F2/"
  },
  {
    title: "ADVANCED MACHINE LEARNING AND AI APPLICATIONS IN FINANCE",
    desc: "Applying advanced machine learning and artificial intelligence techniques to financial data and real-world financial problems.",
    provider: "365 Data Science",
    image: "/assets/img/advanced_ml_ai.png",
    link: "https://learn.365datascience.com/certificates/CC-314C65ADED/"
  },
  {
    title: "AI AGENTS IN PRACTICE",
    desc: "Understanding and implementing AI agents, autonomous workflows, tool integration, and practical agent-based applications.",
    provider: "365 Data Science",
    image: "/assets/img/ai_agents_in_practice.png",
    link: "https://learn.365datascience.com/certificates/CC-2C8AC7E004/"
  },
  {
    title: "BUILD CONVERSATIONAL AI MEMORY WITH LANGGRAPH",
    desc: "Implementing conversational memory and state management in AI applications using LangGraph.",
    provider: "365 Data Science",
    image: "/assets/img/build_convertional_ai_memory.png",
    link: "https://learn.365datascience.com/certificates/CC-FC1AF49B75/"
  },
  {
    title: "CHATGPT FOR DATA SCIENCE",
    desc: "Using ChatGPT to support data analysis, Python programming, problem-solving, and data science workflows.",
    provider: "365 Data Science",
    image: "/assets/img/chatgpt_for_ds.png",
    link: "https://learn.365datascience.com/certificates/CC-5BB7F55C61/"
  },
  {
    title: "INTRODUCTION TO LLAMA",
    desc: "Exploring Meta's Llama language models, their architecture, capabilities, and applications in generative AI.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_llama.png",
    link: "https://learn.365datascience.com/certificates/CC-6C190F66FF/"
  },
  {
    title: "CUSTOMER ANALYTICS IN PYTHON",
    desc: "Analyzing customer behavior, segmentation, purchasing patterns, and business insights using Python.",
    provider: "365 Data Science",
    image: "/assets/img/customer_analytics_in_python.png",
    link: "https://learn.365datascience.com/certificates/CC-9A43AAF9BD/"
  },
  {
    title: "ECONOMETRICS I",
    desc: "Applying statistical and mathematical methods to economic data, regression analysis, and quantitative modeling.",
    provider: "365 Data Science",
    image: "/assets/img/econometrics.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-98812B83B2/"
  },
  {
    title: "STATISTICAL TESTS IN SALES AND MARKETING",
    desc: "Applying statistical hypothesis testing and analytical methods to evaluate sales performance and marketing strategies.",
    provider: "365 Data Science",
    image: "/assets/img/statistical_tests_in_sales.png",
    link: "https://learn.365datascience.com/certificates/CC-FF8E5382D7/"
  },
  {
    title: "MACHINE LEARNING IN EXCEL",
    desc: "Exploring machine learning concepts and predictive analytics through practical applications in Microsoft Excel.",
    provider: "365 Data Science",
    image: "/assets/img/ml_in_excel.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-AF29A77AB6/"
  },
  {
    title: "POWER BI",
    desc: "Creating interactive dashboards, visualizing business data, and transforming datasets into actionable insights using Power BI.",
    provider: "365 Data Science",
    image: "/assets/img/power_bi.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-BA49D487FD/"
  },
  {
    title: "INTRODUCTION TO DAX",
    desc: "Learning Data Analysis Expressions (DAX) to create calculated columns, measures, and advanced calculations in Power BI.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_dax.png",
    link: "https://learn.365datascience.com/certificates/CC-FF4E2BD3EA/"
  },
  {
    title: "ADVANCED MICROSOFT EXCEL",
    desc: "Advanced spreadsheet techniques, data analysis, formulas, functions, and productivity tools in Microsoft Excel.",
    provider: "365 Data Science",
    image: "/assets/img/advanced_mic_excel.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-EF4D408E49/"
  },
  {
    title: "AI APPLICATIONS FOR BUSINESS SUCCESS",
    desc: "Exploring practical artificial intelligence applications to improve business operations, productivity, and decision-making.",
    provider: "365 Data Science",
    image: "/assets/img/ai_app_for_business.png",
    link: "https://learn.365datascience.com/certificates/CC-940A067FC3/"
  },
  {
    title: "INTRO TO CLAUDE CODE FOR DATA ANALYSIS",
    desc: "Using Claude Code to assist with data analysis, automate analytical tasks, and improve programming workflows.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_claude.png",
    link: "https://learn.365datascience.com/certificates/CC-731D4C58B2/"
  },
  {
    title: "HOW TO THINK LIKE A DATA SCIENTIST TO BECOME ONE",
    desc: "Developing analytical thinking, problem-solving approaches, and the fundamental mindset required for a data science career.",
    provider: "365 Data Science",
    image: "/assets/img/how_to_think_like_a_ds.png",
    link: "https://learn.365datascience.com/certificates/CC-6F0DE7AB33/"
  },
  {
    title: "STARTING A CAREER IN DATA SCIENCE: PROJECT PORTFOLIO,RESUME, AND INTERVIEW PROCESS",
    desc: "Preparing for a data science career through portfolio development, CV preparation, and technical interview strategies.",
    provider: "365 Data Science",
    image: "/assets/img/starting_a_career_in_ds.png",
    link: "https://learn.365datascience.com/certificates/CC-2B4106C08F/"
  },
  {
    title: "PYTHON FOR FINANCE",
    desc: "Using Python for financial data analysis, quantitative calculations, automation, and financial modeling.",
    provider: "365 Data Science",
    image: "/assets/img/python_for_finance.png",
    link: "https://learn.365datascience.com/certificates/CC-8BB4D855F5/"
  },
  {
    title: "PYTHON FOR SOCIAL MEDIA ANALYTICS",
    desc: "Analyzing social media data using Python to extract insights, identify trends, and evaluate audience engagement.",
    provider: "365 Data Science",
    image: "/assets/img/python_for_social_media.png",
    link: "https://learn.365datascience.com/certificates/CC-6107CABFA1/"
  },
  {
    title: "INTRODUCTION TO BUSINESS ANALYTICS",
    desc: "Understanding business analytics principles, data-driven decision-making, and analytical approaches to business problems.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_business_ana.png",
    link: "https://learn.365datascience.com/certificates/CC-1F37A06DBD/"
  },
  {
    title: "AI ETHICS",
    desc: "Understanding responsible AI development, algorithmic fairness, transparency, privacy, and ethical considerations in AI systems.",
    provider: "365 Data Science",
    image: "/assets/img/ai_ethics.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-65C52D8AF3/"
  },
  {
    title: "PROJECT MANAGEMENT",
    desc: "Learning project planning, task coordination, resource management, and methodologies for delivering successful projects.",
    provider: "365 Data Science",
    image: "/assets/img/project_management.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-0058867B38/"
  },
  {
    title: "COMMUNICATION AND PRESENTATION SKILLS FOR ANALYSTS AND MANAGERS",
    desc: "Developing professional communication, data storytelling, presentation techniques, and the ability to communicate analytical findings.",
    provider: "365 Data Science",
    image: "/assets/img/communication_presentation_skills.png",
    link: "https://learn.365datascience.com/certificates/CC-CC76C4F339/"
  },
  {
    title: "CREDIT RISK MODELING IN PYTHON",
    desc: "Building credit risk models using Python, statistical techniques, and predictive analytics to assess financial risk.",
    provider: "365 Data Science",
    image: "/assets/img/credit_risk_modeling.png",
    link: "https://learn.365datascience.com/certificates/CC-87FBD27E28/"
  },
  {
    title: "FINANCIAL RATIO ANALYSIS",
    desc: "Evaluating financial performance and business stability using liquidity, profitability, solvency, and efficiency ratios.",
    provider: "365 Data Science",
    image: "/assets/img/financial_ratio.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-300DF89E19/"
  },
  {
    title: "MATH FOR FINANCE",
    desc: "Applying mathematical concepts and quantitative methods to financial calculations, valuation, and financial analysis.",
    provider: "365 Data Science",
    image: "/assets/img/math_for_finance.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-B2390E22F9/"
  },
  {
    title: "PORTFOLIO MANAGEMENT",
    desc: "Understanding investment portfolio construction, asset allocation, diversification, and risk-return optimization.",
    provider: "365 Data Science",
    image: "/assets/img/portfolio_management.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-A611C19A9E/"
  },
  {
    title: "INTRODUCTION TO EQUITY SECURITIES",
    desc: "Exploring equity markets, stocks, securities, investment instruments, and the fundamentals of stock market analysis.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_equity_security.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-BC012A65AF/"
  },
  {
    title: "INVESTMENT BANKING",
    desc: "Understanding investment banking operations, financial markets, corporate finance, and fundamental banking activities.",
    provider: "365 Data Science",
    image: "/assets/img/investment_banking.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-9BA4A5E969/"
  },
  {
    title: "INTRODUCTION TO MANAGEMENT ACCOUNTING",
    desc: "Understanding management accounting principles, cost analysis, budgeting, and financial information for business decisions.",
    provider: "365 Data Science",
    image: "/assets/img/intro_to_management_accounting.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-93D2042BF8/"
  },
  {
    title: "ADVANCED FINANCIAL REPORTING - INVENTORY",
    desc: "Exploring advanced financial reporting principles related to inventory valuation, accounting treatments, and financial statements.",
    provider: "365 Data Science",
    image: "/assets/img/advanced_financial_reporting_inventory.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-A5396486F9/"
  },
  {
    title: "ADVANCED FINANCIAL REPORTING - LONG-TERM LIABILITIES",
    desc: "Understanding the accounting and financial reporting treatment of long-term liabilities and related financial obligations.",
    provider: "365 Data Science",
    image: "/assets/img/advance_financial_reporting.png",
    link: "https://learn.365financialanalyst.com/certificates/CC-701E3D8807/"
  },
  {
    title: "BLOCKCHAIN FOR BUSINESS",
    desc: "Understanding blockchain technology, distributed ledger systems, and their potential applications in business environments.",
    provider: "365 Data Science",
    image: "/assets/img/blockchain_for_business.png",
    link: "https://learn.365datascience.com/certificates/CC-C60DC58BD8/"
  },
];

export default function Certifs() {
  const [activeCertif, setActiveCertif] = useState(null);

  return (
    <>
      <section className="features" id="certifs">
        <div className="features-container">
          <div className="section-header">
            <h2 className="section-title">Certifications</h2>
          </div>

          <div className="features-grid">
            {certifs.map((f, i) => (
              <div
                className="feature-card"
                key={i}
                onClick={() => setActiveCertif(f)}
                style={{ cursor: "pointer" }}
              >
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <p style={{ color: "#fff", fontSize: "0.85rem", opacity: 0.9 }}>
                  {f.provider}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeCertif && (
        <div style={overlayStyle} onClick={() => setActiveCertif(null)}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <h3>{activeCertif.title}</h3>

            <img
              src={activeCertif.image}
              alt={activeCertif.title}
              style={imageStyle}
            />

            <div style={{ marginTop: "1rem" }}>
              <button
                style={buttonStyle}
                onClick={() => window.open(activeCertif.link, "_blank")}
              >
                View Certificate
              </button>

              <button
                style={closeStyle}
                onClick={() => setActiveCertif(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000
};

const modalStyle = {
  background: "#0b0f1a",
  padding: "2rem",
  borderRadius: "12px",
  maxWidth: "600px",
  width: "90%",
  textAlign: "center"
};

const imageStyle = {
  width: "100%",
  borderRadius: "8px",
  margin: "1rem 0"
};

const buttonStyle = {
  background: "#00ffff",
  color: "#000",
  padding: "0.6rem 1.2rem",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "0.5rem"
};

const closeStyle = {
  background: "transparent",
  color: "#fff",
  border: "1px solid #555",
  padding: "0.6rem 1.2rem",
  borderRadius: "6px",
  cursor: "pointer"
};
