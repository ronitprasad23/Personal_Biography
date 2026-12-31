import fraudDetectionImg from '../assets/images/project-fraud-detection.jpg';
import netflixAnalysisImg from '../assets/images/project-netflix-analysis.jpg';
import ecommerceAnalyticsImg from '../assets/images/project-ecommerce-analytics.jpg';

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'business-analysis', label: 'Business Analysis' },
];

export const projectsData = [
  // ------------------------------------------------------------------
  // CATEGORY A: DATA ANALYTICS PROJECTS
  // ------------------------------------------------------------------
  {
    id: 'netflix-movie-data-analysis',
    title: 'Netflix Movie Data Analysis',
    type: 'data-analytics',
    category: 'Data Analytics',
    status: 'Academic / Initial Project',
    image: netflixAnalysisImg,
    imageAlt: 'Minimalist translucent cinema frame and glowing trend curve for Netflix Movie Data Analysis',
    description:
      'Analyse Netflix content data to identify trends in movie and TV show releases, genres, ratings and content distribution.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: '#github-placeholder-netflix-analysis',
    liveDemoUrl: '#demo-placeholder-netflix-analysis',
    isPlaceholderLinks: true,
    details: {
      datasetOverview:
        'Structured catalogue dataset containing title type, release year, country, genre listings, duration, and maturity rating.',
      dataCleaning:
        'Standardise date formats, inspect missing values across director/country columns, trim text inconsistencies, and parse multi-label genres.',
      analysisMethodology:
        'Exploratory data analysis comparing Movies vs TV Shows over time, genre frequency distributions, regional volume, and rating breakdowns.',
      keyFindings:
        'Document verified findings here once your final notebook results are ready (avoiding placeholder metrics).',
      visualisations:
        'Release-year trend lines, genre count bar charts, content-type composition visuals, and country-level heatmaps.',
      businessInsights:
        'Highlight content diversification patterns and audience-rating balance to illustrate how catalogue trends inform content strategy.',
    },
  },
  {
    id: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection System',
    type: 'data-analytics',
    category: 'Data Analytics',
    status: 'Academic / Initial Project',
    image: fraudDetectionImg,
    imageAlt: 'Abstract dark obsidian card and anomaly network visual for Credit Card Fraud Detection System',
    description:
      'Analyse transaction data and develop a machine learning-based approach to identify potentially fraudulent transactions.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
    githubUrl: '#github-placeholder-fraud-detection',
    liveDemoUrl: '#demo-placeholder-fraud-detection',
    isPlaceholderLinks: true,
    details: {
      datasetOverview:
        'Labelled transaction dataset featuring severe class imbalance between legitimate and fraudulent records.',
      dataCleaning:
        'Check nulls and duplicates, review feature scales, and inspect class distribution before splitting train and test sets.',
      analysisMethodology:
        'Exploratory anomaly review followed by baseline Scikit-learn classification models evaluated with precision, recall, and F1-score.',
      keyFindings:
        'Insert verified model metrics and confusion-matrix takeaways after completing final evaluation.',
      visualisations:
        'Class-imbalance charts, feature distribution plots, correlation heatmaps, and precision-recall comparisons.',
      businessInsights:
        'Balance false-positive alerts (customer friction) against missed fraud cases (financial loss) when framing operational thresholds.',
    },
  },
  {
    id: 'ecommerce-customer-analytics',
    title: 'E-commerce Customer Analytics',
    type: 'data-analytics',
    category: 'Data Analytics',
    status: 'Academic / Initial Project',
    image: ecommerceAnalyticsImg,
    imageAlt: 'Minimalist 3D dark glass bar chart visual for E-commerce Customer Analytics',
    description:
      'Analyse customer purchasing behaviour, sales performance, customer segmentation and business trends.',
    tags: ['SQL', 'Python', 'Excel', 'Power BI'],
    githubUrl: '#github-placeholder-ecommerce-analytics',
    liveDemoUrl: '#demo-placeholder-ecommerce-analytics',
    isPlaceholderLinks: true,
    details: {
      datasetOverview:
        'Relational e-commerce dataset spanning orders, customer profiles, product categories, and transaction timestamps.',
      dataCleaning:
        'Resolve duplicate order entries, validate pricing/quantity totals in SQL & Excel, and handle incomplete customer fields.',
      analysisMethodology:
        'SQL aggregations for sales KPIs, Python segmentation analysis (such as RFM concepts), and Power BI dashboard structuring.',
      keyFindings:
        'Add verified segment takeaways and seasonal sales patterns once analysis is finalised.',
      visualisations:
        'Executive KPI overview, monthly revenue trends, category contribution charts, and customer segment breakdowns.',
      businessInsights:
        'Translate purchase frequency and segment profiles into focused retention and cross-selling recommendations.',
    },
  },
  {
    id: 'sales-forecasting-anomaly-detection',
    title: 'Sales Forecasting and Anomaly Detection',
    type: 'data-analytics',
    category: 'Data Analytics',
    status: 'Planned Project',
    artworkVariant: 'sales-forecasting',
    description:
      'Analyse historical sales data, identify unusual sales patterns and explore forecasting techniques to support business decisions.',
    tags: ['Python', 'Pandas', 'SQL', 'Data Visualisation'],
    githubUrl: '#github-placeholder-sales-forecasting',
    liveDemoUrl: '#demo-placeholder-sales-forecasting',
    isPlaceholderLinks: true,
    details: {
      datasetOverview:
        'Time-series sales records aggregated by day/week/month across product lines or regions.',
      dataCleaning:
        'Verify continuous date indexing, reconcile missing periods, handle outliers carefully, and aggregate with SQL.',
      analysisMethodology:
        'Trend and seasonality decomposition, statistical threshold checks for anomalies, and introductory forecasting baselines.',
      keyFindings:
        'Marked as a planned project — update with verified anomaly events and forecast evaluation after implementation.',
      visualisations:
        'Historical vs baseline trend plots, highlighted anomaly markers, and seasonal comparison charts.',
      businessInsights:
        'Demonstrate how spotting unusual dips or spikes early supports inventory planning and proactive business reviews.',
    },
  },

  // ------------------------------------------------------------------
  // CATEGORY B: BUSINESS ANALYSIS PRACTICE CASE STUDIES
  // ------------------------------------------------------------------
  {
    id: 'ba-business-requirements-analysis',
    title: 'Business Requirements Analysis',
    type: 'business-analysis',
    category: 'Business Analysis',
    status: 'Practice Case Study',
    artworkVariant: 'ba-requirements',
    description:
      'Structured practice exercise framing business needs, stakeholder priorities, and clear functional requirements from an ambiguous problem brief.',
    tags: ['Requirement Gathering', 'Documentation', 'Excel'],
    details: {
      businessProblem:
        'Teams often start building solutions before clearly separating high-level business needs from detailed system requirements, leading to rework.',
      projectObjective:
        'Practice translating an open-ended operational scenario into structured, traceable business and functional requirements.',
      stakeholders:
        'Operations lead, end users, analytics team, project coordinator, and decision-makers (academic scenario).',
      businessRequirements:
        'Define measurable goals, scope boundaries, assumptions, constraints, and key priority drivers.',
      functionalRequirements:
        'Break approved goals into concise, testable functional statements and acceptance criteria.',
      processFlow:
        'Discovery notes → Stakeholder alignment → Requirement prioritisation → Review & sign-off checklist.',
      proposedSolution:
        'Deliver a concise Business Requirements Document (BRD) template paired with a requirements traceability sheet in Excel.',
      expectedBusinessOutcome:
        'Reduces requirement ambiguity, clarifies scope early, and improves alignment between business and technical teams.',
    },
  },
  {
    id: 'ba-ecommerce-process-analysis',
    title: 'E-commerce Business Process Analysis',
    type: 'business-analysis',
    category: 'Business Analysis',
    status: 'Practice Case Study',
    artworkVariant: 'ba-ecommerce-process',
    description:
      'Practice case study mapping an online order-to-fulfilment workflow to spot handoff friction, delays, and reporting blind spots.',
    tags: ['Process Flow Diagrams', 'Draw.io', 'Business Process Analysis'],
    details: {
      businessProblem:
        'Fragmented order tracking across browsing, checkout, inventory confirmation, and delivery can cause customer confusion and delayed issue resolution.',
      projectObjective:
        'Document the end-to-end As-Is e-commerce workflow and identify practical process bottlenecks worth monitoring.',
      stakeholders:
        'Customers, order fulfilment staff, inventory managers, customer support, and management (practice scenario).',
      businessRequirements:
        'Maintain clear order-status visibility, timely exception alerts, and consistent operational metrics across steps.',
      functionalRequirements:
        'Outline stage transitions, cancellation/return handling rules, and reporting checkpoints.',
      processFlow:
        'Order placed → Payment verified → Stock check → Packing & dispatch → Delivery confirmation → Feedback/returns.',
      proposedSolution:
        'Create clear As-Is and To-Be swimlane diagrams in Draw.io accompanied by a concise KPI tracking list.',
      expectedBusinessOutcome:
        'Improves visibility across handoffs and highlights practical opportunities to streamline customer order updates.',
    },
  },
  {
    id: 'ba-customer-journey-analysis',
    title: 'Customer Journey Analysis',
    type: 'business-analysis',
    category: 'Business Analysis',
    status: 'Practice Case Study',
    artworkVariant: 'ba-customer-journey',
    description:
      'Practice exercise examining user touchpoints from discovery through repeat engagement to surface drop-off risks and experience gaps.',
    tags: ['Analytical Thinking', 'Stakeholder Communication', 'Confluence'],
    details: {
      businessProblem:
        'When drop-offs occur across multiple touchpoints, businesses need structured visibility into user expectations and friction points.',
      projectObjective:
        'Map key customer stages, pain points, questions, and feedback opportunities in a clear journey framework.',
      stakeholders:
        'Customers, product/business team, customer support, and analytics reviewers (academic scenario).',
      businessRequirements:
        'Capture qualitative pain points alongside measurable conversion checkpoints at each stage.',
      functionalRequirements:
        'Structure touchpoint tables covering stage goal, user action, friction point, and potential improvement.',
      processFlow:
        'Awareness → Consideration → First transaction → Onboarding/support → Repeat engagement.',
      proposedSolution:
        'Organise journey documentation in Confluence or structured sheets with prioritised friction-point recommendations.',
      expectedBusinessOutcome:
        'Provides a shared view of the customer experience to guide focused retention and usability improvements.',
    },
  },
  {
    id: 'ba-process-improvement',
    title: 'Business Process Improvement',
    type: 'business-analysis',
    category: 'Business Analysis',
    status: 'Practice Case Study',
    artworkVariant: 'ba-process-improvement',
    description:
      'Structured practice study comparing manual reporting workflows against streamlined approaches to reduce repetitive effort and errors.',
    tags: ['Problem-Solving', 'Microsoft Visio', 'Draw.io', 'Excel'],
    details: {
      businessProblem:
        'Manual copy-paste consolidation of weekly business reports introduces formatting errors, delays decisions, and consumes staff time.',
      projectObjective:
        'Evaluate a repetitive reporting process and propose a cleaner, standardised workflow with clearer data quality checks.',
      stakeholders:
        'Reporting analysts, department coordinators, and business managers (practice scenario).',
      businessRequirements:
        'Standardise input templates, shorten reporting turnaround time, and ensure repeatable accuracy.',
      functionalRequirements:
        'Define data-validation rules, standardised column schemas, and summary dashboard views.',
      processFlow:
        'Raw exports → Validation check → Standardised Excel/SQL transform → Visual summary → Stakeholder review.',
      proposedSolution:
        'Document an improved workflow contrasting As-Is manual steps with a standardised To-Be reporting pipeline.',
      expectedBusinessOutcome:
        'Cuts repetitive manual checks, improves consistency across reports, and frees time for actual insight interpretation.',
    },
  },
  {
    id: 'ba-requirement-docs-user-stories',
    title: 'Requirement Documentation and User Stories',
    type: 'business-analysis',
    category: 'Business Analysis',
    status: 'Practice Case Study',
    artworkVariant: 'ba-user-stories',
    description:
      'Practice portfolio artifact demonstrating user stories, acceptance criteria, use cases, and basic Agile backlog structuring.',
    tags: ['User Stories', 'Use Cases', 'Jira', 'Basic Agile'],
    details: {
      businessProblem:
        'High-level feature ideas are difficult to execute cleanly without clear user-centric descriptions and testable completion criteria.',
      projectObjective:
        'Practice converting a business reporting requirement set into well-structured user stories, use cases, and backlog items.',
      stakeholders:
        'Business stakeholder, analyst, end user, and project reviewer (practice scenario).',
      businessRequirements:
        'Ensure every planned capability clearly states who benefits, what is needed, and why it adds value.',
      functionalRequirements:
        'Write concise "As a / I want / So that" user stories paired with clear acceptance criteria and edge cases.',
      processFlow:
        'Epic breakdown → User story drafting → Acceptance criteria → Backlog prioritisation → Review.',
      proposedSolution:
        'Maintain structured epics, user stories, and use-case outlines suitable for tracking in Jira or Confluence.',
      expectedBusinessOutcome:
        'Clarifies expectations early, supports Agile collaboration, and creates a repeatable documentation habit.',
    },
  },
];
