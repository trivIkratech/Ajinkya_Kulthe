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
    id: 'saas-dashboard',
    title: 'SaaS Analytics Dashboard',
    category: 'SaaS & Dashboard Design',
    description: 'A data-rich analytics dashboard designed to help SaaS businesses monitor key metrics, track user engagement, and make data-driven decisions.',
    year: '2024',
    thumbnail: 'assets/projects/saas-dashboard-thumb.svg',
    heroImage: 'assets/projects/saas-dashboard-hero.svg',
    url: 'projects/saas-dashboard.html',
    featured: true,
    color: '#1a1a2e',
    overview: {
      background: 'SaaS companies need clear, actionable insights from their data to drive growth, retain users, and optimize their products.',
      requirements: 'Design a comprehensive yet intuitive analytics dashboard that presents complex data in digestible formats for decision-makers.',
      timeline: '10 Weeks',
      role: 'UI/UX Designer',
      team: '1 Designer, 3 Developers',
      tools: 'Figma, FigJam, Adobe Illustrator'
    },
    problemStatement: {
      userProblems: [
        'Information overload from multiple data sources and metrics',
        'Difficulty identifying actionable insights from raw data',
        'Time-consuming manual report generation'
      ],
      businessChallenges: [
        'Slow decision-making due to inaccessible data',
        'Inability to identify churn risks early',
        'Lack of customizable reporting for different stakeholders'
      ]
    },
    goals: [
      'Design an intuitive dashboard that surfaces critical metrics at a glance',
      'Create customizable views for different user roles and stakeholders',
      'Build an automated reporting system with scheduling capabilities',
      'Enable data exploration through interactive charts and drill-down features'
    ],
    research: {
      persona: {
        name: 'Priya Sharma',
        age: '34',
        role: 'Product Manager at a SaaS Startup',
        goals: 'Monitor product health, track user engagement, present data to stakeholders',
        frustrations: 'Switching between tools, creating manual reports, finding relevant metrics'
      },
      insights: [
        'Product managers check dashboards an average of 5–8 times daily',
        'Most users want a quick overview first, then the ability to explore details',
        'Role-based views significantly reduce cognitive load'
      ]
    },
    challenges: [
      {
        challenge: 'Presenting dense data without overwhelming users',
        solution: 'Implemented a layered information architecture with summary cards, expandable sections, and detail views'
      },
      {
        challenge: 'Supporting both quick checks and deep data exploration',
        solution: 'Designed a progressive disclosure pattern: overview → trends → detailed drill-downs'
      }
    ],
    learnings: [
      'Data visualization is most effective when it tells a story, not just shows numbers',
      'Consistent chart styles and color semantics reduce learning curves',
      'Real-time data indicators must clearly show data freshness and loading states'
    ]
  },

  {
    id: 'ecommerce-design',
    title: 'E-Commerce Platform Redesign',
    category: 'E-commerce Website',
    description: 'A complete redesign of an e-commerce platform focused on improving conversion rates, user experience, and mobile shopping experiences.',
    year: '2023',
    thumbnail: 'assets/projects/ecommerce-thumb.svg',
    heroImage: 'assets/projects/ecommerce-hero.svg',
    url: 'projects/ecommerce-design.html',
    featured: false,
    color: '#2d3436',
    overview: {
      background: 'The existing e-commerce platform suffered from low conversion rates and poor mobile experience, leading to high cart abandonment.',
      requirements: 'Redesign the entire shopping experience from product discovery to checkout, with a mobile-first approach.',
      timeline: '14 Weeks',
      role: 'Lead UI/UX Designer',
      team: '2 Designers, 4 Developers',
      tools: 'Figma, Adobe Photoshop, Adobe XD'
    },
    problemStatement: {
      userProblems: [
        'Complex and lengthy checkout process causing abandonment',
        'Poor product filtering and search functionality',
        'Inconsistent experience between mobile and desktop'
      ],
      businessChallenges: [
        'Below-industry-average conversion rates',
        'High cart abandonment rate',
        'Poor mobile engagement metrics despite growing mobile traffic'
      ]
    },
    goals: [
      'Simplify the checkout process to reduce abandonment',
      'Improve product discovery through better search and filtering',
      'Create a seamless mobile-first shopping experience',
      'Establish a consistent design system for scalability'
    ],
    research: {
      persona: {
        name: 'Sneha Patel',
        age: '28',
        role: 'Online Shopper & Working Professional',
        goals: 'Find products quickly, compare options easily, checkout seamlessly on mobile',
        frustrations: 'Too many steps to checkout, poor product images, slow page loads'
      },
      insights: [
        'Over 65% of traffic comes from mobile devices',
        'Users abandon carts most frequently at the payment step',
        'Product comparison is a key unmet need in the existing experience'
      ]
    },
    challenges: [
      {
        challenge: 'Balancing rich product information with clean, scannable layouts',
        solution: 'Designed progressive product detail pages with expandable sections and quick-view cards'
      },
      {
        challenge: 'Reducing checkout friction while maintaining security trust signals',
        solution: 'Implemented a streamlined 3-step checkout with progress indicators and trust badges'
      }
    ],
    learnings: [
      'Mobile-first design often reveals unnecessary complexity in existing flows',
      'Trust signals and social proof near CTAs significantly impact conversion',
      'Performance perception is as important as actual load times'
    ]
  },

  {
    id: 'mobile-app',
    title: 'HealthTrack Mobile Application',
    category: 'Mobile Application Design',
    description: 'A health and wellness mobile application designed to help users track daily activities, nutrition, and wellness goals with personalized insights.',
    year: '2023',
    thumbnail: 'assets/projects/mobile-app-thumb.svg',
    heroImage: 'assets/projects/mobile-app-hero.svg',
    url: 'projects/mobile-app.html',
    featured: false,
    color: '#00b894',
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
    id: 'business-website',
    title: 'TechVista Corporate Website',
    category: 'Business Website',
    description: 'A modern corporate website designed to establish brand authority, showcase services, and generate qualified leads for a technology consultancy.',
    year: '2023',
    thumbnail: 'assets/projects/business-website-thumb.svg',
    heroImage: 'assets/projects/business-website-hero.svg',
    url: 'projects/business-website.html',
    featured: false,
    color: '#6c5ce7',
    overview: {
      background: 'The technology consultancy needed a professional web presence that communicates expertise, builds trust, and converts visitors into qualified leads.',
      requirements: 'Design a corporate website that balances professional credibility with modern design aesthetics and clear conversion pathways.',
      timeline: '8 Weeks',
      role: 'UI/UX Designer',
      team: '1 Designer, 2 Developers',
      tools: 'Figma, Adobe Photoshop'
    },
    problemStatement: {
      userProblems: [
        'Difficulty understanding service offerings and differentiators',
        'Lack of trust signals and social proof',
        'No clear path to get in touch or request a consultation'
      ],
      businessChallenges: [
        'Low quality lead generation from the website',
        'High bounce rate on service pages',
        'Poor brand perception compared to competitors'
      ]
    },
    goals: [
      'Create a professional brand experience that communicates expertise',
      'Design clear service presentation pages with strong value propositions',
      'Implement strategic conversion pathways throughout the user journey',
      'Build a scalable design system for future content growth'
    ],
    research: {
      persona: {
        name: 'Vikram Singh',
        age: '45',
        role: 'CTO at a Mid-Size Enterprise',
        goals: 'Find a reliable technology partner, understand capabilities quickly, evaluate through case studies',
        frustrations: 'Generic corporate websites, hidden pricing, unclear service scope'
      },
      insights: [
        'Decision-makers spend an average of 2–3 minutes evaluating a consultancy website',
        'Case studies and testimonials are the most influential trust-building content',
        'Mobile browsing accounts for initial discovery, while detailed evaluation happens on desktop'
      ]
    },
    challenges: [
      {
        challenge: 'Communicating complex technical services to non-technical decision-makers',
        solution: 'Used outcome-focused messaging and visual metaphors instead of technical jargon'
      },
      {
        challenge: 'Balancing information density with clean, premium aesthetics',
        solution: 'Implemented content sectioning with clear visual hierarchy and strategic whitespace'
      }
    ],
    learnings: [
      'Corporate websites must lead with outcomes and benefits, not features and technology',
      'Strategic placement of CTAs based on content engagement drives qualified leads',
      'Performance and load speed directly impact credibility perception'
    ]
  },

  {
    id: 'product-design',
    title: 'TaskFlow Productivity Suite',
    category: 'Product Design',
    description: 'An end-to-end productivity suite designed to help teams manage projects, collaborate in real-time, and track progress through intuitive interfaces.',
    year: '2022',
    thumbnail: 'assets/projects/product-design-thumb.svg',
    heroImage: 'assets/projects/product-design-hero.svg',
    url: 'projects/product-design.html',
    featured: false,
    color: '#fd79a8',
    overview: {
      background: 'Remote and hybrid teams need better tools for collaboration, project tracking, and communication that work seamlessly across devices.',
      requirements: 'Design a comprehensive productivity suite that combines task management, team collaboration, and progress tracking in a unified interface.',
      timeline: '20 Weeks',
      role: 'Lead Product Designer',
      team: '2 Designers, 5 Developers, 1 PM',
      tools: 'Figma, FigJam, Balsamiq, Adobe Illustrator'
    },
    problemStatement: {
      userProblems: [
        'Context switching between multiple productivity tools',
        'Difficulty maintaining visibility across team projects',
        'Inconsistent communication channels leading to missed updates'
      ],
      businessChallenges: [
        'Tool fatigue leading to low adoption rates',
        'Difficulty demonstrating ROI of productivity tools',
        'Competition from established players in the market'
      ]
    },
    goals: [
      'Create a unified workspace that reduces tool switching',
      'Design intuitive project views that work for different team structures',
      'Build real-time collaboration features that feel natural and unobtrusive',
      'Ensure the product is learnable within the first session'
    ],
    research: {
      persona: {
        name: 'Meera Joshi',
        age: '36',
        role: 'Engineering Manager at a Tech Company',
        goals: 'Keep team aligned, track project health at a glance, reduce status update meetings',
        frustrations: 'Too many tools, information silos, manual status reporting'
      },
      insights: [
        'Teams using 5+ productivity tools report significantly lower satisfaction than those using 2–3',
        'Customizable views (Kanban, List, Timeline) are expected but rarely all used by one person',
        'Quick capture and keyboard shortcuts are top-requested power-user features'
      ]
    },
    challenges: [
      {
        challenge: 'Designing a flexible system that serves diverse team workflows',
        solution: 'Created a modular interface with customizable views, templates, and workspace configurations'
      },
      {
        challenge: 'Making real-time collaboration feel seamless without visual clutter',
        solution: 'Implemented subtle presence indicators and non-intrusive change notifications'
      }
    ],
    learnings: [
      'Productivity tools succeed when they adapt to existing workflows, not the other way around',
      'Default configurations matter enormously — most users never customize their setup',
      'Keyboard shortcuts and quick actions are essential for power-user retention'
    ]
  }
];


