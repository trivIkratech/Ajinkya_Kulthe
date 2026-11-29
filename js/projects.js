/* ============================================================
   Projects Data – Ajinkya Kulthe Portfolio
   Centralized project data structure for easy editing.
   ============================================================ */

const PROJECTS = [
  {
    id: 'jewellery-management',
    title: 'Royal Jewellers – Jewellery Management System',
    category: 'B2B SaaS · Dashboard & POS System',
    description: 'An end-to-end jewellery retail management system unifying billing/POS, inventory tracking, daily metal rates, customer records, GST/non-GST invoices, and financial reporting.',
    year: '2024',
    thumbnail: 'assets/images/image 1.png',
    heroImage: 'assets/images/image 1.png',
    mockupUrl: 'app.royaljewellers.in/dashboard',
    url: 'projects/jewellery-management.html',
    featured: true,
    color: '#213C72',
    overview: {
      background: 'Royal Jewellers is a jewellery retail management system designed to simplify and centralize daily business operations including product inventory, gold and silver rates, customer management, billing, GST calculations, expenses, and financial reporting.',
      requirements: 'Design a centralized desktop web platform that helps jewellery shop owners manage billing, inventory, customer records, employee management, and financial tracking through one easy-to-use interface.',
      timeline: 'End-to-End Product Design',
      role: 'UI/UX Designer',
      team: 'End-to-End Product Design',
      tools: 'Figma, FigJam'
    },
    problemStatement: {
      userProblems: [
        'Difficulty tracking large and diverse inventory across multiple categories',
        'Manual billing processes leading to errors and inefficiency',
        'No centralized system for customer history and preferences'
      ],
      businessChallenges: [
        'High operational costs due to manual processes',
        'Lack of data-driven insights for business decisions',
        'Customer retention issues due to fragmented communication'
      ]
    },
    goals: [
      'Create an intuitive inventory management system with real-time tracking',
      'Design a streamlined billing workflow that reduces errors by simplifying data entry',
      'Build a customer relationship module that enables personalized service',
      'Provide actionable business insights through a visual analytics dashboard'
    ],
    research: {
      persona: {
        name: 'Rajesh Mehta',
        age: '42',
        role: 'Jewellery Store Owner',
        goals: 'Modernize store operations, reduce manual work, improve customer experience',
        frustrations: 'Spreadsheet management, billing errors, inventory discrepancies'
      },
      insights: [
        'Store owners spend an average of 3+ hours daily on manual inventory updates',
        'Billing errors account for significant revenue leakage in small jewellery businesses',
        'Customer purchase history is rarely used for personalized marketing'
      ]
    },
    challenges: [
      {
        challenge: 'Complex inventory categorization for diverse jewellery types',
        solution: 'Designed a flexible tagging system with visual category identifiers and smart filters'
      },
      {
        challenge: 'Users had varying levels of technical proficiency',
        solution: 'Implemented progressive disclosure and contextual help throughout the interface'
      }
    ],
    learnings: [
      'Domain-specific design requires deep immersion in the user\'s daily workflow',
      'Progressive disclosure significantly improves adoption for non-technical users',
      'Visual inventory systems outperform text-based lists for product-heavy businesses'
    ]
  },

  {
    id: 'team-management',
    title: 'Team Management System',
    category: 'Internal Business Management System',
    description: 'A centralized role-based internal operations platform for Trivikra Tech Pvt. Ltd., unifying attendance tracking, task management, and team monitoring for Founders, Managers, and Employees.',
    year: '2025',
    thumbnail: 'assets/projects/Team-mangement.png',
    heroImage: 'assets/projects/Team-mangement.png',
    mockupUrl: 'team.trivikratech.com/dashboard',
    url: 'projects/team-management.html',
    featured: true,
    color: '#213C72',
    overview: {
      background: 'Trivikra Tech Pvt. Ltd. needed a centralized platform to simplify internal operations—attendance, task allocation, work progress monitoring, and team coordination.',
      requirements: 'Create a structured, role-based web application (v1.0.0) that makes everyday operations easier for founders, managers, and employees.',
      timeline: 'Version 1.0.0',
      role: 'UI/UX & Product Design',
      team: 'Trivikra Tech Pvt. Ltd.',
      tools: 'Figma, FigJam, HTML, CSS, Bootstrap, JavaScript, PHP, MySQL'
    },
    problemStatement: {
      userProblems: [
        'Maintaining employee attendance records manually',
        'Assigning and tracking daily tasks across disconnected tools',
        'Reducing dependency on scattered communication and manual tracking'
      ],
      businessChallenges: [
        'Monitoring employee work progress across growing teams',
        'Managing responsibilities across Founder, Manager, and Employee roles',
        'Providing founders with clear operational visibility without complicating workflows'
      ]
    },
    goals: [
      'Centralized Management – Bring team activities into one platform',
      'Attendance Tracking – Simplify employee attendance management',
      'Task Management – Organize work assignments and completion status',
      'Role-Based Access – Provide tailored views for Founder, Manager, and Employee',
      'Team Monitoring & Operational Efficiency – Improve visibility and reduce manual coordination'
    ],
    research: {
      persona: {
        name: 'Founder / Manager / Employee',
        age: 'Role-Based',
        role: 'Trivikra Tech Internal Team',
        goals: 'Understand responsibilities clearly, take action efficiently, and maintain operational visibility',
        frustrations: 'Scattered communication, manual attendance records, and lack of centralized task tracking'
      },
      insights: [
        'Different roles require focused workspaces rather than exposing every function to everyone',
        'Frequent daily actions like attendance and task updates must require minimal steps',
        'Supporting both Password and 4-digit PIN login streamlines daily access for internal staff'
      ]
    },
    challenges: [
      {
        challenge: 'Serving three distinct organizational roles without cluttering the UI',
        solution: 'Designed dedicated Founder, Manager, and Employee dashboards governed by role-based access'
      },
      {
        challenge: 'Making daily check-ins and task updates fast and frictionless',
        solution: 'Simplified workflows with clear status indicators, readable tables, and PIN/Password authentication'
      }
    ],
    learnings: [
      'Designing internal business tools starts with understanding how people actually work',
      'A successful management platform helps users understand responsibilities and act efficiently',
      'Consistent reusable components and predictable navigation maintain usability across modules'
    ]
  },

  {
    id: 'studio-arche',
    title: 'Studio Arché – Architecture & Interiors',
    category: 'Architecture & Business Website',
    description: 'An editorial architecture and interior design studio website crafted to showcase residential and spatial projects with refined serif typography, warm minimalism, and clear project inquiry pathways.',
    year: '2025',
    thumbnail: 'assets/projects/arche-hero.png',
    heroImage: 'assets/projects/arche-hero.png',
    mockupUrl: 'arche-website-omega.vercel.app',
    liveUrl: 'https://arche-website-omega.vercel.app/',
    url: 'projects/studio-arche.html',
    featured: false,
    color: '#2A2927',
    overview: {
      background: 'Studio Arché is an architecture and interior design practice focused on creating thoughtful architectural spaces and timeless interiors that balance aesthetics, functionality, and everyday living.',
      requirements: 'Design a refined, editorial web presence that showcases architectural work, communicates studio philosophy and process, and converts visitors into project inquiries via direct CTAs and WhatsApp.',
      timeline: '6 Weeks',
      role: 'UI/UX & Web Designer',
      team: 'End-to-End Design & Implementation',
      tools: 'Figma, FigJam, Web Design'
    },
    problemStatement: {
      userProblems: [
        'Prospective residential and commercial clients struggle to gauge a studio\'s design sensibility from generic templates',
        'Unclear project process and service scope before reaching out for a consultation',
        'Friction in starting a quick conversation on desktop or mobile'
      ],
      businessChallenges: [
        'Standing out in a visual-first architecture and interior design market',
        'Balancing high-resolution architectural photography with fast, readable layouts',
        'Driving qualified project inquiries through clear conversion pathways'
      ]
    },
    goals: [
      'Craft an editorial first impression pairing expressive serif headings with dark architectural imagery',
      'Structure clear navigation across Home, About, Services, Projects, Process, and Contact',
      'Provide dual conversion paths: Explore Our Projects and Let\'s Discuss Your Project / Start a Project',
      'Deliver a responsive experience across desktop and mobile viewports'
    ],
    research: {
      persona: {
        name: 'Ananya Kulkarni',
        age: '37',
        role: 'Homeowner & Commercial Space Client',
        goals: 'Evaluate architectural portfolio quality, understand design process, and book an initial consultation effortlessly',
        frustrations: 'Cluttered agency sites, slow galleries, and hidden contact options'
      },
      insights: [
        'Architecture clients form an immediate trust impression from hero photography and typography',
        'Clear visibility of the studio\'s design process reduces hesitation before submitting an inquiry',
        'Direct WhatsApp and "Start a Project" CTAs lower friction for mobile visitors'
      ]
    },
    challenges: [
      {
        challenge: 'Maintaining text legibility over full-bleed architectural photography',
        solution: 'Applied a balanced dark gradient overlay with high-contrast ivory typography and subtle bordered pills'
      },
      {
        challenge: 'Transitioning smoothly from a transparent hero header to a readable sticky bar',
        solution: 'Designed an adaptive navigation bar that shifts from transparent dark-overlay mode to a crisp light surface on scroll'
      }
    ],
    learnings: [
      'Restrained editorial typography lets architectural photography take center stage',
      'Consistent micro-copy and clear CTA hierarchy guide visitors naturally toward project inquiries',
      'Responsive scaling of display serif headings is essential for mobile readability'
    ]
  },

  {
    id: 'kulthe-suvarnkar',
    title: 'Kulthe Suvarnkar – Jewellery E-Commerce',
    category: 'E-commerce & Luxury Brand Website',
    description: 'An editorial e-commerce website for Beed\'s trusted jewellers since 1975, showcasing 22K BIS hallmark gold, 925 sterling silver, and imitation collections with Quick View, Shopping Bag, Checkout, and Custom Order flows.',
    year: '2026',
    thumbnail: 'assets/projects/kulthe-hero.png',
    heroImage: 'assets/projects/kulthe-hero.png',
    mockupUrl: 'kulthesurarnkar.vercel.app',
    liveUrl: 'https://kulthesurarnkar.vercel.app/',
    url: 'projects/kulthe-suvarnkar.html',
    featured: false,
    color: '#8C6D1F',
    overview: {
      background: 'Kulthe Suvarnkar Jewellers has served 25,000+ families across Beed and Maharashtra since 1975. They needed a luxury digital storefront that reflects their 50-year heritage while enabling online browsing, custom orders, and seamless shopping bag checkout.',
      requirements: 'Design an editorial jewellery e-commerce experience featuring curated collections (Gold, Silver, Imitation), Quick View, Shopping Bag, Checkout, Custom Order requests, and direct WhatsApp consultation.',
      timeline: '8 Weeks',
      role: 'UI/UX & Web Designer',
      team: 'End-to-End Design & Implementation',
      tools: 'Figma, FigJam, HTML, CSS, JavaScript'
    },
    problemStatement: {
      userProblems: [
        'Shoppers want to browse 22K/18K gold, silver, and imitation jewellery online before visiting the store',
        'Custom bridal and traditional jewellery orders often require back-and-forth inquiries without structured guidance',
        'Local jewellery sites often look cluttered and lack trust indicators like BIS hallmark certification'
      ],
      businessChallenges: [
        'Translating 50 years of offline family trust (since 1975) into a refined online brand presence',
        'Supporting both direct e-commerce checkout and personalized custom jewellery inquiries',
        'Presenting delicate jewellery photography with crisp typography and fast mobile browsing'
      ]
    },
    goals: [
      'Establish immediate heritage trust with BIS hallmark messaging and "Since 1975" positioning',
      'Organize curated collections clearly across Gold, 925 Sterling Silver, and Designer Imitation',
      'Streamline product discovery with Search, Wishlist, Quick View, Shopping Bag, and Checkout',
      'Provide dedicated Custom Order and WhatsApp CTAs for bespoke jewellery inquiries'
    ],
    research: {
      persona: {
        name: 'Pallavi Deshmukh',
        age: '32',
        role: 'Bridal & Festive Jewellery Shopper',
        goals: 'Explore authentic 22K hallmark gold designs online, shortlist favorites, and place custom or direct orders',
        frustrations: 'Low-trust local websites, unclear purity details, and complicated inquiry forms'
      },
      insights: [
        'Highlighting BIS Hallmark certification and heritage ("Since 1975") builds instant buyer confidence',
        'Dual CTAs ("Explore Collection" + "Custom Order") serve both ready-to-buy and bespoke shoppers',
        'Quick View and persistent Shopping Bag reduce friction during collection browsing'
      ]
    },
    challenges: [
      {
        challenge: 'Balancing luxury editorial aesthetics with practical e-commerce utility',
        solution: 'Paired warm silk-cream tones and editorial serif typography with clean utility icons (Search, Wishlist, Bag)'
      },
      {
        challenge: 'Supporting bespoke jewellery orders alongside standard catalog shopping',
        solution: 'Integrated dedicated "Custom Order" entry points in the nav, hero, and floating action button'
      }
    ],
    learnings: [
      'Heritage jewellery brands thrive on warmth, restraint, and high-resolution product storytelling',
      'Clear trust signals (BIS Hallmark, family count, reviews) are essential for high-consideration purchases',
      'Mobile shoppers benefit from immediate access to both collection browsing and WhatsApp support'
    ]
  },

  {
    id: 'mobile-app',
    title: 'VitalSync – Daily Health & Wellness App',
    category: 'Mobile App Design · Health & Wellness',
    description: 'A calm, 12-screen health and wellness mobile application connecting daily activity, heart rate, sleep patterns, hydration, and nutrition in one intuitive experience.',
    year: '2025',
    thumbnail: 'assets/projects/03 · Home Dashboard.png',
    heroImage: 'assets/projects/03 · Home Dashboard.png',
    mobileScreens: [
      'assets/projects/01 · Splash & Onboarding.png',
      'assets/projects/03 · Home Dashboard.png',
      'assets/projects/09 · Health Insights & Reports.png'
    ],
    url: 'projects/mobile-app.html',
    featured: false,
    color: '#123C35',
    overview: {
      background: 'Health-conscious users need a unified platform to track multiple aspects of their wellness journey without switching between multiple apps.',
      requirements: 'Design a comprehensive yet simple mobile application that tracks activity, nutrition, sleep, and provides personalized health insights.',
      timeline: '16 Weeks',
      role: 'UI/UX Designer',
      team: '1 Designer, 2 Developers, 1 Data Scientist',
      tools: 'Figma, Adobe Illustrator, Sketch'
    },
    problemStatement: {
      userProblems: [
        'Fragmented health tracking across multiple applications',
        'Lack of personalized insights and actionable recommendations',
        'Overwhelming data without meaningful context'
      ],
      businessChallenges: [
        'High user drop-off after initial registration',
        'Low daily active user engagement',
        'Difficulty differentiating from established health apps'
      ]
    },
    goals: [
      'Create a unified health tracking experience that replaces multiple apps',
      'Design an intelligent insights system that provides personalized recommendations',
      'Build habit-forming interaction patterns to drive daily engagement',
      'Ensure accessibility and inclusivity in all design decisions'
    ],
    research: {
      persona: {
        name: 'Amit Desai',
        age: '31',
        role: 'Fitness Enthusiast & Tech Professional',
        goals: 'Track all health metrics in one place, receive personalized suggestions, build healthy habits',
        frustrations: 'Too many apps, confusing data, generic advice that doesn\'t apply'
      },
      insights: [
        'Users who receive personalized insights within the first week show significantly higher retention',
        'Simple daily check-ins outperform complex logging interfaces for sustained engagement',
        'Visual progress representations are the strongest motivators for health tracking users'
      ]
    },
    challenges: [
      {
        challenge: 'Making complex health data accessible without oversimplification',
        solution: 'Designed a layered data presentation: daily summary → weekly trends → detailed breakdowns'
      },
      {
        challenge: 'Encouraging daily usage without notification fatigue',
        solution: 'Implemented smart nudges based on user behavior patterns and optimal timing'
      }
    ],
    learnings: [
      'Health app design must balance motivation with avoiding guilt or negative feelings',
      'Onboarding flow significantly impacts long-term engagement and feature adoption',
      'Micro-celebrations and visual progress indicators drive consistent usage'
    ]
  },

  {
    id: 'advinia-tech',
    title: 'AdviniaTech – Life Sciences & GxP Consulting',
    category: 'Live Client Project · B2B Corporate Website',
    description: 'A live B2B corporate website for a Pune-based Life Sciences GxP validation, CSV/CSA compliance, IT services, and global staffing consultancy with multi-slide compliance hero and consultation workflows.',
    year: '2026',
    thumbnail: 'assets/projects/advinia-hero.png',
    heroImage: 'assets/projects/advinia-hero.png',
    mockupUrl: 'www.adviniatech.com',
    liveUrl: 'https://www.adviniatech.com/',
    url: 'projects/advinia-tech.html',
    featured: false,
    color: '#F26522',
    overview: {
      background: 'AdviniaTech (IT Business Consulting and Services LLP, Pune) provides specialized Life Sciences GxP validation, Computer System Validation (CSV), Computer Software Assurance (CSA), IT services, and global staffing.',
      requirements: 'Design an authoritative, conversion-focused live corporate website that clearly explains complex FDA 21 CFR Part 11, EU Annex 11, and GAMP 5 compliance offerings while driving consultation and quote requests.',
      timeline: 'Live Client Project',
      role: 'UI/UX & Web Designer',
      team: 'Client & Development Team',
      tools: 'Figma, FigJam, HTML, CSS, JavaScript'
    },
    problemStatement: {
      userProblems: [
        'Pharma and life sciences decision-makers need to quickly verify regulatory expertise (FDA, EU Annex 11, GAMP 5)',
        'Complex technical compliance services (CSV, CSA, GxP Audits) can feel overwhelming without structured categorization',
        'Visitors need immediate pathways to request a consultation or get a quote'
      ],
      businessChallenges: [
        'Communicating three distinct pillars (Life Sciences & Pharma, IT Services, Global Staffing) clearly from the homepage',
        'Establishing enterprise credibility for global life sciences clients',
        'Converting technical visitors into qualified consultation leads'
      ]
    },
    goals: [
      'Highlight core regulatory domains (CSV, CSA, GxP Assessments) immediately in a 3-slide interactive hero',
      'Organize Services cleanly into Life Sciences & Pharma, IT Services, and Global Staffing',
      'Surface the Delivery Process and Core Service Offerings to build buyer confidence',
      'Provide frictionless conversion paths via Get a Quote, Request Consultation, and WhatsApp'
    ],
    research: {
      persona: {
        name: 'Dr. Siddharth Rao',
        age: '44',
        role: 'QA & Regulatory Compliance Head (Pharma)',
        goals: 'Find a GAMP 5 & FDA 21 CFR Part 11 compliant validation partner and schedule an audit consultation',
        frustrations: 'Vague IT websites lacking regulatory specificity and slow inquiry processes'
      },
      insights: [
        'Regulatory buyers look for exact compliance standards (FDA 21 CFR Part 11, EU Annex 11, GMP/GLP/GCP) within seconds',
        'Grouping offerings into 3 clear service pillars prevents navigation overload',
        'Persistent Get a Quote and WhatsApp/Chat triggers accelerate B2B lead capture'
      ]
    },
    challenges: [
      {
        challenge: 'Presenting dense regulatory terminology without overwhelming visitors',
        solution: 'Used a focused 3-slide hero carousel, concise service cards, and a step-by-step Delivery Process section'
      },
      {
        challenge: 'Maintaining high readability over dark laboratory and tech imagery',
        solution: 'Applied a warm-amber & deep-navy gradient overlay with crisp white typography and glassmorphic action buttons'
      }
    ],
    learnings: [
      'B2B life sciences websites win trust through domain-specific terminology and visual clarity',
      'Dual CTAs (Explore Compliance Services + Request Consultation) serve both researchers and ready buyers',
      'Mobile responsiveness on hero carousels requires concise headlines and generous button touch targets'
    ]
  }
];


