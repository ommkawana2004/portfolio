export type SkillLevel = 'Core Focus' | 'Practicing' | 'Learning' | 'Exploring';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'blue' | 'purple' | 'emerald' | 'indigo' | 'pink' | 'amber';
  iconName:
    | 'Database'
    | 'Code2'
    | 'Table2'
    | 'Sigma'
    | 'BarChart3'
    | 'Workflow'
    | 'Sparkles';
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  statusNote: string;
  description: string;
  technologies: string[];
  keyInsights: string[];
  deliverables: string[];
  thumbnailVariant: 'sales' | 'segmentation' | 'financial' | 'cleaning' | 'bi';
  githubUrl: string;
  liveDemoUrl: string;
}

export interface JourneyMilestone {
  id: string;
  step: string;
  title: string;
  focusArea: string;
  description: string;
  tools: string[];
  status: 'Completed Foundation' | 'Active Focus' | 'Ongoing Growth';
}

export interface ServiceCapability {
  id: string;
  title: string;
  description: string;
  tools: string[];
  iconName:
    | 'Sparkles'
    | 'SearchCode'
    | 'FileSpreadsheet'
    | 'DatabaseZap'
    | 'PieChart'
    | 'FileBarChart2'
    | 'LineChart'
    | 'Bot';
}

export const PORTFOLIO_CONFIG = {
  personal: {
    name: 'Om Makwana',
    age: 22,
    role: 'Data Analyst / Aspiring Data Scientist',
    headlineRoleLine: 'Data Analyst | Python | SQL | Power BI | AI',
    tagline: 'Turning Raw Data into Smart Decisions.',
    heroSubtitle:
      'I transform raw data into meaningful insights, interactive dashboards, and smarter business decisions.',
    college: 'IAR University, Gandhinagar',
    location: 'Gandhinagar, Gujarat, India',
    photoHd: '/images/om-makwana-hd.webp',
    photo4k: '/images/om-makwana-4k.jpg',
    // Real contact information & editable social placeholders
    phoneDisplay: '+91 9426231338',
    whatsappUrl:
      'https://wa.me/919426231338?text=Hello%20Om%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
    email: '826458om@gmail.com',
    mailtoUrl:
      'mailto:826458om@gmail.com?subject=Portfolio%20Inquiry%20-%20Om%20Makwana',
    isEmailPlaceholder: false,
    linkedinUrl: 'https://www.linkedin.com/in/your-linkedin-handle',
    githubUrl: 'https://github.com/YOUR_USERNAME',
    isSocialPlaceholder: true,
  },
  typingTitles: [
    'Data Analyst',
    'Aspiring Data Scientist',
    'Python & SQL Practitioner',
    'Power BI Dashboard Builder',
    'AI-Assisted Analytics Learner',
  ],
  about: {
    paragraphs: [
      'I am Om Makwana, a passionate data analytics learner focused on transforming complex datasets into meaningful business insights. I work with Python, SQL, Excel, Power BI, and modern AI tools to explore data, identify patterns, and communicate actionable findings.',
      'My goal is to continuously improve my analytical thinking, technical skills, and ability to solve real-world business problems through data.',
    ],
    education: {
      institution: 'IAR University, Gandhinagar',
      location: 'Gandhinagar, Gujarat, India',
      degreePlaceholder: 'Undergraduate / Analytics Focus (Editable in portfolioData.ts)',
      age: 22,
    },
    interests: [
      'Exploratory Data Analysis & Pattern Discovery',
      'Business Intelligence & Executive KPI Storytelling',
      'Database Querying & Data Modeling',
      'AI-Assisted Analytical Workflows & Automation',
    ],
    careerGoals: [
      'Contribute as a Data Analyst solving real business problems with clean data and clear dashboards.',
      'Deepen statistical modeling and machine learning foundations toward Data Science.',
      'Build reproducible end-to-end analytics pipelines from raw data to decision-ready visuals.',
    ],
  },
};

export const DEV_TOOLS = [
  { name: 'Git', category: 'Version Control' },
  { name: 'GitHub', category: 'Code Collaboration' },
  { name: 'Jupyter Notebook', category: 'Interactive Analysis' },
  { name: 'VS Code', category: 'Development IDE' },
  { name: 'Google Colab', category: 'Cloud Notebooks' },
];

export const SKILL_LEVEL_META: Record<
  SkillLevel,
  { bars: number; badgeClass: string; barClass: string }
