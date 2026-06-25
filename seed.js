require('dotenv').config();
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const SiteContent = require('./models/SiteContent');
const SEO = require('./models/SEO');

const defaultContent = [
  // ===== GLOBAL =====
  {
    page: 'global', section: 'header', data: {
      logo: '/logo.png',
      phone: '85272 45500',
      whatsapp: '8527245500',
      navLinks: [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about', children: [
          { label: 'Our Story', href: '/about' },
          { label: 'Our Philosophy', href: '/about#philosophy' },
          { label: 'Leadership Team', href: '/about#team' },
          { label: 'Careers', href: '/about#careers' },
          { label: 'Contact Us', href: '/contact' },
        ]},
        { label: 'Life Journey', href: '/about#journey', children: [
          { label: '20s', href: '/about#journey' },
          { label: '30s', href: '/about#journey' },
          { label: '40s', href: '/about#journey' },
          { label: '50s', href: '/about#journey' },
          { label: '60+', href: '/about#journey' },
        ]},
        { label: 'Services', href: '/services', children: [
          { label: 'Planning Services', href: '/services#plan' },
          { label: 'Protection Services', href: '/services#protect' },
          { label: 'Prosperity Services', href: '/services#prosper' },
        ]},
        { label: 'Solutions', href: '/services#solutions' },
        { label: 'Products', href: '/services#products' },
        { label: 'Learn', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
      ctaLabel: 'Book a Free Consultation',
      ctaLink: '/contact',
    }
  },
  {
    page: 'global', section: 'footer', data: {
      tagline: 'Your Financial Freedom Is Our Motto',
      disclaimer: 'Mutual Fund Investments are subject to market risks. Please read all scheme related documents carefully before investing.',
      copyright: '© 2026 SabhyaFN Financial Planners. All rights reserved.',
      phone: '+91 87930 88804',
      whatsapp: '8527245500',
      email: 'contact@sabhyafn.com',
      website: 'www.sabhyafn.com',
      location: 'Mumbai, Maharashtra, India',
      social: {
        linkedin: 'https://linkedin.com/company/sabhyafn',
        twitter: 'https://twitter.com/SabhyaFN',
        instagram: 'https://instagram.com/sabhyafn_official',
        facebook: 'https://facebook.com/SabhyaFN',
        youtube: '',
      },
      registration: {
        arn: '73364',
        nseId: '1004820',
        nseUserId: 'MFS73364',
        arnValidity: '15-09-2028',
      },
      columns: [
        { heading: 'Company', links: [
          { label: 'About Us', href: '/about' },
          { label: 'Our Philosophy', href: '/about#philosophy' },
          { label: 'Leadership Team', href: '/about#team' },
          { label: 'Careers', href: '/about#careers' },
          { label: 'Contact Us', href: '/contact' },
        ]},
        { heading: 'Life Journey', links: [
          { label: '20s', href: '/about#journey' },
          { label: '30s', href: '/about#journey' },
          { label: '40s', href: '/about#journey' },
          { label: '50s', href: '/about#journey' },
          { label: '60+', href: '/about#journey' },
        ]},
        { heading: 'Services', links: [
          { label: 'Planning', href: '/services#plan' },
          { label: 'Protection', href: '/services#protect' },
          { label: 'Wealth', href: '/services#prosper' },
        ]},
        { heading: 'Solutions', links: [
          { label: 'Retirement', href: '/services#solutions' },
          { label: 'Child Education', href: '/services#solutions' },
          { label: 'NRI', href: '/services#solutions' },
          { label: 'Legacy', href: '/services#solutions' },
        ]},
        { heading: 'Products', links: [
          { label: 'Mutual Funds', href: '/services#products' },
          { label: 'Insurance', href: '/services#products' },
          { label: 'Loans', href: '/services#products' },
          { label: 'SIP', href: '/services#products' },
          { label: 'AIF / PMS', href: '/services#products' },
        ]},
        { heading: 'Learn', links: [
          { label: 'SabhyaFN Academy', href: '/blog' },
          { label: 'Mr. JarGone', href: '/blog' },
          { label: 'NewzFN', href: '/blog' },
          { label: 'NRI Nuggets', href: '/blog' },
          { label: 'ArthMantra', href: '/blog' },
        ]},
      ],
    }
  },

  // ===== HOME PAGE =====
  {
    page: 'home', section: 'hero', data: {
      headline: 'Plan. Protect.',
      headlinePurple: 'Prosper.',
      subheadline: 'A Complete Financial Journey.',
      subheadline2: 'A Lifetime of Confidence.',
      description: 'Financial planning, wealth management, protection, lending and advisory services designed around your life goals — not products.',
      cta1Label: 'Start Your Financial Journey',
      cta1Link: '/contact',
      cta2Label: 'Book a Free Consultation',
      cta2Link: '/contact',
      heroImage: '',
    }
  },
  {
    page: 'home', section: 'partner_strip', data: {
      label: 'More Than Products. A Partner For Life.',
      cards: [
        { icon: 'plant', title: 'Plan Your Future', desc: 'Get clarity on your goals and create a roadmap to achieve them.' },
        { icon: 'shield', title: 'Protect What Matters', desc: 'Secure your family, income and aspirations from life\'s uncertainties.' },
        { icon: 'chart', title: 'Build Long-Term Wealth', desc: 'Invest with discipline and build wealth for a better tomorrow.' },
        { icon: 'handshake', title: 'Stay Guided At Every Stage', desc: 'Trusted guidance and support through every phase of life.' },
      ]
    }
  },
  {
    page: 'home', section: 'journey', data: {
      heading: 'Your Financial Life Journey',
      stages: [
        { age: '20s', title: 'Starting Out', bullets: ['First Job', 'Emergency Fund', 'SIPs', 'Tax Planning'] },
        { age: '30s', title: 'Building Life', bullets: ['Home Purchase', 'Child Planning', 'Insurance', 'Wealth Creation'] },
        { age: '40s', title: 'Wealth Creation', bullets: ['Portfolio Growth', 'Alternate Investments', 'Retirement Corpus', 'Education Goals'] },
        { age: '50s', title: 'Retirement Preparation', bullets: ['Risk Reduction', 'Estate Planning', 'Retirement Income', 'Strategy'] },
        { age: '60+', title: 'Financial Freedom', bullets: ['Wealth Preservation', 'Legacy Planning', 'Succession Planning'] },
      ],
      ctaLabel: 'Show Me My Journey',
      ctaLink: '/contact',
    }
  },
  {
    page: 'home', section: 'philosophy', data: {
      label: 'Our Philosophy is Built on 3 Pillars',
      description: 'Every recommendation we make and every solution we offer is anchored in our commitment to help you Plan, Protect and Prosper.',
      pillars: [
        { number: '1', title: 'PLAN', subtitle: 'Create clarity and direction.', desc: 'Create clarity, direction and purpose for your money.' },
        { number: '2', title: 'PROTECT', subtitle: 'Secure family, income and goals.', desc: 'Safeguard your family, income, assets and goals from life\'s uncertainties.' },
        { number: '3', title: 'PROSPER', subtitle: 'Grow wealth with discipline.', desc: 'Build, grow and preserve wealth to achieve financial freedom and a lasting legacy.' },
      ],
      ctaLabel: 'Know More About Our Philosophy',
      ctaLink: '/about#philosophy',
    }
  },
  {
    page: 'home', section: 'services', data: {
      heading: 'Services Designed Around Your Life Goals',
      ctaLabel: 'Explore All Services',
      ctaLink: '/services',
      categories: [
        {
          title: 'PLAN Services', color: 'purple',
          items: ['Financial Planning', 'Goal-Based Planning', 'Retirement Planning', 'NRI Planning', 'Tax Structuring']
        },
        {
          title: 'PROTECT Services', color: 'blue',
          items: ['Insurance Planning', 'Risk Management', 'Estate Planning', 'Loan Advisory', 'Liability Management']
        },
        {
          title: 'PROSPER Services', color: 'green',
          items: ['Wealth Management', 'Investment Advisory', 'Portfolio Construction', 'Alternate Investments', 'Retirement Income Planning']
        },
      ]
    }
  },
  {
    page: 'home', section: 'products', data: {
      heading: 'Products Are Tools. Goals Come First.',
      ctaLabel: 'Explore All Products',
      ctaLink: '/services#products',
      categories: [
        {
          title: 'Build Foundations', icon: 'plant',
          items: ['SIPs', 'Mutual Funds', 'PPF', 'NPS', 'SSY']
        },
        {
          title: 'Protect Wealth', icon: 'shield',
          items: ['Term Insurance', 'Health Insurance', 'Personal Accident Cover']
        },
        {
          title: 'Grow Wealth', icon: 'chart',
          items: ['Mutual Funds', 'SIPs', 'AIFs', 'PMS']
        },
        {
          title: 'Generate Income', icon: 'income',
          items: ['SWPs', 'Fixed Income Strategies', 'Retirement Solutions']
        },
      ]
    }
  },
  {
    page: 'home', section: 'solutions', data: {
      heading: 'What Are You Planning For?',
      description: 'Let\'s build a plan around what matters most to you.',
      ctaLabel: 'View All Solutions',
      ctaLink: '/services#solutions',
      items: [
        { title: 'Dream Home', icon: 'home' },
        { title: 'Child Education', icon: 'education' },
        { title: 'Wedding', icon: 'wedding' },
        { title: 'NRI Wealth Planning', icon: 'nri' },
        { title: 'Lifestyle Goals', icon: 'lifestyle' },
        { title: 'Retirement', icon: 'retirement' },
        { title: 'Wealth Creation', icon: 'wealth' },
      ]
    }
  },
  {
    page: 'home', section: 'why_us', data: {
      heading: 'Why Families Choose SabhyaFN',
      pillars: [
        { title: 'Client First', desc: 'Your goals come first. Same for all our clients.' },
        { title: 'Holistic & Independent', desc: 'Unbiased advice for every stage of life.' },
        { title: 'Transparent & Ethical', desc: 'Trust, honesty and integrity in every advice.' },
        { title: 'Long-Term Partnership', desc: 'Working with you at every stage.' },
      ],
      stats: [
        { value: '₹3,500+ Cr', label: 'Assets Guided' },
        { value: '15,000+', label: 'Families Served' },
        { value: '25+ Years', label: 'Combined Experience' },
        { value: '25+', label: 'Cities & Countries' },
      ],
      testimonialHeading: 'What Our Clients Say',
    }
  },
  {
    page: 'home', section: 'testimonials', data: {
      items: [
        { quote: 'SabhyaFN has been more than just our financial advisor. They truly understood our goals and helped us plan our journey with clarity and confidence.', author: 'Priya & Rohan Mehta', location: 'Bengaluru' },
        { quote: 'We felt very comfortable to put our finances in your care and for you to guide us in the right direction. I look forward to a continued relationship with you.', author: 'Businessman', location: 'Mumbai' },
        { quote: 'SabhyaFN ensured that I was able to articulate and achieve my financial goals. I thank them for all that they have done and continue to do for me.', author: 'VP at IT Company', location: 'Pune' },
        { quote: 'Their holistic approach to financial planning gave us the peace of mind we were looking for. Truly a long-term partner.', author: 'NRI Client', location: 'Dubai' },
        { quote: 'Professional, transparent and always available. SabhyaFN has changed the way we think about money.', author: 'Entrepreneur', location: 'Hyderabad' },
      ]
    }
  },
  {
    page: 'home', section: 'learn', data: {
      heading: 'Learn Before You Invest',
      description: 'Knowledge empowers better decisions.',
      ctaLabel: 'Visit Learning Hub',
      ctaLink: '/blog',
      hubs: [
        { name: 'SabhyaFN Academy', icon: 'academy', link: '/blog' },
        { name: 'Mr. JarGone', icon: 'jargone', link: '/blog' },
        { name: 'NewzFN', icon: 'newz', link: '/blog' },
        { name: 'NRI Nuggets', icon: 'nri', link: '/blog' },
        { name: 'Midweek Mantra', icon: 'mantra', link: '/blog' },
        { name: 'ArthMantra', icon: 'arth', link: '/blog' },
      ]
    }
  },
  {
    page: 'home', section: 'about_strip', data: {
      heading: 'A Relationship Built On Trust',
      description: 'At SabhyaFN, our mission is to empower individuals and families to make confident financial decisions. We combine experience, transparency and technology to deliver solutions that truly make a difference.',
      quote: 'Abhay Kumar Singh',
      quoteRole: 'Founder & CEO, SabhyaFN',
      ctaLabel: 'Meet Our Team',
      ctaLink: '/about#team',
    }
  },
  {
    page: 'home', section: 'cta', data: {
      heading: 'Ready To Plan, Protect & Prosper?',
      description: 'Whether you\'re starting your first SIP, planning retirement, or managing generational wealth, we\'re here to guide you.',
      cta1Label: 'Start Your Financial Journey',
      cta1Link: '/contact',
      cta2Label: 'Talk To An Advisor',
      cta2Link: '/contact',
    }
  },

  // ===== ABOUT PAGE =====
  {
    page: 'about', section: 'hero', data: {
      label: 'ABOUT US',
      heading: 'We Are SabhyaFN',
      description: 'SabhyaFN is a premier Wealth Management & Financial Planning boutique led by a group of experts with decades of experience building success stories for clients across varied industries. Founded with a vision to make peace, happiness & abundance available to our clients, we serve HNI and Ultra-HNI clients, organizations & institutions with top-class investment services.',
    }
  },
  {
    page: 'about', section: 'mission', data: {
      heading: 'Your Financial Freedom Is Our Motto',
      description: 'Dedicated to bringing peace, happiness, and abundance to our clients through expert wealth management and financial planning.',
    }
  },
  {
    page: 'about', section: 'philosophy', data: {
      label: 'OUR APPROACH',
      heading: 'Investment Philosophy',
      description: 'We have an inside-out approach. The market acumen that we have gained across decades has enabled us to construct a self-sustaining life management framework. Our philosophy is built on trust, transparency, and a deep understanding of your financial aspirations. Like nurturing a tree that bears the fruit of prosperity, we help you grow your wealth steadily and sustainably.',
      foundation: {
        title: 'Foundation of Ethical Investment',
        pillars: [
          { title: 'Ethical Practices', desc: 'Principle-Based Decisions' },
          { title: 'Integrity-Oriented', desc: 'Transparent Dealings' },
          { title: 'Fair Business', desc: 'Equitable Treatment' },
        ]
      },
      corePillars: [
        { title: 'Client-First Approach', desc: 'Your goals come first.' },
        { title: 'Holistic & Independent', desc: 'Unbiased advice for every stage of life.' },
        { title: 'Transparent & Ethical', desc: 'Trust, honesty and integrity in every advice.' },
        { title: 'Long-Term Partnership', desc: 'With you at every stage.' },
      ]
    }
  },
  {
    page: 'about', section: 'journey', data: {
      heading: 'Your Financial Life Journey',
      description: 'The right guidance at every stage of life.',
      subDescription: 'Our services and products are here to support you at every stage—so you can Plan, Protect and Prosper.',
      quote: 'Life is a journey. Your goals evolve. So do your financial needs.',
      subQuote: 'We\'re with you, at every step.',
      stages: [
        { number: 1, age: '20s', title: 'Starting Out', desc: 'Focus: Learn, grow and build a strong financial foundation.' },
        { number: 2, age: '30s', title: 'Building Life', desc: 'Focus: Build your career, secure your family and plan for your dreams.' },
        { number: 3, age: '40s', title: 'Wealth Creation', desc: 'Focus: Grow your wealth, plan for your child\'s future and achieve financial independence.' },
        { number: 4, age: '50s', title: 'Preparing Retirement', desc: 'Focus: Prepare for retirement, protect your wealth and plan your legacy.' },
        { number: 5, age: '60s & Beyond', title: 'Financial Freedom', desc: 'Focus: Enjoy financial freedom, live with dignity and leave a lasting legacy.' },
      ]
    }
  },
  {
    page: 'about', section: 'team', data: {
      label: 'THE VALUE CREATORS',
      heading: 'Meet The Investment Partners',
      members: [
        { name: 'Abhay Kumar Singh', role: 'Founder & CEO', image: '', bio: '' },
        { name: 'Vidyasagar Uddagiri', role: 'Co-Founder and CPTO', image: '', bio: '' },
        { name: 'Raj Swaminathan', role: 'Co-Founder & CDMO', image: '', bio: '' },
        { name: 'Sudha S', role: 'Head – Customer Success & Support', image: '', bio: '' },
        { name: 'Sharda Singh', role: 'Head – People & Culture', image: '', bio: '' },
      ]
    }
  },
  {
    page: 'about', section: 'promises', data: {
      heading: '10 Promises. A Lifetime of Partnership.',
      description: 'Our commitment to you, for every step of your financial journey.',
      presenter: 'Sudha S',
      presenterRole: 'Head – Customer Success & Relationship Management',
      items: [
        { number: 1, title: 'We Will Stay Accessible' },
        { number: 2, title: 'We Will Communicate Proactively' },
        { number: 3, title: 'We Will Help You Stay Focused on Long-Term Goals' },
        { number: 4, title: 'We Will Treat Your Financial Journey Personally' },
        { number: 5, title: 'We Will Simplify Complexity' },
        { number: 6, title: 'We Will Respect Your Trust' },
        { number: 7, title: 'We Will Evolve With Your Life' },
        { number: 8, title: 'We Will Focus on Relationships, Not Transactions' },
        { number: 9, title: 'We Will Continue Improving Your Experience' },
        { number: 10, title: 'We Will Remember That Behind Every Portfolio Is a Human Story' },
      ]
    }
  },
  {
    page: 'about', section: 'culture', data: {
      heading: '10 Ethos. People, Team & Culture.',
      description: 'These are the values we uphold at all costs. This is who we are.',
      presenter: 'Sharda Singh',
      presenterRole: 'Head – People & Culture',
      items: [
        { number: 1, title: 'Culture First', desc: 'We build a happy workplace rooted in respect, positivity, and inclusion.' },
        { number: 2, title: 'Trust Is Earned Daily', desc: 'Trust is built consistently through honesty, reliability, and doing the right thing.' },
        { number: 3, title: 'Transparency Builds Stronger Relationships', desc: 'We communicate openly, clearly, and truthfully.' },
        { number: 4, title: 'Accountability Starts With Us', desc: 'We take ownership of our actions, commitments, and outcomes.' },
        { number: 5, title: 'Ethics Are Non-Negotiable', desc: 'We uphold the highest standards of integrity and professionalism.' },
        { number: 6, title: 'Smart Work Creates Sustainable Growth', desc: 'We focus on working intelligently, efficiently, and purposefully.' },
        { number: 7, title: 'Collaboration Makes Us Stronger', desc: 'We grow together by supporting one another.' },
        { number: 8, title: 'We Win As One Team', desc: 'We celebrate camaraderie, mutual respect, and collective success.' },
        { number: 9, title: 'Learning Never Stops', desc: 'We commit ourselves to continuous knowledge-building and personal growth.' },
        { number: 10, title: 'Our Vision Guides Every Step', desc: 'We align our actions and decisions with the long-term vision of SabhyaFN.' },
      ]
    }
  },

  // ===== SERVICES PAGE =====
  {
    page: 'services', section: 'hero', data: {
      label: 'SERVICES',
      heading: 'Our Services are Aligned to Every Stage of Your Financial Journey',
      tagBadge: 'SERVICES',
    }
  },
  {
    page: 'services', section: 'plan', data: {
      icon: 'plan',
      title: 'SERVICES THAT HELP YOU PLAN',
      tagline: 'We help you create clarity and a roadmap for your goals.',
      items: [
        'Comprehensive Financial Planning',
        'Goal-Based Planning',
        'Retirement Planning',
        'Children\'s Education Planning',
        'NRI Financial Planning',
        'Cash Flow & Budget Planning',
        'Tax-Efficient Financial Structuring',
        'Financial Advisory & Portfolio Review',
      ]
    }
  },
  {
    page: 'services', section: 'protect', data: {
      icon: 'protect',
      title: 'SERVICES THAT HELP YOU PROTECT',
      tagline: 'We help you safeguard what matters most in life.',
      items: [
        'Risk Management Advisory',
        'Insurance Planning',
        'Estate & Legacy Planning',
        'Emergency Corpus Planning',
        'Debt & Liability Management',
        'Loan Structuring & Advisory',
      ]
    }
  },
  {
    page: 'services', section: 'prosper', data: {
      icon: 'prosper',
      title: 'SERVICES THAT HELP YOU PROSPER',
      tagline: 'We help you build, grow and manage wealth for a secure future.',
      items: [
        'Wealth Management',
        'Investment Advisory',
        'Portfolio Construction',
        'Alternate Investment Advisory',
        'Retirement Income Planning',
        'NRI Wealth Management',
        'Succession & Legacy Planning',
      ]
    }
  },
  {
    page: 'services', section: 'products', data: {
      heading: 'Smart Products. Strong Choices. Secure Future.',
      subHeading: 'Products Are Tools. Goals Come First.',
      strips: [
        { title: 'Right Products', desc: 'Curated to match your goals.' },
        { title: 'Right Time', desc: 'Disciplined investing for long-term results.' },
        { title: 'Right Mix', desc: 'A balanced approach for every life stage.' },
        { title: 'Right Guidance', desc: 'Backed by research, experience and trust.' },
      ],
      categories: [
        {
          title: 'PRODUCTS THAT SUPPORT PLANNING',
          tagline: 'Build a strong foundation today for a better tomorrow.',
          items: ['Mutual Funds (MFs)', 'SIPs', 'PPF', 'NPS', 'Sukanya Samriddhi Yojana (SSY)', 'Fixed Income Solutions', 'STPs (Systematic Transfer Plans)']
        },
        {
          title: 'PRODUCTS THAT SUPPORT PROTECTION',
          tagline: 'Protect what matters most and stay prepared for life\'s uncertainties.',
          items: ['Insurance (Term & Health)', 'Personal Accident Cover', 'Critical Illness Cover', 'Home Loans', 'Car Loans', 'Business Loans', 'Emergency Fund Solutions']
        },
        {
          title: 'PRODUCTS THAT DRIVE PROSPERITY',
          tagline: 'Grow your wealth consistently and create lasting prosperity.',
          items: ['Mutual Funds (MFs)', 'SWPs (Systematic Withdrawal Plans)', 'SIFs (Specialised Investment Funds)', 'AIFs (Alternative Investment Funds)', 'PMS Solutions', 'Equity Investments', 'Fixed Income Strategies']
        },
      ]
    }
  },
  {
    page: 'services', section: 'solutions', data: {
      heading: 'What Are You Planning For?',
      description: 'Let\'s build a plan around what matters most to you.',
      items: [
        { title: 'Dream Home', desc: 'Plan and finance your dream home.' },
        { title: 'Child Education', desc: 'Build an education corpus for your child.' },
        { title: 'Wedding', desc: 'Plan the perfect wedding financially.' },
        { title: 'NRI Wealth Planning', desc: 'Cross-border financial planning.' },
        { title: 'Lifestyle Goals', desc: 'Achieve the lifestyle you desire.' },
        { title: 'Retirement', desc: 'Create a secure retirement income stream.' },
        { title: 'Wealth Creation', desc: 'Grow and preserve generational wealth.' },
      ]
    }
  },
  {
    page: 'services', section: 'technology', data: {
      heading: 'Powered By Technology. Guided By Experience.',
      subHeading: 'Smart Technology. Human Intelligence. Better Financial Decisions.',
      description: 'Our platform combines powerful technology, advanced analytics and the wisdom of experience to help you plan, invest and achieve your life goals with confidence.',
      presenter: 'Vidyasagar Uddagiri',
      presenterRole: 'Chief Technology Officer',
      features: [
        { number: 1, title: '360° Portfolio Dashboard', desc: 'Real-time view of your entire financial world.' },
        { number: 2, title: 'Advanced Analytics & Insights', desc: 'Data-driven intelligence that turns information into meaningful financial insights.' },
        { number: 3, title: 'Goal-Based Financial Planning', desc: 'Plan, track and achieve your life goals with smart projections.' },
        { number: 4, title: 'Powerful Calculators', desc: 'SIP, retirement, corpus, child education & more.' },
        { number: 5, title: 'Proactive Alerts & Notifications', desc: 'Stay ahead with timely alerts on investments and opportunities.' },
        { number: 6, title: 'Smart Reports & Statements', desc: 'Beautiful, easy-to-understand reports for performance and taxes.' },
        { number: 7, title: 'Risk Assessment & Protection', desc: 'Understand your risk profile and strengthen your financial future.' },
        { number: 8, title: 'AI-Powered Recommendations', desc: 'Intelligent suggestions customized to your needs.' },
        { number: 9, title: 'Secure. Reliable. Always Available.', desc: 'Enterprise-grade security with seamless access across web & mobile.' },
        { number: 10, title: 'Human Intelligence. Real Experience.', desc: 'Technology is our strength; human wisdom is our promise.' },
      ]
    }
  },
  {
    page: 'services', section: 'research', data: {
      heading: 'Research & Analytics Desk',
      subHeading: 'Insight Today. Advantage Tomorrow.',
      description: 'A highly skilled, data-driven and forward-looking team working tirelessly to keep your financial plans, goals and wealth protected—always one step ahead.',
      presenter: 'Abhay Kumar Singh',
      presenterRole: 'Chief Advisor & Head Research & Analytics Desk',
      pillars: [
        { number: 1, title: 'Continuous Market Intelligence & Economic Monitoring' },
        { number: 2, title: 'Predictive Risk Analysis & Crisis Warning Systems' },
        { number: 3, title: 'Data-Driven Asset Allocation Intelligence' },
        { number: 4, title: 'Goal-Centric Financial Planning Analytics' },
        { number: 5, title: 'Real-Time Portfolio Surveillance & Health Monitoring' },
        { number: 6, title: 'Research-Backed Investment Selection Framework' },
        { number: 7, title: 'Behavioral Finance & Investor Psychology Insights' },
        { number: 8, title: 'Regulatory, Taxation & Policy Impact Analysis' },
        { number: 9, title: 'Scenario Planning & Stress Testing' },
        { number: 10, title: 'Long-Term Strategic Wealth Vision' },
      ],
      value: [
        { title: 'Proactive Risk Management' },
        { title: 'Advanced Warning Systems' },
        { title: 'Clearer Market Foresight' },
        { title: 'Smarter Investment Decisions' },
        { title: 'Wealth Protection in Uncertain Times' },
        { title: 'Stronger Financial Outcomes' },
      ]
    }
  },

  // ===== CONTACT PAGE =====
  {
    page: 'contact', section: 'main', data: {
      heading: "Let's Build Your Legacy",
      description: 'Partner with us to secure your financial future and create lasting wealth for generations to come.',
      formHeading: 'Get in Touch',
      formSubheading: 'Your financial freedom is our motto.',
      phone: '+91 87930 88804',
      whatsapp: '8527245500',
      email: 'contact@sabhyafn.com',
      location: 'Mumbai, Maharashtra, India',
      mapsEmbed: '',
    }
  },
];