/* ----- Configuration ----- */
const CONFIG = {
  whatsappNumber: '918329200778',
  whatsappMessage: 'Hi Ajinkya, I reviewed your UI/UX portfolio and would like to connect regarding a job opportunity.',
  resumePath: 'assets/Ajinkya-Kulthe-Resume.pdf',
  email: 'ajinkyakulthe1001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ajinkya-kulthe-610194259',
  behance: 'https://www.behance.net/ajinkyakulthe',
  siteTitle: 'Ajinkya Kulthe – Senior UI/UX & Product Designer'
};


/* ----- Helper Functions ----- */

/**
 * Get a project by its ID
 */
function getProjectById(id) {
  return PROJECTS.find(p => p.id === id);
}

/**
 * Get featured projects
 */
function getFeaturedProjects() {
  return PROJECTS.filter(p => p.featured);
}

/**
 * Get the next and previous project relative to current
 */
function getAdjacentProjects(currentId) {
  const index = PROJECTS.findIndex(p => p.id === currentId);
  const prev = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1];
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0];
  return { prev, next };
}

/**
 * Generate WhatsApp URL
 */
function getWhatsAppUrl() {
  const encoded = encodeURIComponent(CONFIG.whatsappMessage);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
}

/**
 * Render project cards for the homepage portfolio section
 */
function renderProjectCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = '';

  PROJECTS.forEach((project, index) => {
    const isEven = index % 2 === 0;
    const isFeatured = index < 2;

    let mediaHtml = `<img src="${project.thumbnail}" alt="${project.title} – ${project.category}" loading="${index < 2 ? 'eager' : 'lazy'}">`;

    if (project.mobileScreens && project.mobileScreens.length >= 3) {
      mediaHtml = `
        <div class="mobile-trio-stage">
          <div class="mobile-trio-item">
            <img src="${project.mobileScreens[0]}" alt="${project.title} Screen 1" loading="lazy">
          </div>
          <div class="mobile-trio-item center">
            <img src="${project.mobileScreens[1]}" alt="${project.title} Screen 2" loading="lazy">
          </div>
          <div class="mobile-trio-item">
            <img src="${project.mobileScreens[2]}" alt="${project.title} Screen 3" loading="lazy">
          </div>
        </div>`;
    } else if (project.mockupUrl) {
      mediaHtml = `<div class="browser-mockup">
           <div class="browser-mockup-bar">
             <div class="browser-dots"><span></span><span></span><span></span></div>
             <div class="browser-url">${project.mockupUrl}</div>
           </div>
           <div class="browser-mockup-screen">
             <img src="${project.thumbnail}" alt="${project.title} – ${project.category}" loading="${index < 2 ? 'eager' : 'lazy'}">
           </div>
         </div>`;
    }

    if (isFeatured) {
      // Featured: horizontal layout
      html += `
        <div class="col-12">
          <div class="project-card-horizontal ${isEven ? '' : 'project-row-reverse'} reveal" style="--stagger-index: ${index}">
            <div class="project-card-image img-hover-zoom">
              ${mediaHtml}
              <div class="project-overlay">
                <a href="${project.url}" class="view-project">
                  <span>View Case Study</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
            <div class="project-card-content">
              <span class="project-category">${project.category}</span>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-description">${project.description}</p>
              <span class="project-year">${project.year}</span>
              <div class="mt-3">
                <a href="${project.url}" class="btn-outline-custom">
                  <span>View Case Study</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>`;
    } else {
      // Regular: vertical card layout (in a grid)
      html += `
        <div class="col-md-6 project-entrance" style="--stagger-index: ${index}">
          <div class="project-card">
            <div class="project-card-image img-hover-zoom">
              ${mediaHtml}
              <div class="project-overlay">
                <a href="${project.url}" class="view-project">
                  <span>View Case Study</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
            <div class="project-card-content">
              <span class="project-category">${project.category}</span>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-description">${project.description}</p>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <span class="project-year">${project.year}</span>
                <a href="${project.url}" class="text-primary-brand fw-semibold small">
                  View Case Study <i class="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </div>`;
    }
  });

  container.innerHTML = html;
}

/**
 * Render project navigation (prev/next) on case study pages
 */
function renderProjectNavigation(containerId, currentProjectId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const { prev, next } = getAdjacentProjects(currentProjectId);

  container.innerHTML = `
    <div class="container">
      <div class="row">
        <div class="col-6">
          <a href="${prev.url}" class="project-nav-item">
            <span class="project-nav-label"><i class="bi bi-arrow-left me-1"></i> Previous Project</span>
            <span class="project-nav-title">${prev.title}</span>
          </a>
        </div>
        <div class="col-6">
          <a href="${next.url}" class="project-nav-item next">
            <span class="project-nav-label">Next Project <i class="bi bi-arrow-right ms-1"></i></span>
            <span class="project-nav-title">${next.title}</span>
          </a>
        </div>
      </div>
      <div class="text-center mt-4">
        <a href="index.html#work" class="btn-outline-custom">
          <i class="bi bi-grid"></i>
          <span>All Projects</span>
        </a>
      </div>
    </div>`;
}
