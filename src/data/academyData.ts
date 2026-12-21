import { Course, StudentServiceItem } from '../types';

export const ACADEMY_PHONE_DISPLAY = '08102718528';
export const ACADEMY_WHATSAPP_INTL = '2348102718528';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ACADEMY_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export const ACADEMY_LOCATIONS = {
  surulere: {
    name: 'Surulere Campus',
    address: 'No. 39 Surulere, Lagos, Nigeria.',
    shortAddress: 'No. 39 Surulere, Lagos',
  },
  ibejuLekki: {
    name: 'Ibeju Lekki Campus',
    address: 'No. 20A Ibeju Lekki, Lagos, Nigeria.',
    shortAddress: 'No. 20A Ibeju Lekki, Lagos',
  },
  online: {
    name: 'Live Online',
    address: 'Interactive live online classes with recorded sessions, notes, and practical exercises.',
    shortAddress: 'Live Online',
  },
};

export const ACADEMY_STATS = [
  { value: '350+', label: 'Students Trained' },
  { value: '250+', label: 'Graduates Placed on Internships' },
  { value: '5', label: 'Hiring Partners' },
];

export const GRADUATE_EMPLOYERS = [
  { name: 'Emmaco Digitals', type: 'Technology Partner' },
  { name: 'Sceptal Hub', type: 'Innovation Hub' },
  { name: 'Skill2Scale', type: 'Talent & Growth' },
  { name: 'Cisco', type: 'Global Networking Leader' },
  { name: "Zira's Hub", type: 'Technology Hub' },
];

