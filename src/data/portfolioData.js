export const portfolioData = {
  loader: {
    badge: 'PORTFOLIO EXPERIENCE 2026',
    topLeftLabel: 'AI / FULL-STACK DEVELOPER',
    yearLabel: '2026',
    welcomeText: 'स्वागत है',
    name: 'Milan Raj',
    subtitle: 'AI Engineer & Creative Full-Stack Developer',
    enterLabel: 'ENTER',
    avatarUrl: '/milan-mascot-head.png'
  },

  profile: {
    name: 'Milan Raj',
    initials: 'MR',
    title: 'Transforming Ideas Into Digital Experiences.',
    roles: ['AI Enthusiast', 'Full-Stack Developer', 'Computer Vision Builder', 'Creative 3D Engineer'],
    roleString: 'AI Enthusiast | Developer | Digital Innovation Specialist',
    heroTagline: 'CREATIVE 3D DEVELOPER & AI INNOVATION SPECIALIST',
    status: 'AVAILABLE FOR OPPORTUNITIES',
    bioHeading: 'WHO AM I?',
    bio: "I am Milan Raj, a technology enthusiast passionate about artificial intelligence, web development, automation, and digital innovation. I enjoy developing intelligent solutions and creating digital experiences that solve real-world problems.",
    extendedBio: "With a builder mindset and an eye for high-polish interactivity, I bridge cutting-edge AI models, computer vision systems, and robust full-stack web applications into seamless, production-ready experiences.",
    email: 'milanraj5942@gmail.com',
    location: 'Phagwara, Punjab, India',
    geoCoords: '31.3260° N, 75.5762° E',
    geoLabel: 'PUNJAB, INDIA',
    resumeUrl: '#contact', // Replace with '/resume.pdf' once added to public/
    socials: {
      github: 'https://github.com/Milanraj2209',
      linkedin: 'https://www.linkedin.com/in/milanraj',
      email: 'mailto:milanraj5942@gmail.com'
    },
    metrics: [
      { label: 'Core Projects Shipped', value: '10+' },
      { label: 'AI & CV Architectures', value: '4+' },
      { label: 'Code Quality & Uptime', value: '99.9%' },
      { label: 'Creative Tech Stack', value: '3D/WebGL' }
    ]
  },

  aboutPillars: [
    {
      icon: 'Brain',
      title: 'AI & Machine Learning',
      desc: 'Developing computer vision architectures and generative AI workflows that solve practical problems.'
    },
    {
      icon: 'Code',
      title: 'Modern Full-Stack',
      desc: 'Crafting responsive, secure, and performant web applications using React, Python, and cloud infrastructure.'
    },
    {
      icon: 'Cpu',
      title: 'Automation & Systems',
      desc: 'Building automated screening, data pipelines, and sentiment listening monitors with real-time feedback.'
    },
    {
      icon: 'Target',
      title: 'Product-First Mindset',
      desc: 'Obsessed with turning rough concepts into intuitive, reliable digital products people love using.'
    }
  ],

  marquee: [
    'REACT.JS',
    'THREE.JS / WEBGL',
    'PYTHON',
    'FASTAPI',
    'YOLOV8',
    'PYTORCH',
    'GENERATIVE AI',
    'LANGCHAIN',
    'FIREBASE',
    'MONGODB',
    'AUTOMATION',
    '3D INTERACTIVITY'
  ],

  circuitHub: {
    chipLabel: 'MILAN.CORE',
    chipSubtitle: 'AI · SYSTEMS · WEBGL',
    cards: [
      {
        id: 'ai-cv',
        icon: 'Brain',
        title: 'AI & Computer Vision',
        href: '#projects',
        meta: 'YOLOv8 · PyTorch · Generative AI · LangChain',
        desc: 'Building real-time sentiment listening (SocialPulse AI), indigenous cattle breed detection, and intelligent automation pipelines.',
        accent: 'red'
      },
      {
        id: 'lpu',
        icon: 'Building2',
        title: 'Lovely Professional University',
        href: '#experience',
        meta: 'Digital Brand Strategy · June 2026 — Present',
        desc: 'Monitoring online conversations across 20+ platforms, safeguarding brand accuracy, and delivering real-time insights.',
        accent: 'white'
      },
      {
        id: 'fullstack',
        icon: 'Code2',
        title: 'Full-Stack & 3D WebGL',
        href: '#projects',
        meta: 'React · Three.js · FastAPI · Firebase',
        desc: 'Engineering secure proctored exams, cohort portals, and high-polish interactive 3D web experiences.',
        accent: 'crimson'
      }
    ]
  },

  skills: {
    frontend: [
      { name: 'React.js', level: 95, icon: '⚛️', color: '#ef4444' },
      { name: 'JavaScript (ES6+)', level: 92, icon: '⚡', color: '#b91c1c' },
      { name: 'HTML5 & CSS3', level: 95, icon: '🎨', color: '#dc2626' },
      { name: 'Tailwind CSS', level: 90, icon: '🌊', color: '#ef4444' },
      { name: 'Three.js / WebGL', level: 85, icon: '🌐', color: '#dc2626' }
    ],
    backend: [
      { name: 'Python', level: 92, icon: '🐍', color: '#ef4444' },
      { name: 'FastAPI', level: 88, icon: '⚡', color: '#b91c1c' },
      { name: 'Flask', level: 85, icon: '🧪', color: '#ffffff' },
      { name: 'REST APIs', level: 94, icon: '🔌', color: '#ef4444' }
    ],
    ai_ml: [
      { name: 'Generative AI', level: 90, icon: '🧠', color: '#dc2626' },
      { name: 'Machine Learning', level: 88, icon: '🤖', color: '#dc2626' },
      { name: 'YOLOv8', level: 86, icon: '👁️', color: '#b91c1c' },
      { name: 'PyTorch', level: 82, icon: '🔥', color: '#dc2626' },
      { name: 'TensorFlow', level: 80, icon: '📊', color: '#b91c1c' },
      { name: 'LangChain', level: 85, icon: '🔗', color: '#ef4444' }
    ],
    tools: [
      { name: 'Firebase', level: 90, icon: '🔥', color: '#b91c1c' },
      { name: 'MongoDB', level: 88, icon: '🍃', color: '#b91c1c' },
      { name: 'Google Cloud (GCP)', level: 82, icon: '☁️', color: '#ef4444' },
      { name: 'GitHub & CI/CD', level: 92, icon: '🐙', color: '#ffffff' },
      { name: 'Vercel', level: 94, icon: '▲', color: '#ffffff' }
    ]
  },

  projects: [
    {
      id: 'socialpulse-ai',
      number: '01',
      title: 'SocialPulse AI',
      category: 'AI · Social Media Listening & Analytics',
      accentColor: '#dc2626',
      badge: 'Live Platform',
      description: 'An AI-powered social media sentiment analysis and monitoring platform designed to track brand health, analyze audience sentiment in real-time, detect negative mentions, and empower teams with actionable intelligence.',
      features: [
        'Real-time Sentiment Analysis',
        'Automated Negative Comment Detection',
        'Omnichannel Social Media Monitoring',
        'Competitor Intelligence & Benchmarking',
        'Brand Mention & Crisis Tracking',
        'Interactive Analytics & Insights Dashboard'
      ],
      techStack: ['React', 'Firebase', 'Gemini API', 'Sentiment NLP', 'Vite'],
      liveUrl: 'https://socialpulseai-iota.vercel.app/',
      githubUrl: 'https://github.com/Milanraj2209',
      featured: true
    },
    {
      id: 'ai-cattle-breed',
      number: '02',
      title: 'AI Cattle Breed Recognition',
      category: 'Computer Vision · Deep Learning · Research',
      accentColor: '#dc2626',
      badge: 'Research Project',
      description: 'An advanced AI-based computer vision architecture specifically developed for accurately identifying and classifying Indian indigenous cattle and buffalo breeds from field images.',
      features: [
        'Multi-class Cattle & Buffalo Breed Classification',
        'High-accuracy Visual Feature Extraction',
        'YOLOv8 Real-time Bounding Box Detection',
        'Optimized PyTorch Model Inference Pipeline',
        'Field-ready Image Recognition Interface'
      ],
      techStack: ['YOLOv8', 'PyTorch', 'Computer Vision', 'Python', 'FastAPI'],
      liveUrl: '#contact',
      githubUrl: 'https://github.com/Milanraj2209',
      featured: true
    },
    {
      id: 'online-proctored-exam',
      number: '03',
      title: 'Online Protected Examination System',
      category: 'Full-Stack Web App · Computer Vision · Security',
      accentColor: '#dc2626',
      badge: 'Secure Platform',
      description: 'An enterprise-grade online examination and proctoring platform with dedicated role-based portals for students, educators, and administrators featuring automated AI monitoring and identity verification.',
      features: [
        'Dedicated Admin, Instructor & Student Dashboards',
        'Continuous AI Identity Verification via Webcam',
        'Real-time Malpractice & Tab-switch Detection',
        'Secure Online Examination Management & Timer',
        'Automated Evaluation & Proctored Audit Logs'
      ],
      techStack: ['React', 'FastAPI', 'Webcam AI', 'MongoDB', 'JWT Auth'],
      liveUrl: '#contact',
      githubUrl: 'https://github.com/Milanraj2209',
      featured: true
    },
    {
      id: 'student-target-portal',
      number: '04',
      title: 'Student Target Management Portal',
      category: 'EdTech Portal · Workflow Automation · Analytics',
      accentColor: '#b91c1c',
      badge: 'Workflow Automation',
      description: 'A productivity and goal-tracking portal engineered for academic institutions to streamline target assignment, submission collection, and progress auditing across multiple cohorts.',
      features: [
        'Dynamic Monthly Target Allocation & Deadlines',
        'Student Submission Portals with Proof Links',
        'Comprehensive Multi-tier Admin Dashboard',
        'Real-time Cohort Performance Tracking',
        'Automated Compliance & Progress Reporting'
      ],
      techStack: ['React', 'Node.js', 'Firebase', 'Tailwind CSS', 'Chart.js'],
      liveUrl: '#contact',
      githubUrl: 'https://github.com/Milanraj2209',
      featured: true
    }
  ],

  experience: [
    {
      period: 'JUNE 2026 — PRESENT',
      role: 'Digital Brand Strategy (Screening & Monitoring)',
      organization: 'Lovely Professional University',
      location: 'Phagwara, Punjab, India',
      description: "Working on improving and maintaining the university's online presence across digital platforms. Monitoring external websites, forums, education platforms, and online discussions, tracking brand mentions, ensuring information accuracy, responding to relevant student queries, and supporting digital brand visibility.",
      achievements: [
        'Monitored online reputation across 20+ discussion boards and educational portals',
        'Surfaced timely sentiment insights to uphold official brand positioning and clarity',
        'Coordinated rapid factual clarifications for prospective and enrolled students'
      ]
    },
    {
      period: '2025 — 2026',
      role: 'AI & Full-Stack Systems Developer',
      organization: 'Independent Innovation Projects',
      location: 'India',
      description: 'Researched, architected, and shipped production-grade AI solutions spanning generative AI integrations, computer vision pipelines (YOLOv8), and modern interactive web experiences.',
      achievements: [
        'Engineered SocialPulse AI sentiment analytics pipeline serving live users',
        'Built deep learning models for agricultural and institutional automation',
        'Crafted high-performance 3D interactive web experiences using Three.js and React'
      ]
    }
  ],

  editorialBanner: {
    yearText: '2026',
    nameText: 'MILAN RAJ',
    imageUrl: '/milan-sticker-cutout.png',
    speedSeconds: 10,
    direction: 'ltr' // 'ltr' (left -> right) or 'rtl' (right -> left)
  },

  hobbies: {
    heading: 'My Hobbies',
    subtitle: 'Beyond code — exploring ideas, creativity, and technology that spark curiosity.',
    highlight: 'Focused on AI Innovation, Automation & Creative 3D Tech',
    left: [
      'Generative AI Experiments',
      'Prompt Engineering',
      'Computer Vision Research',
      'Building Web Tools',
      '3D & WebGL Design',
      'Open-Source Exploration',
      'UI Micro-Interactions'
    ],
    right: [
      'Photography',
      'Tech Meetups & Hackathons',
      'Strategy Gaming',
      'Fitness & Mindfulness',
      'Digital Art & Visuals',
      'Video Editing',
      'Continuous Learning'
    ]
  },

  particleText: {
    words: ['MILAN RAJ', 'AI ENGINEER', '3D BUILDER', 'INNOVATOR'],
    caption: 'Move your cursor to scatter · Click to burst · Morphs automatically'
  },

  footer: {
    motto: 'Engineering intelligent systems, generative AI integrations, and cinematic 3D digital experiences.',
    tagline: 'DESIGNED WITH LIQUID GLASS & 3D WEBGL'
  }
};
