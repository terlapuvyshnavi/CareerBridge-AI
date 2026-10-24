import { 
  UserProfile, 
  CareerPath, 
  SkillGapItem, 
  RoadmapModule, 
  ReadinessScoreBreakdown, 
  JobPosting, 
  LocalOpportunity, 
  JobTrustScanResult, 
  ResumeAnalysisResult, 
  AIPromptLog 
} from '../types';

export const initialUserProfile: UserProfile = {
  name: 'Alex Johnson',
  email: 'alex.johnson@student.edu',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  education: {
    level: 'B.Tech / B.E.',
    degree: 'Bachelor of Technology',
    branch: 'Computer Science & Engineering',
    gradYear: '2025'
  },
  skills: [
    { name: 'Python', level: 'Advanced', category: 'technical' },
    { name: 'Excel', level: 'Advanced', category: 'tool' },
    { name: 'SQL', level: 'Beginner', category: 'technical' },
    { name: 'Communication', level: 'Intermediate', category: 'soft' },
    { name: 'Problem Solving', level: 'Advanced', category: 'soft' },
  ],
  interests: ['Technology', 'Data', 'Data Analytics', 'Machine Learning'],
  strengths: ['Analytical Thinking', 'Logical Reasoning', 'Fast Learner', 'Attention to Detail'],
  careerPreference: 'Data Analytics',
  targetRole: 'Data Analyst',
  locationPreference: 'Hybrid / Hyderabad',
  targetCity: 'Hyderabad',
  readinessScore: 72
};

