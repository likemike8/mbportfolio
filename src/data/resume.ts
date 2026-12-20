// Single source of truth for all bio, skills, experience and education content.
// Parsed from "Michael Boyd Resume - Data Scientist" (the current resume).
// Every page imports from here — never hand-copy this text into pages.

export const site = {
  name: 'Michael Boyd',
  domain: 'michaelboydsi.com',
  title: 'Michael Boyd — Data Scientist',
  tagline: 'Data scientist focused on statistical analysis, ML model evaluation, and analytical review.',
  description:
    'Michael Boyd is a data scientist (USC MS, Applied Data Science) who evaluates AI-generated analytical work, authors multi-step analytical benchmarks, and designs long-running coding tasks for open-source Python libraries.',
  linkedin: 'https://linkedin.com/in/michaelllboyd',
  github: 'https://github.com/likemike8',
  // TODO: replace with your Formspree form ID (e.g. "xwzgkabc") from https://formspree.io
  formspreeId: 'xljnwydq',
};

export const summary =
  'Data scientist (USC MS, Applied Data Science; BS, Business Administration) who has evaluated AI-generated analytical work since 2024, flagging methodological errors, data leakage, and unsupported statistical inferences, and writing rubrics and clear, actionable feedback. Authored 30+ multi-step analytical benchmarks; grounded in statistics, A/B testing, and ML model evaluation.';

export const skills: { label: string; items: string[] }[] = [
  {
    label: 'Statistics & Modeling',
    items: [
      'Statistical analysis',
      'A/B testing',
      'ML model evaluation',
      'Exploratory data analysis',
      'Data cleaning',
    ],
  },
  {
    label: 'Programming & Data',
    items: [
      'Python (pandas, scikit-learn, Keras, TensorFlow)',
      'R',
      'SQL',
      'HiveQL',
      'PySpark',
      'MongoDB',
      'AWS',
      'HDFS',
      'MapReduce',
    ],
  },
  {
    label: 'Reporting & Visualization',
    items: [
      'Excel',
      'Microsoft PowerPoint',
      'Tableau',
      'Power BI',
      'Anaplan',
      'Matplotlib',
      'Seaborn',
      'Jupyter',
    ],
  },
  {
    label: 'Review & Communication',
    items: [
      'Methodology review',
      'Rubric design',
      'Peer review',
      'Technical writing',
    ],
  },
];

export const experience: {
  org: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
}[] = [
  {
    org: 'Independent Contractor',
    role: 'Freelance Data Science & AI Evaluation Specialist',
    location: 'Remote',
    dates: 'Mar 2024 – Present',
    bullets: [
      'Evaluated multi-file data science deliverables (exploratory notebooks, SQL pipelines, predictive models), flagging methodological errors, data leakage, and unsupported statistical inferences in frontier model outputs.',
      'Designed and calibrated fine-grained grading rubrics scoring factual accuracy, analytical depth, and code maintainability; reviewed peer submissions to uphold strict quality bars.',
      'Conducted systematic failure-mode analyses across competing model responses, documenting recurring defects in data manipulation and code synthesis to inform RLHF and post-training iteration.',
      'Authored 30+ multi-step analytical benchmarks grounded in public datasets, turning open-ended business and quantitative questions into verifiable workflows (ingestion, cleaning, statistical analysis, visualization) with explicit acceptance criteria.',
      'Audited and debugged AI-generated Python, SQL, and PySpark code for numerical accuracy, algorithmic complexity, and API compliance, authoring reference patches that resolved silent logic and boundary failures.',
      'Crafted and solved complex mathematical problems to train advanced AI models; evaluated and ranked AI-generated responses for accuracy, relevance, and quality to improve model reliability.',
    ],
  },
  {
    org: 'Correlation One',
    role: 'Data Science for All / Empowerment Fellow',
    location: 'Remote',
    dates: 'Sep 2021 – Mar 2022',
    bullets: [
      'Prepared weekly deliverables culminating in a live dashboard, datafolio, and capstone presentation.',
      'Selected from the top 2% of applicants; completed with honors, building analytics skills in Python, SQL, and Tableau.',
      'Supported project management for a three-person data product team, reporting status and issues to the teaching assistant.',
    ],
  },
];

export const education: {
  school: string;
  degree: string;
  location: string;
  dates: string;
  notes?: string[];
}[] = [
  {
    school: 'University of Southern California',
    degree: 'Master of Science, Applied Data Science  |  GPA: 3.42',
    location: 'Los Angeles, CA',
    dates: 'Jan 2023 – May 2026',
  },
  {
    school: 'University of Southern California, Marshall School of Business',
    degree: 'Bachelor of Science, Business Administration',
    location: 'Los Angeles, CA',
    dates: 'Aug 2014 – Aug 2018',
    notes: [
      'Exchange semester, University of Navarra, Pamplona, Spain (Jan – May 2017): business coursework in cross-cultural teams',
    ],
  },
];

export const relevantCoursework = [
  'Data Analysis for Decision Making',
  'Data Science at Scale',
  'Principles of Programming for Data Science',
  'Foundations of Data Management',
  'Big Data Ecosystems',
  'Information Retrieval and Web Search Engines',
];