export const COURSES: Course[] = [
  {
    id: 1,
    slug: 'ai-machine-learning',
    title: 'AI Machine Learning',
    image: '/assets/aistudio/homepage_04dcb524.webp',
    homeDescription:
      'Learn how artificial intelligence and machine learning technologies work, how to analyse data and how to develop intelligent systems that solve real-world problems.',
    description:
      'Learn how to develop intelligent systems, understand machine learning concepts and use data to create solutions that support automation and decision-making.',
    duration: '20 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦650,000',
    learningLevel: 'Beginner to Advanced Level',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand machine learning concepts.',
      'Prepare and analyse datasets.',
      'Develop basic predictive models.',
      'Work with artificial intelligence applications.',
      'Apply machine learning techniques to practical problems.',
    ],
    careerOpportunities: [
      'Junior Machine Learning Engineer.',
      'AI Developer.',
      'Data Science Assistant.',
      'Machine Learning Analyst.',
      'AI Research Assistant.',
    ],
    suggestedTools: [
      'Python',
      'Jupyter Notebook',
      'Google Colab',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'TensorFlow',
    ],
    targetAudience: [
      'Beginners interested in technology.',
      'Recent graduates.',
      'Career changers.',
      'Working professionals seeking analytical and AI capabilities.',
      'Individuals seeking technology careers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Foundations of Python & Scientific Computing',
        topics: [
          'Python programming essentials for AI and data workflows',
          'Working with Jupyter Notebook and Google Colab',
          'Numerical computing with NumPy and data structures with Pandas',
        ],
      },
      {
        title: 'Module 2: Data Preparation & Exploratory Analysis',
        topics: [
          'Collecting, cleaning, and transforming real-world datasets',
          'Handling missing values, outliers, and feature encoding',
          'Exploratory visualisations and pattern discovery',
        ],
      },
      {
        title: 'Module 3: Core Machine Learning & Predictive Modelling',
        topics: [
          'Supervised learning: regression and classification models',
          'Unsupervised learning: clustering and dimensionality reduction',
          'Model evaluation, validation, and tuning with Scikit-learn',
        ],
      },
      {
        title: 'Module 4: Neural Networks & Applied AI Systems',
        topics: [
          'Introduction to deep learning concepts using TensorFlow',
          'Building intelligent applications for practical business problems',
          'Capstone project development and career portfolio presentation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need prior coding experience for AI Machine Learning?',
        answer:
          'No prior experience is required. We start from Python foundations before advancing into datasets, predictive models, and AI applications.',
      },
      {
        question: 'How long is the AI Machine Learning programme?',
        answer: 'The AI Machine Learning programme runs for 20 Weeks across Campus and Live Online options.',
      },
      {
        question: 'What is the tuition fee and how do I ask about the next cohort?',
        answer:
          'Tuition is ₦650,000. Click "Ask About the Next Cohort" or "Apply for This Course" to connect directly with our course advisor on WhatsApp.',
      },
    ],
  },
  {
    id: 2,
    slug: 'data-analysis',
    title: 'Data Analysis',
    image: '/assets/aistudio/my_tech_4_5dcace8c.webp',
    homeDescription:
      'Develop practical data analysis skills and learn how to collect, organise, interpret and present information to support effective business decisions.',
    description:
      'Develop the ability to transform raw information into meaningful insights through data collection, cleaning, analysis and visualisation.',
    duration: '12 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦400,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Collect and organise data.',
      'Clean and prepare datasets.',
      'Analyse information.',
      'Create reports and dashboards.',
      'Present data-driven insights.',
    ],
    careerOpportunities: [
      'Data Analyst.',
      'Business Intelligence Analyst.',
      'Reporting Analyst.',
      'Research Analyst.',
      'Junior Data Consultant.',
    ],
    suggestedTools: ['Microsoft Excel', 'SQL', 'Power BI', 'Python', 'Pandas', 'Tableau'],
    targetAudience: [
      'Beginners interested in technology.',
      'Recent graduates.',
      'Working professionals.',
      'Career changers.',
      'Entrepreneurs and business analysts.',
    ],
    syllabus: [
      {
        title: 'Module 1: Spreadsheet Mastery with Microsoft Excel',
        topics: [
          'Data cleaning, formatting, and validation techniques',
          'Lookup functions, pivot tables, and automated reporting',
          'Building interactive Excel business dashboards',
        ],
      },
      {
        title: 'Module 2: Relational Databases & SQL Querying',
        topics: [
          'Database structure and relational data concepts',
          'Writing SQL queries, joins, aggregations, and filters',
          'Extracting business insights directly from databases',
        ],
      },
      {
        title: 'Module 3: Business Intelligence with Power BI & Tableau',
        topics: [
          'Data modelling and KPI design',
          'Designing executive dashboards and interactive visual reports',
          'Storytelling with data for decision-makers',
        ],
      },
      {
        title: 'Module 4: Python for Data Analysis & Capstone Project',
        topics: [
          'Introduction to Python and Pandas for dataset processing',
          'End-to-end real-world analysis project for your portfolio',
          'Interview and portfolio presentation preparation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Data Analysis suitable for someone with no IT background?',
        answer:
          'Yes. The 12-week Data Analysis programme is beginner-friendly and teaches every tool step by step from Excel through SQL, Power BI, Tableau, and Python.',
      },
      {
        question: 'Will I build dashboards during the course?',
        answer:
          'Yes. You will create practical reports and interactive dashboards using real datasets for your graduate portfolio.',
      },
    ],
  },
  {
    id: 3,
    slug: 'cybersecurity-and-ethical-hacking',
    title: 'Cybersecurity and Ethical Hacking',
    image: '/assets/aistudio/tech_10_1b10ae86.jpg',
    homeDescription:
      'Learn how to identify digital vulnerabilities, understand security threats and apply cybersecurity techniques to protect computer systems, networks and information.',
    description:
      'Understand how digital systems are protected, identify security weaknesses and learn ethical techniques for assessing and improving cybersecurity.',
    duration: '20 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦700,000',
    learningLevel: 'Beginner to Advanced Level',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand cybersecurity principles.',
      'Identify common security vulnerabilities.',
      'Perform authorised security assessments.',
      'Understand network security.',
      'Apply basic security protection techniques.',
    ],
    careerOpportunities: [
      'Junior Cybersecurity Analyst.',
      'Security Operations Centre Analyst.',
      'Ethical Hacking Trainee.',
      'Information Security Assistant.',
      'Vulnerability Assessment Analyst.',
    ],
    suggestedTools: [
      'Kali Linux',
      'Wireshark',
      'Nmap',
      'VirtualBox',
      'Burp Suite Community Edition',
      'Metasploit',
    ],
    targetAudience: [
      'Beginners committed to launching a cybersecurity career.',
      'Recent graduates.',
      'IT support professionals transitioning into security.',
      'Career changers.',
      'Individuals seeking technology careers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Introduction to Cybersecurity',
        topics: [
          'Understanding cybersecurity.',
          'Types of cyber threats.',
          'Information security principles.',
          'Introduction to ethical hacking.',
        ],
      },
      {
        title: 'Module 2: Computer Networking Fundamentals',
        topics: [
          'Network concepts and protocols.',
          'IP addressing and network devices.',
          'Network security fundamentals.',
        ],
      },
      {
        title: 'Module 3: Linux Fundamentals',
        topics: [
          'Introduction to Linux and Linux commands.',
          'File management and user permissions.',
          'System administration basics.',
        ],
      },
      {
        title: 'Module 4: Network Security',
        topics: [
          'Network monitoring and network vulnerabilities.',
          'Firewall concepts and security protocols.',
          'Network protection strategies.',
        ],
      },
      {
        title: 'Module 5: Ethical Hacking Fundamentals',
        topics: [
          'Ethical hacking principles and authorised security assessments.',
          'Vulnerability identification and security testing methodology.',
          'Responsible disclosure standards.',
        ],
      },
      {
        title: 'Module 6: Security Tools and Practical Labs',
        topics: [
          'Introduction to Wireshark, Nmap, and Kali Linux fundamentals.',
          'Virtual laboratory environments with VirtualBox.',
          'Practical security exercises with Burp Suite and Metasploit.',
        ],
      },
      {
        title: 'Module 7: Web Application Security',
        topics: [
          'Common web vulnerabilities and web application security.',
          'Secure authentication and basic security testing.',
        ],
      },
      {
        title: 'Module 8: Security Reporting and Career Preparation',
        topics: [
          'Security documentation and vulnerability reporting.',
          'Practical project development, portfolio preparation, and career readiness.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the duration of Cybersecurity and Ethical Hacking?',
        answer: 'The Cybersecurity and Ethical Hacking programme is 20 Weeks long.',
      },
      {
        question: 'Is this course also offered under the Training Program?',
        answer:
          'Yes. Cybersecurity and Ethical Hacking is our featured 20-week training program course with full syllabus labs and career support.',
      },
    ],
  },
  {
    id: 4,
    slug: 'ui-ux-product-design-with-ai',
    title: 'UI/UX Product Design with AI',
    image: '/assets/aistudio/tech_image_3_805cbbf3.jpg',
    description:
      'Learn how to design attractive, accessible and user-friendly digital products while exploring how artificial intelligence can support the design process.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦350,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Conduct user research.',
      'Create user personas.',
      'Design wireframes.',
      'Develop interactive prototypes.',
      'Understand user experience principles.',
      'Create professional interface designs.',
    ],
    careerOpportunities: [
      'UI Designer.',
      'UX Designer.',
      'Product Designer.',
      'UX Research Assistant.',
      'Digital Interface Designer.',
    ],
    suggestedTools: ['Figma', 'FigJam', 'Canva', 'Adobe Illustrator', 'AI-assisted design tools'],
    targetAudience: [
      'Beginners interested in digital product design.',
      'Creative individuals and visual thinkers.',
      'Freelancers.',
      'Career changers.',
      'Entrepreneurs designing digital products.',
    ],
    syllabus: [
      {
        title: 'Module 1: User Experience & Research Foundations',
        topics: [
          'Core UX principles and design thinking',
          'Conducting user research, interviews, and empathy mapping',
          'Creating actionable user personas and user journeys in FigJam',
        ],
      },
      {
        title: 'Module 2: Information Architecture & Wireframing',
        topics: [
          'Structuring user flows and sitemaps',
          'Low-fidelity sketching and digital wireframes',
          'Usability heuristics and accessibility fundamentals',
        ],
      },
      {
        title: 'Module 3: High-Fidelity UI Design & AI Workflows',
        topics: [
          'Typography, colour systems, spacing, and design systems in Figma',
          'Integrating AI-assisted design tools for rapid ideation and copy',
          'Interactive prototyping and usability testing',
        ],
      },
      {
        title: 'Module 4: Product Portfolio & Career Launch',
        topics: [
          'Structuring UI/UX case studies for real projects',
          'Developer handoff and design critiques',
          'Portfolio, CV, and freelance profile preparation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need drawing skills to join UI/UX Product Design with AI?',
        answer:
          'No drawing skills are required. You will learn digital interface layout, research methods, wireframing, and prototyping using Figma and AI-assisted tools.',
      },
    ],
  },
  {
    id: 5,
    slug: 'ai-powered-full-stack-development',
    title: 'AI-Powered Full Stack Development',
    image: '/assets/aistudio/home_page_2_f710ec93.webp',
    description:
      'Learn how to develop complete web applications by combining frontend interfaces, backend systems, databases and AI-powered development tools.',
    duration: '16 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦600,000',
    learningLevel: 'Beginner to Advanced Level',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Build responsive websites.',
      'Develop frontend interfaces.',
      'Create backend applications.',
      'Connect applications to databases.',
      'Integrate APIs.',
      'Explore AI-assisted development.',
    ],
    careerOpportunities: [
      'Full Stack Developer.',
      'Web Application Developer.',
      'Junior Software Developer.',
      'Frontend Developer.',
      'Backend Developer.',
    ],
    suggestedTools: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git', 'GitHub', 'Database tools'],
    targetAudience: [
      'Beginners ready to learn end-to-end web engineering.',
      'Recent graduates.',
      'Career changers.',
      'Freelancers building complete web apps.',
      'Aspiring software engineers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Web Foundations (HTML, CSS & Responsive Layouts)',
        topics: [
          'Semantic HTML5 structure and accessibility',
          'Modern CSS layouts, Flexbox, Grid, and responsive design',
          'Version control workflows with Git and GitHub',
        ],
      },
      {
        title: 'Module 2: JavaScript & Modern React Interfaces',
        topics: [
          'Core JavaScript programming, DOM interaction, and async APIs',
          'Building reusable components and state management in React',
          'Using AI-assisted coding workflows responsibly for productivity',
        ],
      },
      {
        title: 'Module 3: Backend Engineering with Node.js & Databases',
        topics: [
          'Server architecture, REST APIs, and authentication with Node.js',
          'Database modelling, CRUD operations, and data persistence',
          'Connecting frontend React apps to backend endpoints',
        ],
      },
      {
        title: 'Module 4: Full Stack Deployment & Portfolio Capstone',
        topics: [
          'Integrating external APIs and testing application workflows',
          'Deploying full stack web applications to production',
          'Building portfolio projects and technical interview readiness',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a beginner enrol in AI-Powered Full Stack Development?',
        answer:
          'Yes. The 16-week curriculum begins with HTML, CSS, and JavaScript basics before progressing to React, Node.js, databases, and full-stack deployment.',
      },
    ],
  },
  {
    id: 6,
    slug: 'digital-marketing-with-ai',
    title: 'Digital Marketing with AI',
    image: '/assets/aistudio/tech_6_45137535.jpg',
    description:
      'Develop digital marketing skills and learn how to use artificial intelligence to support content creation, advertising, audience engagement and campaign optimisation.',
    duration: '5 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦200,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Develop digital marketing strategies.',
      'Manage social media campaigns.',
      'Create marketing content.',
      'Understand SEO.',
      'Analyse marketing performance.',
      'Explore AI-assisted marketing.',
    ],
    careerOpportunities: [
      'Digital Marketing Specialist.',
      'Social Media Manager.',
      'SEO Assistant.',
      'Content Strategist.',
      'Digital Advertising Assistant.',
    ],
    suggestedTools: [
      'Canva',
      'Google Analytics',
      'Meta Business Suite',
      'Google Ads',
      'ChatGPT',
      'Email marketing platforms',
    ],
    targetAudience: [
      'Beginners interested in digital growth.',
      'Entrepreneurs and small business owners.',
      'Freelancers.',
      'Marketing professionals updating their skillset with AI.',
      'Recent graduates.',
    ],
    syllabus: [
      {
        title: 'Module 1: Digital Marketing Strategy & Content Systems',
        topics: [
          'Understanding customer journeys and digital channels',
          'Using AI tools like ChatGPT and Canva for brand content creation',
          'Email marketing campaigns and audience segmentation',
        ],
      },
      {
        title: 'Module 2: Social Media Management & Paid Advertising',
        topics: [
          'Campaign planning and scheduling on Meta Business Suite',
          'Introduction to paid ad targeting on Meta and Google Ads',
          'Optimising creative copy and audience engagement',
        ],
      },
      {
        title: 'Module 3: Search Engine Optimisation & Analytics',
        topics: [
          'On-page and keyword fundamentals for SEO',
          'Measuring campaign ROI and traffic with Google Analytics',
          'Capstone campaign strategy presentation',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long is Digital Marketing with AI?',
        answer: 'It is an intensive 5-week programme covering strategy, AI content, social media, SEO, paid ads, and analytics.',
      },
    ],
  },
  {
    id: 7,
    slug: 'frontend-development-with-ai',
    title: 'Frontend Development with AI',
    image: '/assets/aistudio/my_tech_3_a98c7cf9.webp',
    description:
      'Learn how to create responsive and interactive websites using modern frontend development technologies and AI-assisted coding tools.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦450,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Build website layouts.',
      'Create responsive interfaces.',
      'Work with HTML, CSS and JavaScript.',
      'Develop interactive web pages.',
      'Use modern frontend development tools.',
    ],
    careerOpportunities: [
      'Frontend Developer.',
      'Junior Web Developer.',
      'Website Developer.',
      'UI Developer.',
      'Web Design Assistant.',
    ],
    suggestedTools: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Visual Studio Code',
      'GitHub',
      'AI coding assistants',
    ],
    targetAudience: [
      'Beginners starting in web development.',
      'UI/UX designers wanting to code their designs.',
      'Recent graduates.',
      'Freelancers.',
      'Career changers.',
    ],
    syllabus: [
      {
        title: 'Module 1: HTML5 & Responsive CSS Architecture',
        topics: [
          'Building clean semantic layouts in Visual Studio Code',
          'CSS Flexbox, Grid, and mobile-first responsive styling',
          'Version control with GitHub',
        ],
      },
      {
        title: 'Module 2: Interactive JavaScript & DOM Manipulation',
        topics: [
          'Variables, functions, arrays, and event-driven programming',
          'Form validation and fetching dynamic data',
          'Debugging and accelerating workflows with AI coding assistants',
        ],
      },
      {
        title: 'Module 3: Component-Driven UI with React',
        topics: [
          'React components, props, state, and hooks',
          'Building multi-view interactive web applications',
          'Final responsive web portfolio project',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to own a specific laptop before joining?',
        answer:
          'Any standard working laptop capable of running Visual Studio Code and a modern browser is suitable for this course.',
      },
    ],
  },
  {
    id: 8,
    slug: 'ai-engineering',
    title: 'AI Engineering',
    image: '/assets/aistudio/tech_9_da7d9a75.jpg',
    description:
      'Explore the development and application of artificial intelligence systems, including intelligent applications, automation and AI-powered solutions.',
    duration: '20 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦600,000',
    learningLevel: 'Intermediate',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand AI engineering principles.',
      'Work with AI models.',
      'Explore machine learning workflows.',
      'Build AI-powered applications.',
      'Understand AI APIs and integrations.',
    ],
    careerOpportunities: [
      'Junior AI Engineer.',
      'AI Application Developer.',
      'AI Automation Specialist.',
      'AI Solutions Assistant.',
      'Machine Learning Associate.',
    ],
    suggestedTools: ['Python', 'Jupyter Notebook', 'Google Colab', 'TensorFlow', 'PyTorch', 'AI APIs'],
    targetAudience: [
      'Individuals with foundational programming or technical curiosity.',
      'Software developers transitioning into AI systems.',
      'Recent STEM or tech graduates.',
      'Working professionals building AI automations.',
    ],
    syllabus: [
      {
        title: 'Module 1: AI Engineering Foundations & Python',
        topics: [
          'AI engineering architecture and lifecycle principles',
          'Python workflows in Jupyter Notebook and Google Colab',
          'Working with structured and unstructured data',
        ],
      },
      {
        title: 'Module 2: Deep Learning Frameworks (TensorFlow & PyTorch)',
        topics: [
          'Understanding neural network architectures and training workflows',
          'Working with TensorFlow and PyTorch models',
          'Model evaluation and optimisation techniques',
        ],
      },
      {
        title: 'Module 3: AI APIs, Integrations & Intelligent Applications',
        topics: [
          'Integrating modern AI APIs into software applications',
          'Designing automated AI workflows and intelligent assistants',
          'Capstone AI application build and portfolio presentation',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does AI Engineering differ from AI Machine Learning?',
        answer:
          'AI Engineering focuses strongly on building AI-powered applications, working with TensorFlow/PyTorch, and integrating AI APIs and automation into real systems, while AI Machine Learning places deeper emphasis on data preparation, analysis, and predictive modelling.',
      },
    ],
  },
  {
    id: 9,
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    image: '/assets/aistudio/fourth_one_76601c2b.webp',
    description:
      'Learn the fundamentals of protecting computer systems, networks and digital information against security threats and unauthorised access.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦400,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand security principles.',
      'Identify common cyber threats.',
      'Learn network security fundamentals.',
      'Apply basic security practices.',
      'Understand security monitoring.',
    ],
    careerOpportunities: [
      'Cybersecurity Analyst.',
      'IT Security Assistant.',
      'SOC Analyst Trainee.',
      'Information Security Assistant.',
      'Network Security Assistant.',
    ],
    suggestedTools: ['Kali Linux', 'Wireshark', 'Nmap', 'VirtualBox', 'Security monitoring tools'],
    targetAudience: [
      'Beginners exploring cybersecurity fundamentals.',
      'IT assistants and system administrators.',
      'Recent graduates.',
      'Career changers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Information Security Principles & Cyber Threats',
        topics: [
          'Confidentiality, integrity, and availability fundamentals',
          'Understanding malware, phishing, and common threat vectors',
          'Setting up safe virtual labs using VirtualBox',
        ],
      },
      {
        title: 'Module 2: Network Security & Packet Inspection',
        topics: [
          'Network protocols, ports, and firewall principles',
          'Using Nmap and Wireshark for visibility and traffic analysis',
          'Introduction to Kali Linux environments',
        ],
      },
      {
        title: 'Module 3: Security Monitoring & Defensive Practices',
        topics: [
          'Log inspection and security monitoring basics',
          'System hardening and access control practices',
          'Practical security assessment and career preparation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I choose the 8-week Cybersecurity course or the 20-week Ethical Hacking course?',
        answer:
          'The 8-week Cybersecurity course covers essential security principles, network protection, and monitoring, while the 20-week Cybersecurity and Ethical Hacking programme adds deep ethical hacking labs, Burp Suite, Metasploit, and web security.',
      },
    ],
  },
  {
    id: 10,
    slug: 'backend-development-with-python-and-ai',
    title: 'Backend Development with Python and AI',
    image: '/assets/aistudio/tech_8_5814d9ed.jpg',
    description:
      'Learn how to develop the server-side components of web applications using Python, databases, APIs and AI-assisted development tools.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦350,000',
    learningLevel: 'Beginner to Advanced Level',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Write Python programmes.',
      'Develop backend applications.',
      'Build and manage APIs.',
      'Connect applications to databases.',
      'Understand server-side programming.',
      'Explore AI integration.',
    ],
    careerOpportunities: [
      'Python Developer.',
      'Backend Developer.',
      'Junior Software Engineer.',
      'API Developer.',
      'Application Developer.',
    ],
    suggestedTools: ['Python', 'Django', 'Flask', 'FastAPI', 'PostgreSQL', 'GitHub', 'Visual Studio Code'],
    targetAudience: [
      'Beginners with basic computer literacy wanting to build server-side systems.',
      'Frontend developers expanding to backend engineering.',
      'Recent graduates.',
      'Career changers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Python Programming & Server Logic',
        topics: [
          'Python syntax, data structures, functions, and OOP',
          'Managing development environments in Visual Studio Code and GitHub',
          'Using AI-assisted tools for debugging and testing',
        ],
      },
      {
        title: 'Module 2: Web Frameworks & API Engineering',
        topics: [
          'Building web backends with Django, Flask, and FastAPI',
          'Designing RESTful API endpoints and request validation',
          'Authentication, permissions, and server-side security',
        ],
      },
      {
        title: 'Module 3: PostgreSQL Databases & AI Integration',
        topics: [
          'Relational database design and PostgreSQL queries',
          'Integrating AI capabilities into backend APIs',
          'Deploying and documenting backend projects',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Python frameworks will I learn?',
        answer: 'You will explore Django, Flask, and FastAPI alongside PostgreSQL and GitHub workflows.',
      },
    ],
  },
  {
    id: 11,
    slug: 'cloud-and-devops-engineering',
    title: 'Cloud and DevOps Engineering (AWS)',
    image: '/assets/aistudio/third_one_e70f96a3.webp',
    description:
      'Understand cloud computing, infrastructure management and modern software deployment processes using cloud technologies and DevOps practices.',
    duration: '12 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦550,000',
    learningLevel: 'Intermediate',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand cloud computing.',
      'Work with AWS services.',
      'Understand deployment processes.',
      'Explore infrastructure management.',
      'Learn automation and DevOps principles.',
    ],
    careerOpportunities: [
      'Cloud Support Associate.',
      'Junior DevOps Engineer.',
      'Cloud Operations Assistant.',
      'AWS Support Associate.',
      'Infrastructure Support Technician.',
    ],
    suggestedTools: ['AWS', 'Linux', 'Git', 'GitHub', 'Docker', 'Jenkins', 'Terraform'],
    targetAudience: [
      'IT support technicians and system administrators.',
      'Software developers wanting deployment and cloud skills.',
      'Recent tech graduates.',
      'Working professionals advancing into cloud infrastructure.',
    ],
    syllabus: [
      {
        title: 'Module 1: Linux, Git & Cloud Computing Foundations',
        topics: [
          'Linux server administration and shell scripting',
          'Version control collaboration using Git and GitHub',
          'Cloud architecture models and AWS core services',
        ],
      },
      {
        title: 'Module 2: Containerisation & CI/CD Pipelines',
        topics: [
          'Packaging applications with Docker containers',
          'Automating build and deployment pipelines using Jenkins',
          'Environment configuration and release reliability',
        ],
      },
      {
        title: 'Module 3: Infrastructure as Code & Cloud Operations',
        topics: [
          'Provisioning cloud infrastructure with Terraform',
          'Monitoring, scaling, and securing AWS workloads',
          'Capstone cloud deployment project',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need prior cloud experience for Cloud and DevOps Engineering (AWS)?',
        answer:
          'This programme is geared toward learners comfortable with basic computer and IT concepts; we cover Linux, AWS services, Docker, Jenkins, and Terraform systematically over 12 weeks.',
      },
    ],
  },
  {
    id: 12,
    slug: 'visual-and-graphic-design-with-ai',
    title: 'Visual and Graphic Design with AI',
    image: '/assets/aistudio/second_one_13ff4e5b.webp',
    description:
      'Develop creative design skills and learn how to create professional visual content using modern graphic design software and AI-assisted creative tools.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦330,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Create visual designs.',
      'Develop brand identities.',
      'Design marketing materials.',
      'Create social media graphics.',
      'Work with typography and colour.',
      'Explore AI-assisted visual creation.',
    ],
    careerOpportunities: [
      'Graphic Designer.',
      'Visual Designer.',
      'Brand Designer.',
      'Social Media Designer.',
      'Creative Design Assistant.',
    ],
    suggestedTools: ['Adobe Photoshop', 'Illustrator', 'Canva', 'Figma', 'AI-assisted design tools'],
    targetAudience: [
      'Beginners passionate about visual creativity.',
      'Freelancers.',
      'Entrepreneurs creating brand assets.',
      'Social media managers and content creators.',
      'Career changers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Design Principles, Typography & Colour',
        topics: [
          'Visual hierarchy, grid alignment, and layout balance',
          'Typography pairing and colour theory for digital & print',
          'Rapid layout creation with Canva and Figma',
        ],
      },
      {
        title: 'Module 2: Brand Identity & Vector Illustration',
        topics: [
          'Logo design concepts and brand identity systems in Illustrator',
          'Photo editing, compositing, and retouching in Adobe Photoshop',
          'Designing social media and marketing collateral',
        ],
      },
      {
        title: 'Module 3: AI-Assisted Visual Creation & Portfolio',
        topics: [
          'Integrating AI-assisted creative tools responsibly into design workflows',
          'Preparing print-ready and web-ready deliverables',
          'Building a standout visual portfolio for clients and employers',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I start freelancing after Visual and Graphic Design with AI?',
        answer:
          'Yes. Alongside core design tools, our career support helps you build a strong portfolio and set up your Upwork and Fiverr profiles.',
      },
    ],
  },
  {
    id: 13,
    slug: 'product-management-with-ai',
    title: 'Product Management with AI',
    image: '/assets/aistudio/first_one_baee291a.webp',
    description:
      'Learn how to plan, manage and develop digital products while using artificial intelligence to support research, decision-making and product development.',
    duration: '8 Weeks',
    learningMode: 'Campus / Online',
    tuitionFee: '₦350,000',
    learningLevel: 'Beginner-Friendly',
    timetable: 'Weekdays and Saturdays · Campus & Live Online sessions available',
    locations: ['No. 39 Surulere, Lagos', 'No. 20A Ibeju Lekki, Lagos', 'Live Online'],
    whatYouWillBeAbleToDo: [
      'Understand product development.',
      'Conduct product research.',
      'Develop product roadmaps.',
      'Prioritise product features.',
      'Understand user needs.',
      'Work with cross-functional teams.',
    ],
    careerOpportunities: [
      'Associate Product Manager.',
      'Product Management Assistant.',
      'Product Operations Associate.',
      'Junior Product Analyst.',
      'Product Research Assistant.',
    ],
    suggestedTools: ['Jira', 'Trello', 'Notion', 'Figma', 'Miro', 'AI productivity tools'],
    targetAudience: [
      'Beginners seeking non-coding leadership roles in tech.',
      'Working professionals and project coordinators.',
      'Recent graduates.',
      'Entrepreneurs building digital products.',
      'Career changers.',
    ],
    syllabus: [
      {
        title: 'Module 1: Product Lifecycle & User Discovery',
        topics: [
          'Role of a Product Manager in modern technology teams',
          'Conducting market research, user interviews, and problem framing',
          'Mapping user flows and ideation boards in Miro and Figma',
        ],
      },
      {
        title: 'Module 2: Roadmaps, Prioritisation & Agile Delivery',
        topics: [
          'Writing Product Requirement Documents (PRDs) in Notion',
          'Feature prioritisation frameworks and product roadmaps',
          'Managing sprints and backlogs with Jira and Trello',
        ],
      },
      {
        title: 'Module 3: AI Productivity & Cross-Functional Collaboration',
        topics: [
          'Using AI productivity tools for research synthesis and product specs',
          'Working effectively with designers, engineers, and stakeholders',
          'Product case study capstone and interview preparation',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to know how to code for Product Management with AI?',
        answer:
          'No coding background is required. You will learn how to guide product discovery, write requirements, manage sprints in Jira and Trello, and collaborate effectively with technical teams.',
      },
    ],
  },
];

