export const ENROLLMENT_FEE_INR = 499;

export const SPIRITUAL_CONSULTATION = {
    consultant: 'Master Avinash',
    regularFeeInr: 500,
    feeInr: 499,
    duration: '1:1 Session (45–60 Mins)',
    services: [
        '1:1 Yoga, Meditation, Healing & Spirit-Guide Sessions',
        'Client Visits at the Office or Home',
        'Special-Occasion Pooja',
        'Vastu Correction for Homes',
        'Switch Words and Mantras',
        'Online Pooja and Havan',
        'Pooja Items for Import and Export',
        'Online Sessions via WhatsApp, Zoom or Google Meet',
        'General Spiritual & Vastu Consultation',
    ],
};

export const COURSE_CATEGORIES = [
    'All',
    'Foundations & Healthcare',
    'Data Engineering',
    'BI & AI',
    'Cloud & Security',
    'Dev & Design',
];

const rawCourseList = [
    {
        id: 1,
        title: "Full Stack Development",
        subtitle: "End-to-End MERN Stack & Production Deployment",
        category: "Dev & Design",
        tech: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "AWS"],
        duration: "3.5 Months",
        level: "Beginner to Advanced",
        priceInr: 19999,
        rating: 4.9,
        reviews: 186,
        targetRole: "Full Stack Engineer",
        salaryRange: "8 - 16 LPA",
        projectsCount: "6+ Live Projects",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Mentor-Led + Hybrid Labs",
        prerequisites: "No prior coding required; starts from JavaScript & web foundations.",
        certification: "Kanishka Sri Certified Full Stack Architect",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
        overview: "Master modern full stack engineering from responsive React interfaces to scalable REST APIs, database modeling, authentication, and production CI/CD deployments.",
        highlights: [
            "Build 6 production-grade full stack web applications",
            "JWT authentication, role-based access & payment gateway integration",
            "System design basics, REST architecture & Git team workflows",
            "1:1 code reviews, resume building & MNC mock interviews"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Web Foundations & Modern JavaScript",
                duration: "Weeks 1–3",
                goal: "Build responsive, accessible UIs and master asynchronous JavaScript internals.",
                tools: ["HTML5", "CSS3", "Tailwind CSS", "ES6+ JS", "Git"],
                handsOn: "Mini-Project: Interactive SaaS Landing Page & Expense Tracker App",
                topics: [
                    "Semantic HTML5, Flexbox, CSS Grid & Tailwind utility architecture",
                    "JavaScript execution context, closures, prototypes & array methods",
                    "DOM manipulation, event delegation & browser storage APIs",
                    "Promises, async/await, Fetch API & error-handling patterns",
                    "Git branching, pull requests & collaborative GitHub workflows"
                ]
            },
            {
                phase: "Phase 02",
                title: "React Architecture & State Management",
                duration: "Weeks 4–6",
                goal: "Architect scalable single-page applications with clean component patterns.",
                tools: ["React 19", "React Router", "Context API", "Axios"],
                handsOn: "Project: Multi-Role E-Commerce Storefront with Cart & Filters",
                topics: [
                    "JSX, component composition, props & controlled forms",
                    "Hooks deep-dive: useState, useEffect, useMemo, useCallback & custom hooks",
                    "Client-side routing, protected routes & lazy code splitting",
                    "Global state management with Context API & API client interceptors",
                    "Performance profiling, optimistic UI updates & error boundaries"
                ]
            },
            {
                phase: "Phase 03",
                title: "Backend Engineering with Node.js & Express",
                duration: "Weeks 7–9",
                goal: "Design secure, production-ready REST APIs with authentication and webhooks.",
                tools: ["Node.js", "Express", "JWT", "Bcrypt", "Razorpay"],
                handsOn: "Project: Secure Booking & Payment Backend Service",
                topics: [
                    "Node.js event loop, streams, modules & Express middleware pipeline",
                    "RESTful API design, pagination, filtering & request validation",
                    "JWT access/refresh tokens, password hashing & role-based access control",
                    "File uploads, multipart form handling & server-side email/webhook flows",
                    "Rate limiting, CORS hardening & structured error logging"
                ]
            },
            {
                phase: "Phase 04",
                title: "Databases: MongoDB & PostgreSQL",
                duration: "Weeks 10–11",
                goal: "Model relational and document schemas and optimize real-world queries.",
                tools: ["MongoDB", "Mongoose", "PostgreSQL", "SQL"],
                handsOn: "Lab: Multi-Tenant Order & Analytics Database Schema",
                topics: [
                    "MongoDB document design, Mongoose schemas & aggregation pipelines",
                    "PostgreSQL tables, foreign keys, joins & ACID transactions",
                    "Indexing strategies, query execution plans & N+1 prevention",
                    "Schema migrations, seeding & connection pooling"
                ]
            },
            {
                phase: "Phase 05",
                title: "Cloud Deployment, System Design & Placement Prep",
                duration: "Weeks 12–14",
                goal: "Ship your capstone to the cloud and prepare for technical interviews.",
                tools: ["Docker", "AWS EC2/S3", "Vercel", "Render"],
                handsOn: "Capstone: Full-Stack Production Platform + Live Demo Defense",
                topics: [
                    "Environment configuration, Docker containerization & reverse proxies",
                    "Deploying frontend on Vercel and APIs + DBs on cloud infrastructure",
                    "Core DSA problem solving (Arrays, HashMaps, Trees, Recursion)",
                    "System design fundamentals: caching, queues & horizontal scaling",
                    "Resume optimization, GitHub portfolio polish & 1:1 mock interviews"
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Cloud Computing & DevOps",
        subtitle: "AWS Infrastructure, Containers & CI/CD Automation",
        category: "Cloud & Security",
        tech: ["AWS", "Linux", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
        duration: "2.5 Months",
        level: "Intermediate",
        priceInr: 16999,
        rating: 4.9,
        reviews: 142,
        targetRole: "Cloud & DevOps Engineer",
        salaryRange: "10 - 22 LPA",
        projectsCount: "5 Infra Pipelines",
        schedule: "Mon–Fri & Weekend Tracks • 2 Hrs/Day",
        mode: "Live Cloud Sandbox Labs",
        prerequisites: "Basic IT or Linux familiarity is helpful; Linux fundamentals covered in Week 1.",
        certification: "Kanishka Sri Certified DevOps Practitioner (AWS Solutions Aligned)",
        image: "/images/it/cloud-devops.png",
        overview: "Automate cloud infrastructure, container orchestration, and zero-downtime delivery pipelines using Docker, Kubernetes, Terraform, and AWS core services.",
        highlights: [
            "Real AWS VPC, EC2, IAM, S3, RDS & Load Balancer provisioning labs",
            "Automated CI/CD pipelines using GitHub Actions & Jenkins",
            "Kubernetes microservices scaling, Helm & observability",
            "Infrastructure as Code (IaC) templates ready for production portfolios"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Linux Administration & Networking Essentials",
                duration: "Weeks 1–2",
                goal: "Navigate production Linux servers, shell scripting, and network routing confidently.",
                tools: ["Ubuntu/Linux", "Bash", "SSH", "Git"],
                handsOn: "Lab: Automated Log-Rotation & Server Health Bash Script",
                topics: [
                    "Linux filesystem, permissions, systemd services & process management",
                    "Shell scripting, cron automation, grep/awk/sed & log troubleshooting",
                    "TCP/IP, CIDR subnetting, DNS records, HTTP/TLS & firewall rules",
                    "Git workflows, SSH key management & artifact versioning"
                ]
            },
            {
                phase: "Phase 02",
                title: "AWS Core Cloud Architecture",
                duration: "Weeks 3–4",
                goal: "Design fault-tolerant, least-privilege AWS cloud environments.",
                tools: ["AWS IAM", "VPC", "EC2", "S3", "RDS"],
                handsOn: "Project: Highly Available 3-Tier Web Architecture on AWS VPC",
                topics: [
                    "IAM users, roles, policies & AWS Organizations security best practices",
                    "Custom VPCs, public/private subnets, NAT gateways & security groups",
                    "EC2 Auto Scaling Groups, Application Load Balancers & Route 53",
                    "S3 lifecycle policies, CloudFront CDN & managed RDS PostgreSQL/MySQL"
                ]
            },
            {
                phase: "Phase 03",
                title: "Docker Containers & Microservices Packaging",
                duration: "Weeks 5–6",
                goal: "Containerize polyglot apps with minimal, secure production images.",
                tools: ["Docker", "Docker Compose", "AWS ECR"],
                handsOn: "Lab: Multi-Container React + Node + Redis Stack via Compose",
                topics: [
                    "Container internals, namespaces, cgroups & image layers",
                    "Writing optimized multi-stage Dockerfiles & non-root containers",
                    "Docker networking, persistent volumes & Compose orchestration",
                    "Image vulnerability scanning & pushing to Docker Hub / AWS ECR"
                ]
            },
            {
                phase: "Phase 04",
                title: "Kubernetes Orchestration & Helm",
                duration: "Weeks 7–8",
                goal: "Deploy, scale, and manage production microservices on Kubernetes.",
                tools: ["Kubernetes", "AWS EKS", "Helm", "Prometheus"],
                handsOn: "Project: Zero-Downtime Rolling Deployment on Kubernetes Cluster",
                topics: [
                    "Control plane vs worker nodes, Pods, ReplicaSets & Deployments",
                    "Services, Ingress controllers, ConfigMaps & Secrets",
                    "Horizontal Pod Autoscaler (HPA), liveness/readiness probes & RBAC",
                    "Packaging apps with Helm charts & Prometheus/Grafana monitoring"
                ]
            },
            {
                phase: "Phase 05",
                title: "Terraform IaC & CI/CD Automation",
                duration: "Weeks 9–10",
                goal: "Deliver reproducible infrastructure and automated build-test-deploy pipelines.",
                tools: ["Terraform", "GitHub Actions", "Jenkins", "CloudWatch"],
                handsOn: "Capstone: End-to-End Terraform + GitHub Actions AWS Deployment",
                topics: [
                    "Terraform providers, remote S3 state locking, variables & reusable modules",
                    "GitHub Actions & Jenkins declarative pipelines for build/test/push",
                    "Blue/green & canary release strategies with rollback automation",
                    "DevOps scenario troubleshooting & interview prep"
                ]
            }
        ]
    },
    {
        id: 3,
        title: "GenAI & Agentic AI (Data Science & AI)",
        subtitle: "Generative AI, Agentic Workflows, Applied ML & Deep Learning",
        category: "BI & AI",
        tech: ["Python", "LLMs", "Agentic AI", "RAG", "Scikit-learn", "TensorFlow"],
        duration: "3.5 Months",
        level: "Beginner to Advanced",
        priceInr: 24999,
        rating: 4.9,
        reviews: 214,
        targetRole: "GenAI & Agentic AI Engineer",
        salaryRange: "12 - 28 LPA",
        projectsCount: "6+ GenAI & ML Capstones",
        schedule: "Weekday & Weekend Batches • Separate Non-IT Batch",
        mode: "Live Interactive Coding Labs",
        prerequisites: "Analytical mindset; Python & statistics foundations taught from scratch.",
        certification: "Kanishka Sri Certified GenAI & Agentic AI Specialist",
        image: "/images/it/ai-data.png",
        overview: "Master Python analytics, supervised/unsupervised ML, neural networks, Generative AI, RAG pipelines, and autonomous Agentic AI systems built on real industry datasets.",
        highlights: [
            "Hands-on Python, NumPy, Pandas, SQL & exploratory analytics",
            "End-to-end regression, classification, forecasting & clustering models",
            "Deep Learning, NLP & Retrieval-Augmented Generation (RAG) workflows",
            "Model deployment with FastAPI & Streamlit for portfolio demos"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Python Programming & SQL for Data",
                duration: "Weeks 1–3",
                goal: "Write clean analytical Python and extract complex datasets via SQL.",
                tools: ["Python", "NumPy", "Pandas", "SQL"],
                handsOn: "Lab: Automated E-Commerce Revenue & Cohort Retention Notebook",
                topics: [
                    "Python control flow, functions, comprehensions, OOP & virtual environments",
                    "NumPy vectorized operations & Pandas joins, groupby, pivot & cleaning",
                    "SQL joins, CTEs, window functions & analytical aggregations",
                    "Exploratory Data Analysis (EDA) with Matplotlib & Seaborn"
                ]
            },
            {
                phase: "Phase 02",
                title: "Applied Statistics & Feature Engineering",
                duration: "Weeks 4–5",
                goal: "Validate data hypotheses rigorously and craft predictive features.",
                tools: ["SciPy", "Statsmodels", "Scikit-learn"],
                handsOn: "Mini-Project: Product Experimentation & A/B Test Analyzer",
                topics: [
                    "Descriptive stats, probability distributions & Central Limit Theorem",
                    "Hypothesis testing: t-tests, chi-square, ANOVA & p-value interpretation",
                    "Missing value imputation, outlier handling, encoding & scaling",
                    "Class imbalance (SMOTE), multicollinearity & feature selection"
                ]
            },
            {
                phase: "Phase 03",
                title: "Supervised & Unsupervised Machine Learning",
                duration: "Weeks 6–8",
                goal: "Train, tune, and benchmark production classical ML models.",
                tools: ["Scikit-learn", "XGBoost", "LightGBM"],
                handsOn: "Project: Customer Churn & Credit Risk Prediction Engine",
                topics: [
                    "Linear & Logistic Regression with regularization (Ridge, Lasso)",
                    "Decision Trees, Random Forests, Gradient Boosting & XGBoost",
                    "Clustering (K-Means, DBSCAN), PCA dimensionality reduction",
                    "Cross-validation, ROC-AUC, precision-recall & Optuna tuning"
                ]
            },
            {
                phase: "Phase 04",
                title: "Deep Learning, NLP & Generative AI (RAG)",
                duration: "Weeks 9–11",
                goal: "Build neural models and practical LLM Retrieval-Augmented apps.",
                tools: ["TensorFlow", "PyTorch", "Transformers", "LangChain"],
                handsOn: "Project: Custom Document Q&A Assistant using Vector Search & RAG",
                topics: [
                    "Neural network foundations, backpropagation, optimizers & regularization",
                    "CNNs for vision & transfer learning fundamentals",
                    "Text preprocessing, word embeddings & Transformer attention",
                    "LLM APIs, prompt engineering, chunking, vector DBs & RAG pipelines"
                ]
            },
            {
                phase: "Phase 05",
                title: "Model Serving, MLOps & Interview Prep",
                duration: "Weeks 12–14",
                goal: "Deploy ML services behind APIs and crack DS/ML case studies.",
                tools: ["FastAPI", "Streamlit", "MLflow", "Docker"],
                handsOn: "Capstone: Deployed End-to-End ML + GenAI Web Application",
                topics: [
                    "Experiment tracking with MLflow & model versioning",
                    "Serving predictions via FastAPI & interactive Streamlit dashboards",
                    "Monitoring data drift & latency in production",
                    "ML system design, SQL coding rounds & case study mock interviews"
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Cybersecurity",
        subtitle: "Ethical Hacking, Network Defense & SOC Operations",
        category: "Cloud & Security",
        tech: ["Kali Linux", "Burp Suite", "Wireshark", "OWASP Top 10", "SIEM", "Python"],
        duration: "2.5 Months",
        level: "Intermediate to Advanced",
        priceInr: 19999,
        rating: 4.8,
        reviews: 128,
        targetRole: "Security Analyst / Pentester",
        salaryRange: "9 - 18 LPA",
        projectsCount: "5 Security Audit Labs",
        schedule: "Mon–Fri Live Labs • 2 Hrs/Day",
        mode: "Guided Virtual Lab Environment",
        prerequisites: "Basic computer networking concepts; OS & networking refresher included.",
        certification: "Kanishka Sri Security Operations & VAPT Certificate",
        image: "/images/it/cyber-security.png",
        overview: "Train in offensive and defensive cybersecurity techniques including vulnerability assessment, web penetration testing, packet analysis, SIEM monitoring, and incident triage.",
        highlights: [
            "Controlled penetration testing & vulnerability scanning workshops",
            "OWASP Top 10 web exploit remediation using Burp Suite",
            "SIEM log correlation, threat hunting & SOC incident playbooks",
            "Exam-aligned prep for CEH / CompTIA Security+ concepts"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Networking, OS Internals & Security Foundations",
                duration: "Weeks 1–2",
                goal: "Understand how packets, OS permissions, and encryption operate under the hood.",
                tools: ["Kali Linux", "Wireshark", "TCP/IP"],
                handsOn: "Lab: Packet Capture Forensics & Suspicious Traffic Detection",
                topics: [
                    "OSI/TCP-IP stack, ports, protocols, DNS, ARP & TLS handshakes",
                    "Wireshark packet filtering & protocol anomaly inspection",
                    "Linux privilege model, Windows Active Directory & Kerberos basics",
                    "Symmetric/asymmetric cryptography, hashing & PKI"
                ]
            },
            {
                phase: "Phase 02",
                title: "Reconnaissance, Scanning & Network VAPT",
                duration: "Weeks 3–4",
                goal: "Discover attack surfaces and validate vulnerabilities safely in lab networks.",
                tools: ["Nmap", "Nessus/OpenVAS", "Metasploit"],
                handsOn: "Lab: Full Network Enumeration & Vulnerability Audit Report",
                topics: [
                    "Passive OSINT footprinting & DNS/subdomain discovery",
                    "Nmap host discovery, service/OS fingerprinting & NSE scripts",
                    "Automated vulnerability scanning & false-positive triage",
                    "Controlled exploitation & privilege escalation concepts"
                ]
            },
            {
                phase: "Phase 03",
                title: "Web & API Penetration Testing (OWASP Top 10)",
                duration: "Weeks 5–6",
                goal: "Identify and remediate critical web and REST API security flaws.",
                tools: ["Burp Suite", "OWASP ZAP", "Postman"],
                handsOn: "Project: End-to-End Web App Pentest & Remediation Report",
                topics: [
                    "Burp Suite proxy, Repeater, Intruder & session analysis",
                    "SQL Injection, Cross-Site Scripting (XSS) & CSRF attacks",
                    "Broken Access Control (IDOR), SSRF & JWT authentication flaws",
                    "Secure coding fixes & executive VAPT report writing"
                ]
            },
            {
                phase: "Phase 04",
                title: "SOC Operations, SIEM & Threat Hunting",
                duration: "Weeks 7–8",
                goal: "Detect, investigate, and escalate security alerts in a SOC environment.",
                tools: ["Splunk / Wazuh", "MITRE ATT&CK", "Sysmon"],
                handsOn: "Lab: Phishing & Brute-Force Attack Investigation in SIEM",
                topics: [
                    "SIEM log ingestion, correlation rules & alert triage workflows",
                    "Windows Event Logs, Sysmon & Linux auth log analysis",
                    "Mapping attacker TTPs to MITRE ATT&CK framework",
                    "Phishing header forensics & endpoint telemetry analysis"
                ]
            },
            {
                phase: "Phase 05",
                title: "Incident Response, Cloud Security & Career Prep",
                duration: "Weeks 9–10",
                goal: "Execute incident playbooks and prepare for SOC / VAPT interviews.",
                tools: ["Python", "AWS IAM", "Playbooks"],
                handsOn: "Capstone: Simulated Breach Triage & Hardening Defense",
                topics: [
                    "NIST incident response lifecycle: containment, eradication, recovery",
                    "Cloud security misconfigurations (IAM, S3 buckets, security groups)",
                    "Python scripting for log parsing & security automation",
                    "CEH / Security+ concept drills & technical mock interviews"
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Mobile App Development",
        subtitle: "Cross-Platform iOS & Android Apps with Flutter & Firebase",
        category: "Dev & Design",
        tech: ["Flutter", "Dart", "Firebase", "REST APIs", "Riverpod", "Play Store"],
        duration: "2.5 Months",
        level: "Beginner to Intermediate",
        priceInr: 16999,
        rating: 4.7,
        reviews: 194,
        targetRole: "Flutter Mobile Developer",
        salaryRange: "7 - 14 LPA",
        projectsCount: "4 Complete Mobile Apps",
        schedule: "Weekday & Weekend Cohorts • 2 Hrs/Day",
        mode: "Live Device & Emulator Labs",
        prerequisites: "Basic programming logic helpful; Dart fundamentals taught from Week 1.",
        certification: "Kanishka Sri Certified Flutter App Developer",
        image: "/images/it/mobile-dev.png",
        overview: "Design, build, and publish responsive Android and iOS mobile apps from a single Dart/Flutter codebase with clean architecture, offline storage, and Firebase backends.",
        highlights: [
            "Single codebase cross-platform Android & iOS engineering",
            "Real-time chat, push notifications, maps & Razorpay integration",
            "Riverpod / Bloc clean state management & API integration",
            "Play Store & App Store build, signing & release workflow"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Dart Language & OOP Foundations",
                duration: "Weeks 1–2",
                goal: "Master Dart syntax, null safety, and asynchronous streams.",
                tools: ["Dart", "VS Code", "Git"],
                handsOn: "Lab: CLI Task & Expense Engine in Null-Safe Dart",
                topics: [
                    "Variables, collections, functions & sound null safety",
                    "Classes, mixins, abstract interfaces & generics",
                    "Futures, async/await, Streams & isolate concurrency"
                ]
            },
            {
                phase: "Phase 02",
                title: "Flutter UI, Responsive Layouts & Animations",
                duration: "Weeks 3–4",
                goal: "Craft pixel-perfect Material 3 & Cupertino mobile interfaces.",
                tools: ["Flutter", "Material 3", "GoRouter"],
                handsOn: "Mini-Project: Multi-Screen Travel & Booking UI App",
                topics: [
                    "Stateless vs Stateful widgets, widget lifecycle & BuildContext",
                    "Responsive layouts, slivers, custom themes & dark mode",
                    "Hero transitions, implicit/explicit animations & custom painters",
                    "Declarative navigation & deep linking with GoRouter"
                ]
            },
            {
                phase: "Phase 03",
                title: "State Management & Local Persistence",
                duration: "Weeks 5–6",
                goal: "Structure clean, maintainable app state and offline caching.",
                tools: ["Riverpod", "Hive / SQLite", "SharedPreferences"],
                handsOn: "Project: Offline-First Habit & Notes Tracker App",
                topics: [
                    "Feature-first clean folder architecture",
                    "Riverpod providers, AsyncNotifier & dependency injection",
                    "Local persistence with SQLite / Hive & offline sync patterns"
                ]
            },
            {
                phase: "Phase 04",
                title: "REST APIs, Firebase & Device Features",
                duration: "Weeks 7–8",
                goal: "Connect live backends, real-time databases, notifications, and payments.",
                tools: ["Dio", "Firebase Auth", "Firestore", "FCM"],
                handsOn: "Project: Real-Time Chat & Services App with Push Alerts",
                topics: [
                    "HTTP networking with Dio, interceptors & JSON serialization",
                    "Firebase Authentication, Cloud Firestore & Storage uploads",
                    "Push notifications (FCM), camera/gallery & Razorpay Flutter SDK"
                ]
            },
            {
                phase: "Phase 05",
                title: "Testing, Performance & App Store Publishing",
                duration: "Weeks 9–10",
                goal: "Profile frames, write widget tests, and ship signed store releases.",
                tools: ["Flutter DevTools", "Play Console", "Codemagic"],
                handsOn: "Capstone: Full-Featured Production App + Release Bundle",
                topics: [
                    "Widget testing, integration testing & DevTools jank profiling",
                    "Android keystore signing, AAB builds & iOS provisioning",
                    "Store listing compliance, crashlytics & mobile interviews"
                ]
            }
        ]
    },
    {
        id: 6,
        title: "UI/UX Design Masterclass",
        subtitle: "Product Design, Wireframing, Figma Design Systems & Prototypes",
        category: "Dev & Design",
        tech: ["Figma", "Design Systems", "Wireframing", "Prototyping", "UX Research", "Usability Testing"],
        duration: "1.75 Months (~7 Weeks)",
        level: "Beginner Friendly",
        priceInr: 13999,
        rating: 4.9,
        reviews: 276,
        targetRole: "Product / UI/UX Designer",
        salaryRange: "6 - 14 LPA",
        projectsCount: "3 Portfolio Case Studies",
        schedule: "5 Days/Week Studio Critiques • 2 Hrs/Day",
        mode: "Live Design Studio & Portfolio Reviews",
        prerequisites: "Open to beginners, freshers, and developers; zero prior design experience needed.",
        certification: "Kanishka Sri Certified Product UI/UX Designer",
        image: "/images/it/ui-ux.png",
        overview: "Learn user research, information architecture, component-driven Figma design systems, interactive prototyping, and real developer handoff to ship modern web & mobile products.",
        highlights: [
            "Master Figma Auto-Layout, Variables, Tokens & Design Systems",
            "Conduct user interviews, journey maps & usability testing",
            "Build 3 Behance/Dribbble-ready UX case studies from scratch",
            "Portfolio defense & design whiteboard interview preparation"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Design Thinking & User Research",
                duration: "Weeks 1–2",
                goal: "Uncover real user pain points and structure intuitive product flows.",
                tools: ["FigJam", "Miro", "Notion"],
                handsOn: "Deliverable: User Persona, Empathy Map & Journey Flow",
                topics: [
                    "UX process, problem framing & competitive benchmarking",
                    "User interviews, surveys & affinity clustering",
                    "Information architecture, sitemaps & task-flow diagrams"
                ]
            },
            {
                phase: "Phase 02",
                title: "Wireframing & Visual UI Craft",
                duration: "Weeks 3–4",
                goal: "Translate wireframes into crisp, accessible, high-contrast interfaces.",
                tools: ["Figma", "WCAG", "Grid Systems"],
                handsOn: "Mini-Project: Mobile Fintech App Low-to-High Fidelity Screens",
                topics: [
                    "Low-fidelity sketching & rapid wireframe iteration",
                    "8pt spacing grids, typographic hierarchy & color psychology",
                    "Accessibility standards (WCAG AA contrast) & UX micro-copy"
                ]
            },
            {
                phase: "Phase 03",
                title: "Figma Design Systems & Variables",
                duration: "Week 5",
                goal: "Architect reusable multi-brand component libraries and tokens.",
                tools: ["Figma Variables", "Auto Layout", "Tokens"],
                handsOn: "Deliverable: Reusable SaaS Component Library & Token Set",
                topics: [
                    "Nested Auto-Layout, constraints & responsive breakpoints",
                    "Component properties, variants & interactive states",
                    "Color/spacing Variables & light/dark theme tokens"
                ]
            },
            {
                phase: "Phase 04",
                title: "Interactive Prototyping & Usability Testing",
                duration: "Week 6",
                goal: "Validate clickable prototypes with real users before engineering.",
                tools: ["Figma Prototype", "Maze", "Dev Mode"],
                handsOn: "Lab: Moderated Usability Test & Iteration Report",
                topics: [
                    "Smart Animate micro-interactions, overlays & conditional flows",
                    "Running usability tests & synthesizing friction points",
                    "Developer handoff specs, redlines & asset export via Dev Mode"
                ]
            },
            {
                phase: "Phase 05",
                title: "Portfolio Case Studies & Design Interviews",
                duration: "Week 7",
                goal: "Package 3 compelling case studies ready for hiring managers.",
                tools: ["Behance", "Dribbble", "Notion Portfolio"],
                handsOn: "Capstone: 3 Complete UX Case Studies + Live Critique",
                topics: [
                    "Storytelling structure: Problem -> Research -> Iterations -> Impact",
                    "Designing responsive SaaS dashboard + mobile case studies",
                    "Whiteboard app critique & product design interview mocks"
                ]
            }
        ]
    },
    {
        id: 7,
        title: "MSBI",
        subtitle: "Microsoft Business Intelligence (SQL, SSIS, SSRS & SSAS)",
        category: "Data Engineering",
        tech: ["SQL Server", "T-SQL", "SSIS", "SSRS", "SSAS", "Data Warehousing"],
        duration: "1.75 Months (~7 Weeks)",
        level: "Intermediate",
        priceInr: 13999,
        rating: 4.8,
        reviews: 152,
        targetRole: "MSBI / SQL BI Developer",
        salaryRange: "7 - 15 LPA",
        projectsCount: "4 Enterprise ETL & BI Projects",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live SQL Server Lab Sessions",
        prerequisites: "Basic computer skills; T-SQL foundations covered right in Module 1.",
        certification: "Kanishka Sri Certified MSBI Specialist",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        overview: "Build enterprise data warehouses, high-volume ETL pipelines, OLAP cubes, and pixel-perfect executive paginated reports using the complete Microsoft BI stack.",
        highlights: [
            "Advanced T-SQL stored procedures, CTEs & performance tuning",
            "SSIS incremental ETL packages, SCD Type-1/2 & error auditing",
            "SSAS multidimensional & tabular semantic modeling with MDX/DAX",
            "SSRS parameterized, drill-down & scheduled enterprise reporting"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "SQL Server & Advanced T-SQL",
                duration: "Weeks 1–2",
                goal: "Write high-performance T-SQL queries, procedures, and warehouse schemas.",
                tools: ["SQL Server", "SSMS", "T-SQL"],
                handsOn: "Lab: Banking Transactions T-SQL Stored Procedure Suite",
                topics: [
                    "DDL/DML, constraints, joins, subqueries & CTEs",
                    "Window functions (ROW_NUMBER, RANK, LAG/LEAD)",
                    "Stored procedures, UDFs, triggers & transaction error handling",
                    "Clustered vs non-clustered indexes & execution plan tuning"
                ]
            },
            {
                phase: "Phase 02",
                title: "Data Warehousing & Dimensional Modeling",
                duration: "Week 3",
                goal: "Design OLAP star & snowflake schemas for analytical workloads.",
                tools: ["Star Schema", "Kimball", "SCD"],
                handsOn: "Deliverable: Enterprise Retail Fact & Dimension Warehouse Model",
                topics: [
                    "OLTP vs OLAP, staging layers & Kimball dimensional modeling",
                    "Fact granularity, conformed dimensions & surrogate keys",
                    "Slowly Changing Dimensions (SCD Type 1, Type 2 & Type 3)"
                ]
            },
            {
                phase: "Phase 03",
                title: "SSIS Enterprise ETL Engineering",
                duration: "Weeks 4–5",
                goal: "Build fault-tolerant, incremental ETL pipelines across heterogeneous sources.",
                tools: ["SSIS", "Visual Studio", "SQL Agent"],
                handsOn: "Project: Automated Multi-Source CSV/DB Incremental Warehouse Load",
                topics: [
                    "Control Flow containers, Foreach loops & Precedence Constraints",
                    "Data Flow transformations: Lookup, Merge Join, Derived Column, Conditional Split",
                    "Incremental loads with CDC/watermarks, checkpoints & audit logging",
                    "SSISDB catalog deployment, environments & SQL Server Agent jobs"
                ]
            },
            {
                phase: "Phase 04",
                title: "SSAS Cubes & Tabular Semantic Models",
                duration: "Week 6",
                goal: "Accelerate analytical slicing with enterprise semantic models.",
                tools: ["SSAS", "MDX", "DAX"],
                handsOn: "Lab: Sales & Inventory Tabular Semantic Model with KPIs",
                topics: [
                    "Multidimensional Cubes vs Tabular In-Memory Models",
                    "Attribute hierarchies, calculated members, partitions & aggregations",
                    "Essential MDX & DAX expressions + role-based security"
                ]
            },
            {
                phase: "Phase 05",
                title: "SSRS Paginated Reporting & Capstone",
                duration: "Week 7",
                goal: "Deliver scheduled enterprise reports and ace MSBI interviews.",
                tools: ["SSRS", "Report Server"],
                handsOn: "Capstone: Full End-to-End T-SQL + SSIS + SSAS + SSRS Solution",
                topics: [
                    "Tablix, Matrix, sub-reports, drill-down & cascading parameters",
                    "Report Server deployment, caching, snapshots & email subscriptions",
                    "MSBI real-time scenario questions & interview preparation"
                ]
            }
        ]
    },
    {
        id: 8,
        title: "Power BI",
        subtitle: "Interactive Business Dashboards, Power Query & DAX",
        category: "BI & AI",
        tech: ["Power BI Desktop", "Power Query (M)", "DAX", "Star Schema", "Power BI Service", "SQL"],
        duration: "1.25 Months (~5 Weeks)",
        level: "Beginner to Advanced",
        priceInr: 8999,
        rating: 4.9,
        reviews: 289,
        targetRole: "BI Analyst / Power BI Developer",
        salaryRange: "6 - 14 LPA",
        projectsCount: "5 Executive Dashboards",
        schedule: "Fast-Track 5-Week Live Track • 2 Hrs/Day",
        mode: "Live Guided Dashboard Labs",
        prerequisites: "Spreadsheet or Excel familiarity helps; designed for both analysts & career switchers.",
        certification: "Kanishka Sri Certified Power BI Analyst (PL-300 Aligned)",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        overview: "Turn raw multi-source operational data into clean star-schema semantic models, advanced DAX KPIs, and interactive executive dashboards published in Power BI Service.",
        highlights: [
            "Data shaping & automated ETL with Power Query (M Language)",
            "Advanced Time-Intelligence, CALCULATE & iterator DAX formulas",
            "Row-Level Security (RLS), Bookmarks, Drillthrough & Tooltips",
            "PL-300 Microsoft Power BI Analyst exam-aligned practice labs"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Power Query ETL & Data Shaping (M)",
                duration: "Week 1",
                goal: "Connect, clean, merge, and automate messy multi-source datasets.",
                tools: ["Power Query", "M Language", "SQL / Excel"],
                handsOn: "Lab: Automated Multi-File Sales Consolidation Pipeline",
                topics: [
                    "Connecting Excel, CSV folders, SQL Server & Web APIs",
                    "Unpivoting, splitting, custom columns, merge & append queries",
                    "Parameters, reusable custom M functions & query folding"
                ]
            },
            {
                phase: "Phase 02",
                title: "Star Schema & Semantic Data Modeling",
                duration: "Week 2",
                goal: "Build fast, accurate dimensional models that eliminate ambiguous filters.",
                tools: ["Power BI Model View", "Star Schema"],
                handsOn: "Deliverable: Normalized Multi-Fact Retail Data Model",
                topics: [
                    "Fact vs Dimension tables, 1-to-Many cardinality & filter direction",
                    "Building complete Calendar/Date dimension tables",
                    "Handling many-to-many, inactive relationships & model size tuning"
                ]
            },
            {
                phase: "Phase 03",
                title: "DAX Mastery & Business Intelligence KPIs",
                duration: "Weeks 3–4",
                goal: "Write complex dynamic measures using filter context and time intelligence.",
                tools: ["DAX", "DAX Studio"],
                handsOn: "Project: Executive P&L, YoY Growth & Cohort Retention Model",
                topics: [
                    "Calculated columns vs Measures; Row Context vs Filter Context",
                    "CALCULATE, ALL, ALLEXCEPT, REMOVEFILTERS & context transition",
                    "Iterators (SUMX, AVERAGEX), variables (VAR) & virtual tables",
                    "Time Intelligence: YTD, MTD, SAMEPERIODLASTYEAR & rolling averages"
                ]
            },
            {
                phase: "Phase 04",
                title: "Dashboard UX, Storytelling & Power BI Service",
                duration: "Week 5",
                goal: "Design executive-grade visuals, deploy workspaces, and enforce RLS.",
                tools: ["Power BI Service", "RLS", "Gateways"],
                handsOn: "Capstone: Interactive Finance & Supply Chain Executive Suite",
                topics: [
                    "KPI cards, custom tooltips, drill-through pages & bookmark navigation",
                    "Dynamic field parameters, conditional formatting & mobile layouts",
                    "Workspaces, scheduled refresh gateways, Apps & Row-Level Security (RLS)",
                    "PL-300 exam scenarios & Power BI developer mock interviews"
                ]
            }
        ]
    },
    {
        id: 9,
        title: "Multi Cloud (Azure, GCP & AWS)",
        subtitle: "Multi-Cloud Solutions Architecture across All 3 Hyperscalers",
        category: "Cloud & Security",
        tech: ["Microsoft Azure", "AWS", "Google Cloud (GCP)", "IAM & VPC", "Serverless", "Terraform"],
        duration: "3 Months",
        level: "Intermediate to Advanced",
        priceInr: 22999,
        rating: 4.9,
        reviews: 165,
        targetRole: "Multi-Cloud Solutions Architect",
        salaryRange: "14 - 28 LPA",
        projectsCount: "6 Multi-Cloud Architectures",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Multi-Cloud Sandbox Labs",
        prerequisites: "Basic networking or OS background recommended; fundamentals reinforced in Week 1.",
        certification: "Kanishka Sri Multi-Cloud Architect Credential",
        image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=2070&auto=format&fit=crop",
        overview: "Compare, architect, and deploy enterprise workloads side-by-side across Microsoft Azure, Amazon Web Services, and Google Cloud Platform for maximum career versatility.",
        highlights: [
            "Side-by-side mastery of Compute, Storage, IAM & Networking across 3 clouds",
            "Cross-cloud IaC provisioning using Terraform & automated security baselines",
            "Managed Kubernetes (AKS, EKS, GKE) & Serverless Functions architecture",
            "High-availability disaster recovery & FinOps cost optimization strategies"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Cloud Foundations & AWS Architecture",
                duration: "Weeks 1–3",
                goal: "Architect resilient production environments on Amazon Web Services.",
                tools: ["AWS IAM", "VPC", "EC2", "S3", "Lambda"],
                handsOn: "Project: Multi-AZ Web Tier & Serverless API on AWS",
                topics: [
                    "IAM least-privilege roles, KMS encryption & CloudTrail auditing",
                    "VPC CIDR design, transit routing, NAT & Application Load Balancers",
                    "EC2 Auto Scaling, S3, DynamoDB, RDS & AWS Lambda serverless"
                ]
            },
            {
                phase: "Phase 02",
                title: "Microsoft Azure Enterprise Platform",
                duration: "Weeks 4–6",
                goal: "Design enterprise identity, VNet, and PaaS workloads on Azure.",
                tools: ["Azure Entra ID", "VNet", "App Service", "AKS"],
                handsOn: "Project: Hub-Spoke Azure VNet & Containerized App Stack",
                topics: [
                    "Subscriptions, Resource Groups, RBAC & Microsoft Entra ID",
                    "Hub-and-spoke VNets, Private Endpoints, Key Vault & NSGs",
                    "Azure App Services, Functions, Blob Storage, Azure SQL & AKS"
                ]
            },
            {
                phase: "Phase 03",
                title: "Google Cloud Platform (GCP)",
                duration: "Weeks 7–9",
                goal: "Leverage GCP global networking, Cloud Run, and Kubernetes Engine.",
                tools: ["GCP IAM", "VPC", "Cloud Run", "GKE"],
                handsOn: "Project: Auto-Scaling Microservice on Cloud Run & GKE",
                topics: [
                    "GCP Projects, Service Accounts & global VPC architecture",
                    "Compute Engine, Cloud Run serverless containers & GKE Autopilot",
                    "Cloud Storage, Pub/Sub, Cloud SQL & Cloud Armor"
                ]
            },
            {
                phase: "Phase 04",
                title: "Multi-Cloud Terraform IaC & FinOps",
                duration: "Weeks 10–11",
                goal: "Provision and govern cross-cloud infrastructure consistently.",
                tools: ["Terraform", "FinOps", "DR Strategy"],
                handsOn: "Lab: Cross-Cloud Terraform Provisioning & Cost Dashboard",
                topics: [
                    "Multi-provider Terraform modules across AWS, Azure & GCP",
                    "Hybrid VPN/Direct Connect/ExpressRoute connectivity patterns",
                    "FinOps tagging, reserved capacity & multi-region DR planning"
                ]
            },
            {
                phase: "Phase 05",
                title: "Enterprise Architecture Capstone",
                duration: "Week 12",
                goal: "Defend real-world multi-cloud solution designs in architect interviews.",
                tools: ["Architecture Diagrams", "DR Runbooks"],
                handsOn: "Capstone: Multi-Cloud Active-Active Architecture Design Defense",
                topics: [
                    "Workload placement matrix: choosing AWS vs Azure vs GCP",
                    "Well-Architected Framework security & reliability reviews",
                    "Solutions Architect mock interviews & case study walkthroughs"
                ]
            }
        ]
    },
    {
        id: 10,
        title: "Databricks",
        subtitle: "Lakehouse Architecture, PySpark, Delta Lake & Unity Catalog",
        category: "Data Engineering",
        tech: ["Databricks", "PySpark", "Delta Lake", "Spark SQL", "Unity Catalog", "Delta Live Tables"],
        duration: "1.75 Months (~7 Weeks)",
        level: "Intermediate to Advanced",
        priceInr: 15999,
        rating: 4.9,
        reviews: 138,
        targetRole: "Databricks Data Engineer",
        salaryRange: "12 - 24 LPA",
        projectsCount: "4 Lakehouse Medallion Projects",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Databricks Workspace Labs",
        prerequisites: "SQL familiarity and basic Python programming helpful.",
        certification: "Kanishka Sri Databricks Lakehouse Credential (DE Associate Aligned)",
        image: "/images/it/databricks.png",
        overview: "Architect high-throughput Medallion (Bronze/Silver/Gold) Lakehouse pipelines with Apache Spark, Delta Lake ACID transactions, Structured Streaming, and Unity Catalog governance.",
        highlights: [
            "Distributed PySpark & Spark SQL transformations at petabyte scale",
            "Delta Lake MERGE, Time Travel, Liquid Clustering & Z-Ordering",
            "Auto Loader, Structured Streaming & Delta Live Tables (DLT)",
            "Databricks Workflows orchestration & Spark UI performance tuning"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Databricks Lakehouse & Spark Internals",
                duration: "Weeks 1–2",
                goal: "Understand distributed Spark execution, Photon engine, and clusters.",
                tools: ["Databricks", "Apache Spark", "Photon"],
                handsOn: "Lab: Cluster Sizing & Spark UI Execution Plan Analysis",
                topics: [
                    "Databricks control plane vs data plane, All-Purpose vs Job clusters",
                    "Driver, executors, jobs, stages, tasks & wide vs narrow transformations",
                    "DBFS, Volumes, Databricks Notebooks & Secrets management"
                ]
            },
            {
                phase: "Phase 02",
                title: "PySpark & Spark SQL Transformations",
                duration: "Weeks 3–4",
                goal: "Build complex distributed ETL pipelines cleanly in PySpark & SQL.",
                tools: ["PySpark", "Spark SQL"],
                handsOn: "Mini-Project: Multi-Terabyte Clickstream Aggregation Pipeline",
                topics: [
                    "DataFrame API, schemas, nested JSON/Parquet parsing & explode",
                    "Joins, broadcast joins, window functions & aggregations",
                    "Handling data skew, AQE (Adaptive Query Execution) & caching"
                ]
            },
            {
                phase: "Phase 03",
                title: "Delta Lake & Medallion Architecture",
                duration: "Week 5",
                goal: "Implement ACID Bronze-Silver-Gold Lakehouse tables with CDC merges.",
                tools: ["Delta Lake", "Liquid Clustering"],
                handsOn: "Project: Medallion Lakehouse with SCD Type-2 MERGE Upserts",
                topics: [
                    "Delta transaction log (_delta_log), ACID guarantees & Time Travel",
                    "Schema enforcement/evolution & MERGE INTO for CDC upserts",
                    "OPTIMIZE, Z-Ordering, Liquid Clustering & VACUUM retention"
                ]
            },
            {
                phase: "Phase 04",
                title: "Auto Loader, Streaming, DLT & Unity Catalog",
                duration: "Week 6",
                goal: "Automate incremental streaming ingestion with enterprise governance.",
                tools: ["Auto Loader", "DLT", "Unity Catalog"],
                handsOn: "Lab: Declarative DLT Pipeline with Data Quality Expectations",
                topics: [
                    "Structured Streaming triggers, watermarks & stateful ops",
                    "Auto Loader (cloudFiles) schema inference & checkpointing",
                    "Delta Live Tables (DLT) pipelines & data quality expectations",
                    "Unity Catalog 3-level namespace, lineage & fine-grained ACLs"
                ]
            },
            {
                phase: "Phase 05",
                title: "Workflows, Asset Bundles & Certification Prep",
                duration: "Week 7",
                goal: "Orchestrate production DAGs and prepare for Databricks DE interviews.",
                tools: ["Databricks Workflows", "Asset Bundles"],
                handsOn: "Capstone: End-to-End Streaming + Batch Lakehouse Project",
                topics: [
                    "Multi-task Databricks Workflows, retries, alerts & parameterization",
                    "Databricks Asset Bundles (DABs) & Git CI/CD integration",
                    "Databricks Certified Data Engineer Associate exam drills & mocks"
                ]
            }
        ]
    },
    {
        id: 11,
        title: "Zoho Analytics",
        subtitle: "Self-Service BI, Zia Insights & Cross-App Reporting",
        category: "BI & AI",
        tech: ["Zoho Analytics", "Zia AI", "SQL Queries", "CRM / Books Sync", "KPI Dashboards", "Custom Formulas"],
        duration: "3.5 Weeks",
        level: "Beginner Friendly",
        priceInr: 5999,
        rating: 4.7,
        reviews: 92,
        targetRole: "BI & Business Operations Analyst",
        salaryRange: "5 - 10 LPA",
        projectsCount: "3 Business Analytics Suites",
        schedule: "Compact 3.5-Week Fast-Track • 1.5–2 Hrs/Day",
        mode: "Live Practical Portal Walkthroughs",
        prerequisites: "Ideal for business analysts, operations teams, students & SMB consultants.",
        certification: "Kanishka Sri Zoho Analytics Practitioner Certificate",
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop",
        overview: "Rapidly connect CRM, finance, ERP, and spreadsheet feeds into Zoho Analytics to craft executive dashboards, SQL query tables, automated alerts, and embedded client portals.",
        highlights: [
            "Fastest 3.5-week path from raw spreadsheets to live SaaS BI",
            "Connect Zoho CRM, Zoho Books, Google Sheets & SQL databases",
            "Formula columns, aggregate KPIs, SQL Query Tables & Zia AI Insights",
            "Scheduled email reports, white-label portals & access controls"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Workspace Setup & Data Connectors",
                duration: "Week 1",
                goal: "Import, blend, and schedule live syncs from SaaS apps & databases.",
                tools: ["Zoho Analytics", "Zoho CRM", "Zoho Books"],
                handsOn: "Lab: Automated CRM + Finance Blended Workspace",
                topics: [
                    "Workspaces, data import wizards & automated sync schedules",
                    "Connecting Zoho CRM, Books, Google Sheets & SQL databases",
                    "Lookup columns, table relationships & data blending"
                ]
            },
            {
                phase: "Phase 02",
                title: "Formulas, Aggregate KPIs & SQL Query Tables",
                duration: "Week 2",
                goal: "Transform business metrics cleanly using formulas and SQL queries.",
                tools: ["SQL Query Tables", "Aggregate Formulas"],
                handsOn: "Mini-Project: Sales Funnel Conversion & Margin SQL Model",
                topics: [
                    "Formula columns vs Aggregate formulas for dynamic ratios",
                    "Writing multi-table SQL Query Tables inside Zoho Analytics",
                    "Data preparation rules, deduplication & cleansing pipelines"
                ]
            },
            {
                phase: "Phase 03",
                title: "Visualizations, Ask Zia AI & Dashboards",
                duration: "Week 3",
                goal: "Build interactive executive dashboards with AI-assisted insights.",
                tools: ["Ask Zia", "Pivot Views", "KPI Widgets"],
                handsOn: "Project: Executive Revenue, Pipeline & Cashflow Dashboard",
                topics: [
                    "Chart selection, pivot tables, geo-maps & conditional formatting",
                    "User filters, drill-down paths & Ask Zia natural-language Q&A",
                    "Threshold data alerts & forecasting trends"
                ]
            },
            {
                phase: "Phase 04",
                title: "Sharing, Portals & Capstone Defense",
                duration: "Days 22–25",
                goal: "Publish secure role-filtered reports and white-label client portals.",
                tools: ["Embedded BI", "Access Controls"],
                handsOn: "Capstone: Multi-Department Zoho BI Portal",
                topics: [
                    "Fine-grained workspace sharing & row-level filter criteria",
                    "Scheduled PDF/HTML email bursts & Slack/Teams alerts",
                    "Portfolio walkthrough & business analyst interview prep"
                ]
            }
        ]
    },
    {
        id: 12,
        title: "Azure Data Engineer",
        subtitle: "ADF Pipelines, ADLS Gen2, Databricks & Synapse Analytics",
        category: "Data Engineering",
        tech: ["Azure Data Factory", "Azure Databricks", "ADLS Gen2", "Azure Synapse", "PySpark", "Azure SQL"],
        duration: "10 Weeks",
        level: "Beginner to Advanced",
        priceInr: 12999,
        rating: 4.9,
        reviews: 198,
        targetRole: "Azure Data Engineer",
        salaryRange: "10 - 22 LPA",
        projectsCount: "5 Cloud Data Pipelines",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Azure Portal Labs",
        prerequisites: "SQL & Python basics covered thoroughly in the opening weeks.",
        certification: "Kanishka Sri Azure Data Engineer Track (DP-203 Aligned)",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        overview: "Design and automate scalable cloud ETL/ELT platforms on Microsoft Azure combining Azure Data Factory, Data Lake Gen2, Azure Databricks, and Synapse Data Warehousing.",
        highlights: [
            "End-to-end Azure Data Factory parameterized metadata-driven pipelines",
            "ADLS Gen2 Medallion lake zones with Key Vault & Entra ID security",
            "PySpark transformations on Azure Databricks & Delta tables",
            "Azure Synapse Serverless/Dedicated SQL Pools & CI/CD deployment"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "SQL, Python & Azure Cloud Foundations",
                duration: "Weeks 1–2",
                goal: "Master Azure storage, IAM security, and analytical SQL/Python basics.",
                tools: ["ADLS Gen2", "Azure SQL", "Key Vault", "SQL"],
                handsOn: "Lab: Secure ADLS Gen2 Bronze/Silver/Gold Zone Setup with Key Vault",
                topics: [
                    "Azure Resource Groups, Entra ID RBAC & Managed Identities",
                    "ADLS Gen2 hierarchical namespaces, ACLs & lifecycle tiers",
                    "Azure Key Vault secret scopes & Azure SQL Database basics",
                    "SQL window functions & Python essentials for data pipelines"
                ]
            },
            {
                phase: "Phase 02",
                title: "Azure Data Factory (ADF) Orchestration",
                duration: "Weeks 3–5",
                goal: "Build dynamic, metadata-driven ingestion and transformation pipelines.",
                tools: ["Azure Data Factory", "Mapping Data Flows", "SHIR"],
                handsOn: "Project: Metadata-Driven Multi-Table Incremental ADF Framework",
                topics: [
                    "Linked Services, Integration Runtimes (Azure & Self-Hosted IR)",
                    "Copy Activity, ForEach, Lookup, GetMetadata & If Condition",
                    "Dynamic expressions, pipeline parameters & tumbling window triggers",
                    "Watermark incremental loads, error handling & Mapping Data Flows"
                ]
            },
            {
                phase: "Phase 03",
                title: "Azure Databricks & PySpark Medallion ETL",
                duration: "Weeks 6–7",
                goal: "Process large-scale semi-structured data into Delta Lakehouse layers.",
                tools: ["Azure Databricks", "PySpark", "Delta Lake"],
                handsOn: "Project: ADF + Databricks Automated Medallion Pipeline",
                topics: [
                    "Connecting Azure Databricks to ADLS Gen2 & Unity Catalog",
                    "PySpark transformations, complex JSON flattening & Spark SQL",
                    "Delta Lake MERGE SCD Type-2 upserts & table optimization",
                    "Triggering Databricks notebooks directly from ADF pipelines"
                ]
            },
            {
                phase: "Phase 04",
                title: "Azure Synapse Analytics & Serving",
                duration: "Weeks 8–9",
                goal: "Build enterprise data warehouses and serve Power BI analytical models.",
                tools: ["Azure Synapse", "Serverless SQL", "Dedicated Pool"],
                handsOn: "Lab: Synapse Dedicated SQL Pool Partitioned Star Schema",
                topics: [
                    "Synapse Workspace architecture, Serverless vs Dedicated SQL Pools",
                    "Distribution strategies (Hash, Round-Robin, Replicated) & CETAS",
                    "PolyBase / COPY INTO high-speed loading & Power BI integration"
                ]
            },
            {
                phase: "Phase 05",
                title: "Monitoring, CI/CD & DP-203 Interview Prep",
                duration: "Week 10",
                goal: "Automate DevOps releases and prepare for Azure DE interviews.",
                tools: ["Azure DevOps", "Azure Monitor", "Git"],
                handsOn: "Capstone: End-to-End Enterprise Azure Retail/Healthcare Platform",
                topics: [
                    "ADF & Synapse Git integration + ARM template CI/CD pipelines",
                    "Azure Monitor, Log Analytics & pipeline cost/alert tuning",
                    "DP-203 architecture scenarios & 1:1 mock technical interviews"
                ]
            }
        ]
    },
    {
        id: 13,
        title: "AWS Data Engineer",
        subtitle: "S3 Data Lakes, AWS Glue, Redshift, EMR & Kinesis",
        category: "Data Engineering",
        tech: ["AWS Glue", "Amazon S3", "Redshift", "Athena", "Apache Airflow", "PySpark"],
        duration: "10 Weeks",
        level: "Beginner to Advanced",
        priceInr: 12999,
        rating: 4.8,
        reviews: 174,
        targetRole: "AWS Data Engineer",
        salaryRange: "11 - 24 LPA",
        projectsCount: "5 AWS Lake & Warehouse Builds",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live AWS Account Labs",
        prerequisites: "Basic Python or SQL interest; Python & SQL ramp-up included in Weeks 1–2.",
        certification: "Kanishka Sri AWS Data Engineer Track (DEA-C01 Aligned)",
        image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=1200&auto=format&fit=crop",
        overview: "Engineer serverless batch and streaming data architectures on Amazon Web Services using S3, Glue Catalog & PySpark ETL, Athena, Redshift, Kinesis, and Airflow (MWAA).",
        highlights: [
            "Serverless S3 Lakehouse with Parquet/Iceberg & Glue Data Catalog",
            "PySpark Glue ETL jobs, Lambda triggers & Step Functions orchestration",
            "Amazon Redshift distribution keys, sort keys & Athena SQL analytics",
            "Real-time Kinesis Data Streams & Airflow DAG scheduling"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "AWS Core, Python Boto3 & S3 Data Lakes",
                duration: "Weeks 1–2",
                goal: "Set up secure, partitioned S3 data lakes and Python automation.",
                tools: ["Amazon S3", "AWS IAM", "KMS", "Python Boto3"],
                handsOn: "Lab: Partitioned S3 Raw-Processed-Curated Lake with Boto3",
                topics: [
                    "IAM roles, policies, KMS encryption & S3 bucket security",
                    "S3 storage classes, lifecycle rules & Parquet/ORC/Iceberg formats",
                    "Python Boto3 SDK & SQL analytical foundations"
                ]
            },
            {
                phase: "Phase 02",
                title: "AWS Glue, Crawlers, PySpark & Athena",
                duration: "Weeks 3–5",
                goal: "Run serverless distributed ETL and interactive SQL queries on S3.",
                tools: ["AWS Glue", "Glue Catalog", "Amazon Athena", "PySpark"],
                handsOn: "Project: Serverless AWS Glue PySpark ETL + Athena BI Layer",
                topics: [
                    "Glue Crawlers, Data Catalog & Lake Formation permissions",
                    "Glue DynamicFrames vs Spark DataFrames & Job Bookmarks",
                    "Amazon Athena partitioning, CTAS, Iceberg ACID tables & cost control",
                    "AWS Lambda event-driven S3 triggers"
                ]
            },
            {
                phase: "Phase 03",
                title: "Amazon Redshift Data Warehousing",
                duration: "Weeks 6–7",
                goal: "Design petabyte-scale Redshift clusters and Serverless warehouses.",
                tools: ["Amazon Redshift", "Redshift Spectrum"],
                handsOn: "Lab: Redshift Star Schema with COPY, Sort/Dist Keys & Tuning",
                topics: [
                    "Redshift MPP architecture, node slices & Redshift Serverless",
                    "Distribution styles (KEY, ALL, EVEN) & Compound/Interleaved Sort Keys",
                    "High-throughput COPY/UNLOAD, Spectrum & WLM query tuning"
                ]
            },
            {
                phase: "Phase 04",
                title: "Orchestration: Airflow (MWAA) & Step Functions",
                duration: "Week 8",
                goal: "Schedule resilient, dependency-aware enterprise data DAGs.",
                tools: ["Apache Airflow", "Step Functions", "EventBridge"],
                handsOn: "Project: Production Airflow DAG Orchestrating Glue & Redshift",
                topics: [
                    "Airflow architecture, Operators, Sensors, XComs & MWAA",
                    "AWS Step Functions state machines & retry/backoff handling",
                    "EventBridge schedules & SNS failure alerting"
                ]
            },
            {
                phase: "Phase 05",
                title: "Kinesis Streaming & DEA-C01 Capstone",
                duration: "Weeks 9–10",
                goal: "Build real-time streaming pipelines and prepare for AWS DE roles.",
                tools: ["Kinesis Streams", "Firehose", "CloudWatch"],
                handsOn: "Capstone: Real-Time E-Commerce Clickstream Lakehouse on AWS",
                topics: [
                    "Kinesis Data Streams shards, Data Firehose & S3/Redshift delivery",
                    "AWS Glue Data Quality rules & CloudWatch pipeline observability",
                    "DEA-C01 exam scenarios & AWS Data Engineer mock interviews"
                ]
            }
        ]
    },
    {
        id: 14,
        title: "GCP Data Engineer",
        subtitle: "BigQuery, Dataflow, Cloud Composer, Pub/Sub & Dataproc",
        category: "Data Engineering",
        tech: ["BigQuery", "Cloud Storage", "Dataflow", "Cloud Composer", "Pub/Sub", "Dataproc"],
        duration: "10 Weeks",
        level: "Beginner to Advanced",
        priceInr: 12999,
        rating: 4.8,
        reviews: 146,
        targetRole: "Google Cloud Data Engineer",
        salaryRange: "11 - 24 LPA",
        projectsCount: "5 GCP Batch & Streaming Pipelines",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Google Cloud Console Labs",
        prerequisites: "SQL curiosity and foundational coding interest; Python/SQL essentials covered early.",
        certification: "Kanishka Sri GCP Data Engineering Track (PDE Aligned)",
        image: "/images/it/cloud-devops.png",
        overview: "Build modern serverless analytics warehouses and real-time streaming pipelines on Google Cloud using BigQuery, Cloud Storage, Apache Beam Dataflow, Dataproc, and Cloud Composer.",
        highlights: [
            "BigQuery partitioning, clustering, materialized views & BQML basics",
            "Apache Beam / Cloud Dataflow batch & streaming pipelines",
            "Dataproc Serverless Spark jobs & Cloud Composer (Airflow) DAGs",
            "Event-driven Cloud Pub/Sub ingestion & GCP Professional Data Engineer prep"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "GCP Storage, IAM & SQL Foundations",
                duration: "Weeks 1–2",
                goal: "Configure secure GCS data lakes and service account governance.",
                tools: ["Cloud Storage (GCS)", "GCP IAM", "Cloud Shell"],
                handsOn: "Lab: Multi-Zone GCS Data Lake with IAM & Retention Policies",
                topics: [
                    "GCP Projects, Service Accounts, IAM roles & Cloud KMS",
                    "GCS storage classes, lifecycle rules & gsutil/gcloud CLI",
                    "Python & analytical SQL refresher for GCP workloads"
                ]
            },
            {
                phase: "Phase 02",
                title: "BigQuery Enterprise Data Warehousing",
                duration: "Weeks 3–4",
                goal: "Design cost-efficient, high-speed analytical schemas in BigQuery.",
                tools: ["BigQuery", "Dataform", "BQML"],
                handsOn: "Project: Partitioned & Clustered BigQuery Analytics Warehouse",
                topics: [
                    "BigQuery Dremel/Colossus architecture, slots & on-demand vs capacity pricing",
                    "Time/range partitioning, clustering, nested/repeated fields (STRUCT/ARRAY)",
                    "Materialized views, BigLake external tables & Dataform SQLX pipelines",
                    "BigQuery ML (BQML) SQL model training basics"
                ]
            },
            {
                phase: "Phase 03",
                title: "Pub/Sub & Apache Beam Dataflow Streaming",
                duration: "Weeks 5–6",
                goal: "Ingest and transform continuous event streams in real time.",
                tools: ["Cloud Pub/Sub", "Dataflow", "Apache Beam"],
                handsOn: "Project: Real-Time Pub/Sub -> Dataflow -> BigQuery Pipeline",
                topics: [
                    "Pub/Sub topics, pull/push subscriptions, dead-letter queues & schemas",
                    "Apache Beam PCollections, ParDo transforms, Windowing & Watermarks",
                    "Dataflow serverless autoscaling, templates & streaming error handling"
                ]
            },
            {
                phase: "Phase 04",
                title: "Dataproc Spark & Cloud Composer (Airflow)",
                duration: "Weeks 7–8",
                goal: "Run Spark workloads and orchestrate enterprise GCP workflows.",
                tools: ["Dataproc", "Cloud Composer", "PySpark"],
                handsOn: "Project: Cloud Composer DAG Driving Dataproc & BigQuery",
                topics: [
                    "Dataproc ephemeral clusters vs Dataproc Serverless Spark batches",
                    "Cloud Composer (Managed Airflow) operators, sensors & variables",
                    "Cross-service DAG orchestration with alerting & SLAs"
                ]
            },
            {
                phase: "Phase 05",
                title: "Dataplex Governance & PDE Capstone",
                duration: "Weeks 9–10",
                goal: "Apply data governance, masking, and prepare for GCP PDE roles.",
                tools: ["Dataplex", "Cloud DLP", "Cloud Monitoring"],
                handsOn: "Capstone: End-to-End FinTech Batch + Streaming GCP Platform",
                topics: [
                    "Dataplex data catalog, lineage & Cloud DLP PII masking",
                    "BigQuery row/column-level security & slot cost guardrails",
                    "GCP Professional Data Engineer (PDE) scenarios & mock interviews"
                ]
            }
        ]
    },
    {
        id: 15,
        title: "Microsoft Fabric",
        subtitle: "Unified OneLake, Lakehouse, Data Factory, Warehouse & DirectLake BI",
        category: "Data Engineering",
        tech: ["Microsoft Fabric", "OneLake", "Fabric Lakehouse", "Data Factory", "Synapse Warehouse", "Power BI DirectLake"],
        duration: "6 Weeks",
        level: "Intermediate to Advanced",
        priceInr: 15999,
        rating: 4.9,
        reviews: 118,
        targetRole: "Microsoft Fabric Data Engineer",
        salaryRange: "12 - 25 LPA",
        projectsCount: "4 End-to-End Fabric Solutions",
        schedule: "Fast-Track 6-Week Live Bootcamp • 2 Hrs/Day",
        mode: "Live Microsoft Fabric Workspace Labs",
        prerequisites: "Familiarity with SQL or Power BI/Azure concepts helpful.",
        certification: "Kanishka Sri Microsoft Fabric Credential (DP-600 / DP-700 Aligned)",
        image: "/images/it/ai-data.png",
        overview: "Master Microsoft's next-gen unified analytics SaaS platform from OneLake shortcuts and Fabric Data Pipelines to Spark Notebooks, Synapse Data Warehousing, Real-Time Intelligence, and Power BI DirectLake.",
        highlights: [
            "Unified OneLake architecture, Delta-Parquet shortcuts & Medallion Lakehouse",
            "Fabric Data Factory pipelines, Dataflows Gen2 & Eventstreams",
            "Synapse Data Engineering Spark Notebooks & T-SQL Data Warehouse",
            "Instant Power BI DirectLake semantic models & Git workspace CI/CD"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Microsoft Fabric SaaS & OneLake Foundations",
                duration: "Week 1",
                goal: "Navigate Fabric capacities, workspaces, and OneLake zero-copy shortcuts.",
                tools: ["Microsoft Fabric", "OneLake", "Shortcuts"],
                handsOn: "Lab: Workspace Setup & ADLS/S3 Cross-Cloud OneLake Shortcuts",
                topics: [
                    "Fabric unified SaaS architecture & F-SKU Capacities",
                    "OneLake single-copy Delta-Parquet storage & OneLake File Explorer",
                    "Creating internal & external ADLS Gen2 / AWS S3 Shortcuts"
                ]
            },
            {
                phase: "Phase 02",
                title: "Ingestion: Data Factory Pipelines & Dataflows Gen2",
                duration: "Week 2",
                goal: "Ingest and shape batch data into Lakehouse Bronze & Silver layers.",
                tools: ["Fabric Data Factory", "Dataflows Gen2"],
                handsOn: "Mini-Project: Parameterized Ingestion into Fabric Lakehouse",
                topics: [
                    "Fabric Copy Jobs, parameterized Pipelines & Foreach orchestration",
                    "Dataflows Gen2 Power Query transforms writing to Lakehouse/Warehouse",
                    "Scheduling, failure alerts & Medallion Bronze-Silver-Gold patterns"
                ]
            },
            {
                phase: "Phase 03",
                title: "Synapse Data Engineering & Spark Notebooks",
                duration: "Week 3",
                goal: "Build high-speed PySpark notebooks and Delta optimizations inside Fabric.",
                tools: ["Fabric Spark", "PySpark", "Delta Lake"],
                handsOn: "Project: Medallion PySpark Notebook Pipeline with V-Order",
                topics: [
                    "Fabric Spark starter pools, environments & Lakehouse SQL endpoint",
                    "PySpark Bronze-to-Gold curation, MERGE upserts & V-Order optimization",
                    "Notebookutils orchestration & Lakehouse table maintenance"
                ]
            },
            {
                phase: "Phase 04",
                title: "Fabric Data Warehouse & Real-Time Intelligence",
                duration: "Weeks 4–5",
                goal: "Query unified warehouses with T-SQL and stream live events in KQL.",
                tools: ["Fabric Warehouse", "T-SQL", "Eventstream", "KQL"],
                handsOn: "Lab: Cross-DB T-SQL Warehouse + Real-Time Eventstream KQL Alert",
                topics: [
                    "Fabric Warehouse T-SQL DDL/DML & zero-copy cross-database joins",
                    "Warehouse time travel, cloning & workload isolation",
                    "Real-Time Intelligence: Eventstreams, Eventhouse & KQL queries"
                ]
            },
            {
                phase: "Phase 05",
                title: "DirectLake Power BI, Git CI/CD & DP-600/700 Prep",
                duration: "Week 6",
                goal: "Publish blazing-fast DirectLake models and manage deployment pipelines.",
                tools: ["Power BI DirectLake", "Deployment Pipelines", "Git"],
                handsOn: "Capstone: Full End-to-End Fabric Lakehouse -> DirectLake BI Suite",
                topics: [
                    "Power BI DirectLake mode vs Import/DirectQuery & framing",
                    "Workspace Git integration & Dev-Test-Prod Deployment Pipelines",
                    "DP-600 & DP-700 exam scenarios & Fabric Engineer mock interviews"
                ]
            }
        ]
    },
    {
        id: 16,
        title: "Razorpay Payment Test Course (₹1)",
        subtitle: "Live ₹1 Gateway Verification Track for Payment Testing",
        category: "Dev & Design",
        tech: ["Razorpay Live", "UPI / Cards", "HMAC Verify"],
        duration: "Test Access (1 Day)",
        level: "Testing Only",
        priceInr: 1,
        isTest: true,
        rating: 5.0,
        reviews: 1,
        targetRole: "Payment Gateway QA Check",
        salaryRange: "Test Mode",
        projectsCount: "1 Live Checkout Test",
        schedule: "Instant 24x7 Verification",
        mode: "Razorpay Live Checkout Flow",
        prerequisites: "Added specifically for testing ₹1 live Razorpay checkout and signature verification.",
        certification: "Instant Razorpay Test Payment Receipt",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
        overview: "Dedicated ₹1 test item so you can verify end-to-end live Razorpay order creation, UPI/Card checkout popup, HMAC-SHA256 verification, and confirmation receipt.",
        highlights: [
            "Tests real /api/razorpay/create-order with ₹1 (100 paise)",
            "Verifies live Razorpay UPI, Card & NetBanking checkout modal",
            "Tests /api/razorpay/verify cryptographic signature receipt"
        ],
        modules: [
            {
                phase: "Step 01",
                title: "Order Creation & Checkout Test",
                duration: "1 Min",
                goal: "Confirm live Razorpay order generation and popup rendering for ₹1.",
                tools: ["Razorpay Orders API", "Checkout.js"],
                handsOn: "Test: Click Enroll & Pay ₹1 and complete UPI/Card checkout",
                topics: [
                    "Server-side amount calculation (100 paise = ₹1)",
                    "Live Checkout popup & customer prefill",
                    "HMAC-SHA256 signature verification & instant receipt display"
                ]
            }
        ]
    },
    {
        id: 17,
        title: "IT Launchpad : Non-Tech to IT Beginner",
        subtitle: "Complete Workplace Readiness & Career Transition Program",
        category: "Foundations & Healthcare",
        tech: ["Workplace Communication", "SDLC", "Git & Repos", "Resume & Portfolio", "Jira / Work Mgmt", "Interview Prep"],
        duration: "2 Weeks / 27 Hrs",
        level: "Non-IT to IT Beginner",
        priceInr: 2999,
        rating: 4.9,
        reviews: 312,
        targetRole: "IT Career Entrant (Any Role)",
        salaryRange: "4 - 9 LPA",
        projectsCount: "Portfolio + GitHub + Resume Kit",
        schedule: "2 Weeks • 27 Hrs Live + Separate Non-IT Batch",
        mode: "Live Interactive Career Bootcamp",
        prerequisites: "Designed specifically for Non-IT graduates, career restarters & freshers.",
        certification: "Kanishka Sri IT Launchpad Readiness Certificate",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
        overview: "Bridge the gap from a non-technical background into modern IT teams. Master workplace email & chat terminology, identify toxic work environments, understand the software lifecycle, build a standout resume & portfolio, and master work & repository management.",
        highlights: [
            "Workspace communication: professional terminology in emails & Slack/Teams chat",
            "How to identify & navigate toxic work environments and corporate culture",
            "Software Development Lifecycle (SDLC), Agile ceremonies & Jira work management",
            "Resume preparation, AI interview guidance tools, portfolio & Git repository management"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Workspace Communication & Culture",
                duration: "4 Hrs",
                goal: "Communicate confidently in corporate emails, standups, and team chats.",
                tools: ["Email Etiquette", "Slack / Teams", "Corporate Terminology"],
                handsOn: "Lab: Real-World Status Updates, Escalation Emails & Standup Scripts",
                topics: [
                    "Workspace communication: terminology used in professional emails & chat",
                    "Communicating with managers, QA, product & client stakeholders",
                    "Identifying toxic work environments, red flags & healthy boundaries"
                ]
            },
            {
                phase: "Phase 02",
                title: "Software Lifecycle, Work & Repository Management",
                duration: "11 Hrs",
                goal: "Understand how modern engineering teams plan, build, and ship software.",
                tools: ["SDLC", "Agile / Jira", "Git", "GitHub"],
                handsOn: "Project: Agile Sprint Board + Git Branching & Pull Request Workflow",
                topics: [
                    "Software Development Lifecycle (SDLC): requirements, dev, QA, staging & prod",
                    "Work management with Jira/Trello: tickets, sprints, story points & bug triage",
                    "Repository management: Git init, commits, branches, merges & GitHub workflows"
                ]
            },
            {
                phase: "Phase 03",
                title: "Resume, Portfolio Building & Interview Guidance",
                duration: "12 Hrs",
                goal: "Launch your job search with an ATS-ready resume, live portfolio & interview mastery.",
                tools: ["ATS Resume", "GitHub Portfolio", "LinkedIn", "Interview Tools"],
                handsOn: "Capstone: ATS-Optimized Resume + Live Portfolio + 1:1 Mock Interview",
                topics: [
                    "Resume preparation tailored for Non-IT to IT career transitions",
                    "Portfolio building & showcasing beginner projects professionally",
                    "Interview guidance, AI prep tools, HR & behavioural question frameworks"
                ]
            }
        ]
    },
    {
        id: 18,
        title: "FDE (Full Stack AI Engineering)",
        subtitle: "AI Forward Deployed Engineer (AI FDE) • 20 Yrs Experienced Mentor",
        category: "BI & AI",
        tech: ["Python & Linux", "Full Stack", "Cloud & K8s", "LLM & RAG", "Agentic AI & MCP", "Enterprise Security"],
        duration: "4 Months (6 Days/Week)",
        level: "Beginner to Enterprise Architect",
        priceInr: 29999,
        rating: 5.0,
        reviews: 94,
        targetRole: "AI Forward Deployed Engineer (FDE)",
        salaryRange: "16 - 35 LPA",
        projectsCount: "Enterprise AI Capstone",
        schedule: "4 Months • 6 Days/Week • 20 Yrs Real-Time Experience Mentor",
        mode: "Intensive Live Engineering + Incident Labs",
        prerequisites: "Open to motivated learners; separate batch available for Non-IT to IT.",
        certification: "Kanishka Sri Certified AI Forward Deployed Engineer (AI FDE)",
        image: "/images/it/ai-fde.jpeg",
        overview: "Learn • Build • Deploy • Deliver Real-World Impact. Taught by a 20-year real-time industry professional over 4 intensive months (6 days a week), this flagship program takes you from Python & Full Stack Cloud through LLM, RAG, Agentic AI & MCP to Enterprise Delivery.",
        highlights: [
            "Taught by a 20-year real-time experience industry professional (6 days/week)",
            "Full Stack + Cloud + Containers, Kubernetes, CI/CD & System Design",
            "LLM, RAG, Agentic AI, Orchestration, MCP & Multimodal AI Applications",
            "Enterprise integration, IAM security, customer delivery & production incident labs"
        ],
        modules: [
            {
                phase: "Phase I",
                title: "Foundations: Python, Software Engineering & Data",
                duration: "Month 1",
                goal: "Build rock-solid engineering, Linux, Git, and database foundations.",
                tools: ["Python", "Linux", "Git", "SQL & Databases"],
                handsOn: "Lab: Production Python CLI + Relational & Analytical Data Pipeline",
                topics: [
                    "1. Python & Linux administration and scripting",
                    "2. Software Engineering principles & Git workflows",
                    "3. Databases & Data Engineering fundamentals"
                ]
            },
            {
                phase: "Phase II",
                title: "Full Stack, Cloud & Solution Architecture",
                duration: "Month 2",
                goal: "Engineer scalable backends, modern frontends, and containerized cloud systems.",
                tools: ["APIs", "React / UI/UX", "Cloud", "Docker & Kubernetes", "CI/CD"],
                handsOn: "Project: Containerized Full-Stack Cloud Application with CI/CD",
                topics: [
                    "4. Backend & API Engineering",
                    "5. Frontend Engineering & UI/UX",
                    "6. Cloud, Networking & Infrastructure",
                    "7. Containers, Kubernetes, CI/CD & Deployment",
                    "8. System Design & Solution Architecture"
                ]
            },
            {
                phase: "Phase III",
                title: "AI Engineering: LLMs, RAG & Agentic Systems",
                duration: "Month 3",
                goal: "Design and evaluate production Generative AI, RAG, and MCP agentic workflows.",
                tools: ["LLMs", "RAG", "Agentic AI", "MCP", "AI Security"],
                handsOn: "Project: Multi-Agent MCP & RAG Enterprise Assistant",
                topics: [
                    "9. LLM & Generative AI",
                    "10. RAG, Search & Knowledge Engineering",
                    "11. Agentic AI, Orchestration & MCP",
                    "12. Multimodal & Advanced AI Applications",
                    "13. AI Security, Evaluation & Production"
                ]
            },
            {
                phase: "Phase IV",
                title: "Enterprise & Delivery + Capstone",
                duration: "Month 4",
                goal: "Ship and operate real-world Enterprise AI solutions end-to-end.",
                tools: ["Enterprise Integration", "IAM", "Incident Labs"],
                handsOn: "Capstone: Enterprise AI Solution (Discover → Design → Build → Secure → Deploy → Operate)",
                topics: [
                    "14. Enterprise Integration & Legacy Systems",
                    "15. Identity, Access Management & Enterprise Security",
                    "16. Customer Engineering & Delivery",
                    "17. Production Engineering & Incident Labs"
                ]
            }
        ]
    },
    {
        id: 19,
        title: "SQL",
        subtitle: "Relational Databases, Query Optimization & Analytical SQL",
        category: "Foundations & Healthcare",
        tech: ["SQL", "PostgreSQL / MySQL", "Joins & CTEs", "Window Functions", "Indexing", "Stored Procedures"],
        duration: "4 Weeks",
        level: "Beginner to Intermediate",
        priceInr: 5999,
        rating: 4.9,
        reviews: 245,
        targetRole: "SQL Developer / Data Analyst",
        salaryRange: "5 - 12 LPA",
        projectsCount: "3 Real-World Database Projects",
        schedule: "4 Weeks • Live Labs + Separate Non-IT Batch",
        mode: "Live Interactive SQL Lab",
        prerequisites: "Zero prior coding needed; ideal for beginners & non-IT learners.",
        certification: "Kanishka Sri Certified SQL Specialist",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200&auto=format&fit=crop",
        overview: "Master SQL from scratch in 4 weeks—covering database design, complex joins, subqueries, CTEs, window functions, stored procedures, and query performance tuning for analyst and engineering interviews.",
        highlights: [
            "Complete SQL foundations from SELECT/WHERE to multi-table JOINs",
            "Analytical SQL: CTEs, Window Functions (RANK, LAG, LEAD) & aggregations",
            "Database normalization, constraints, views & stored procedures",
            "50+ real MNC SQL interview coding challenges"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "SQL Foundations & Filtering",
                duration: "Week 1",
                goal: "Query and aggregate single-table datasets confidently.",
                tools: ["SQL", "PostgreSQL / MySQL"],
                handsOn: "Lab: E-Commerce Sales Query Suite",
                topics: [
                    "DDL & DML commands, data types & constraints",
                    "SELECT, WHERE, ORDER BY, GROUP BY, HAVING & aggregates"
                ]
            },
            {
                phase: "Phase 02",
                title: "Joins, Subqueries & CTEs",
                duration: "Week 2",
                goal: "Combine normalized tables and write readable modular queries.",
                tools: ["INNER/LEFT JOIN", "CTEs", "Subqueries"],
                handsOn: "Lab: Multi-Table HR & Finance Reporting Queries",
                topics: [
                    "INNER, LEFT, RIGHT, FULL & SELF JOINs",
                    "Nested subqueries & Common Table Expressions (CTEs)"
                ]
            },
            {
                phase: "Phase 03",
                title: "Window Functions & Optimization",
                duration: "Weeks 3–4",
                goal: "Solve advanced analytical problems and optimize slow queries.",
                tools: ["Window Functions", "Indexes", "Stored Procedures"],
                handsOn: "Capstone: Cohort Retention & Revenue Ranking SQL Project",
                topics: [
                    "ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD & running totals",
                    "Indexing basics, execution plans, views & interview drills"
                ]
            }
        ]
    },
    {
        id: 20,
        title: "Python",
        subtitle: "Core Python Programming, Automation, OOP & Data Foundations",
        category: "Foundations & Healthcare",
        tech: ["Python 3", "OOP", "File & API Handling", "Pandas Basics", "Automation", "Problem Solving"],
        duration: "4 Weeks",
        level: "Beginner to Intermediate",
        priceInr: 5999,
        rating: 4.9,
        reviews: 268,
        targetRole: "Python Developer / Automation Engineer",
        salaryRange: "5 - 12 LPA",
        projectsCount: "4 Python Automation & API Projects",
        schedule: "4 Weeks • Live Coding + Separate Non-IT Batch",
        mode: "Live Interactive Coding Bootcamp",
        prerequisites: "No prior programming required; designed for beginners & non-IT switchers.",
        certification: "Kanishka Sri Certified Python Programmer",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop",
        overview: "Build a strong programming foundation in 4 weeks with Python—covering data structures, functions, OOP, file automation, REST API consumption, and introductory data processing with Pandas.",
        highlights: [
            "Step-by-step Python syntax, loops, lists, dicts, sets & comprehensions",
            "Functions, modules, error handling & Object-Oriented Programming (OOP)",
            "Automating CSV/Excel files, JSON APIs & web data extraction",
            "Coding interview practice & transition path into Data, Cloud, or AI"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Python Basics & Data Structures",
                duration: "Weeks 1–2",
                goal: "Write clean, bug-free Python scripts using core data structures.",
                tools: ["Python 3", "VS Code"],
                handsOn: "Lab: CLI Expense & Task Manager",
                topics: [
                    "Variables, control flow, loops & functions",
                    "Lists, tuples, dictionaries, sets & comprehensions"
                ]
            },
            {
                phase: "Phase 02",
                title: "OOP, Files, APIs & Automation",
                duration: "Weeks 3–4",
                goal: "Build modular Python applications and automate real-world workflows.",
                tools: ["OOP", "Requests", "Pandas", "JSON/CSV"],
                handsOn: "Capstone: Automated API Data Fetcher & Excel Report Generator",
                topics: [
                    "Classes, inheritance, exception handling & virtual environments",
                    "File I/O, REST APIs with requests, Pandas basics & interview prep"
                ]
            }
        ]
    },
    {
        id: 21,
        title: "Medical Coding",
        subtitle: "ICD-10-CM, CPT, HCPCS & Healthcare Revenue Cycle Training",
        category: "Foundations & Healthcare",
        tech: ["ICD-10-CM", "CPT Coding", "HCPCS Level II", "Medical Terminology", "Anatomy", "CPC Prep"],
        duration: "2 Months",
        level: "Beginner to Job-Ready",
        priceInr: 14999,
        rating: 4.9,
        reviews: 140,
        targetRole: "Certified Medical Coder",
        salaryRange: "4 - 10 LPA",
        projectsCount: "100+ Real Clinical Case Charts",
        schedule: "Weekday & Weekend Batches • Life Sciences & Non-IT Friendly",
        mode: "Live Case-Study & Chart Auditing Labs",
        prerequisites: "Open to Life Sciences, B.Pharm, Nursing, B.Sc & Non-IT graduates.",
        certification: "Kanishka Sri Medical Coding & CPC Exam Prep Credential",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
        overview: "Launch a high-demand healthcare IT career in Medical Coding. Master human anatomy, medical terminology, ICD-10-CM diagnosis coding, CPT procedural coding, HCPCS Level II, and payer compliance with CPC exam preparation.",
        highlights: [
            "Complete Anatomy, Physiology & Medical Terminology foundations",
            "ICD-10-CM, CPT-4 & HCPCS Level II coding guidelines and modifiers",
            "Hands-on practice with 100+ real outpatient & inpatient medical charts",
            "AAPC CPC certification mock tests & healthcare RCM placement prep"
        ],
        modules: [
            {
                phase: "Phase 01",
                title: "Anatomy, Physiology & Medical Terminology",
                duration: "Weeks 1–2",
                goal: "Read and interpret clinical documentation accurately.",
                tools: ["Medical Terminology", "Anatomy Charts"],
                handsOn: "Lab: Clinical Operative Note Breakdown",
                topics: [
                    "Prefixes, suffixes, root words & body systems",
                    "Pathology, pharmacology & clinical documentation review"
                ]
            },
            {
                phase: "Phase 02",
                title: "ICD-10-CM, CPT & HCPCS Coding",
                duration: "Weeks 3–6",
                goal: "Assign accurate diagnostic and procedural codes per official guidelines.",
                tools: ["ICD-10-CM", "CPT", "HCPCS"],
                handsOn: "Project: Multi-Specialty Outpatient & Inpatient Chart Coding",
                topics: [
                    "ICD-10-CM conventions, chapter-specific guidelines & sequencing",
                    "CPT E/M, surgery, radiology, pathology & HCPCS Level II modifiers"
                ]
            },
            {
                phase: "Phase 03",
                title: "Compliance, CPC Mock Exams & Placement",
                duration: "Weeks 7–8",
                goal: "Clear CPC certification mocks and healthcare RCM interviews.",
                tools: ["HIPAA", "CPC Mock Exams", "RCM"],
                handsOn: "Capstone: Timed 100-Question CPC Simulation & Interview Prep",
                topics: [
                    "HIPAA compliance, claim denial prevention & payer rules",
                    "Timed CPC exam strategies & healthcare BPO/RCM mock interviews"
                ]
            }
        ]
    }
];