> = {
  'Core Focus': {
    bars: 4,
    badgeClass:
      'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30',
    barClass: 'from-cyan-400 to-blue-500',
  },
  Practicing: {
    bars: 3,
    badgeClass:
      'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30',
    barClass: 'from-blue-400 to-indigo-500',
  },
  Learning: {
    bars: 2,
    badgeClass:
      'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30',
    barClass: 'from-indigo-400 to-purple-500',
  },
  Exploring: {
    bars: 1,
    badgeClass:
      'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
    barClass: 'from-slate-400 to-slate-500',
  },
};

export const INITIAL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'sql-database',
    title: 'SQL & Database',
    subtitle: 'Querying, schema navigation, joins, window logic & relational engines',
    accent: 'cyan',
    iconName: 'Database',
    skills: [
      { id: 'sql-adv', name: 'Advanced SQL', level: 'Core Focus' },
      { id: 'sql-joins', name: 'Joins', level: 'Core Focus' },
      { id: 'sql-sub', name: 'Subqueries', level: 'Core Focus' },
      { id: 'sql-cte', name: 'CTEs', level: 'Practicing' },
      { id: 'sql-win', name: 'Window Functions', level: 'Practicing' },
      { id: 'sql-sp', name: 'Stored Procedures', level: 'Learning' },
      { id: 'sql-opt', name: 'Query Optimization', level: 'Learning' },
      { id: 'sql-dbm', name: 'Database Management', level: 'Practicing' },
      { id: 'sql-mysql', name: 'MySQL', level: 'Core Focus' },
      { id: 'sql-pg', name: 'PostgreSQL', level: 'Practicing' },
      { id: 'sql-ext', name: 'Data Extraction', level: 'Core Focus' },
    ],
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    subtitle: 'Data manipulation, EDA workflows, statistical plotting & automation',
    accent: 'blue',
    iconName: 'Code2',
    skills: [
      { id: 'py-fund', name: 'Python Fundamentals', level: 'Core Focus' },
      { id: 'py-oop', name: 'Object-Oriented Programming', level: 'Practicing' },
      { id: 'py-mod', name: 'Functions and Modules', level: 'Core Focus' },
      { id: 'py-np', name: 'NumPy', level: 'Core Focus' },
      { id: 'py-pd', name: 'Pandas', level: 'Core Focus' },
      { id: 'py-plt', name: 'Matplotlib', level: 'Practicing' },
      { id: 'py-sns', name: 'Seaborn', level: 'Practicing' },
      { id: 'py-eda', name: 'Exploratory Data Analysis', level: 'Core Focus' },
      { id: 'py-da', name: 'Python for Data Analysis', level: 'Core Focus' },
      { id: 'py-auto', name: 'Automation', level: 'Learning' },
    ],
  },
  {
    id: 'excel-mastery',
    title: 'Excel Mastery',
    subtitle: 'Spreadsheet modeling, lookups, Power Query & executive workbooks',
    accent: 'emerald',
    iconName: 'Table2',
    skills: [
      { id: 'ex-adv', name: 'Advanced Excel', level: 'Core Focus' },
      { id: 'ex-piv', name: 'Pivot Tables', level: 'Core Focus' },
      { id: 'ex-xlook', name: 'VLOOKUP / XLOOKUP', level: 'Core Focus' },
      { id: 'ex-idx', name: 'INDEX MATCH', level: 'Practicing' },
      { id: 'ex-pq', name: 'Power Query', level: 'Practicing' },
      { id: 'ex-pp', name: 'Power Pivot', level: 'Learning' },
      { id: 'ex-cf', name: 'Conditional Formatting', level: 'Core Focus' },
      { id: 'ex-dv', name: 'Data Validation', level: 'Core Focus' },
      { id: 'ex-af', name: 'Advanced Formulas', level: 'Practicing' },
      { id: 'ex-dash', name: 'Interactive Excel Dashboards', level: 'Practicing' },
    ],
  },
  {
    id: 'statistics-math',
    title: 'Statistics & Mathematics',
    subtitle: 'Quantitative foundations, distributions, testing & business math',
    accent: 'purple',
    iconName: 'Sigma',
    skills: [
      { id: 'st-desc', name: 'Descriptive Statistics', level: 'Core Focus' },
      { id: 'st-prob', name: 'Probability', level: 'Practicing' },
      { id: 'st-mmm', name: 'Mean, Median, Mode', level: 'Core Focus' },
      { id: 'st-std', name: 'Standard Deviation', level: 'Core Focus' },
      { id: 'st-corr', name: 'Correlation', level: 'Practicing' },
      { id: 'st-reg', name: 'Regression Analysis', level: 'Learning' },
      { id: 'st-hyp', name: 'Hypothesis Testing', level: 'Learning' },
      { id: 'st-samp', name: 'Sampling', level: 'Practicing' },
      { id: 'st-bmath', name: 'Business Mathematics', level: 'Core Focus' },
      { id: 'st-ab', name: 'A/B Testing', level: 'Learning' },
    ],
  },
  {
    id: 'powerbi-bi',
    title: 'Power BI & Business Intelligence',
    subtitle: 'Semantic modeling, DAX measures, KPIs & visual data storytelling',
    accent: 'amber',
    iconName: 'BarChart3',
    skills: [
      { id: 'bi-pbi', name: 'Power BI', level: 'Core Focus' },
      { id: 'bi-dax', name: 'DAX', level: 'Practicing' },
      { id: 'bi-pq', name: 'Power Query', level: 'Practicing' },
      { id: 'bi-dm', name: 'Data Modeling', level: 'Practicing' },
      { id: 'bi-rel', name: 'Data Relationships', level: 'Core Focus' },
      { id: 'bi-kpi', name: 'KPI Development', level: 'Core Focus' },
      { id: 'bi-dash', name: 'Interactive Dashboards', level: 'Core Focus' },
      { id: 'bi-bi', name: 'Business Intelligence', level: 'Practicing' },
      { id: 'bi-story', name: 'Data Storytelling', level: 'Practicing' },
      { id: 'bi-pub', name: 'Report Publishing', level: 'Learning' },
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Analytics & Engineering',
    subtitle: 'Wrangling, ETL pipelines, star schemas & data quality assurance',
    accent: 'indigo',
    iconName: 'Workflow',
    skills: [
      { id: 'de-clean', name: 'Data Cleaning', level: 'Core Focus' },
      { id: 'de-wrangle', name: 'Data Wrangling', level: 'Core Focus' },
      { id: 'de-etl', name: 'ETL Processes', level: 'Learning' },
      { id: 'de-trans', name: 'Data Transformation', level: 'Practicing' },
      { id: 'de-viz', name: 'Data Visualization', level: 'Core Focus' },
      { id: 'de-val', name: 'Data Validation', level: 'Practicing' },
      { id: 'de-qual', name: 'Data Quality', level: 'Practicing' },
      { id: 'de-dw', name: 'Data Warehousing', level: 'Exploring' },
      { id: 'de-star', name: 'Star Schema', level: 'Practicing' },
      { id: 'de-fact', name: 'Fact and Dimension Tables', level: 'Practicing' },
    ],
  },
  {
    id: 'ai-modern-tools',
    title: 'AI & Modern Tools',
    subtitle: 'AI-augmented analytics, prompt engineering & automated reporting',
    accent: 'pink',
    iconName: 'Sparkles',
    skills: [
      { id: 'ai-gpt', name: 'ChatGPT', level: 'Core Focus' },
      { id: 'ai-cop', name: 'GitHub Copilot', level: 'Practicing' },
      { id: 'ai-ada', name: 'AI-Assisted Data Analysis', level: 'Core Focus' },
      { id: 'ai-pe', name: 'Prompt Engineering', level: 'Practicing' },
      { id: 'ai-col', name: 'AI Collaboration', level: 'Core Focus' },
      { id: 'ai-gen', name: 'Generative AI Tools', level: 'Practicing' },
      { id: 'ai-rep', name: 'Automated Reporting', level: 'Learning' },
      { id: 'ai-ins', name: 'AI-Powered Insights', level: 'Practicing' },
    ],
  },
];