export const FEATURED_COURSE_SLUGS = [
  'ai-machine-learning',
  'data-analysis',
  'cybersecurity-and-ethical-hacking',
  'ai-powered-full-stack-development',
];

export const HOME_FAQS = [
  {
    question: '1. Do I need previous technology experience to enrol?',
    answer:
      'No. Our programmes include beginner-friendly courses designed to help individuals develop practical technology skills, even without previous professional experience.',
  },
  {
    question: '2. Where is MEZIRA TECH ACADEMY located?',
    answer:
      'We operate from No. 39 Surulere, Lagos, and No. 20A Ibeju Lekki, Lagos. We also provide online learning options.',
  },
  {
    question: '3. Can I learn online?',
    answer: 'Yes. Selected programmes are available through online learning arrangements.',
  },
  {
    question: '4. How do I choose the right course?',
    answer:
      'You can explore our available courses or contact our course advisor through WhatsApp for assistance.',
  },
  {
    question: '5. Do you provide internship opportunities?',
    answer: 'Yes. Our academy provides internship placement support for graduates.',
  },
  {
    question: '6. Will I receive a certificate?',
    answer: 'Yes. Students receive a certificate upon successful completion of their programme.',
  },
  {
    question: '7. How do I apply?',
    answer: 'Select your preferred course, click the Apply button and complete the application form.',
  },
  {
    question: '8. Can I speak with someone before registering?',
    answer: 'Yes. You can contact our course advisor through WhatsApp.',
  },
];

