const jobs = [
  // =========================
  // IT JOBS
  // =========================

  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    domain: "IT",
    eligibility: ["BCA", "B.Tech", "MCA"],
    skills: ["HTML", "CSS", "JavaScript", "React"],
    experience: "0-2 years",
    salary: "₹4-7 LPA",
    workMode: "Hybrid",
    location: "Jaipur",
    workingHours: "10 AM - 7 PM",
    description:
      "Build responsive and interactive web applications using modern frontend technologies."
  },

  {
    id: 2,
    title: "Backend Developer",
    company: "CodeSphere Technologies",
    domain: "IT",
    eligibility: ["BCA", "B.Tech", "MCA"],
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    experience: "0-2 years",
    salary: "₹5-8 LPA",
    workMode: "Remote",
    location: "Bengaluru",
    workingHours: "9:30 AM - 6:30 PM",
    description:
      "Develop server-side applications, APIs and database integrations for web applications."
  },

  {
    id: 3,
    title: "Data Analyst",
    company: "Insight Analytics",
    domain: "IT",
    eligibility: ["BCA", "B.Sc", "B.Tech", "MCA"],
    skills: ["SQL", "Excel", "Python", "Power BI"],
    experience: "0-2 years",
    salary: "₹4-6 LPA",
    workMode: "Hybrid",
    location: "Gurugram",
    workingHours: "10 AM - 7 PM",
    description:
      "Analyze business data and create reports and dashboards to support decision making."
  },

  {
    id: 4,
    title: "UI/UX Designer",
    company: "PixelCraft Studio",
    domain: "IT",
    eligibility: ["B.Des", "BCA", "B.Tech", "MCA"],
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    experience: "0-2 years",
    salary: "₹3.5-6 LPA",
    workMode: "On-site",
    location: "Pune",
    workingHours: "10 AM - 7 PM",
    description:
      "Design user-friendly interfaces and experiences for websites and digital products."
  },

  // =========================
  // MARKETING JOBS
  // =========================

  {
    id: 5,
    title: "Digital Marketing Executive",
    company: "GrowthWave Media",
    domain: "Marketing",
    eligibility: ["BBA", "MBA", "Any Graduate"],
    skills: ["SEO", "Google Ads", "Google Analytics", "Content Marketing"],
    experience: "0-2 years",
    salary: "₹3-5 LPA",
    workMode: "Hybrid",
    location: "Jaipur",
    workingHours: "10 AM - 7 PM",
    description:
      "Plan and execute digital marketing campaigns to improve brand visibility and online growth."
  },

  {
    id: 6,
    title: "Content Writer",
    company: "CreativeEdge Media",
    domain: "Marketing",
    eligibility: ["BA", "BBA", "MBA", "Any Graduate"],
    skills: ["Content Writing", "SEO", "Research", "Copywriting"],
    experience: "0-2 years",
    salary: "₹2.5-5 LPA",
    workMode: "Remote",
    location: "Delhi",
    workingHours: "10 AM - 6 PM",
    description:
      "Create engaging and SEO-friendly content for websites, blogs and social media platforms."
  },

  {
    id: 7,
    title: "Social Media Manager",
    company: "BrandBuzz Agency",
    domain: "Marketing",
    eligibility: ["BBA", "MBA", "Any Graduate"],
    skills: ["Social Media", "Content Creation", "Analytics", "Canva"],
    experience: "1-3 years",
    salary: "₹3.5-6 LPA",
    workMode: "On-site",
    location: "Mumbai",
    workingHours: "10 AM - 7 PM",
    description:
      "Manage social media platforms, create content strategies and analyze audience engagement."
  },

  {
    id: 8,
    title: "Performance Marketing Specialist",
    company: "AdVantage Digital",
    domain: "Marketing",
    eligibility: ["BBA", "MBA", "Any Graduate"],
    skills: ["Google Ads", "Meta Ads", "Google Analytics", "SEO"],
    experience: "1-3 years",
    salary: "₹5-8 LPA",
    workMode: "Hybrid",
    location: "Gurugram",
    workingHours: "9:30 AM - 6:30 PM",
    description:
      "Manage paid advertising campaigns and optimize marketing performance using data and analytics."
  },

  // =========================
  // FINANCE JOBS
  // =========================

  {
    id: 9,
    title: "Financial Analyst",
    company: "FinCore Advisors",
    domain: "Finance",
    eligibility: ["B.Com", "BBA", "MBA", "CA"],
    skills: ["Excel", "Financial Modeling", "Financial Analysis", "SQL"],
    experience: "0-2 years",
    salary: "₹4-7 LPA",
    workMode: "Hybrid",
    location: "Mumbai",
    workingHours: "9:30 AM - 6:30 PM",
    description:
      "Analyze financial data, prepare reports and support business and investment decisions."
  },

  {
    id: 10,
    title: "Investment Analyst",
    company: "CapitalBridge Group",
    domain: "Finance",
    eligibility: ["B.Com", "BBA", "MBA", "CA"],
    skills: ["Financial Analysis", "Excel", "Market Research", "Financial Modeling"],
    experience: "1-3 years",
    salary: "₹5-9 LPA",
    workMode: "On-site",
    location: "Mumbai",
    workingHours: "9 AM - 6 PM",
    description:
      "Research financial markets and evaluate investment opportunities using financial analysis."
  },

  {
    id: 11,
    title: "Credit Analyst",
    company: "TrustFin Services",
    domain: "Finance",
    eligibility: ["B.Com", "BBA", "MBA"],
    skills: ["Financial Analysis", "Risk Analysis", "Excel", "Credit Assessment"],
    experience: "0-2 years",
    salary: "₹3.5-6 LPA",
    workMode: "On-site",
    location: "Delhi",
    workingHours: "9:30 AM - 6:30 PM",
    description:
      "Evaluate credit applications, analyze financial information and assess potential credit risks."
  },

  {
    id: 12,
    title: "Tax Associate",
    company: "Apex Tax Consultants",
    domain: "Finance",
    eligibility: ["B.Com", "M.Com", "CA"],
    skills: ["Taxation", "Excel", "Accounting", "GST"],
    experience: "0-2 years",
    salary: "₹3-5.5 LPA",
    workMode: "Hybrid",
    location: "Ahmedabad",
    workingHours: "10 AM - 7 PM",
    description:
      "Assist with tax preparation, accounting records and compliance-related activities."
  },

  // =========================
  // DESIGN JOBS
  // =========================

  {
    id: 13,
    title: "Graphic Designer",
    company: "DesignHive Studio",
    domain: "Design",
    eligibility: ["B.Des", "Any Graduate", "Diploma in Design"],
    skills: ["Photoshop", "Illustrator", "Canva", "Typography"],
    experience: "0-2 years",
    salary: "₹3-5 LPA",
    workMode: "Hybrid",
    location: "Jaipur",
    workingHours: "10 AM - 7 PM",
    description:
      "Create visual designs for digital campaigns, branding materials and social media."
  },

  {
    id: 14,
    title: "Product Designer",
    company: "InnovateLabs",
    domain: "Design",
    eligibility: ["B.Des", "BCA", "B.Tech", "Any Graduate"],
    skills: ["Figma", "UI/UX", "Prototyping", "User Research"],
    experience: "1-3 years",
    salary: "₹5-9 LPA",
    workMode: "Remote",
    location: "Bengaluru",
    workingHours: "10 AM - 7 PM",
    description:
      "Design digital products by combining user research, interaction design and visual design."
  },

  {
    id: 15,
    title: "Motion Graphics Designer",
    company: "FrameWorks Creative",
    domain: "Design",
    eligibility: ["B.Des", "Any Graduate", "Diploma in Design"],
    skills: ["After Effects", "Premiere Pro", "Animation", "Illustrator"],
    experience: "0-2 years",
    salary: "₹3.5-6 LPA",
    workMode: "On-site",
    location: "Mumbai",
    workingHours: "10 AM - 7 PM",
    description:
      "Create animated graphics, visual effects and motion-based content for digital platforms."
  },

  {
    id: 16,
    title: "Visual Designer",
    company: "CreativePixel Labs",
    domain: "Design",
    eligibility: ["B.Des", "Any Graduate", "Diploma in Design"],
    skills: ["Figma", "Branding", "Typography", "Visual Design"],
    experience: "0-2 years",
    salary: "₹3.5-6.5 LPA",
    workMode: "Hybrid",
    location: "Pune",
    workingHours: "10 AM - 7 PM",
    description:
      "Create visual concepts and brand experiences across digital products and marketing materials."
  }
];

export default jobs;