// Editable Project Templates — replace placeholder links & target insights once actual repos/results are ready
export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'sales-performance-analysis',
    number: '01',
    title: 'Sales Performance Analysis',
    shortTag: 'Commercial Analytics',
    statusNote: 'Editable Project Template — Connect your dataset & repository when ready',
    description:
      'End-to-end commercial analysis template designed to evaluate sales revenue, profit margins, product category mix, and regional customer ordering trends across time.',
    technologies: ['Python', 'Pandas', 'SQL', 'Excel', 'Power BI'],
    keyInsights: [
      'Template Scope: Track monthly and quarterly revenue trajectory with seasonality breakdowns.',
      'Template Scope: Rank top-selling and highest-margin products vs. low-performing SKUs.',
      'Template Scope: Compare regional sales velocity and customer repeat purchase frequency.',
    ],
    deliverables: [
      'SQL extraction & aggregation scripts',
      'Cleaned sales notebook in Python/Pandas',
      'Executive Power BI & Excel summary views',
    ],
    thumbnailVariant: 'sales',
    githubUrl: 'https://github.com/YOUR_USERNAME/sales-performance-analysis',
    liveDemoUrl: '',
  },
  {
    id: 'customer-segmentation-analysis',
    number: '02',
    title: 'Customer Segmentation Analysis',
    shortTag: 'RFM & Behavioral Grouping',
    statusNote: 'Editable Project Template — Connect your dataset & repository when ready',
    description:
      'Behavioral analytics template focused on uncovering customer purchasing patterns, scoring Recency, Frequency, and Monetary (RFM) value, and profiling distinct customer groups.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    keyInsights: [
      'Template Scope: Compute RFM scores to distinguish high-value champions from at-risk buyers.',
      'Template Scope: Visualize spend distribution and order cadence across customer cohorts.',
      'Template Scope: Highlight retention and targeted engagement opportunities per segment.',
    ],
    deliverables: [
      'RFM scoring pipeline in Python & NumPy',
      'Segment distribution & heatmap charts',
      'Actionable segment profile summary',
    ],
    thumbnailVariant: 'segmentation',
    githubUrl: 'https://github.com/YOUR_USERNAME/customer-segmentation-analysis',
    liveDemoUrl: '',
  },
  {
    id: 'financial-expense-dashboard',
    number: '03',
    title: 'Financial & Expense Analysis Dashboard',
    shortTag: 'Financial Reporting',
    statusNote: 'Editable Project Template — Connect your dataset & repository when ready',
    description:
      'Structured personal and operational finance dashboard template built to monitor income streams, expense categories, net savings rate, and monthly variance trends.',
    technologies: ['Excel', 'SQL', 'Power BI'],
    keyInsights: [
      'Template Scope: KPI cards tracking total inflow, outflow, savings ratio, and budget variance.',
      'Template Scope: Category-level expense breakdown to surface recurring cost drivers.',
      'Template Scope: Automated monthly financial report layout for quick executive review.',
    ],
    deliverables: [
      'SQL ledger normalization queries',
      'Interactive Excel budget & variance workbook',
      'Power BI monthly cash-flow report',
    ],
    thumbnailVariant: 'financial',
    githubUrl: 'https://github.com/YOUR_USERNAME/financial-expense-dashboard',
    liveDemoUrl: '',
  },
  {
    id: 'data-cleaning-eda',
    number: '04',
    title: 'Data Cleaning & Exploratory Data Analysis',
    shortTag: 'Data Quality & EDA',
    statusNote: 'Editable Project Template — Connect your dataset & repository when ready',
    description:
      'Reproducible data hygiene and exploratory analysis workflow built for messy real-world datasets—systematically handling missing values, duplicates, outliers, and inconsistent formats.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    keyInsights: [
      'Template Scope: Before-and-after data quality audit comparing null rates, duplicates, and schema types.',
      'Template Scope: Outlier detection using IQR/Z-score rules and distribution plots.',
      'Template Scope: Correlation & feature relationship findings documented for downstream modeling.',
    ],
    deliverables: [
      'Data quality profiling checklist & audit log',
      'Documented Jupyter Notebook cleaning pipeline',
      'Visual EDA summary (boxplots, histograms, heatmaps)',
    ],
    thumbnailVariant: 'cleaning',
    githubUrl: 'https://github.com/YOUR_USERNAME/data-cleaning-eda',
    liveDemoUrl: '',
  },
  {
    id: 'business-intelligence-dashboard',
    number: '05',
    title: 'Business Intelligence Dashboard',
    shortTag: 'Enterprise BI & DAX',
    statusNote: 'Editable Project Template — Connect your dataset & repository when ready',
    description:
      'Multi-page Business Intelligence dashboard template modeled with a clean star schema and custom DAX measures to track KPIs, revenue, profit, growth, and operational trends.',
    technologies: ['SQL', 'Power BI', 'DAX', 'Data Modeling'],
    keyInsights: [
      'Template Scope: Star schema architecture connecting fact transactions with date, product & region dimensions.',
      'Template Scope: Dynamic DAX KPIs for YoY/MoM growth, profit margin, and target attainment.',
      'Template Scope: Cross-filtered drill-down views for decision-makers.',
    ],
    deliverables: [
      'Relational star schema & SQL views',
      'Custom DAX measure library',
      'Interactive multi-view Power BI report',
    ],
    thumbnailVariant: 'bi',
    githubUrl: 'https://github.com/YOUR_USERNAME/business-intelligence-dashboard',
    liveDemoUrl: '',
  },
];

