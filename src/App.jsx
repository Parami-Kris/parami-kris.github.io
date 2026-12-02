import { useEffect, useState } from 'react';
import './styles/globals.css';

// ---------------------------------------------------------------------------
// Links
// ---------------------------------------------------------------------------
const EMAIL = 'paramikris@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/parami-kris/';
const GITHUB = 'https://github.com/Parami-Kris/';
// Drop your resume into public/ (e.g. public/Parami_Krishnamurthy_Resume.pdf)
// and set this to its path, e.g. '/Parami_Krishnamurthy_Resume.pdf'.
// The "Resume PDF" button stays hidden while this is empty.
const RESUME_PDF = '';

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
const Icon = ({ d, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    {[].concat(d).map((p, i) => <path key={i} fillRule="evenodd" d={p} />)}
  </svg>
);

const icons = {
  github: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8',
  linkedin: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
  mail: 'M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z',
  external: [
    'M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5',
    'M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0z',
  ],
  code: 'M5.854 4.854a.5.5 0 1 0-.708-.708l-3.5 3.5a.5.5 0 0 0 0 .708l3.5 3.5a.5.5 0 0 0 .708-.708L2.707 8zm4.292 0a.5.5 0 0 1 .708-.708l3.5 3.5a.5.5 0 0 1 0 .708l-3.5 3.5a.5.5 0 0 1-.708-.708L13.293 8z',
  spark: 'M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z',
  cloud: 'M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383',
  play: 'm11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393',
  file: 'M4 0h5.293A1 1 0 0 1 10 .293L13.707 4a1 1 0 0 1 .293.707V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2m5.5 1.5v2a1 1 0 0 0 1 1h2zM4.5 8a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1z',
};

const LinkButton = ({ href, icon, children, primary = false }) => (
  <a
    className={`btn ${primary ? 'btn-primary' : 'btn-secondary'}`}
    href={href}
    {...(href.startsWith('#') || href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
  >
    {icon && <Icon d={icons[icon]} />}
    <span>{children}</span>
  </a>
);

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------
const projects = [
  {
    title: 'Finvest',
    context: 'HackUCD × Stripe hackathon · team of 4 · October 2026',
    summary:
      'Ask a money question in plain English, such as "€300 a month for 8 years: where should it go?", and see what that money would have become on real market data since 2010, after Irish tax and inflation, and how risky the ride was.',
    image: '/projects/finvest.jpg',
    imageAlt: 'Finvest home page: "Make the next €100 count."',
    video: '/projects/finvest-demo.mp4',
    videoLength: '2:39',
    live: 'https://finvest-analyser.onrender.com/',
    liveNote: 'may take ~30s to wake up',
    tags: ['Python', 'FastAPI', 'LLM routing', 'RAG', 'Monte Carlo', 'scikit-learn', 'Stripe'],
    details: [
      'LLM router (Gemini via OpenRouter) sends each question to one of 5 routes: plan comparison, ETF risk, live market data, a tax knowledge base, or out of scope. Regex guardrails run first, with a keyword fallback if the LLM is down.',
      'RAG over our own sourced tax notes (all-MiniLM-L6-v2 embeddings via fastembed / ONNX Runtime, cosine-similarity search), falling back to a Google search of official Irish sites (SerpAPI) when the notes don\'t cover a question.',
      'Backtests 10 options on monthly data since 2010, then runs a 5,000-path bootstrap of reshuffled market history for worst-case outcomes (VaR/CVaR), the chance of a loss and the biggest drop along the way.',
      'Gradient Boosting Regressor (scikit-learn), trained on 13 ETFs\' daily prices, forecasts next month\'s volatility.',
      'Grounded output: the LLM writes a plain-English summary, and every euro figure in it is checked against the calculator before it is shown.',
      'Stripe Checkout for a Pro subscription, webhooks that upgrade the account once payment goes through, and invoicing (test mode). User accounts with secure password storage; deployed on Render with a TiDB Cloud database.',
    ],
  },
  {
    title: 'AI Talent Intelligence Platform',
    context: 'Personal project · July – August 2026',
    summary:
      'Ranks job candidates against a job description and explains why, with a recruiter review step before any decision is final. Job seekers get a skills-gap analysis and personalised job recommendations.',
    flow: ['Resume + JD', 'Docling parse', 'Gemini scoring', 'LangGraph ranking', 'Recruiter review'],
    live: 'https://parami-kris.github.io/AI-Talent-Intelligence-Platform/',
    code: 'https://github.com/Parami-Kris/AI-Talent-Intelligence-Platform',
    tags: ['FastAPI', 'React', 'TypeScript', 'LangGraph', 'Gemini', 'MySQL', 'pytest'],
    details: [
      'Full-stack recruiting platform (FastAPI, React/TypeScript, MySQL) using Docling + Gemini for resume/JD parsing and evidence-backed candidate ranking, plus qualification-gap analysis, multi-candidate comparison and CSV export.',
      'LangGraph-orchestrated ranking pipeline with a human-in-the-loop review checkpoint; state is persisted to MySQL so recruiter decisions survive process restarts.',
      'Job search aggregating live listings (SerpApi) with LLM query expansion (Groq), plus a recommendation layer that weights each candidate\'s view/apply/like activity, so it can suggest jobs even with no search keyword.',
      'Synthetic benchmark suite, wired into pytest, that checks ranking correctness across eligibility gating, job-hopper detection and edge-case fallbacks.',
    ],
  },
  {
    title: 'Natural-Language Query Portal for SQL',
    context: 'Built for an event organiser · April – May 2025',
    summary:
      'Lets event admins ask questions of a live database in plain English instead of digging through spreadsheets, with three layers of checks so only safe, read-only queries ever run.',
    flow: ['Admin question', 'Claude → SQL', 'Statement guard', 'EXPLAIN validation', 'Read-only MySQL'],
    live: 'https://query-ssr.netlify.app/',
    liveNote: 'login required',
    code: 'https://github.com/Parami-Kris/render-backend/',
    tags: ['Claude API', 'Flask', 'MySQL', 'Embeddings', 'Docker', 'GitHub Actions'],
    details: [
      'Natural-language-to-SQL engine (Claude API, Flask) executed against a live MySQL database through a 3-layer defence: a statement guard, EXPLAIN-based schema validation, and a read-only database user.',
      'Question-level caching and rate limiting (Flask-Limiter) to control API cost and abuse, plus a semantic-search fallback (sentence-transformer embeddings) for free-text queries and a /dashboard endpoint for aggregate stats.',
      'Containerised and deployed to Hugging Face Spaces through GitHub Actions CI/CD; used to query ~500 groups and ~1,000 attendees.',
    ],
  },
  {
    title: 'Market Copilot',
    context: 'Personal project · August 2026 – present',
    summary:
      'An investing research assistant: answers from its own knowledge base, scores risk with a trained model, and only searches the web when it isn\'t confident, instead of guessing.',
    flow: ['Question', 'LangGraph router', 'Knowledge base / risk model / web search', 'Plain-English answer'],
    code: 'https://github.com/Parami-Kris/market-copilot',
    tags: ['LangGraph', 'FastAPI', 'React', 'Chroma', 'Gradient Boosting', 'SerpApi'],
    details: [
      'LangGraph agent routes each query across a local vector knowledge base (Chroma), a trained risk model and a web-search fallback (SerpApi), escalating to web search only when retrieval confidence falls below a calibrated threshold.',
      'Gradient-boosting risk model trained on ~120K rows of historical market data with a time-based train/test split, beating a naive baseline; an LLM explains each score in plain English.',
      'Walk-forward backtester (no look-ahead, transaction costs modelled) compares strategies out-of-sample against buy-and-hold; live quotes from the Firstock API and fundamentals from yfinance.',
    ],
  },
  {
    title: 'Alzheimer\'s Diagnosis & Progression (ADNI)',
    context: 'Final-year project · August 2024 – March 2025',
    summary:
      'Classifies patients as cognitively normal, mildly impaired or Alzheimer\'s from multimodal clinical data, and estimates how soon mild impairment may progress. Deep learning on raw MRI was tested, gave no gain, and was left out.',
    flow: ['ADNI data', 'LightGBM classifier', 'Survival model', 'Streamlit app'],
    live: 'https://drive.google.com/file/d/1AgF2NKZiPs1RHWf8h3YvC16WyKJr3z4y/view?usp=drive_link',
    liveLabel: 'Report',
    tags: ['LightGBM', 'Survival analysis', 'CNNs', 'Streamlit'],
    details: [
      'LightGBM classifier on multimodal ADNI data (MRI-derived measurements, CSF biomarkers, PET, genetic risk markers) for 3,182 patients: 67% accuracy under patient-level 5-fold cross-validation, against a 44% majority-class baseline.',
      'Survival-analysis model estimating time-to-progression for patients with mild cognitive impairment, trained and validated on 1,279 patient records.',
      'Benchmarked 2D and 3D CNNs on raw MRI scans against the tabular model, found no accuracy gain, and did not adopt them. Final models served through a Streamlit app.',
    ],
  },
];

const experience = [
  {
    title: 'AI Engineer Consultant',
    note: 'promoted from AI Intern',
    company: 'Infiswift Technologies',
    location: 'Pune, India',
    period: 'Feb 2026 – Aug 2026',
    summary:
      'Built an LLM pipeline that turns technical PDF blueprints into structured data, and the AWS infrastructure that runs the automation behind it.',
    details: [
      'AI extraction pipeline (LangGraph, Google Gemini, Docling) that parses complex technical PDF blueprints into validated structured JSON (layout geometry, equipment metadata, numeric parameters) for downstream automation.',
      'Python desktop automation (Pywinauto, Pandas) on Windows EC2 that drives legacy GUI applications, with AMI/userdata bootstrap so workers start with environment, credentials and run config already in place.',
      'Integrated EC2 workers with backend services via AWS SQS (async job lifecycle), S3 (inputs/outputs) and MySQL (state and results); built a Jenkins test pipeline to catch bugs before deployment.',
      'Automated alerting (AWS Lambda, DynamoDB, CloudWatch, SNS) that flags application errors, crashes and unresponsive endpoints in Slack, designed so a real outage raises exactly one alert: no floods of duplicates, no silent misses.',
    ],
  },
  {
    title: 'Junior AI Developer',
    company: 'SEnergy',
    location: 'Chennai, India',
    period: 'Aug 2025 – Jan 2026',
    summary: 'Built and backtested machine-learning models and trading algorithms on live market data.',
    details: [
      'Python algorithms and ML models for trading systems, covering data collection, preprocessing, modelling, debugging, backtesting and hyperparameter tuning.',
      'Real-time storage and retrieval with MySQL (phpMyAdmin) and KeyDB via Redis.',
      'Pipeline that pulled live trade data through APIs and generated paper trades from the responses.',
    ],
  },
  {
    title: 'Data Analytics Intern',
    company: 'CoEZET, IIT Madras',
    location: 'Chennai, India',
    period: 'Jun 2024',
    summary: 'Analysed 15 months of toll-plaza traffic data across India to find the best corridors for zero-emission trucks.',
    details: [
      'Statistical analysis of toll-plaza traffic in KNIME to identify the top N corridors for introducing zero-emission trucks.',
      'Removed outliers and duplicates, used cross joins to filter plazas by approximate distance, and visualised traffic by vehicle category in Power BI.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Sacred Seva Foundation (NGO)',
    location: 'Mumbai, India',
    period: 'Dec 2023 – Mar 2024',
    summary: 'Built the NGO\'s responsive website, including volunteer sign-up.',
    link: 'https://sacredseva.org/',
    details: [
      'React website presenting the NGO\'s mission, projects and initiatives.',
      'Volunteer sign-up forms and a responsive layout that works on any device.',
    ],
  },
  {
    title: 'Data Science Intern',
    company: 'Infiswift Technologies',
    location: 'Pune, India',
    period: 'Jun 2023',
    summary: 'Predicted air quality from weather data and prototyped YOLO object detection.',
    details: [
      'Cleaned and preprocessed a large weather dataset for AQI prediction.',
      'Trained and tuned several ML models (Randomized Search); best R² of 0.62.',
      'Implemented YOLO for real-time object detection in images and video.',
    ],
  },
];

// `core` = what I use most and can go deep on; `more` = also comfortable with.
const skills = [
  {
    group: 'AI & ML',
    tone: 'blue',
    icon: 'spark',
    blurb: 'LLM apps, agents and classic ML, with the checks that make them trustworthy.',
    core: ['Machine learning', 'Deep learning', 'NLP', 'Generative AI', 'LLMs', 'LangGraph', 'RAG', 'Prompt engineering', 'Guardrails & human review'],
    more: ['Gradient boosting', 'Embeddings', 'LSTM / attention', 'Autoencoders', 'YOLO', 'TensorFlow', 'scikit-learn'],
  },
  {
    group: 'Engineering',
    tone: 'violet',
    icon: 'code',
    blurb: 'Full-stack: Python services behind React front ends, with tests.',
    core: ['Python', 'FastAPI', 'React', 'TypeScript', 'pytest', 'HTML/CSS', 'Data structures & algorithms'],
    more: ['Flask', 'JavaScript', 'REST APIs', 'Docling', 'OOP'],
  },
  {
    group: 'Cloud & data',
    tone: 'green',
    icon: 'cloud',
    blurb: 'Shipping and running it: AWS, containers, CI/CD and monitoring.',
    core: ['AWS (EC2, S3, SQS, Lambda)', 'Docker', 'CI/CD', 'Git', 'MySQL', 'Power BI', 'KNIME'],
    more: ['Jenkins', 'GitHub Actions', 'CloudWatch / SNS', 'DynamoDB', 'Redis', 'Hugging Face Spaces'],
  },
];

const nav = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------
const Details = ({ label, items }) => (
  <details className="details">
    <summary>{label}</summary>
    <ul>
      {items.map((d, i) => <li key={i}>{d}</li>)}
    </ul>
  </details>
);

const Flow = ({ steps }) => (
  <ol className="flow" aria-label="Pipeline overview">
    {steps.map((s) => <li key={s}>{s}</li>)}
  </ol>
);

function ProjectCard({ p }) {
  const [showVideo, setShowVideo] = useState(false);
  return (
    <article className="project">
      <div className="project-media">
        {showVideo && p.video ? (
          <video src={p.video} poster={p.image} controls autoPlay playsInline />
        ) : p.image ? (
          <img src={p.image} alt={p.imageAlt} loading="lazy" />
        ) : (
          <Flow steps={p.flow} />
        )}
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p className="meta">{p.context}</p>
        <p className="summary">{p.summary}</p>
        <div className="actions">
          {p.live && (
            <LinkButton href={p.live} icon="external" primary>
              {p.liveLabel || 'Live demo'}
            </LinkButton>
          )}
          {p.video && (
            <button type="button" className="btn btn-secondary" onClick={() => setShowVideo((v) => !v)}>
              <Icon d={icons.play} />
              <span>{showVideo ? 'Show screenshot' : `Watch demo (${p.videoLength})`}</span>
            </button>
          )}
          {p.code && <LinkButton href={p.code} icon="code">Code</LinkButton>}
        </div>
        {p.liveNote && <p className="hint">Live demo {p.liveNote}.</p>}
        <ul className="tags">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <Details label="How it works" items={p.details} />
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
// Which nav section is on screen: the last one whose top has passed just
// below the sticky bar, or the last section once you hit the bottom of the page.
function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) return setActive(ids[ids.length - 1]);
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);
  return active;
}

const navIds = nav.map(([, href]) => href.slice(1));

export default function App() {
  const active = useActiveSection(navIds);
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a href="#top" className="brand">Parami Krishnamurthy</a>
          <nav aria-label="Sections">
            {nav.map(([label, href]) => {
              const on = active === href.slice(1);
              return (
                <a key={href} href={href} className={on ? 'active' : undefined} aria-current={on ? 'location' : undefined}>
                  {label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <h1>
            Parami Krishnamurthy <span className="role">— AI Engineer</span>
          </h1>
          <p className="lede">
            I build LLM systems that run in production: extraction pipelines, agents and the AWS
            infrastructure around them. MSc Advanced AI @ UCD.
          </p>
          <div className="actions">
            <LinkButton href="#projects" primary>View projects</LinkButton>
            {RESUME_PDF && <LinkButton href={RESUME_PDF} icon="file">Resume PDF</LinkButton>}
            <LinkButton href={GITHUB} icon="github">GitHub</LinkButton>
            <LinkButton href={LINKEDIN} icon="linkedin">LinkedIn</LinkButton>
          </div>
          <p className="availability">
            <span className="dot" aria-hidden="true" />
            Open to AI/ML engineering roles in Ireland: part-time now, full-time from May 2027.
          </p>
        </section>

        <section id="projects" className="wrap section">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
          </div>
        </section>

        <section id="experience" className="wrap section">
          <h2>Experience</h2>
          <ol className="jobs">
            {experience.map((e) => (
              <li key={`${e.company}-${e.period}`} className="job">
                <div className="job-head">
                  <div>
                    <h3>{e.title}</h3>
                    <p className="meta">
                      {e.link ? (
                        <a href={e.link} target="_blank" rel="noopener noreferrer">{e.company}</a>
                      ) : e.company}
                      {' · '}{e.location}
                      {e.note && <> · {e.note}</>}
                    </p>
                  </div>
                  <p className="period">{e.period}</p>
                </div>
                <p className="summary">{e.summary}</p>
                <Details label="Details" items={e.details} />
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="wrap section">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className={`skill-card tone-${g.tone}`}>
                <div className="skill-head">
                  <span className="skill-icon"><Icon d={icons[g.icon]} size={18} /></span>
                  <h3>{g.group}</h3>
                </div>
                <p className="skill-blurb">{g.blurb}</p>
                <ul className="skill-core">
                  {g.core.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <p className="skill-more">
                  <span>Also</span> {g.more.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="wrap section">
          <h2>Education</h2>
          <ul className="edu">
            <li>
              <div>
                <h3>MSc Advanced Artificial Intelligence</h3>
                <p className="meta">University College Dublin</p>
              </div>
              <p className="period">Sep 2026 – Aug 2027</p>
            </li>
            <li>
              <div>
                <h3>B.Tech Artificial Intelligence and Data Science</h3>
                <p className="meta">Easwari Engineering College, Anna University · GPA 8.35/10</p>
              </div>
              <p className="period">Aug 2021 – Mar 2025</p>
            </li>
          </ul>
        </section>

        <section id="contact" className="wrap section">
          <h2>Contact</h2>
          <p className="lede">
            I'm looking for AI/ML engineering roles in Ireland. I can work up to 20 hours a week
            alongside my MSc now, and full-time from May 2027.
          </p>
          <div className="actions">
            <LinkButton href={`mailto:${EMAIL}`} icon="mail" primary>{EMAIL}</LinkButton>
            <LinkButton href={LINKEDIN} icon="linkedin">LinkedIn</LinkButton>
            <LinkButton href={GITHUB} icon="github">GitHub</LinkButton>
          </div>
        </section>
      </main>

      <footer className="wrap footer">© {new Date().getFullYear()} Parami Krishnamurthy</footer>
    </>
  );
}
