// All portfolio content lives here. Components only render it.

export const profile = {
  name: "Manasa Kannemoni",
  headline: "B.Tech CSE (AI & ML) Graduate · Building with Code, Data & AI",
  tagline: "Fresher who turns ideas into working, intelligent products.",
  location: "Hyderabad, Telangana, India",
  shortLocation: "Hyderabad, Telangana",
  email: "kannemonimanasa72@gmail.com",
  github: "https://github.com/manasa1134",
  linkedin: "https://www.linkedin.com/in/manasa-kannemoni-902921300/",
  rotating: ["Python", "SQL", "AI/ML", "Web", "Cybersecurity basics", "Networking"],
  about:
    "Computer Science graduate specialising in Artificial Intelligence and Machine Learning with hands-on internship experience. I enjoy cleaning and understanding data, building interactive dashboards and web apps, and integrating AI-powered features into real applications. Knowledge of Python, SQL, Java, HTML, CSS and JavaScript, plus basic Cybersecurity and Networking concepts, backed by Cisco certifications. Strong analytical thinking, problem-solving and adaptability with a commitment to continuous learning.",
} as const;

export const navSections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 8.2, decimals: 1, suffix: "", label: "CGPA (B.Tech)" },
  { value: 10, decimals: 0, suffix: "+", label: "Projects" },
  { value: 3, decimals: 0, suffix: "", label: "Internships / Simulations" },
  { value: 4, decimals: 0, suffix: "", label: "Certifications" },
] as const;

export const skillGroups = [
  { title: "Programming", skills: ["Python", "SQL", "Java"] },
  { title: "Web", skills: ["HTML", "CSS", "JavaScript"] },
  {
    title: "Data & Analytics",
    skills: [
      "Pandas",
      "NumPy",
      "Excel",
      "Data Cleaning",
      "EDA",
      "Power BI",
      "DAX",
      "Matplotlib",
      "Plotly",
      "KPI Reporting",
    ],
  },
  {
    title: "AI & ML",
    skills: [
      "Machine Learning Fundamentals",
      "Scikit-learn",
      "Random Forest",
      "YOLOv8",
      "OpenCV",
      "Google Gemini API",
      "Claude API",
      "Generative AI",
      "AI-Powered Application Development",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Streamlit",
      "FastAPI",
      "Jupyter Notebook",
      "n8n",
      "NocoDB",
    ],
  },
  {
    title: "Networking & Security",
    skills: [
      "TCP/UDP/IP",
      "Routing",
      "Switching",
      "Wireless (Wi-Fi, LTE, Bluetooth)",
      "Cybersecurity basics",
    ],
  },
  { title: "AI Tools", skills: ["ChatGPT", "Claude", "Microsoft Copilot"] },
  {
    title: "Soft Skills",
    skills: ["Communication", "Teamwork", "Problem-solving", "Adaptability", "Analytical thinking"],
  },
] as const;

/** Short words shown on the 3D sphere (the full list is in the chips below it). */
export const sphereWords = [
  "Python",
  "SQL",
  "Java",
  "HTML",
  "CSS",
  "JavaScript",
  "Pandas",
  "NumPy",
  "Excel",
  "EDA",
  "Power BI",
  "DAX",
  "Matplotlib",
  "Plotly",
  "Scikit-learn",
  "Random Forest",
  "YOLOv8",
  "OpenCV",
  "Gemini API",
  "Claude API",
  "Generative AI",
  "Git",
  "GitHub",
  "VS Code",
  "Streamlit",
  "FastAPI",
  "Jupyter",
  "n8n",
  "NocoDB",
  "TCP/IP",
  "Routing",
  "Switching",
  "Cybersecurity",
  "ChatGPT",
  "Copilot",
  "Machine Learning",
] as const;

export const experience = [
  {
    role: "Intern",
    org: "3Skills",
    period: "Oct 2026 – Dec 2026",
    place: "Remote",
    points: [
      "Analysed a 15,000-record e-commerce dataset for sales trends, customer purchasing patterns, discounts and profitability.",
      "Performed data cleaning, preprocessing and EDA using Python, Pandas and Excel.",
      "Built an interactive Power BI dashboard with KPIs and DAX measures.",
      "Independently integrated AI-powered features into analytics applications for interactive data exploration and automated insight generation.",
    ],
  },
  {
    role: "Tata iQ – GenAI Powered Data Analytics Job Simulation",
    org: "Forage",
    period: "Completed 16 August 2025",
    place: "",
    points: [
      "Did EDA with Generative AI tools to assess data quality and risk indicators.",
      "Proposed a no-code predictive modelling framework for customer delinquency risk.",
      "Designed an AI-driven collections strategy using agentic AI and automation with ethical AI, compliance and scalability considerations.",
    ],
  },
  {
    role: "AI-ML Virtual Internship",
    org: "Eduskills (Google Developers)",
    period: "Apr 2025 – Jun 2025",
    place: "Remote",
    points: [
      "Built ML models in Python reaching 85%+ accuracy on multimedia datasets of 50k+ entries using preprocessing and feature engineering.",
      "Streamlined training pipelines, cutting training time by 25%.",
    ],
  },
] as const;

export type ProjectCategory = "Internship" | "Personal" | "Academic";
export const projectFilters = ["All", "Internship", "Personal", "Academic"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  metric: string;
  tech: readonly string[];
  github: string;
}