export const LEARNING_JOURNEY: JourneyMilestone[] = [
  {
    id: 'milestone-1',
    step: '01',
    title: 'Programming Fundamentals',
    focusArea: 'Logic, Data Structures & Problem Solving',
    description:
      'Built core programming logic, control flow, modular functions, and structured problem-solving habits as the foundation for analytical computing.',
    tools: ['Python Basics', 'VS Code', 'Git'],
    status: 'Completed Foundation',
  },
  {
    id: 'milestone-2',
    step: '02',
    title: 'Python for Data Analytics',
    focusArea: 'DataFrames, Vectorized Math & Visualization',
    description:
      'Applied Python, NumPy, Pandas, Matplotlib, and Seaborn inside Jupyter Notebook and Google Colab to clean, reshape, and explore tabular datasets.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    status: 'Active Focus',
  },
  {
    id: 'milestone-3',
    step: '03',
    title: 'SQL & Database Management',
    focusArea: 'Relational Queries & Data Extraction',
    description:
      'Practiced writing analytical queries using joins, subqueries, CTEs, window functions, and aggregations across MySQL and PostgreSQL.',
    tools: ['SQL', 'MySQL', 'PostgreSQL', 'CTEs', 'Window Functions'],
    status: 'Active Focus',
  },
  {
    id: 'milestone-4',
    step: '04',
    title: 'Excel & Business Analytics',
    focusArea: 'Spreadsheets, Lookups & Pivot Dashboards',
    description:
      'Developed proficiency in Pivot Tables, XLOOKUP/INDEX-MATCH, Power Query, conditional formatting, and business-ready Excel reporting.',
    tools: ['Microsoft Excel', 'Power Query', 'Power Pivot', 'Pivot Tables'],
    status: 'Active Focus',
  },
  {
    id: 'milestone-5',
    step: '05',
    title: 'Statistics & Mathematics',
    focusArea: 'Distributions, Testing & Quantitative Reasoning',
    description:
      'Studied descriptive statistics, probability, correlation, sampling, regression analysis, hypothesis testing, and A/B testing principles.',
    tools: ['Descriptive Stats', 'Probability', 'Regression', 'A/B Testing'],
    status: 'Ongoing Growth',
  },
  {
    id: 'milestone-6',
    step: '06',
    title: 'Power BI & Data Visualization',
    focusArea: 'Data Modeling, DAX & Storytelling',
    description:
      'Designed interactive dashboards with star schema relationships, DAX calculations, KPI cards, and clear executive visual narratives.',
    tools: ['Power BI', 'DAX', 'Power Query', 'Star Schema'],
    status: 'Active Focus',
  },
  {
    id: 'milestone-7',
    step: '07',
    title: 'AI Tools & AI Collaboration',
    focusArea: 'Modern AI-Assisted Analytics Workflows',
    description:
      'Integrated ChatGPT, GitHub Copilot, and prompt engineering to accelerate exploratory coding, documentation, query debugging, and insight synthesis.',
    tools: ['ChatGPT', 'GitHub Copilot', 'Prompt Engineering'],
    status: 'Ongoing Growth',
  },
  {
    id: 'milestone-8',
    step: '08',
    title: 'Advanced Data Analytics',
    focusArea: 'End-to-End Pipelines & Aspiring Data Science',
    description:
      'Advancing toward automated ETL workflows, data warehousing concepts, statistical modeling, and full-cycle business intelligence solutions.',
    tools: ['ETL Workflows', 'Data Warehousing', 'Automation', 'GitHub'],
    status: 'Ongoing Growth',
  },
];