export const sampleCareers: CareerPath[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    matchScore: 92,
    whyMatches: [
      'Strong analytical ability and problem solving skills',
      'Advanced Python knowledge for data manipulation',
      'High interest in mathematics, statistics and data visualization',
      'Solid foundation in logical reasoning'
    ],
    existingStrengths: ['Python', 'Excel', 'Problem Solving', 'Analytical Thinking'],
    missingSkills: ['SQL', 'Power BI', 'Statistics'],
    overview: 'Data Analysts transform complex raw data into actionable insights that drive key business decisions. They construct dashboards, build statistical queries, and communicate trends to business stakeholders.',
    responsibilities: [
      'Interpret data, analyze results using statistical techniques and provide ongoing reports',
      'Develop and implement databases, data collection systems and data analytics strategies',
      'Acquire data from primary or secondary data sources and maintain databases',
      'Filter and clean data by reviewing computer reports, printouts, and performance indicators'
    ],
    requiredSkills: [
      { name: 'Python', requiredLevel: 'Intermediate', category: 'Programming' },
      { name: 'Excel', requiredLevel: 'Intermediate', category: 'Tools' },
      { name: 'SQL', requiredLevel: 'Advanced', category: 'Databases' },
      { name: 'Power BI', requiredLevel: 'Intermediate', category: 'Visualization' },
      { name: 'Statistics', requiredLevel: 'Intermediate', category: 'Mathematics' }
    ],
    commonTools: ['Python (Pandas/NumPy)', 'PostgreSQL / MySQL', 'Microsoft Power BI', 'Tableau', 'Excel (VLOOKUP, DAX)'],
    entryOpportunities: 'High demand across Tech, E-commerce, Finance, Healthcare, and Logistics sectors in major Indian tech hubs.',
    careerGrowth: 'Data Analyst → Senior Data Analyst → Lead Analytics Engineer → Head of Data Science / BI Director',
    averageSalary: '₹4.5L - ₹9.0L per annum (Entry level)'
  },
  {
    id: 'software-developer',
    title: 'Software Developer',
    matchScore: 87,
    whyMatches: [
      'Advanced Python proficiency',
      'Strong algorithmic problem solving skills',
      'Background in Computer Science & Engineering'
    ],
    existingStrengths: ['Python', 'Problem Solving', 'CS Fundamentals'],
    missingSkills: ['Git & GitHub', 'Web Frameworks (Flask/FastAPI)', 'Docker'],
    overview: 'Software Developers write clean, maintainable code to build backend systems, API endpoints, web apps, and automated tools that power web platforms.',
    responsibilities: [
      'Develop scalable application logic and RESTful APIs',
      'Troubleshoot, debug and upgrade existing software systems',
      'Integrate data storage solutions and database schemas',
      'Collaborate with UI designers and product managers'
    ],
    requiredSkills: [
      { name: 'Python', requiredLevel: 'Advanced', category: 'Programming' },
      { name: 'SQL', requiredLevel: 'Intermediate', category: 'Databases' },
      { name: 'Git', requiredLevel: 'Intermediate', category: 'Version Control' },
      { name: 'API Development', requiredLevel: 'Intermediate', category: 'Backend' }
    ],
    commonTools: ['Python', 'Git', 'FastAPI', 'Docker', 'PostgreSQL'],
    entryOpportunities: 'Extremely high demand in IT services, product startups, and global capability centers.',
    careerGrowth: 'Junior Dev → SDE 1 → Senior SDE → Tech Lead → Engineering Manager',
    averageSalary: '₹5.0L - ₹11.0L per annum'
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    matchScore: 81,
    whyMatches: [
      'Solid Python programming base',
      'Analytical mindset and enthusiasm for data models'
    ],
    existingStrengths: ['Python', 'Problem Solving'],
    missingSkills: ['Linear Algebra', 'Scikit-Learn', 'PyTorch / TensorFlow', 'MLOps'],
    overview: 'Machine Learning Engineers build and deploy predictive algorithms and AI models that learn from massive datasets.',
    responsibilities: [
      'Design machine learning systems and select appropriate datasets',
      'Train, evaluate, and fine-tune predictive ML algorithms',
      'Transform data science prototypes into production API microservices'
    ],
    requiredSkills: [
      { name: 'Python', requiredLevel: 'Advanced', category: 'Programming' },
      { name: 'Machine Learning', requiredLevel: 'Intermediate', category: 'AI' },
      { name: 'Mathematics', requiredLevel: 'Advanced', category: 'Theory' }
    ],
    commonTools: ['Python', 'Scikit-Learn', 'PyTorch', 'Jupyter', 'MLflow'],
    entryOpportunities: 'Growing rapid demand in AI startups, R&D labs, and enterprise analytics.',
    careerGrowth: 'Associate ML Engineer → ML Engineer → Senior AI Scientist → Principal AI Architect',
    averageSalary: '₹6.5L - ₹14.0L per annum'
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    matchScore: 78,
    whyMatches: [
      'Good communication ability',
      'Excel proficiency and analytical approach'
    ],
    existingStrengths: ['Excel', 'Communication', 'Problem Solving'],
    missingSkills: ['Requirements Gathering', 'JIRA / Agile', 'SQL'],
    overview: 'Business Analysts bridge the gap between IT tech teams and enterprise management by translating business goals into clear tech requirements.',
    responsibilities: [
      'Gather and analyze user stories and business requirements',
      'Create process workflows and functional specification documents'
    ],
    requiredSkills: [
      { name: 'Excel', requiredLevel: 'Advanced', category: 'Tools' },
      { name: 'Communication', requiredLevel: 'Advanced', category: 'Soft Skill' }
    ],
    commonTools: ['Excel', 'JIRA', 'Confluence', 'Lucidchart', 'Power BI'],
    entryOpportunities: 'Widespread positions in consulting, banking, and enterprise software.',
    careerGrowth: 'Junior BA → Senior BA → Product Manager → Strategy Lead',
    averageSalary: '₹4.8L - ₹8.5L per annum'
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    matchScore: 74,
    whyMatches: [
      'User empathy and interest in digital interfaces'
    ],
    existingStrengths: ['Communication', 'Problem Solving'],
    missingSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    overview: 'UI/UX Designers create intuitive, visually engaging visual experiences for web applications and mobile apps.',
    responsibilities: [
      'Design user flows, wireframes, high-fidelity prototypes',
      'Conduct usability tests and iterate based on user feedback'
    ],
    requiredSkills: [
      { name: 'Figma', requiredLevel: 'Advanced', category: 'Design Tool' },
      { name: 'Wireframing', requiredLevel: 'Intermediate', category: 'UX' }
    ],
    commonTools: ['Figma', 'Adobe XD', 'Miro', 'Protopie'],
    entryOpportunities: 'Product startups, agency studio setups, SaaS companies.',
    careerGrowth: 'Junior Designer → UI/UX Lead → Product Design Manager',
    averageSalary: '₹4.0L - ₹8.0L per annum'
  },
  {
    id: 'civil-design-engineer',
    title: 'Civil Design Engineer',
    matchScore: 70,
    whyMatches: [
      'Problem solving aptitude'
    ],
    existingStrengths: ['Problem Solving'],
    missingSkills: ['AutoCAD', 'Revit', 'Structural Analysis', 'STAAD Pro'],
    overview: 'Civil Design Engineers design infrastructure solutions including buildings, transit systems, and structural developments.',
    responsibilities: ['Prepare detailed structural drawings and engineering schematics using CAD'],
    requiredSkills: [
      { name: 'AutoCAD', requiredLevel: 'Advanced', category: 'CAD' },
      { name: 'Revit', requiredLevel: 'Intermediate', category: 'BIM' }
    ],
    commonTools: ['AutoCAD', 'Revit', 'STAAD Pro'],
    entryOpportunities: 'Infrastructure firms, urban development boards, construction enterprises.',
    careerGrowth: 'Junior Design Engineer → Senior Structural Specialist → Project Manager',
    averageSalary: '₹3.8L - ₹7.0L per annum'
  }
];

