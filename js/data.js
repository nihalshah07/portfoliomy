/**
 * Nihal Shah — Recruiter-First Portfolio Data
 * Verified facts from resume & live public credentials.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Nihal Shah',
    email: 'nihalshah651@gmail.com',
    phone: '+91-7889640197',
    linkedin: 'https://www.linkedin.com/in/nihalaijazshah/',
    github: 'https://github.com/nihalshah07',
    resume: 'assets/Nihal_Shah_Resume.pdf',
    rotatingRoles: [
      'Cloud & AI Program Manager',
      'Enterprise GCP Delivery Lead',
      'RFP & Multi-Vendor Governance',
      'Agile Product & Release PM'
    ]
  },

  experience: [
    {
      id: 'google-cloud',
      company: 'Google Cloud',
      role: 'Project Manager (Apprenticeship)',
      period: 'Apr 2025 – Present',
      location: 'Mumbai, India',
      badge: 'Current Role',
      summary: 'Leading cross-functional cloud infrastructure, procurement governance, and GenAI executive enablement across flagship enterprise accounts.',
      highlights: [
        '<strong>19 enterprise projects across 5 SBI entities</strong> — coordinated timelines, escalations, and multi-vendor execution across Google Cloud, SISL, and Airtel Business.',
        '<strong>SBI GCP Landing Zone</strong> — drove 300 Mbps GCP-to-Airtel &amp; 50 Mbps DC interconnects, BGP routing, IPsec tunnels, and InfoSec URL allowlisting.',
        '<strong>Competitive CSP &amp; Martech RFPs</strong> — governed 8 qualified bidders with <strong>100% milestone compliance</strong> and helped secure a "One Google" BigQuery + Looker + GCP mandate.',
        '<strong>Executive AI Enablement &amp; Summit Ops</strong> — led Gemini Enterprise &amp; NotebookLM sessions for SBI DGMs, directed Google Cloud Startup Summit Demo Division (<strong>300+ CXOs</strong>, 600+ profiled DB), and mobilized <strong>400+ Googlers</strong> for Google Serve CSR.'
      ],
      tags: ['GCP Landing Zone', 'BigQuery & Looker', 'RFP Governance', 'Gemini Enterprise', 'BGP / IPsec', 'C-Suite Alignment']
    },
    {
      id: 'telus',
      company: 'Telus International',
      role: 'Online Project Data Analyst',
      period: 'Oct 2024 – Mar 2025',
      location: 'Remote',
      badge: 'GenAI QA',
      summary: 'Validated and benchmarked large-scale Generative AI training and evaluation datasets against strict quality SLAs.',
      highlights: [
        '<strong>98.5% SLA task quality score</strong> — consistently exceeded strict Generative AI accuracy, safety, and formatting rubrics.',
        '<strong>Structured data auditing</strong> — identified edge-case hallucinations and annotation drift to improve downstream model reliability.',
        '<strong>High-throughput remote delivery</strong> — met weekly turnaround targets independently across evolving guidelines.'
      ],
      tags: ['GenAI Evaluation', '98.5% SLA', 'Data QA', 'Prompt Auditing']
    },
    {
      id: 'alhabib-pdm',
      company: 'Alhabib Travels',
      role: 'Project Development Manager',
      period: 'Apr 2024 – Oct 2024',
      location: 'Srinagar, India',
      badge: 'Full SDLC',
      summary: 'Owned end-to-end SDLC delivery, sprint governance, and production releases for commercial travel web infrastructure.',
      highlights: [
        '<strong>−25% critical deployment bugs</strong> — instituted pre-release QA gates, dependency tracking, and risk mitigation checklists.',
        '<strong>Full SDLC ownership</strong> — launched and iterated <a href="https://www.alhabibtravels.com" target="_blank" rel="noopener noreferrer" class="inline-link">alhabibtravels.com ↗</a> from requirements to production.',
        '<strong>Agile Scrum execution</strong> — ran sprint planning, standups, backlog grooming, and executive status reporting.'
      ],
      tags: ['Full SDLC', 'Scrum Master', 'Release Governance', 'Jira & Confluence']
    },
    {
      id: 'alhabib-intern',
      company: 'Alhabib Travels',
      role: 'Project Management Intern',
      period: 'Oct 2023 – Mar 2024',
      location: 'Srinagar, India',
      badge: 'Agile Transition',
      summary: 'Supported the organization’s shift from ad-hoc delivery to structured Agile workflows and sprint tracking.',
      highlights: [
        '<strong>Agile workflow rollout</strong> — built sprint schedules, WBS trackers, and milestone boards for engineering and design teams.',
        '<strong>Weekly stakeholder visibility</strong> — authored structured executive progress reports and dependency logs.'
      ],
      tags: ['Agile Transition', 'Sprint Scheduling', 'WBS', 'Stakeholder Reporting']
    },
    {
      id: 'inter-digital',
      company: 'Inter Digital Pvt Ltd',
      role: 'Web Development Intern',
      period: 'Aug 2021 – Oct 2021',
      location: 'India',
      badge: 'Engineering Foundation',
      summary: 'Built responsive front-end interfaces and strengthened hands-on software engineering fundamentals.',
      highlights: [
        '<strong>Hands-on web engineering</strong> — developed responsive HTML, CSS, and JavaScript components for client web pages.',
        '<strong>Cross-functional fluency</strong> — bridged technical implementation with client requirements early in career.'
      ],
      tags: ['HTML / CSS / JS', 'Responsive UI', 'Front-End Delivery']
    }
  ],

  projects: [
    {
      id: 'asha-saathi',
      category: 'ai',
      categoryLabel: 'AI & HealthTech',
      index: '01',
      title: 'ASHA Saathi',
      subtitle: 'Voice-First AI Clinical PWA',
      metric: '11 min',
      metricNote: 'saved per home visit · 6 MoHFW registers unified',
      summary: 'Offline-first clinical PWA turning Hindi/Hinglish voice notes into structured health registers, deterministic triage, and 1-click Form-AAA PDFs.',
      cover: 'assets/project-asha-saathi.jpg',
      tags: ['Offline-First PWA', 'Hindi/Hinglish Voice', 'Clinical Triage', 'Face ID'],
      caseStudy: {
        period: 'Flagship Product',
        metrics: [
          { val: '11 min', label: 'Saved per home visit' },
          { val: '6', label: 'MoHFW registers unified' },
          { val: '1-Click', label: 'Form-AAA PDF export' }
        ],
        challenge: 'Frontline ASHA health workers spend excessive time manually filling six separate paper registers in low-connectivity rural areas, creating data lag and delayed risk escalation.',
        solution: 'Designed an offline-first Progressive Web App that captures natural Hindi/Hinglish speech, auto-populates all six Ministry of Health registers, runs deterministic clinical triage, verifies patients via Face ID, visualizes ward heat-maps, and exports official Form-AAA PDFs in one tap.',
        highlights: [
          'Voice-to-structured-register pipeline engineered for real-world Hindi/Hinglish field accents.',
          'Deterministic triage rules flag high-risk maternal and child health cases offline.',
          'Supervisor ward heat-maps and instant Form-AAA PDF generation eliminate manual end-of-month compilation.'
        ],
        stack: ['PWA', 'Voice AI', 'Deterministic Triage', 'Face ID', 'Offline Sync', 'PDF Generation'],
        liveUrl: null,
        graphNode: 'asha-saathi'
      }
    },
    {
      id: 'smartwatch',
      category: 'hardware',
      categoryLabel: 'Hardware / IoT',
      index: '02',
      title: 'Accessibility Smartwatch',
      subtitle: 'Assistive Wearable Prototype',
      metric: '+40%',
      metricNote: 'user satisfaction · ₹50,000 budget over 7 months',
      summary: 'Assistive IoT wearable combining ultrasonic obstacle sensing, tactile haptic patterns, and multilingual voice cues within a strict ₹50K budget.',
      cover: 'assets/project-smartwatch.jpg',
      tags: ['Ultrasonic Sensors', 'Haptic Feedback', 'Multilingual Voice', 'Budget & Scope'],
      caseStudy: {
        period: '7-Month Hardware Delivery',
        metrics: [
          { val: '+40%', label: 'User satisfaction lift' },
          { val: '₹50,000', label: 'Total budget managed' },
          { val: '7 mo', label: 'Concept to prototype' }
        ],
        challenge: 'Standard wearables rely heavily on visual screens, leaving visually impaired users underserved for real-time obstacle awareness and accessible navigation.',
        solution: 'Managed scope, ₹50,000 budget, component procurement, and iterative user testing to ship a tactile wearable integrating ultrasonic sensors, directional haptic feedback, and multilingual voice alerts.',
        highlights: [
          'Delivered on time and on budget across hardware sourcing, firmware integration, and usability validation.',
          'Iterative feedback cycles with target users drove a +40% satisfaction increase over baseline prototypes.',
          'Multilingual voice alerts paired with silent haptic patterns for noisy or public environments.'
        ],
        stack: ['IoT Hardware', 'Ultrasonic Sensing', 'Haptics', 'Multilingual Voice', 'Budget Control'],
        liveUrl: null,
        graphNode: 'smartwatch'
      }
    },
    {
      id: 'shopping-kashmir',
      category: 'web',
      categoryLabel: 'Web & Commerce',
      index: '03',
      title: 'ShoppingInKashmir.com',
      subtitle: 'E-Commerce & ERP Marketplace',
      metric: '−30%',
      metricNote: 'page-load time via Agile sprint optimization',
      summary: 'Full-stack e-commerce marketplace featuring real-time ERP inventory sync, secure payment gateways, and sprint-driven performance tuning.',
      cover: 'assets/project-shopping-kashmir.jpg',
      tags: ['ERP Inventory Sync', 'Payment Gateways', 'Performance', 'Agile Delivery'],
      caseStudy: {
        period: 'Production E-Commerce',
        metrics: [
          { val: '−30%', label: 'Page-load reduction' },
          { val: 'Live', label: 'ERP inventory sync' },
          { val: '100%', label: 'Secure checkout flow' }
        ],
        challenge: 'Regional artisan commerce required reliable inventory accuracy across offline and online stock alongside fast mobile checkout performance.',
        solution: 'Led Agile delivery sprints to integrate ERP inventory synchronization, multi-method payment gateways, and front-end asset optimization.',
        highlights: [
          'Cut storefront page-load times by 30% through prioritized technical debt and asset optimization sprints.',
          'Automated ERP inventory sync to prevent overselling across high-demand seasonal catalogs.',
          'Coordinated QA and security validation for live payment gateway cutover.'
        ],
        stack: ['E-Commerce', 'ERP Integration', 'Payment Gateways', 'Agile Sprints', 'Web Performance'],
        liveUrl: 'https://www.shoppinginkashmir.com',
        graphNode: 'shopping-kashmir'
      }
    },
    {
      id: 'alhabib-platform',
      category: 'web',
      categoryLabel: 'Web & Commerce',
      index: '04',
      title: 'AlhabibTravels.com',
      subtitle: 'Commercial Travel Web Platform',
      metric: '−25%',
      metricNote: 'critical deployment bugs via QA & risk controls',
      summary: 'End-to-end SDLC delivery and Scrum release management for a commercial travel booking web platform.',
      cover: 'assets/project-alhabib-travels.jpg',
      tags: ['Full SDLC', 'Scrum Delivery', 'QA Gates', 'Risk Mitigation'],
      caseStudy: {
        period: 'Apr 2024 – Oct 2024',
        metrics: [
          { val: '−25%', label: 'Critical release bugs' },
          { val: 'Full', label: 'SDLC ownership' },
          { val: 'Scrum', label: 'Cadence established' }
        ],
        challenge: 'Frequent ad-hoc releases caused avoidable regressions and unpredictable delivery timelines for commercial travel offerings.',
        solution: 'Owned the full SDLC from backlog prioritization to staging QA gates, introducing structured Scrum ceremonies and pre-deployment risk checklists.',
        highlights: [
          'Reduced critical production deployment bugs by 25% through repeatable QA sign-off gates.',
          'Aligned leadership, designers, and engineers on weekly sprint goals and release calendars.',
          'Shipped a clean, mobile-ready customer booking experience at alhabibtravels.com.'
        ],
        stack: ['SDLC', 'Scrum', 'Release Management', 'Risk Mitigation', 'Jira'],
        liveUrl: 'https://www.alhabibtravels.com',
        graphNode: 'alhabib-platform'
      }
    }
  ],

  credentials: [
    {
      title: 'Google Project Management',
      issuer: 'Google · Coursera Professional Certificate',
      date: 'Apr 2025',
      code: 'NV1R8YP6GWSN',
      url: 'https://coursera.org/verify/professional-cert/NV1R8YP6GWSN',
      badge: 'Verified'
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google · Coursera Specialization',
      date: 'Verified',
      code: 'QWIRWJVPEGW4',
      url: 'https://coursera.org/verify/specialization/QWIRWJVPEGW4',
      badge: 'Verified'
    },
    {
      title: 'Data Transformation with Google Cloud',
      issuer: 'Google Cloud · Coursera',
      date: 'Verified',
      code: 'OG5K4KQNKT6X',
      url: 'https://coursera.org/verify/OG5K4KQNKT6X',
      badge: 'Verified'
    },
    {
      title: 'GIAP TalentSprint PM Simulation',
      issuer: 'Top-Tier Rank · 5/5 Leadership, Comm & Teamwork',
      date: 'Distinction',
      code: null,
      url: null,
      badge: '5/5 Top Tier'
    },
    {
      title: 'B.E. Computer Science',
      issuer: 'University of Kashmir',
      date: 'Aug 2019 – Apr 2024',
      code: null,
      url: null,
      badge: 'Degree'
    }
  ],

  /* 3-Column Career Knowledge Graph (Roles → Capabilities → Verified Outcomes) */
  graph: {
    columns: [
      { key: 'roles', label: '01 · Roles & Education' },
      { key: 'skills', label: '02 · Core Capabilities' },
      { key: 'outcomes', label: '03 · Projects & Proof' }
    ],
    presets: {
      all: { label: 'Full Map', focus: 'google-cloud', nodes: null },
      cloud: {
        label: 'Cloud & SBI',
        focus: 'google-cloud',
        nodes: ['google-cloud', 'cap-cloud', 'cap-rfp', 'out-sbi', 'out-rfp', 'cert-pm']
      },
      ai: {
        label: 'GenAI & Product',
        focus: 'asha-saathi',
        nodes: ['google-cloud', 'cap-ai', 'asha-saathi', 'out-summit', 'cert-ai']
      },
      agile: {
        label: 'Agile & Delivery',
        focus: 'alhabib',
        nodes: ['alhabib', 'uok', 'cap-agile', 'smartwatch', 'shopping-kashmir', 'alhabib-platform', 'cert-pm']
      }
    },
    nodes: [
      // Column 1: Roles
      { id: 'google-cloud', col: 'roles', label: 'Google Cloud', meta: 'PM Apprentice · 2025–Now', metric: '19 Projects · 5 SBI Entities', summary: 'Managing SBI GCP Landing Zone, 8-bidder CSP/Martech RFPs, DGM Gemini enablement, ASHA Saathi PWA, and Startup Summit Demo ops.', action: '#experience' },
      { id: 'telus', col: 'roles', label: 'Telus International', meta: 'Data Analyst · 2024–25', metric: '98.5% GenAI SLA', summary: 'Benchmarked and validated Generative AI datasets against strict enterprise quality thresholds.', action: '#experience' },
      { id: 'alhabib', col: 'roles', label: 'Alhabib Travels', meta: 'PDM & Intern · 2023–24', metric: '−25% Critical Bugs', summary: 'Led full SDLC web delivery, Agile transition, and Scrum ceremonies from backlog to production.', action: '#experience' },
      { id: 'uok', col: 'roles', label: 'Univ. of Kashmir', meta: 'B.E. Computer Science', metric: '2019 – 2024', summary: 'Computer Science engineering foundation powering technical PM fluency across cloud, AI, and IoT.', action: '#credentials' },

      // Column 2: Capabilities
      { id: 'cap-cloud', col: 'skills', label: 'GCP & Networking', meta: 'Landing Zone · BGP · IPsec', metric: '300 Mbps Interconnect', summary: 'Hands-on coordination across GCP Landing Zones, BigQuery, Looker, GKE, BGP routing, and InfoSec compliance.', action: '#experience' },
      { id: 'cap-rfp', col: 'skills', label: 'RFP & C-Suite Gov', meta: 'Vendors · Procurement', metric: '100% Milestone Compliance', summary: 'Multi-vendor RFP governance across 8 bidders, executive reporting, and commercial deal alignment.', action: '#experience' },
      { id: 'cap-ai', col: 'skills', label: 'GenAI & AI Products', meta: 'Gemini · NotebookLM · Voice AI', metric: 'Google Cloud · DGM Enablement', summary: 'Driving GenAI executive adoption and building voice-first AI products like ASHA Saathi during Google Cloud tenure.', action: '#projects' },
      { id: 'cap-agile', col: 'skills', label: 'Agile, Scrum & SDLC', meta: 'Jira · WBS · Budgeting', metric: '−25% Bugs · −30% Load', summary: 'Sprint planning, backlog grooming, risk mitigation, and budget/schedule control across software and IoT.', action: '#projects' },

      // Column 3: Outcomes & Projects
      { id: 'out-sbi', col: 'outcomes', label: 'SBI GCP Landing Zone', meta: 'SISL · Airtel · Google Cloud', metric: '19 Engagements', summary: 'Delivered secure multi-entity banking cloud foundation with dedicated interconnects and InfoSec sign-off.', action: '#experience' },
      { id: 'out-rfp', col: 'outcomes', label: 'CSP & Martech RFPs', meta: 'One Google Mandate Won', metric: '8 Qualified Bidders', summary: '100% milestone compliance across complex banking procurement and BigQuery + Looker win.', action: '#experience' },
      { id: 'out-summit', col: 'outcomes', label: 'Cloud Startup Summit', meta: 'Demo Division Lead', metric: '300+ CXOs · 600+ DB', summary: 'Led Connection Catalyst demo operations and executive enablement for flagship Google Cloud event.', action: '#experience' },
      { id: 'asha-saathi', col: 'outcomes', label: 'ASHA Saathi PWA', meta: 'Built at Google Cloud · Voice AI', metric: '11 min Saved / Visit', summary: 'Built during Google Cloud tenure — offline-first Hindi/Hinglish voice PWA unifying 6 MoHFW registers with triage and 1-click Form-AAA PDF.', action: '#projects' },
      { id: 'smartwatch', col: 'outcomes', label: 'Accessibility Watch', meta: 'Assistive IoT Prototype', metric: '+40% Satisfaction · ₹50K', summary: 'Ultrasonic + haptic + multilingual voice wearable delivered in 7 months within ₹50,000 budget.', action: '#projects' },
      { id: 'shopping-kashmir', col: 'outcomes', label: 'ShoppingInKashmir', meta: 'E-Commerce + ERP Sync', metric: '−30% Page Load', summary: 'Production marketplace with ERP inventory sync, payment gateways, and Agile speed optimization.', action: '#projects' },
      { id: 'alhabib-platform', col: 'outcomes', label: 'AlhabibTravels.com', meta: 'Commercial Web SDLC', metric: '−25% Release Bugs', summary: 'Full SDLC launch and Scrum release discipline for commercial travel platform.', action: '#projects' },
      { id: 'cert-pm', col: 'outcomes', label: 'Google PM Certified', meta: 'Coursera · Apr 2025', metric: 'ID: NV1R8YP6GWSN', summary: 'Verified Google Project Management Professional Certificate.', action: '#credentials' },
      { id: 'cert-ai', col: 'outcomes', label: 'Google AI Essentials', meta: 'Coursera · 98.5% GenAI SLA', metric: 'ID: QWIRWJVPEGW4', summary: 'Verified Google AI Essentials, Google Cloud Data Transformation, and 98.5% SLA GenAI data validation.', action: '#credentials' }
    ],
    edges: [
      { s: 'google-cloud', t: 'cap-cloud', rel: 'Led' },
      { s: 'google-cloud', t: 'cap-rfp', rel: 'Governed' },
      { s: 'google-cloud', t: 'cap-ai', rel: 'Built & Enabled' },
      { s: 'telus', t: 'cert-ai', rel: '98.5% SLA QA' },
      { s: 'alhabib', t: 'cap-agile', rel: 'Executed' },
      { s: 'uok', t: 'cap-cloud', rel: 'Foundation' },
      { s: 'uok', t: 'cap-agile', rel: 'Built' },
      { s: 'cap-cloud', t: 'out-sbi', rel: 'Delivered' },
      { s: 'cap-cloud', t: 'cert-ai', rel: 'Certified' },
      { s: 'cap-rfp', t: 'out-rfp', rel: 'Won' },
      { s: 'cap-rfp', t: 'out-sbi', rel: 'Aligned' },
      { s: 'cap-rfp', t: 'cert-pm', rel: 'Validated' },
      { s: 'cap-ai', t: 'out-summit', rel: 'Showcased' },
      { s: 'cap-ai', t: 'asha-saathi', rel: 'Built at Google Cloud' },
      { s: 'cap-ai', t: 'cert-ai', rel: 'Certified' },
      { s: 'cap-agile', t: 'smartwatch', rel: 'Shipped' },
      { s: 'cap-agile', t: 'shopping-kashmir', rel: 'Optimized' },
      { s: 'cap-agile', t: 'alhabib-platform', rel: 'Launched' },
      { s: 'cap-agile', t: 'cert-pm', rel: 'Certified' }
    ]
  }
};