export const SERVICES_CAPABILITIES: ServiceCapability[] = [
  {
    id: 'svc-cleaning',
    title: 'Data Cleaning',
    description:
      'Audit messy spreadsheets or raw CSV/SQL exports—resolving missing values, duplicates, inconsistent formatting, and outlier anomalies.',
    tools: ['Python', 'Pandas', 'Power Query', 'Excel'],
    iconName: 'Sparkles',
  },
  {
    id: 'svc-eda',
    title: 'Exploratory Data Analysis',
    description:
      'Investigate distributions, correlations, and segment behaviors to surface meaningful patterns and testable business questions.',
    tools: ['Python', 'NumPy', 'Seaborn', 'Jupyter'],
    iconName: 'SearchCode',
  },
  {
    id: 'svc-excel',
    title: 'Excel Dashboard Development',
    description:
      'Build clean, interactive Excel workbooks powered by Pivot Tables, XLOOKUP, Power Query, and dynamic KPI summaries.',
    tools: ['Advanced Excel', 'Pivot Tables', 'Power Query'],
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'svc-sql',
    title: 'SQL Data Analysis',
    description:
      'Write structured, readable SQL queries using joins, CTEs, and window functions to extract accurate metrics from relational databases.',
    tools: ['MySQL', 'PostgreSQL', 'CTEs', 'Window Functions'],
    iconName: 'DatabaseZap',
  },
  {
    id: 'svc-powerbi',
    title: 'Power BI Dashboard Creation',
    description:
      'Model star-schema datasets, author DAX measures, and design interactive Power BI dashboards tailored for fast decision-making.',
    tools: ['Power BI', 'DAX', 'Data Modeling'],
    iconName: 'PieChart',
  },
  {
    id: 'svc-reporting',
    title: 'Business Reporting',
    description:
      'Translate analytical findings into clear, structured monthly or weekly KPI reports that non-technical stakeholders can act on.',
    tools: ['KPI Design', 'Data Storytelling', 'BI'],
    iconName: 'FileBarChart2',
  },
  {
    id: 'svc-viz',
    title: 'Data Visualization',
    description:
      'Choose the right visual encoding—trends, comparisons, distributions, and cohorts—to communicate insights without visual clutter.',
    tools: ['Matplotlib', 'Seaborn', 'Power BI'],
    iconName: 'LineChart',
  },
  {
    id: 'svc-auto',
    title: 'Automated Data Reports',
    description:
      'Combine Python scripts, reusable templates, and AI-assisted workflows to reduce repetitive manual spreadsheet preparation.',
    tools: ['Python Automation', 'Power Query', 'AI Tools'],
    iconName: 'Bot',
  },
];