const COURSE_ORDER = [17, 18, 3, 10, 9, 15, 12, 14, 13, 19, 20, 4, 1, 6, 5, 7, 8, 11, 21, 16];

export const courses = [...rawCourseList].sort((a, b) => {
    const idxA = COURSE_ORDER.indexOf(a.id);
    const idxB = COURSE_ORDER.indexOf(b.id);
    return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
});

export const jobOffers = [
    {
        id: 1,
        role: "Junior React Developer",
        company: "TechFlow Solutions",
        package: "8-12 LPA",
        location: "Bangalore"
    },
    {
        id: 2,
        role: "DevOps Engineer",
        company: "CloudScale Inc",
        package: "15-20 LPA",
        location: "Hyderabad"
    },
    {
        id: 3,
        role: "Data Analyst",
        company: "DataMinds",
        package: "10-14 LPA",
        location: "Pune"
    },
    {
        id: 4,
        role: "Cloud Data Engineer (Azure / Fabric)",
        company: "NexaData Systems",
        package: "12-18 LPA",
        location: "Hyderabad"
    }
];

export const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        role: "Software Engineer",
        content: "The training at Kanishka Sri completely transformed my career. I went from a fresher to a full-stack developer in just 6 months!",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Rahul Verma",
        role: "Happily Married",
        content: "Found my soulmate through their matchmaking service. The process was respectful, traditional yet modern. Highly recommended!",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Anita Desai",
        role: "Yoga Instructor",
        content: "The spiritual guidance sessions helped me find inner peace during a tough time. It's a sanctuary for the soul.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1770&auto=format&fit=crop"
    }
];

export const stats = [
    { label: "Students Trained", value: "3600+" },
    { label: "Job Offers", value: "300+" },
    { label: "Happy Couples", value: "1200+" },
    { label: "Retreats Held", value: "500+" }
];