export const projects: readonly Project[] = [
  {
    title: "AI-Enhanced Retail Sales & Profit Analysis",
    category: "Internship",
    description:
      "Streamlit KPI dashboard with a Gemini-powered AI chatbot for business insights and a Random Forest sales forecast.",
    metric: "3-month sales forecast",
    tech: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly", "Scikit-learn", "Gemini API"],
    github: "https://github.com/manasa1134/AI-Enhanced-Retail-Sales-Profit-Analysis",
  },
  {
    title: "E-Commerce Sales Analytics AI Dashboard",
    category: "Internship",
    description:
      "15,000+ records with SQL analysis, KPI tracking, RFM segmentation, discount analysis, forecasting and an AI chatbot.",
    metric: "₹4,93,84,840 total sales · ₹73,77,771 profit",
    tech: [
      "Python",
      "Pandas",
      "SQL",
      "FastAPI",
      "Streamlit",
      "Plotly",
      "Gemini API",
      "HTML/CSS/JS",
    ],
    github: "https://github.com/manasa1134/E-Commerce-Sales-Analytics-AI-Dashboard",
  },
  {
    title: "AI-Powered Supply Chain & Inventory Intelligence",
    category: "Internship",
    description:
      "15,000 records in a revenue, profit, stock and shipping dashboard with reorder-gap and demand estimation.",
    metric: "32 out-of-stock records · 4,502 delayed deliveries found",
    tech: ["Python", "Pandas", "Excel", "Streamlit", "Plotly", "SQL", "Power BI"],
    github: "https://github.com/manasa1134/AI-Powered-Supply-Chain-Inventory-Intelligence",
  },
  {
    title: "Retail Sales Forecasting & Demand Dashboard",
    category: "Internship",
    description:
      "Interactive filters, trend comparisons and a demand outlook, with Excel/CSV upload.",
    metric: "25,000 records",
    tech: ["HTML", "CSS", "JavaScript", "Excel"],
    github: "https://github.com/manasa1134/Retail-sales-forecasting",
  },
  {
    title: "Help Desk Ticket Analysis – AI Agent",
    category: "Personal",
    description:
      "Power BI dashboard plus an AI workflow using n8n, NocoDB and Claude that answers natural-language questions with charts, validated against Python/Power BI.",
    metric: "66,691 tickets analysed · 14 offline tests passed",
    tech: ["Python", "Pandas", "Power BI", "n8n", "NocoDB", "Claude API", "QuickChart"],
    github: "https://github.com/manasa1134/Help-Desk-Ticket-Analysis-AI-Agent",
  },
  {
    title: "Uber Rides India – Analytics",
    category: "Personal",
    description:
      "99,997 ride records in a Streamlit dashboard with a Random Forest 7-day demand forecast (MAE/RMSE evaluated).",
    metric: "86.1% completion rate · ₹1,12,60,504 fare revenue",
    tech: ["Python", "Pandas", "Streamlit", "Scikit-learn", "Plotly", "Gemini API"],
    github: "https://github.com/manasa1134/Uber-Rides-India-Analytics-AI",
  },
  {
    title: "Cyber Attack Prediction: From Traditional ML to Generative AI",
    category: "Academic",
    description:
      "Educational cyberattack prediction app using Random Forest on synthetic data, exploring SVM, neural networks and GenAI for security analysis.",
    metric: "Random Forest on synthetic data",
    tech: ["Python", "Scikit-learn", "Streamlit"],
    github:
      "https://github.com/manasa1134/Cyber-Attack-Prediction-From-Traditional-Machine-Learning-to-Generative-Artificial-Intelligence",
  },
  {
    title: "Intelligent Video Surveillance System",
    category: "Academic",
    description:
      "Object detection on uploaded videos with a Streamlit dashboard: annotated frames, confidence scores, timestamped events, review-zone flagging and CSV export.",
    metric: "YOLOv8 + OpenCV detection",
    tech: ["Python", "OpenCV", "YOLOv8", "Streamlit", "Pandas"],
    github: "https://github.com/manasa1134/Intelligent-Video-Surveillance-System",
  },
  {
    title: "Women Safety System",
    category: "Academic",
    description:
      "Incident analytics dashboard on a synthetic dataset with filters, KPIs, auto-generated observations and CSV export.",
    metric: "Incident analytics dashboard",
    tech: ["Python", "Streamlit", "Pandas", "NumPy", "HTML/CSS/JS"],
    github: "https://github.com/manasa1134/Women-Safety-System",
  },
];

export const education = [
  {
    school: "ACE Engineering College",
    course: "B.Tech in Computer Science and Engineering (AI & ML)",
    year: "2026",
    score: "CGPA 8.2",
  },
  {
    school: "Vatsalya Institute of Science and Technology",
    course: "Diploma in Electrical and Electronics Engineering",
    year: "2023",
    score: "Score 8.04",
  },
  { school: "Z.P.H.S", course: "SSC", year: "2020", score: "GPA 10.0" },
] as const;

export const certifications = [
  "Cisco Python Essentials",
  "Cisco Introduction to Cybersecurity",
  "Cisco Networking Certification",
  "Cybersecurity Analyst",
] as const;