export const SERVICE_FAQS = [
  {
    question: '1. Are the courses suitable for beginners?',
    answer:
      'Yes. Several of our programmes are designed to accommodate individuals who are new to technology.',
  },
  {
    question: '2. Do you offer campus and online training?',
    answer: 'Yes. Our courses offer campus and online learning options.',
  },
  {
    question: '3. Will I work on practical projects?',
    answer: 'Our training approach includes practical learning and project development.',
  },
  {
    question: '4. Do you provide career support after training?',
    answer:
      'Yes. We provide career guidance, CV and LinkedIn optimisation, interview training and internship placement support.',
  },
  {
    question: '5. Do students receive certificates?',
    answer: 'Yes. Students receive certificates upon successful completion of their programmes.',
  },
  {
    question: '6. How can I apply?',
    answer:
      'Visit the course you are interested in, select Apply for This Course and complete the application form.',
  },
  {
    question: '7. How can I find out about upcoming cohorts?',
    answer:
      'Contact our course advisor through WhatsApp for information about upcoming cohorts.',
  },
];

export const STUDENT_SERVICES: StudentServiceItem[] = [
  {
    id: 'portfolio-cv-linkedin',
    category: 'WE ALSO PROVIDE YOU WITH',
    title: 'Portfolio, CV and LinkedIn Optimisation',
    description:
      'We help you present your skills and experience professionally through portfolio development, CV and LinkedIn makeover, professional headshot support, and Upwork and Fiverr profile setup.',
    iconKey: 'portfolio',
  },
  {
    id: 'aptitude-interview',
    category: 'WE ALSO PROVIDE YOU WITH',
    title: 'Aptitude Test and Interview Training',
    description:
      'Prepare for professional assessments and recruitment processes through aptitude test practice, interview preparation and guidance on presenting your abilities confidently.',
    iconKey: 'aptitude',
  },
  {
    id: 'internship-placement',
    category: 'WE ALSO PROVIDE YOU WITH',
    title: 'Internship Placement',
    description:
      'Gain valuable workplace exposure through internship placement opportunities designed to help you develop practical experience and understand professional working environments.',
    iconKey: 'internship',
  },
  {
    id: 'partner-jobs',
    category: 'WE ALSO PROVIDE YOU WITH',
    title: 'Help Secure a Job Through Our Partner Companies',
    description:
      'We provide career guidance and introduce qualified graduates to employment opportunities through our partner companies.',
    iconKey: 'partner-jobs',
  },
  {
    id: 'guaranteed-2-month-internship',
    category: 'CAREER SUPPORT',
    title: 'Guaranteed 2-Month Internship',
    description:
      'Gain practical workplace exposure through a two-month internship programme designed to help you apply your technical knowledge, develop professional confidence and gain relevant experience.',
    iconKey: 'guaranteed-internship',
  },
  {
    id: 'executive-mentorship',
    category: 'CAREER SUPPORT',
    title: 'Executive Mentorship',
    description:
      'Receive guidance and professional insights from experienced mentors who can help you understand industry expectations, improve your professional development and navigate your career journey.',
    iconKey: 'mentorship',
  },
  {
    id: 'interview-training',
    category: 'CAREER SUPPORT',
    title: 'Interview Training',
    description:
      'Develop the confidence to participate in recruitment processes through practical interview preparation, mock interviews and professional communication guidance.',
    iconKey: 'interview',
  },
  {
    id: 'guaranteed-job-6-months',
    category: 'CAREER SUPPORT',
    title: 'Guaranteed Job in 6months',
    description:
      'Our training program pathway includes structured career preparation and a six-month job guarantee arrangement, subject to the academy’s official eligibility requirements and programme terms.',
    iconKey: 'job-guarantee',
  },
];

