export const ENROLLMENT_FEE_INR = 499;

export const COURSE_CATEGORIES = [
    'All',
    'Data Engineering',
    'BI & AI',
    'Cloud & Security',
    'Dev & Design',
];

export const courses = [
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
            { title: "Frontend Architecture & Modern JS", duration: "Weeks 1–4", topics: ["HTML5, Tailwind CSS & Responsive Layouts", "ES6+ JavaScript & Async Patterns", "React 19 Hooks, Context & State Management"] },
            { title: "Backend Engineering with Node & Express", duration: "Weeks 5–8", topics: ["REST API Design & Middleware", "JWT Auth, Validation & Security", "File Uploads, Webhooks & Error Handling"] },
            { title: "Databases & Data Modeling", duration: "Weeks 9–11", topics: ["MongoDB Aggregation & Indexing", "PostgreSQL Schema Design & Joins", "Caching & Query Optimization"] },
            { title: "Deployment, Testing & Capstone", duration: "Weeks 12–14", topics: ["Docker Basics & AWS / Vercel Hosting", "End-to-End Production Capstone", "DSA & Technical Mock Interviews"] }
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
            { title: "Linux Administration & Networking", duration: "Weeks 1–2", topics: ["Bash Scripting, Permissions & Systemd", "DNS, TCP/IP, Subnets & Firewalls", "Git Branching & Release Workflows"] },
            { title: "AWS Cloud Architecture", duration: "Weeks 3–5", topics: ["IAM Policies, VPC, EC2 & Auto Scaling", "S3, CloudFront, RDS & Route 53", "CloudWatch Monitoring & Cost Control"] },
            { title: "Containers & Kubernetes", duration: "Weeks 6–8", topics: ["Multi-Stage Dockerfiles & Registries", "Kubernetes Pods, Services & Ingress", "Helm Charts & Rolling Updates"] },
            { title: "Terraform IaC & CI/CD Pipelines", duration: "Weeks 9–10", topics: ["Terraform State, Modules & Workspaces", "GitHub Actions / Jenkins Pipelines", "Production Deployment Capstone"] }
        ]
    },
    {
        id: 3,
        title: "Data Science & AI",
        subtitle: "Applied Machine Learning, Deep Learning & Generative AI",
        category: "BI & AI",
        tech: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "SQL", "GenAI / LLMs"],
        duration: "3.5 Months",
        level: "Beginner to Advanced",
        priceInr: 24999,
        rating: 4.8,
        reviews: 214,
        targetRole: "Data Scientist / ML Engineer",
        salaryRange: "12 - 26 LPA",
        projectsCount: "6+ ML & AI Capstones",
        schedule: "Weekday & Weekend Batches • 2 Hrs/Day",
        mode: "Live Interactive Coding Labs",
        prerequisites: "Analytical mindset; Python & statistics foundations taught from scratch.",
        certification: "Kanishka Sri Applied Data Science & AI Credential",
        image: "/images/it/ai-data.png",
        overview: "Transition from Python analytics and statistics into supervised/unsupervised ML, neural networks, NLP, and LLM-powered workflows built on real industry datasets.",
        highlights: [
            "Hands-on Python, NumPy, Pandas, SQL & exploratory analytics",
            "End-to-end regression, classification, forecasting & clustering models",
            "Deep Learning, NLP & Retrieval-Augmented Generation (RAG) workflows",
            "Model deployment with FastAPI & Streamlit for portfolio demos"
        ],
        modules: [
            { title: "Python, SQL & Exploratory Analytics", duration: "Weeks 1–4", topics: ["Python Data Structures & OOP", "NumPy, Pandas & Matplotlib/Seaborn", "SQL Window Functions & Feature Queries"] },
            { title: "Applied Statistics & Classical ML", duration: "Weeks 5–8", topics: ["Probability, Hypothesis Testing & A/B Tests", "Linear/Logistic Regression, Trees & XGBoost", "Cross-Validation & Hyperparameter Tuning"] },
            { title: "Deep Learning & NLP Systems", duration: "Weeks 9–11", topics: ["Neural Networks with TensorFlow/PyTorch", "Text Embeddings, Transformers & NLP", "Prompt Engineering & RAG Applications"] },
            { title: "MLOps & End-to-End Capstone", duration: "Weeks 12–14", topics: ["Experiment Tracking & Model Serialization", "FastAPI Serving & Cloud Demo Hosting", "Mock Case Studies & Interview Prep"] }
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
            { title: "Networking & Security Foundations", duration: "Weeks 1–2", topics: ["TCP/IP, OSI Security & Wireshark Traffic Analysis", "Linux Hardening & Active Directory Basics", "Cryptography & Identity Controls"] },
            { title: "Reconnaissance & Network VAPT", duration: "Weeks 3–5", topics: ["Nmap Scanning & Enumeration", "Vulnerability Assessment & Metasploit Labs", "Privilege Escalation & Hardening"] },
            { title: "Web Application Pentesting", duration: "Weeks 6–8", topics: ["SQL Injection, XSS & Auth Bypass (OWASP)", "Burp Suite Proxy & API Security Testing", "Writing Executive VAPT Audit Reports"] },
            { title: "SOC Monitoring & Incident Response", duration: "Weeks 9–10", topics: ["SIEM Alerts, Splunk/Wazuh Fundamentals", "Malware Triage & Containment Playbooks", "SOC Analyst Mock Scenarios"] }
        ]
    },
    {
        id: 5,
        title: "Mobile App Development",
        subtitle: "Cross-Platform iOS & Android Apps with Flutter & Firebase",
        category: "Dev & Design",
        tech: ["Flutter", "Dart", "Firebase", "REST APIs", "State Management", "Play Store"],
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
            { title: "Dart Programming & Flutter UI", duration: "Weeks 1–3", topics: ["Dart OOP, Null Safety & Futures", "Widget Trees, Responsive Layouts & Themes", "Animations & Custom Components"] },
            { title: "Navigation & State Architecture", duration: "Weeks 4–6", topics: ["GoRouter Deep Linking", "Provider / Riverpod State Patterns", "Form Validation & Local Storage (Hive/SQLite)"] },
            { title: "Firebase & Backend Integration", duration: "Weeks 7–8", topics: ["REST API Integration with Dio", "Firebase Auth, Firestore & Cloud Messaging", "Payment Gateway & Media Uploads"] },
            { title: "Testing & Store Deployment", duration: "Weeks 9–10", topics: ["Performance Profiling & Unit Tests", "App Signing, Release Bundles & Store Review", "Full E-Commerce App Capstone"] }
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
            { title: "UX Foundations & Research", duration: "Weeks 1–2", topics: ["Design Thinking, Personas & Empathy Maps", "User Flows & Information Architecture", "Heuristic Evaluation & Competitive Audits"] },
            { title: "Visual Design & Typography", duration: "Weeks 3–4", topics: ["Color Theory, Contrast & Grid Systems", "Micro-copy, Hierarchy & Accessibility (WCAG)", "Responsive Web vs Mobile Patterns"] },
            { title: "Figma Systems & Prototyping", duration: "Weeks 5–6", topics: ["Components, Variants & Auto-Layout Mastery", "Smart Animate Interactive Prototypes", "Design Tokens & Dev Handoff Specs"] },
            { title: "Portfolio Case Studies & Review", duration: "Week 7", topics: ["SaaS Dashboard & Mobile App Redesign", "Structuring UX Storytelling Decks", "1:1 Portfolio Critique & Interview Prep"] }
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
            { title: "SQL Server & T-SQL Mastery", duration: "Weeks 1–2", topics: ["Joins, Window Functions & Subqueries", "Stored Procedures, Views & Indexes", "Dimensional Star & Snowflake Schemas"] },
            { title: "SSIS Data Integration & ETL", duration: "Weeks 3–4", topics: ["Control Flow & Data Flow Transformations", "Incremental Loads, Checkpoints & Logging", "Deploying & Scheduling via SQL Agent"] },
            { title: "SSAS Analytical Modeling", duration: "Weeks 5–6", topics: ["Tabular vs Multidimensional Cubes", "Hierarchies, KPIs & Partitions", "MDX & DAX Calculation Essentials"] },
            { title: "SSRS Enterprise Reporting & Capstone", duration: "Week 7", topics: ["Matrix, Sub-reports & Parameterized Reports", "Role Security & Automated Subscriptions", "End-to-End Retail DWH Capstone"] }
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
            { title: "Power Query ETL & Connections", duration: "Week 1", topics: ["Connecting SQL, Excel, APIs & Folders", "Data Cleaning, Unpivot & Merge Queries", "Custom M Functions & Query Folding"] },
            { title: "Data Modeling & Star Schema", duration: "Week 2", topics: ["Fact vs Dimension Tables & Cardinality", "Date Tables & Relationship Filtering", "Model Size & Performance Optimization"] },
            { title: "DAX Mastery & Business KPIs", duration: "Weeks 3–4", topics: ["Filter Context vs Row Context", "CALCULATE, Time Intelligence & YoY Growth", "Variables, Ranking & Dynamic Measures"] },
            { title: "Storytelling, RLS & Service Governance", duration: "Week 5", topics: ["Executive UX Dashboard Design & Bookmarks", "Workspaces, Gateways & Row-Level Security", "Finance & Sales Analytics Capstone"] }
        ]
    },
    {
        id: 9,
        title: "Azure, AWS & GCP Cloud",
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
            { title: "AWS Core Architecture", duration: "Weeks 1–4", topics: ["AWS IAM, VPC Peering, EC2, ALB & S3", "RDS, DynamoDB, Lambda & API Gateway", "CloudFront & CloudWatch Security"] },
            { title: "Microsoft Azure Enterprise Cloud", duration: "Weeks 5–7", topics: ["Entra ID, VNet, VMSS & App Services", "Azure Blob Storage, Key Vault & Azure SQL", "Azure Functions & AKS Essentials"] },
            { title: "Google Cloud Platform (GCP)", duration: "Weeks 8–10", topics: ["GCP IAM, VPC, Compute Engine & GKE", "Cloud Storage, Cloud Run & Pub/Sub", "Cloud Monitoring & Global Load Balancing"] },
            { title: "Multi-Cloud IaC & Migration Capstone", duration: "Weeks 11–12", topics: ["Multi-Cloud Terraform Provisioning", "Hybrid Identity & Cost Governance (FinOps)", "Enterprise Architecture Design Defense"] }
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
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2074&auto=format&fit=crop",
        overview: "Architect high-throughput Medallion (Bronze/Silver/Gold) Lakehouse pipelines with Apache Spark, Delta Lake ACID transactions, Structured Streaming, and Unity Catalog governance.",
        highlights: [
            "Distributed PySpark & Spark SQL transformations at petabyte scale",
            "Delta Lake MERGE, Time Travel, Liquid Clustering & Z-Ordering",
            "Auto Loader, Structured Streaming & Delta Live Tables (DLT)",
            "Databricks Workflows orchestration & Spark UI performance tuning"
        ],
        modules: [
            { title: "Databricks Architecture & Spark Core", duration: "Weeks 1–2", topics: ["Clusters, Photon Engine & DBFS", "PySpark DataFrames, Transformations & UDFs", "Spark Execution Plans, Shuffles & Partitioning"] },
            { title: "Delta Lake & Medallion Engineering", duration: "Weeks 3–4", topics: ["ACID Transactions, Schema Evolution & Time Travel", "Bronze-Silver-Gold CDC MERGE Pipelines", "Optimization: Liquid Clustering & Vacuum"] },
            { title: "Streaming, DLT & Unity Catalog", duration: "Weeks 5–6", topics: ["Auto Loader Incremental File Ingestion", "Delta Live Tables & Data Quality Expectations", "Unity Catalog Governance, Lineage & ACLs"] },
            { title: "Production Workflows & Tuning", duration: "Week 7", topics: ["Databricks Workflows & Asset Bundles", "Spark UI Bottleneck & Skew Troubleshooting", "Real-Time Streaming Lakehouse Capstone"] }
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
            { title: "Data Ingestion & Connectors", duration: "Week 1", topics: ["Workspace Setup & Data Import Pipelines", "Zoho CRM, Books & Cloud Drive Sync", "Data Types, Blending & Lookup Modeling"] },
            { title: "Transformations & SQL Query Tables", duration: "Week 2", topics: ["Formula Columns & Aggregate Formulas", "SQL Query Tables & Custom Views", "Cleaning & Automated Sync Schedules"] },
            { title: "Visualizations, Zia & Dashboards", duration: "Weeks 3–3.5", topics: ["Pivot Views, KPI Widgets & Geo Charts", "Ask Zia Conversational Analytics & Alerts", "Executive Sales/Finance Dashboard Capstone"] }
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
            { title: "Azure Storage, Key Vault & SQL Basics", duration: "Weeks 1–2", topics: ["ADLS Gen2 Containers, ACLs & SAS/Managed Identity", "Azure SQL & Key Vault Secret Management", "Dimensional Modeling & SQL Tuning"] },
            { title: "Azure Data Factory (ADF)", duration: "Weeks 3–5", topics: ["Linked Services, Datasets & Copy Activity", "Mapping Data Flows, Parameters & Triggers", "Dynamic Watermark Incremental Ingestion"] },
            { title: "Azure Databricks & PySpark ETL", duration: "Weeks 6–8", topics: ["Mounting / Unity Catalog with ADLS Gen2", "PySpark & Spark SQL Transformations", "Delta Lake Upserts & Pipeline Optimization"] },
            { title: "Azure Synapse, Monitoring & Capstone", duration: "Weeks 9–10", topics: ["Synapse SQL Pools & Serverless Queries", "Azure Monitor, CI/CD with Azure DevOps/Git", "Enterprise Healthcare/Retail Capstone"] }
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
            { title: "AWS Core, IAM & S3 Data Lakes", duration: "Weeks 1–2", topics: ["IAM Roles, KMS Encryption & S3 Lifecycle", "Partitioning Strategies & Parquet/Iceberg Formats", "Python Boto3 & SQL Foundations"] },
            { title: "AWS Glue, Athena & Serverless ETL", duration: "Weeks 3–5", topics: ["Glue Crawlers, Catalog & PySpark Glue Jobs", "Amazon Athena SQL & Cost Optimization", "AWS Lambda Event-Driven Ingestion"] },
            { title: "Redshift Data Warehousing & Airflow", duration: "Weeks 6–8", topics: ["Redshift Serverless, Sort/Dist Keys & COPY", "Apache Airflow / MWAA DAG Orchestration", "Step Functions Workflow Automation"] },
            { title: "Kinesis Streaming & Capstone", duration: "Weeks 9–10", topics: ["Kinesis Data Streams & Firehose Ingestion", "CloudWatch Alerts & Glue Data Quality", "E-Commerce Clickstream Lakehouse Capstone"] }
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
            { title: "GCP Storage & BigQuery Mastery", duration: "Weeks 1–3", topics: ["GCS Buckets, IAM & Service Accounts", "BigQuery Architecture, Slots, Partitioning & Clustering", "SQL Optimization, Nested Fields & UDFs"] },
            { title: "Dataflow & Pub/Sub Streaming", duration: "Weeks 4–6", topics: ["Cloud Pub/Sub Topics & Subscriptions", "Apache Beam / Dataflow Transforms & Windows", "Streaming Ingestion into BigQuery"] },
            { title: "Dataproc Spark & Cloud Composer", duration: "Weeks 7–8", topics: ["Dataproc Clusters & Serverless PySpark", "Cloud Composer (Managed Airflow) DAGs", "Dataform & dbt on BigQuery Concepts"] },
            { title: "Governance, Security & Capstone", duration: "Weeks 9–10", topics: ["Dataplex Governance & PII Masking", "Cloud Monitoring & Cost Guardrails", "Real-Time FinTech Analytics Capstone"] }
        ]
    },
    {
        id: 15,
        title: "Fabrics (Microsoft Fabric)",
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
            { title: "Microsoft Fabric & OneLake Architecture", duration: "Weeks 1–2", topics: ["Capacities, Workspaces & Unified OneLake", "Delta-Parquet Storage & ADLS/S3 Shortcuts", "Lakehouse SQL Analytics Endpoint"] },
            { title: "Ingestion: Data Factory & Dataflows Gen2", duration: "Weeks 3–4", topics: ["Copy Jobs & Parameterized Pipelines", "Dataflows Gen2 M-Transforms into Lakehouse", "Medallion Bronze-Silver-Gold Design"] },
            { title: "Spark Notebooks & Fabric Warehouse", duration: "Week 5", topics: ["PySpark Notebooks & Delta Optimizations", "Fabric Data Warehouse Cross-DB T-SQL Queries", "KQL Databases & Real-Time Intelligence Intro"] },
            { title: "DirectLake BI, CI/CD & Capstone", duration: "Week 6", topics: ["Zero-Copy Power BI DirectLake Mode", "Deployment Pipelines & Workspace Git Integration", "End-to-End Enterprise Fabric Capstone"] }
        ]
    }
];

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
    { label: "Students Trained", value: "5000+" },
    { label: "Job Offers", value: "3500+" },
    { label: "Happy Couples", value: "1200+" },
    { label: "Retreats Held", value: "500+" }
];
