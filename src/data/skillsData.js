// Visually separated Tools & Platforms (Categories A, B, C)
export const toolsData = [
  {
    id: 'data-analytics-tools',
    code: 'Category A',
    category: 'Data Analytics Tools',
    description:
      'Core tools used for querying databases, cleaning spreadsheets, analysing datasets, and building reports.',
    accent: 'blue',
    items: [
      {
        name: 'Microsoft Excel',
        description: 'Formulas, pivot tables, lookups, and structured data analysis.',
        icon: 'sheet',
      },
      {
        name: 'SQL',
        description: 'Structured querying, filtering, joins, and aggregations.',
        icon: 'database',
      },
      {
        name: 'Python',
        description: 'Scripting, data manipulation, and exploratory workflows.',
        icon: 'code',
      },
      {
        name: 'Power BI',
        description: 'Interactive dashboards, KPI visuals, and business reporting.',
        icon: 'chartBar',
      },
      {
        name: 'PostgreSQL',
        description: 'Relational database storage, schema understanding, and SQL queries.',
        icon: 'server',
      },
    ],
  },
  {
    id: 'data-analysis-libraries',
    code: 'Category B',
    category: 'Data Analysis Libraries',
    description:
      'Python libraries studied for data wrangling, numerical computing, visualisation, and introductory ML.',
    accent: 'purple',
    items: [
      {
        name: 'Pandas',
        description: 'DataFrames, cleaning, transformation, and grouping workflows.',
        icon: 'table',
      },
      {
        name: 'NumPy',
        description: 'Array operations and numerical computation fundamentals.',
        icon: 'grid',
      },
      {
        name: 'Matplotlib',
        description: 'Foundational charts, trend lines, and custom visual plots.',
        icon: 'lineChart',
      },
      {
        name: 'Seaborn',
        description: 'Statistical visualisations, distributions, and correlation plots.',
        icon: 'layers',
      },
      {
        name: 'Scikit-learn',
        description: 'Basic supervised learning models and evaluation concepts.',
        icon: 'brain',
      },
    ],
  },
  {
    id: 'business-analysis-tools',
    code: 'Category C',
    category: 'Business Analysis Tools',
    description:
      'Collaboration, diagramming, and documentation tools relevant to Business Analysis coursework and practice.',
    accent: 'blue',
    items: [
      {
        name: 'Jira',
        description: 'Tracking user stories, backlog items, and task workflows (basic).',
        icon: 'kanban',
      },
      {
        name: 'Confluence',
        description: 'Organising requirement notes and structured documentation (basic).',
        icon: 'fileText',
      },
      {
        name: 'Microsoft Visio',
        description: 'Structured business process flow diagrams (basic).',
        icon: 'gitMerge',
      },
      {
        name: 'Draw.io',
        description: 'Flowcharts, use-case diagrams, and process mapping.',
        icon: 'workflow',
      },
      {
        name: 'Microsoft Excel',
        description: 'Requirement trackers, comparison tables, and summary sheets.',
        icon: 'sheet',
      },
    ],
  },
];

// Clearly separated Core Skills (Data Analytics & Business Analysis)
export const coreSkillsData = [
  {
    id: 'data-analytics-skills',
    title: 'Data Analytics',
    subtitle: 'Analytical techniques focused on preparing, exploring, and interpreting data.',
    accent: 'blue',
    skills: [
      { name: 'Data Cleaning', icon: 'sparkles' },
      { name: 'Exploratory Data Analysis', icon: 'search' },
      { name: 'SQL Queries', icon: 'database' },
      { name: 'Data Visualisation', icon: 'barChart' },
      { name: 'Statistical Analysis', icon: 'sigma' },
      { name: 'Excel Data Analysis', icon: 'sheet' },
      { name: 'Basic Machine Learning', icon: 'brain' },
      { name: 'Dashboard Development', icon: 'pieChart' },
    ],
  },
  {
    id: 'business-analysis-skills',
    title: 'Business Analysis',
    subtitle: 'Category D — Structured practices for understanding problems, processes, and requirements.',
    accent: 'purple',
    skills: [
      { name: 'Requirement Gathering', icon: 'clipboardList' },
      { name: 'Requirement Analysis', icon: 'fileSearch' },
      { name: 'Business Process Analysis', icon: 'workflow' },
      { name: 'Documentation', icon: 'fileText' },
      { name: 'User Stories', icon: 'bookOpen' },
      { name: 'Use Cases', icon: 'listChecks' },
      { name: 'Process Flow Diagrams', icon: 'network' },
      { name: 'Stakeholder Communication', icon: 'users' },
      { name: 'Problem-Solving', icon: 'lightbulb' },
      { name: 'Basic Agile Methodology', icon: 'repeat' },
      { name: 'Analytical Thinking', icon: 'target' },
    ],
  },
];