export const EVERYONE_BENEFITS = [
  {
    title: 'CERTIFICATE',
    description: 'Receive a certificate upon successful completion of your training programme.',
    icon: 'award',
  },
  {
    title: 'PORTFOLIO OF REAL PROJECTS',
    description:
      'Build a professional portfolio showcasing practical projects that demonstrate your knowledge and abilities.',
    icon: 'folder',
  },
  {
    title: 'CAREER GUIDANCE AND JOB ALERTS',
    description:
      'Access career guidance and information about relevant employment opportunities to support your professional development.',
    icon: 'compass',
  },
  {
    title: 'CV AND LINKEDIN OPTIMISATION + HEADSHOT',
    description:
      'Get assistance with presenting your professional identity through an improved CV, optimised LinkedIn profile and headshot support.',
    icon: 'userCheck',
  },
  {
    title: 'INTERVIEW TRAINING',
    description:
      'Prepare for employment opportunities through interview coaching, mock interviews and practical guidance.',
    icon: 'mic',
  },
  {
    title: 'EXECUTIVE MENTORSHIP',
    description:
      'Receive professional guidance and mentorship to support your career growth and development.',
    icon: 'users',
  },
  {
    title: 'TWO-MONTHS INTERNSHIP',
    description:
      "Gain practical workplace experience through the academy's two-month internship programme.",
    icon: 'briefcase',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 'STEP 1',
    title: 'LEARN',
    description:
      'Develop your technical knowledge through structured lessons, practical exercises and instructor guidance.',
  },
  {
    step: 'STEP 2',
    title: 'PRACTICE',
    description:
      'Build your confidence through hands-on projects, practical exercises, real-world challenges, and guided learning.',
  },
  {
    step: 'STEP 3',
    title: 'GET READY',
    description:
      'Gain real-world experience through practical projects, workplace exposure, and internship opportunities.',
  },
  {
    step: 'STEP 4',
    title: 'GET EXPERIENCE',
    description:
      'Turn your skills into real-world experience through industry projects, hands-on assignments, and valuable internship opportunities.',
  },
  {
    step: 'STEP 5',
    title: 'GET HIRED',
    description:
      'Present your skills through a strong portfolio, professional guidance and connections to opportunities through our partner network.',
  },
];