const defaultSEO = [
  { page: 'home', title: 'SabhyaFN Financial Planners | Plan. Protect. Prosper.', description: 'SabhyaFN is a premier wealth management & financial planning firm. We help you plan your finances, protect what matters and build lasting wealth. Book a free consultation today.', keywords: 'financial planning, wealth management, SIP, mutual funds, retirement planning, insurance, SabhyaFN', ogTitle: 'SabhyaFN | A Complete Financial Journey', ogDescription: 'Plan. Protect. Prosper. Expert financial planning, wealth management and advisory services for every stage of life.', canonicalUrl: 'https://www.sabhyafn.com' },
  { page: 'about', title: 'About SabhyaFN | Our Story, Philosophy & Team', description: 'Learn about SabhyaFN Financial Planners – our mission, investment philosophy, and the expert team dedicated to your financial journey.', keywords: 'about SabhyaFN, financial planners team, investment philosophy, Abhay Kumar Singh', ogTitle: 'About SabhyaFN Financial Planners', ogDescription: 'Meet the team behind SabhyaFN and discover our philosophy of putting clients first.', canonicalUrl: 'https://www.sabhyafn.com/about' },
  { page: 'services', title: 'Financial Services | Plan, Protect & Prosper with SabhyaFN', description: 'Comprehensive financial planning, wealth management, insurance, and investment services tailored to every stage of your life.', keywords: 'financial services, wealth management, financial planning, insurance planning, retirement, NRI financial services', ogTitle: 'SabhyaFN Financial Services', ogDescription: 'Services designed around your life goals — Plan, Protect and Prosper.', canonicalUrl: 'https://www.sabhyafn.com/services' },
  { page: 'blog', title: 'Financial Insights & Learning Hub | SabhyaFN', description: 'Stay informed with expert articles, financial tips, market insights, and investment knowledge from the SabhyaFN team.', keywords: 'financial blog, investment tips, SIP, mutual funds, retirement planning blog, financial literacy India', ogTitle: 'SabhyaFN Learning Hub', ogDescription: 'Learn before you invest. Expert financial insights from SabhyaFN.', canonicalUrl: 'https://www.sabhyafn.com/blog' },
  { page: 'contact', title: 'Contact SabhyaFN | Book a Free Consultation', description: 'Get in touch with SabhyaFN Financial Planners. Call, WhatsApp or fill our contact form to start your financial journey today.', keywords: 'contact SabhyaFN, financial advisor Mumbai, book consultation, financial planning consultation', ogTitle: 'Contact SabhyaFN Financial Planners', ogDescription: 'Start your financial journey. Book a free consultation with our expert advisors.', canonicalUrl: 'https://www.sabhyafn.com/contact' },
];

async function seed() {
  await connectDB();

  // Create admin
  const existing = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!existing) {
    await Admin.create({ name: 'Admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD });
    console.log('Admin created');
  } else {
    console.log('Admin already exists');
  }

  // Seed content
  for (const item of defaultContent) {
    await SiteContent.findOneAndUpdate(
      { page: item.page, section: item.section },
      { data: item.data },
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${defaultContent.length} content sections`);

  // Seed SEO
  for (const item of defaultSEO) {
    await SEO.findOneAndUpdate({ page: item.page }, item, { upsert: true, new: true });
  }
  console.log(`Seeded ${defaultSEO.length} SEO entries`);

  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