export const sampleSkillGaps: SkillGapItem[] = [
  { skill: 'Python', userLevel: 'Advanced', requiredLevel: 'Intermediate', status: 'Strong', category: 'Technical' },
  { skill: 'Excel', userLevel: 'Advanced', requiredLevel: 'Intermediate', status: 'Strong', category: 'Tool' },
  { skill: 'SQL', userLevel: 'Beginner', requiredLevel: 'Advanced', status: 'Needs Improvement', category: 'Technical' },
  { skill: 'Power BI', userLevel: 'Not Mastered', requiredLevel: 'Intermediate', status: 'Missing', category: 'Tool' },
  { skill: 'Statistics', userLevel: 'Beginner', requiredLevel: 'Intermediate', status: 'Needs Improvement', category: 'Technical' },
  { skill: 'Communication', userLevel: 'Intermediate', requiredLevel: 'Intermediate', status: 'Strong', category: 'Soft Skill' },
];

export const sampleRoadmap: RoadmapModule[] = [
  {
    id: 'mod-1',
    month: 'Month 1',
    title: 'SQL Fundamentals & Advanced Querying',
    topics: ['SQL Syntax & SELECT statements', 'WHERE filtering & ORDER BY', 'INNER / LEFT / RIGHT Joins', 'GROUP BY & Aggregations', 'Subqueries & Window Functions'],
    projectTitle: 'E-Commerce Database Query Engine',
    projectDescription: 'Write complex analytical queries to calculate monthly customer retention, top-selling product categories, and revenue trends.',
    status: 'In Progress',
    estimatedHours: 24,
    resources: [
      { name: 'SQL for Data Analysis (Interactive Course)', type: 'video', link: 'https://sqlbolt.com/' },
      { name: 'W3Schools SQL Playground & Cheatsheet', type: 'article', link: 'https://www.w3schools.com/sql/' },
      { name: 'SQL Practice Portfolio Dataset', type: 'project', link: 'https://www.kaggle.com/datasets' }
    ]
  },
  {
    id: 'mod-2',
    month: 'Month 2',
    title: 'Power BI Dashboarding & Data Modeling',
    topics: ['Power BI Desktop interface & Data Connections', 'Data Cleaning with Power Query', 'DAX Measures & Calculated Columns', 'Interactive Charts & Slicers', 'Publishing & Sharing BI Reports'],
    projectTitle: 'Executive Financial Performance Dashboard',
    projectDescription: 'Connect multi-sheet sales data, create interactive KPI cards, build DAX profit margin measures, and publish a clean visual dashboard.',
    status: 'Not Started',
    estimatedHours: 28,
    resources: [
      { name: 'Microsoft Official Power BI Guided Learning', type: 'video', link: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi/' },
      { name: 'DAX Basics & Formula Guide', type: 'article', link: 'https://dax.guide/' }
    ]
  },
  {
    id: 'mod-3',
    month: 'Month 3',
    title: 'Applied Business Statistics',
    topics: ['Descriptive Statistics (Mean, Median, Standard Deviation)', 'Probability Distributions', 'Hypothesis Testing & A/B Testing Fundamentals', 'Correlation vs Causation', 'Regression Analysis'],
    projectTitle: 'Customer Churn Hypothesis Testing',
    projectDescription: 'Analyze user churn data, conduct p-value tests to determine significant churn triggers, and present statistical findings.',
    status: 'Not Started',
    estimatedHours: 20,
    resources: [
      { name: 'Khan Academy Statistics for Data Science', type: 'video', link: 'https://www.khanacademy.org/math/statistics-probability' },
      { name: 'A/B Testing Practical Guide', type: 'article', link: 'https://www.optimizely.com/optimization-glossary/ab-testing/' }
    ]
  },
  {
    id: 'mod-4',
    month: 'Month 4',
    title: 'Real-World Capstone Project',
    topics: ['End-to-End Data Pipeline', 'Data Cleaning in Python Pandas', 'SQL Warehouse Storage', 'Power BI Visual Dashboard', 'Executive Presentation & Documentation'],
    projectTitle: 'Sales Data Analytics & Growth Strategy Dashboard',
    projectDescription: 'Combine Python, SQL, and Power BI into a complete portfolio project demonstrating real business impact.',
    status: 'Not Started',
    estimatedHours: 40,
    resources: [
      { name: 'Github Portfolio Template for Data Analysts', type: 'project', link: 'https://github.com/topics/data-analytics-portfolio' },
      { name: 'How to Present Data Insights to Stakeholders', type: 'article', link: 'https://www.storytellingwithdata.com/' }
    ]
  }
];

export const sampleReadinessScore: ReadinessScoreBreakdown = {
  overallScore: 72,
  technicalSkills: 80,
  projects: 75,
  resumeQuality: 65,
  communication: 60,
  interviewReadiness: 55,
  aiRecommendation: 'Your technical foundation in Python and analytical thinking is strong. Developing SQL, Power BI, and mock interview practice could increase your overall job readiness to 88%+.'
};

export const sampleJobs: JobPosting[] = [
  {
    id: 'job-1',
    title: 'Junior Data Analyst',
    company: 'TechWave Analytics India',
    location: 'Hyderabad, Telangana (Hybrid)',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher / Entry Level',
    matchScore: 92,
    matchingSkills: ['Python', 'Excel', 'Problem Solving', 'Analytical Thinking'],
    missingSkills: ['SQL', 'Power BI'],
    aiRecommendation: 'Developing SQL and basic Power BI dashboarding skills will make you a top candidate for this role.',
    salary: '₹4.8L - ₹6.5L P.A.',
    postedDate: '2 days ago',
    isSaved: true
  },
  {
    id: 'job-2',
    title: 'Python Backend Developer',
    company: 'CyberSoft Solutions',
    location: 'Hyderabad, Telangana',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher / Entry Level',
    matchScore: 87,
    matchingSkills: ['Python', 'SQL Basics', 'Problem Solving'],
    missingSkills: ['Flask / FastAPI', 'Docker'],
    aiRecommendation: 'Developing Docker skills may improve your compatibility with similar backend roles.',
    salary: '₹5.5L - ₹7.0L P.A.',
    postedDate: '1 day ago',
    isSaved: false
  },
  {
    id: 'job-3',
    title: 'Associate Business Intelligence Analyst',
    company: 'Nexus Global Consulting',
    location: 'Bengaluru / Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Fresher / Entry Level',
    matchScore: 84,
    matchingSkills: ['Python', 'Excel', 'Communication'],
    missingSkills: ['Tableau / Power BI'],
    aiRecommendation: 'Great cultural and analytical match. Learn DAX formulas to elevate your application.',
    salary: '₹5.0L - ₹6.8L P.A.',
    postedDate: '3 days ago',
    isSaved: false
  },
  {
    id: 'job-4',
    title: 'Data Science Intern',
    company: 'InnoAI Labs',
    location: 'Remote',
    employmentType: 'Internship',
    experienceLevel: 'Fresher / Entry Level',
    matchScore: 81,
    matchingSkills: ['Python', 'Problem Solving', 'Data Analysis'],
    missingSkills: ['Scikit-Learn', 'Pandas Deep-Dive'],
    aiRecommendation: 'An excellent 6-month paid internship to build real predictive modeling experience.',
    salary: '₹25,000 / month Stipend',
    postedDate: 'Just now',
    isSaved: false
  }
];

export const sampleLocalOpportunities: LocalOpportunity[] = [
  {
    id: 'loc-1',
    title: 'Junior Data Analyst Trainee',
    organization: 'T-Hub Innovation Center',
    category: 'Local Jobs',
    location: 'HITEC City, Hyderabad',
    type: 'Full-time / Entry Level',
    stipendOrSalary: '₹4.5L - ₹5.5L P.A.',
    description: 'Work with high-growth startups inside Asia’s largest innovation ecosystem to clean data, build dashboards, and support product metrics.',
    tags: ['Data Analysis', 'Python', 'Excel', 'T-Hub'],
    verified: true
  },
  {
    id: 'loc-2',
    title: 'Data Visualization Intern',
    organization: 'Telangana Smart City Initiative',
    category: 'Government Initiatives',
    location: 'Gachibowli, Hyderabad',
    type: '6-Month Internship',
    stipendOrSalary: '₹18,000 / month',
    description: 'Government youth initiative to analyze urban mobility, traffic data, and environmental sensor readings using open data APIs.',
    tags: ['Govt Portal', 'Public Sector', 'Data Visualization'],
    verified: true
  },
  {
    id: 'loc-3',
    title: 'SQL & Analytics Apprenticeship',
    organization: 'Infosys BPM Apprenticeship Hub',
    category: 'Apprenticeships',
    location: 'Hyderabad Campus (Pocharam)',
    type: '1-Year Paid Apprenticeship',
    stipendOrSalary: '₹22,000 / month',
    description: 'NAPS (National Apprenticeship Promotion Scheme) certified structured program combining 3 months classroom learning with 9 months hands-on client projects.',
    tags: ['Apprenticeship', 'NAPS', 'SQL', 'On-the-job Training'],
    verified: true
  },
  {
    id: 'loc-4',
    title: 'Small Business Data Automation Specialist',
    organization: 'Deccan Artisans Cooperative',
    category: 'Small Business Opportunities',
    location: 'Old City, Hyderabad (Hybrid)',
    type: 'Part-time / Flexible',
    stipendOrSalary: '₹15,000 / month',
    description: 'Help local handicraft exporters streamline inventory spreadsheets, automate invoice reports, and establish online sales analytics.',
    tags: ['Small Business', 'Excel Automation', 'Community Impact'],
    verified: true
  },
  {
    id: 'loc-5',
    title: 'Remote Data Associate',
    organization: 'CloudScale Global Inc.',
    category: 'Remote Opportunities',
    location: '100% Remote (India)',
    type: 'Full-time',
    stipendOrSalary: '₹5.0L - ₹7.0L P.A.',
    description: 'Remote-first role managing customer datasets, running verification scripts in Python, and generating weekly operations summary reports.',
    tags: ['Remote', 'Flexible Hours', 'Python'],
    verified: true
  },
  {
    id: 'loc-6',
    title: 'Telangana Academy for Skill & Knowledge (TASK) Data Bootcamp',
    organization: 'TASK Telangana Government',
    category: 'Skill Development',
    location: 'Begumpet, Hyderabad',
    type: 'Free 8-Week Training',
    stipendOrSalary: 'Free Certification + Job Placement Assistance',
    description: 'Government sponsored upskilling workshop for engineering and science graduates covering Power BI, SQL, and AWS cloud basics.',
    tags: ['Govt Upskilling', 'Free Certification', 'Placement Cell'],
    verified: true
  }
];

export const presetJobTrustSamples = [
  {
    label: 'Legitimate Data Analyst Posting (Normal Verification)',
    text: `Job Title: Junior Data Analyst
Company: TechWave Analytics Pvt Ltd
Location: Hyderabad, Telangana (Hybrid)

Responsibilities:
- Analyze customer data trends using SQL and Excel.
- Build monthly operational dashboards in Power BI.
- Collaborate with engineering team to verify data pipelines.

Requirements:
- Bachelor's degree in CS, Engineering, Math or related field.
- Proficiency in SQL, Python basics, and Excel.
- Strong communication and analytical problem-solving skills.

Selection Process:
1. Online Aptitude & Technical Screening
2. Technical Interview
3. HR Final Round

Note: TechWave Analytics NEVER asks candidates for registration fees, training deposits, or document processing charges.`,
    expectedResult: {
      riskLevel: 'Normal Verification' as const,
      riskScore: 95,
      indicators: [
        { text: 'Clear physical company address and verified corporate entity.', severity: 'low' as const },
        { text: 'Transparent multi-stage technical selection process detailed.', severity: 'low' as const },
        { text: 'Explicit disclaimer that no fees or upfront payments are charged.', severity: 'low' as const }
      ],
      aiAdvice: 'This job posting exhibits standard industry practices, clear requirements, and safety disclaimers. Proceed with normal application verification.'
    }
  },
  {
    label: 'Suspicious Fee Request Posting (Potential Risk)',
    text: `URGENT REQUIREMENT!! Data Entry & Analyst - Earn ₹45,000/month working 2 hours/day!

No interview required! Guaranteed job offer within 24 hours!

Company: Global Data Operations International (No office address provided)

Requirements:
- Anyone can apply! No degree needed!
- Basic laptop or mobile phone.

Note: Selected candidates MUST deposit a refundable Security Deposit & Document Processing Fee of ₹2,500 via UPI prior to receiving the Offer Letter and laptop kit.

Send WhatsApp message immediately to +91 98765-XXXXX to claim your slot!`,
    expectedResult: {
      riskLevel: 'Potential Risk Indicators' as const,
      riskScore: 25,
      indicators: [
        { text: 'Upfront fee or security deposit requested prior to onboarding (CRITICAL RISK).', severity: 'high' as const },
        { text: 'Unrealistic salary promises relative to minimal effort/time required.', severity: 'high' as const },
        { text: 'No formal interview process or skill evaluation specified.', severity: 'medium' as const },
        { text: 'Informal contact method (WhatsApp only) without verified company website or email.', severity: 'medium' as const }
      ],
      aiAdvice: 'Potential risk indicators detected! Legitimate employers do NOT ask candidates to pay money for job offers, training materials, or laptops. Please exercise extreme caution and do not make any payments.'
    }
  }
];

export const sampleResumeAnalysis: ResumeAnalysisResult = {
  score: 78,
  skillsScore: 85,
  projectsScore: 75,
  formattingScore: 82,
  keywordsScore: 70,
  careerAlignmentScore: 80,
  achievementsScore: 68,
  strengths: [
    'Strong technical skills section showcasing Python, Excel, and Problem Solving',
    'Clear academic project descriptions with clean technical stack listing',
    'Consistent chronological formatting and clean section headings'
  ],
  improvements: [
    'Add measurable project outcomes (e.g. "Improved processing speed by 35%" instead of "Made a script")',
    'Include targeted SQL and Power BI keywords to pass automated ATS filters',
    'Add links to your public GitHub repository and live project demos',
    'Elaborate on soft skills in action (e.g., team leadership in college projects)'
  ]
};

export const promptLogsData: AIPromptLog[] = [
  {
    id: 'log-1',
    category: 'Career & User Profiling',
    title: 'AI Career Path Recommendation Engine',
    description: 'Analyzes user education, current skills, strengths, and target goals to calculate compatibility scores and provide transparent explanations.',
    systemPrompt: `You are CareerBridge AI's Senior Career Counselor model. Analyze the candidate's education profile, technical skills, soft skills, and interests. Compare them against a standardized database of industry career paths. Output a ranked compatibility list with percentage scores, key matching factors, existing strengths, and exact missing skill gaps. Never guarantee employment; frame scores as AI Compatibility Scores.`,
    userPromptSample: `User Profile: B.Tech CSE (2025). Skills: Python (Advanced), Excel (Advanced), SQL (Beginner), Communication (Intermediate). Goals: Data Analytics, Hyderabad.`,
    expectedOutputFormat: `JSON array of matching career objects containing: title, matchScore, whyMatches[], existingStrengths[], missingSkills[], careerGrowth, averageSalary.`
  },
  {
    id: 'log-2',
    category: 'Skills Gap Detection',
    title: 'Skills Gap Comparison & Priority Indexing',
    description: 'Compares target role requirements against user skills matrix to categorize items into Mastered, Developing, and Missing.',
    systemPrompt: `Compare candidate skills against target career role prerequisites. For each skill, evaluate candidate level vs benchmark required level. Assign status: Strong, Needs Improvement, or Missing. Prioritize the top 3 high-impact skills candidate must acquire next to boost job readiness.`,
    userPromptSample: `Target Role: Data Analyst. User Skills: Python (Advanced), Excel (Advanced), SQL (Beginner).`,
    expectedOutputFormat: `Structured breakdown table + AI reasoning summary highlighting top 3 priority skills.`
  },
  {
    id: 'log-3',
    category: 'Personalized Learning Plan',
    title: '4-Month Progressive Skill Roadmap Generator',
    description: 'Generates a step-by-step milestone learning plan following the Learn → Practice → Build → Demonstrate framework.',
    systemPrompt: `Construct a 4-month progressive learning roadmap for skill gaps. Organize dependencies logically (prerequisites first). Each month must contain: target topic list, estimated study hours, and a real-world portfolio capstone project.`,
    userPromptSample: `Skill Gaps: SQL, Power BI, Business Statistics. Duration: 4 Months.`,
    expectedOutputFormat: `Month-by-month roadmap phases with project titles, descriptions, and learning resources.`
  },
  {
    id: 'log-4',
    category: 'Job Readiness Scoring',
    title: 'Multi-Factor Employability Score Engine',
    description: 'Evaluates job readiness across 5 dimensions: Technical Skills, Projects, Resume, Communication, and Interview Readiness.',
    systemPrompt: `Calculate an indicative job readiness score out of 100 based on candidate portfolio completeness. Break down into 5 key metrics. Provide actionable recommendations to push score above 85. State clearly that this is an indicative readiness score.`,
    userPromptSample: `Candidate Profile: Technical=80%, Projects=75%, Resume=65%, Communication=60%, Interview=55%.`,
    expectedOutputFormat: `Overall Score / 100, 5 category scores, and actionable feedback statement.`
  },
  {
    id: 'log-5',
    category: 'Job Safety & Scam Detection',
    title: 'Job Trust & Risk Indicator Scanner',
    description: 'Scans job text for warning signals like upfront fees, vague company details, and unrealistic salary claims.',
    systemPrompt: `Evaluate the provided job posting for scam risk indicators. Check for upfront payment requests, unrealistic salaries, missing contact details, and pressure tactics. Classify as Normal Verification, Additional Verification, or Potential Risk Indicators. Never say 'definitely fraudulent'; use prudent risk language.`,
    userPromptSample: `Job text containing "Deposit ₹2,500 security fee via UPI before interview".`,
    expectedOutputFormat: `Risk classification, risk score (0-100), detected warning flags, and safety recommendation.`
  }
];

export const initialChatMessages = [
  {
    id: 'msg-1',
    sender: 'assistant' as const,
    text: "Hi Alex! 👋 I'm your **CareerBridge AI** career companion. What would you like help with today? You can ask me to evaluate your career paths, analyze missing skills, or give interview tips!",
    timestamp: '10:00 AM'
  }
];
