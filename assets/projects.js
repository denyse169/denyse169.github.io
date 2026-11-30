/* PROJECTS: Add another object to this list to create a new card.
   Keep every text value in quotes. Leave url empty until a real link exists.
   "focus" values become the filter buttons above the project grid.
   Optional image: "assets/your-image.jpg"; provide a descriptive imageAlt.
   Do not add confidential project information. */
window.portfolioProjects = [
  {
    title: "Shipment Delay Process Improvement",
    category: "Business analysis portfolio project · Aug–Sep 2026",
    focus: ["Data Analysis", "Process Improvement", "Business Analysis"],
    summary: "I analyzed 200 shipment records for ShipRight Logistics, a portfolio case, to find out why deliveries were late. Then I turned what I found into process changes and requirements a delivery team could act on.",
    contributions: [
      "Analyzed delivery performance, delay causes, and operational KPIs using Excel and SQL.",
      "Built an interactive Power BI dashboard with KPI cards, carrier performance, delivery trends, delay reasons, and exception-resolution times to expose bottlenecks.",
      "Mapped AS-IS and TO-BE processes and ran root-cause analysis (5 Whys) and stakeholder analysis.",
      "Wrote Jira user stories, acceptance criteria, and UAT test cases to turn the findings into business requirements."
    ],
    tags: ["SQL", "Power BI", "Excel", "Process Mapping", "Root Cause Analysis", "Jira", "UAT"],
    url: "",
    image: "",
    imageAlt: ""
  },
  {
    title: "100 Million Learners: Global Learner Market Research",
    category: "Thunderbird student consulting project · Delivered Nov 2026",
    focus: ["Business Analysis", "Project Management"],
    summary: "The 100 Million Learners initiative aims to expand access to world-class entrepreneurship, leadership, and business education for learners around the world. Our team researched markets across Africa, Asia, and Latin America to learn how learners discover, evaluate, and engage with online education, and to help 100 Million Learners prioritize its outreach.",
    contributions: [
      "Co-led the student consulting team, coordinating the work and keeping the project on track through final delivery.",
      "Led research on the Sub-Saharan Africa region: learner motivations, messaging, visual storytelling, and social media engagement.",
      "Helped build the presentation slides that turned the research into clear recommendations.",
      "Researched every market with the same variables and rated priority markets on five criteria: market opportunity, learner demand, digital access, existing partnerships, and implementation readiness.",
      "Delivered two final deliverables: a regional landscape, and country-specific, practical outreach recommendations for the priority countries."
    ],
    tags: ["Market Research", "Market Prioritization", "Team Leadership", "Sub-Saharan Africa", "Learner Insights", "Storytelling"],
    url: "",
    image: "",
    imageAlt: ""
  },
  {
    title: "Siemens Mobility Project Manager Job Simulation",
    category: "Forage job simulation · Nov 2026",
    focus: ["Project Management", "Data Analysis"],
    summary: "Project management for rail infrastructure projects, focused on defining the right KPIs and keeping stakeholders informed through dashboards.",
    contributions: [
      "Established strategic KPIs to monitor rail infrastructure projects and align them with organizational goals.",
      "Created and updated Excel project dashboards that communicate complex metrics and progress to stakeholders.",
      "Worked through construction challenges and stakeholder feedback to keep projects moving and maintain stakeholder confidence."
    ],
    tags: ["KPI Development", "Dashboards", "Excel", "Stakeholder Management"],
    url: "",
    image: "",
    imageAlt: ""
  },
  {
    title: "Chick-fil-A: Data Analytics & Market Expansion Strategy",
    category: "Thunderbird team consulting project · Dec 2025",
    focus: ["Data Analysis", "Business Analysis"],
    summary: "A five-person team analysis of 5,000+ sales and customer records for a food chain, covering 3 product categories and 40+ locations, to identify profit-growth and expansion opportunities. My contribution focused on PESTEL analysis, visualization support, and insight interpretation.",
    contributions: [
      "Team analysis and recommendations; not a consulting engagement with the company or an implemented expansion.",
      "Team used Tableau to highlight underperforming segments and delivered 3+ data-driven recommendations to stakeholders.",
      "Individual contribution: PESTEL analysis, data visualization support, and interpretation and presentation of insights."
    ],
    tags: ["Tableau", "Data Visualization", "Market Analysis", "PESTEL"],
    url: "",
    image: "",
    imageAlt: "",
    caseStudyLabel: "Read the full case study",
    caseStudy: [
      {
        heading: "Business Question",
        text: "Which customer segment should the business prioritize, and which international city or region offers a promising expansion opportunity? The brief framed these as customer profitability and market-selection questions, using the 4Ps and PESTEL to translate analysis into actionable recommendations."
      },
      {
        heading: "Data & Tools",
        text: "The project dataset covered final sales, customer segments (Individual, Business Expense, and Catering), product categories, order counts, coupon usage, and U.S. state-level comparisons. The team used Tableau for visual analysis and a dashboard, alongside 4Ps and PESTEL research. The supplied materials do not establish the dataset’s origin, time period, or whether it represents actual company transactions."
      },
      {
        heading: "Analysis Approach",
        text: "The team compared segment sales, average order value, and order volume to distinguish purchasing frequency from basket size. It examined coupon usage and product-category sales, then compared high-revenue and high-average-order-value states to assess whether customer patterns held across different markets."
      },
      {
        heading: "Key Findings",
        text: "Individuals recorded 1,191 orders, compared with 707 for Business Expense and 414 for Catering, and led total sales. Similar average order values across segments pointed to order volume as the stronger differentiator. Coupon usage rates were broadly similar, and Healthy Options had the highest category sales. These findings support sales-based prioritization; the displayed measures do not establish net profitability."
      },
      {
        heading: "Recommendation",
        text: "The team recommended prioritizing Individuals and strengthening Healthy Options through greater variety, nutritional transparency, targeted value bundles, and frequency-oriented digital promotions. Manila was proposed for further expansion evaluation based on the PESTEL assessment. This was a strategic market-fit recommendation, not proof of local demand or financial viability."
      },
      {
        heading: "My Contribution",
        text: "I conducted the PESTEL analysis, supported data visualization by helping turn the analysis into clear charts, and contributed to the interpretation and presentation of insights. Customer analysis, market selection, and strategic recommendations are team outputs, not solely my deliverables."
      }
    ]
  },
  {
    title: "CRM Sales Pipeline Dashboard",
    category: "Maven Analytics guided project · Nov 2025",
    focus: ["Data Analysis"],
    summary: "I cleaned and analyzed 6,700+ closed CRM sales opportunities for a B2B computer hardware company, then built an interactive dashboard that sales managers can use to track their team's quarterly performance.",
    contributions: [
      "Summarized won and lost deals by quarter and by sales agent with pivot tables.",
      "Built an interactive dashboard with regional office and manager filters, KPI cards, win rate, and agent performance charts.",
      "Found an overall win rate of 63% (4,238 won vs. 2,473 lost) and a top agent who won about 2.5 times the team average."
    ],
    tags: ["Google Sheets", "Pivot Tables", "Dashboards", "Sales Analytics", "Guided Project"],
    url: "dashboards/#crm-sales",
    image: "",
    imageAlt: ""
  },
  {
    title: "CRM Demand Forecast & Accuracy Analysis",
    category: "Google Sheets · Demand planning project · Nov 2026",
    focus: ["Data Analysis", "Operations"],
    summary: "In Nov 2026, I extended my CRM Sales Pipeline Dashboard into a demand planning exercise using the same data. Working with Won deals from a B2B computer hardware company (Maven Analytics sample dataset covering Mar–Dec 2017), I built monthly sales actuals and a 3-month moving-average forecast, then measured forecast accuracy and bias, the core metrics demand planners use.",
    contributions: [
      "Totaled $10.0M in Won sales across 10 months and reconciled monthly totals to the overall total to confirm the data was complete.",
      "Forecast MAPE was 21.8% with a bias of −1.6%: the errors were large but random, not systematic over- or under-forecasting.",
      "Found a quarter-end sales spike: March, June, September, and December sales ($1.1M–$1.3M) ran far above the months right after them (about $0.7M), likely from sales teams closing deals before quarter-end. The moving average missed this pattern.",
      "Next step: add a quarterly seasonality adjustment to the forecast and compare its accuracy with this baseline."
    ],
    tags: ["Google Sheets", "SUMIFS", "EDATE", "Moving Averages", "Forecast Accuracy (MAPE)", "Demand Planning"],
    url: "dashboards/#crm-forecast",
    image: "dashboards/crm-demand-forecast.png",
    imageAlt: "Google Sheets table of monthly actual sales, 3-month moving-average forecast, error, and absolute percent error, with MAPE 21.82% and bias -1.63%, beside a line chart of actual versus forecast sales from March to December 2017"
  },
  {
    title: "Walmart Area Manager Job Simulation",
    category: "Forage job simulation · Mar 2026",
    focus: ["Operations", "Data Analysis"],
    summary: "Running a shift in a high-volume distribution setting by using operational data to balance safety, quality, speed, and staffing.",
    contributions: [
      "Analyzed operational and shift data to identify risks, prioritize workload, and support efficient freight flow and productivity.",
      "Used performance information to make real-time decisions that balanced safety, quality, speed, and staffing needs.",
      "Recommended actions to improve team performance, workflow efficiency, and shift execution."
    ],
    tags: ["Operations Analysis", "Workflow Efficiency", "Performance Data"],
    url: "",
    image: "",
    imageAlt: ""
  },
  {
    title: "Barrow Global Consulting Project",
    category: "Thunderbird consulting project · Jan–May 2026",
    focus: ["Business Analysis", "Data Analysis"],
    summary: "Research and cost analysis supporting the global strategy of Barrow Global, a healthcare organization.",
    contributions: [
      "Researched demographics, healthcare systems and infrastructure, and cost structures to generate strategic insights.",
      "Developed an Excel-based cost analysis model.",
      "Contributed to a research compendium that consolidates key data, insights, and recommendations for medical professionals and strategic reports."
    ],
    tags: ["Cost Modeling", "Excel", "Research Synthesis", "Healthcare"],
    url: "",
    image: "",
    imageAlt: ""
  }
];