/* ----- Configuration ----- */
const CONFIG = {
  whatsappNumber: '919XXXXXXXXX', // Replace with actual number
  whatsappMessage: 'Hi Ajinkya, I visited your portfolio and would like to discuss a potential project or opportunity.',
  resumePath: 'assets/Ajinkya-Kulthe-Resume.pdf',
  email: 'ajinkya.kulthe@email.com', // Replace with actual email
  linkedin: 'https://www.linkedin.com/in/ajinkya-kulthe/', // Replace with actual URL
  behance: 'https://www.behance.net/ajinkyakulthe', // Replace with actual URL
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

    const mediaHtml = project.mockupUrl
      ? `<div class="browser-mockup">
           <div class="browser-mockup-bar">
             <div class="browser-dots"><span></span><span></span><span></span></div>
             <div class="browser-url">${project.mockupUrl}</div>
           </div>
           <div class="browser-mockup-screen">
             <img src="${project.thumbnail}" alt="${project.title} – ${project.category}" loading="${index < 2 ? 'eager' : 'lazy'}">
           </div>
         </div>`
      : `<img src="${project.thumbnail}" alt="${project.title} – ${project.category}" loading="${index < 2 ? 'eager' : 'lazy'}">`;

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
              <img src="${project.thumbnail}" alt="${project.title} – ${project.category}" loading="lazy">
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
