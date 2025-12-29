
import React from 'react';
import { 
  Activity, 
  Database, 
  Zap, 
  BarChart3, 
  Code2, 
  LayoutDashboard, 
  Cloud, 
  Award,
  Terminal,
  Layers,
  Container,
  DatabaseZap,
  Cpu
} from 'lucide-react';
import { Project, TechStack } from './types';

export const PROJECTS: Project[] = [
  { 
    name: "Savra AI", 
    url: "https://savraii.netlify.app/",
    description: "Real-time deal discovery across Jumia, Kilimall, Carrefour and Naivas. Powered by AI to ensure you never overpay again.",
    tags: ["Real-time Data", "AI", "Price Scraping"]
  },
  { 
    name: "Gatitu Portfolio", 
    url: "https://gatituportfolio.netlify.app/",
    description: "Premium personal brand showcase with interactive motion components and high-contrast typography.",
    tags: ["React", "Framer Motion", "Tailwind"]
  },
  { 
    name: "OpenR Analytics", 
    url: "https://openranalytics.netlify.app/",
    description: "Advanced data visualization dashboard for real-time market insights and behavioral tracking.",
    tags: ["D3.js", "Recharts", "API Integration"]
  },
  { 
    name: "Abide AI", 
    url: "https://abideai.netlify.app/",
    description: "Intelligent agent orchestration framework for automated decision workflows and predictive modeling.",
    tags: ["AI", "Python", "WebSockets"]
  },
  { 
    name: "CareerCraft AI", 
    url: "https://careercrafttai.netlify.app/",
    description: "AI-powered platform optimizing career trajectories through smart resume parsing and skill gap analysis.",
    tags: ["Next.js", "Gemini API", "PostgreSQL"]
  },
  { 
    name: "CodeWhisper AI", 
    url: "https://codewhisperai.netlify.app/",
    description: "Real-time code assistant providing context-aware refactoring suggestions and automated documentation.",
    tags: ["LLM", "React", "Node.js"]
  },
  { 
    name: "Vivian AI", 
    url: "https://vivianai.netlify.app/",
    description: "Highly conversational virtual assistant leveraging advanced natural language processing for customer support.",
    tags: ["NLP", "Voice API", "Edge Functions"]
  },
  { 
    name: "Your Fashion BFF", 
    url: "https://yourfashionbff.netlify.app/",
    description: "Personalized style recommendation engine powered by vision AI and trend forecasting algorithms.",
    tags: ["Computer Vision", "Tailwind", "Firebase"]
  },
  { 
    name: "BroBoxers KE", 
    url: "https://broboxerske.netlify.app/",
    description: "Premium e-commerce platform for men's apparel featuring high-performance checkout and inventory sync.",
    tags: ["E-commerce", "Stripe", "Headless CMS"]
  },
  { 
    name: "LuxeTech", 
    url: "https://luxetech.netlify.app/",
    description: "Digital transformation consultancy portal showcasing bespoke software solutions for enterprise clients.",
    tags: ["Typescript", "Redux", "AWS"]
  },
  { 
    name: "Peter Gatitu", 
    url: "https://petergatitu.netlify.app/",
    description: "Minimalist professional profile emphasizing project architectural depth and technical proficiency.",
    tags: ["SPA", "SEO Optimized", "A11y"]
  }
];

export const TECH_STACK: TechStack = {
  streaming: ["Apache Kafka", "Python", "Real-time ETL"],
  data_warehousing: ["Snowflake", "BigQuery", "Data Lake Architecture"],
  orchestration: ["Apache Airflow", "Prefect", "Dagster"],
  analytics_engineering: ["dbt", "SQL", "Data Modeling"],
  programming: ["Python", "SQL", "Jupyter Notebooks"],
  visualization: ["Tableau", "Power BI", "Streamlit"],
  cloud: ["AWS", "GCP", "Azure Data Services"],
  specialties: [
    "Real-time Analytics",
    "Operational Intelligence",
    "Data Quality"
  ]
};

export const TECH_ICONS: Record<string, React.ReactNode> = {
  streaming: <Activity className="w-6 h-6" />,
  data_warehousing: <Database className="w-6 h-6" />,
  orchestration: <Zap className="w-6 h-6" />,
  analytics_engineering: <BarChart3 className="w-6 h-6" />,
  programming: <Code2 className="w-6 h-6" />,
  visualization: <LayoutDashboard className="w-6 h-6" />,
  cloud: <Cloud className="w-6 h-6" />,
  specialties: <Award className="w-6 h-6" />
};

export const CORE_TECH = [
  { name: "Python", icon: <Terminal className="w-10 h-10" />, color: "text-blue-500" },
  { name: "Apache Kafka", icon: <Cpu className="w-10 h-10" />, color: "text-orange-500" },
  { name: "SQL", icon: <DatabaseZap className="w-10 h-10" />, color: "text-indigo-500" },
  { name: "Jupyter", icon: <Layers className="w-10 h-10" />, color: "text-orange-600" },
  { name: "dbt", icon: <BarChart3 className="w-10 h-10" />, color: "text-orange-400" },
  { name: "Docker", icon: <Container className="w-10 h-10" />, color: "text-blue-600" }
];