// SAMPLE DEMO DATA — Clearly labeled in the UI as simulated demonstration data
export const DEMO_MONTHLY_PERFORMANCE = [
  { month: 'Jan', quarter: 'Q1', sales: 42000, target: 40000, profit: 11800, orders: 310 },
  { month: 'Feb', quarter: 'Q1', sales: 46500, target: 42000, profit: 13200, orders: 342 },
  { month: 'Mar', quarter: 'Q1', sales: 51200, target: 46000, profit: 15100, orders: 378 },
  { month: 'Apr', quarter: 'Q2', sales: 48900, target: 48000, profit: 14050, orders: 356 },
  { month: 'May', quarter: 'Q2', sales: 56400, target: 52000, profit: 16900, orders: 412 },
  { month: 'Jun', quarter: 'Q2', sales: 61800, target: 56000, profit: 18750, orders: 448 },
  { month: 'Jul', quarter: 'Q3', sales: 59200, target: 58000, profit: 17600, orders: 429 },
  { month: 'Aug', quarter: 'Q3', sales: 64500, target: 60000, profit: 19800, orders: 468 },
  { month: 'Sep', quarter: 'Q3', sales: 68900, target: 64000, profit: 21400, orders: 495 },
  { month: 'Oct', quarter: 'Q4', sales: 74200, target: 68000, profit: 23500, orders: 534 },
  { month: 'Nov', quarter: 'Q4', sales: 82600, target: 75000, profit: 26900, orders: 598 },
  { month: 'Dec', quarter: 'Q4', sales: 89400, target: 82000, profit: 29800, orders: 640 },
];

export const DEMO_CATEGORY_REVENUE = [
  { category: 'Analytics SaaS', revenue: 248000, cost: 142000, profit: 106000 },
  { category: 'BI Consulting', revenue: 194000, cost: 118000, profit: 76000 },
  { category: 'Data Engineering', revenue: 168000, cost: 112000, profit: 56000 },
  { category: 'Excel & Automation', revenue: 135600, cost: 84000, profit: 51600 },
];

export const DEMO_CUSTOMER_SEGMENTS = [
  { name: 'Champions (High RFM)', value: 34, color: '#22d3ee' },
  { name: 'Loyal Customers', value: 28, color: '#3b82f6' },
  { name: 'Potential Loyalists', value: 22, color: '#a855f7' },
  { name: 'At-Risk / Needs Attention', value: 16, color: '#f59e0b' },
];
