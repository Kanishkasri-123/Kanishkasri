export const ENROLLMENT_FEE_INR = 499;

export const courses = [
    {
        id: 1,
        title: "Full Stack Development",
        tech: ["React", "Node.js", "MongoDB", "Express"],
        duration: "6 Months",
        level: "Beginner to Advanced",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Cloud Computing & DevOps",
        tech: ["AWS", "Docker", "Kubernetes", "Terraform"],
        duration: "4 Months",
        level: "Intermediate",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.9,
        reviews: 89,
        image: "/images/it/cloud-devops.png"
    },
    {
        id: 3,
        title: "Data Science & AI",
        tech: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
        duration: "5 Months",
        level: "Advanced",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.7,
        reviews: 156,
        image: "/images/it/ai-data.png"
    },
    {
        id: 4,
        title: "Cybersecurity Expert",
        tech: ["Ethical Hacking", "Network Security", "Linux", "Python"],
        duration: "6 Months",
        level: "Intermediate - Advanced",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.8,
        reviews: 94,
        image: "/images/it/cyber-security.png"
    },
    {
        id: 5,
        title: "Mobile App Development",
        tech: ["Flutter", "Dart", "Firebase", "iOS/Android"],
        duration: "4 Months",
        level: "Beginner",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.6,
        reviews: 210,
        image: "/images/it/mobile-dev.png"
    },
    {
        id: 6,
        title: "UI/UX Design Masterclass",
        tech: ["Figma", "Adobe XD", "Prototyping", "User Research"],
        duration: "3 Months",
        level: "Beginner",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.9,
        reviews: 340,
        image: "/images/it/ui-ux.png"
    },
    {
        id: 7,
        title: "MSBI (Microsoft Business Intelligence)",
        tech: ["SSIS", "SSRS", "SSAS", "SQL Server"],
        duration: "2 Months (Fast-Track)",
        level: "Intermediate",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.7,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 8,
        title: "Power BI",
        tech: ["Power BI Desktop", "DAX", "Power Query", "Data Modeling"],
        duration: "2 Months (Fast-Track)",
        level: "Beginner to Advanced",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.9,
        reviews: 215,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
        id: 9,
        title: "Azure & AWS Cloud",
        tech: ["Microsoft Azure", "AWS", "Cloud Architecture", "DevOps"],
        duration: "2 Months (Fast-Track)",
        level: "Intermediate",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.8,
        reviews: 173,
        image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 10,
        title: "Databricks",
        tech: ["Apache Spark", "Delta Lake", "PySpark", "MLflow"],
        duration: "2 Months (Fast-Track)",
        level: "Advanced",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.8,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2074&auto=format&fit=crop"
    },
    {
        id: 11,
        title: "Zoho Analytics",
        tech: ["Zoho Analytics", "Dashboards", "Reports", "Data Blending"],
        duration: "2 Months (Fast-Track)",
        level: "Beginner",
        priceInr: ENROLLMENT_FEE_INR,
        rating: 4.6,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop"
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
