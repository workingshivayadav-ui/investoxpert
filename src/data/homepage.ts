import type { HomepageData } from "@/types/homepage";

export const HOMEPAGE_STATIC_DATA: Omit<HomepageData, "generatedAtIso"> = {
  developers: [
    {
      id: "palm-olympia",
      name: "Palm Olympia",
      logoSrc: "/logos/palm-olympia.svg",
      width: 112,
      height: 44,
    },
    {
      id: "m3m",
      name: "M3M India",
      logoSrc: "/logos/m3m.svg",
      width: 82,
      height: 40,
    },
    {
      id: "lodha",
      name: "Lodha",
      logoSrc: "/logos/lodha.svg",
      width: 104,
      height: 22,
    },
    {
      id: "dlf",
      name: "DLF",
      logoSrc: "/logos/dlf.svg",
      width: 96,
      height: 34,
    },
    {
      id: "sobha",
      name: "Sobha Realty",
      logoSrc: "/logos/sobha.svg",
      width: 98,
      height: 34,
    },
    {
      id: "omaxe",
      name: "Omaxe",
      logoSrc: "/logos/omaxe.svg",
      width: 114,
      height: 32,
    },
    {
      id: "emaar",
      name: "Emaar India",
      logoSrc: "/logos/emaar.svg",
      width: 78,
      height: 34,
    },
  ],

  projects: [
    {
      id: "samsara-vilasa-2",
      title: "Samsara Vilasa 2.0",
      location: "Sector 63, Gurgaon",
      city: "Gurgaon",
      price: "₹ 4.97 Cr*",
      config: "3,4 BHK",
      possession: "Possession: Dec 2027",
      incrementScore: "9.2/10",
      badge: "Luxury",
      categories: ["Newest", "Luxury", "Under construction"],
      developerName: "Adani Realty",
      developerBadgeSrc: "/logos/dev-adani.svg",
      image: "/images/project-samsara.webp",
      listingType: "Buy",
      propertyType: "Residential",
    },
    {
      id: "ace-the-nest-noida",
      title: "Ace The Nest Noida",
      location: "Sector 22A, Greater Noida",
      city: "Noida",
      price: "₹ 55 Lakhs*",
      config: "1 BHK residences",
      possession: "Possession: Dec 2026",
      incrementScore: "9.5/10",
      badge: "New Launch",
      categories: ["Newest", "Highest ROI", "Under construction"],
      developerName: "ACE Group",
      developerBadgeSrc: "/logos/dev-ace.png",
      image: "/images/project-ace.webp",
      listingType: "Buy",
      propertyType: "Residential",
    },
    {
      id: "m3m-capital-gurgaon",
      title: "M3M Capital Gurgaon",
      location: "Sector 113, Gurugram",
      city: "Gurgaon",
      price: "₹ 2.93 Cr*",
      config: "2,4 BHK residences",
      possession: "Possession: Dec 2026",
      incrementScore: "9.8/10",
      badge: "Premium",
      categories: ["Newest", "Highest ROI", "Luxury", "Ready To Move"],
      developerName: "M3M",
      developerBadgeSrc: "/logos/m3m.svg",
      image: "/images/project-m3m.webp",
      listingType: "Buy",
      propertyType: "Residential",
    },
    {
      id: "emaar-urban-oasis",
      title: "Emaar Urban Oasis",
      location: "Sector 71, Gurgaon",
      city: "Gurgaon",
      price: "₹ 4 Cr*",
      config: "3,4 BHK residences",
      possession: "Possession: Dec 2027",
      incrementScore: "9.5/10",
      badge: "High ROI",
      categories: ["Newest", "Highest ROI", "Ready To Move"],
      developerName: "Emaar",
      developerBadgeSrc: "/logos/m3m.svg",
      image: "/images/project-emaar.webp",
      listingType: "Buy",
      propertyType: "Residential",
    },
  ],

  cities: [
    {
      id: "gurgaon",
      name: "Gurgaon",
      avgPrice: "₹ 16,500",
      image: "/images/city-gurgaon.webp",
    },
    {
      id: "noida",
      name: "Noida",
      avgPrice: "₹ 6,250",
      image: "/images/city-noida.webp",
    },
    {
      id: "pune",
      name: "Pune",
      avgPrice: "₹ 9,200",
      image: "/images/city-pune.webp",
    },
    {
      id: "mumbai",
      name: "Mumbai",
      avgPrice: "₹ 27,000",
      image: "/images/city-mumbai.webp",
    },
    {
      id: "bangalore",
      name: "Bangalore",
      avgPrice: "₹ 11,000",
      image: "/images/city-bangalore.webp",
    },
  ],

  insights: [
    {
      id: "regional-plan-2041",
      tag: "Market Insights",
      title: "Regional Plan 2041: A New Era for NCR",
      excerpt: "Featured by United News of India...",
      image: "/images/insight-1.webp",
      publicationName: "United News of India",
      publicationLogo: "/logos/pub-uni.png",
      readTime: "4 min read",
      fullSummary:
        "Realtors and urban planners view NCR's Regional Plan 2041 as a transformative framework accelerating transit-oriented development, logistics corridors, and sustainable residential hubs across Gurgaon, Noida, and Greater Noida.",
    },
    {
      id: "what-determines-returns",
      tag: "Market Insights",
      title: "What Really Determines Real Estate Returns Today",
      excerpt:
        "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
      image: "/images/insight-2.webp",
      publicationName: "Outlook",
      publicationLogo: "/logos/pub-outlook.png",
      readTime: "5 min read",
      fullSummary:
        "Infrastructure catalysts such as expressways, metro expansions, and international airport corridors have outperformed speculative micro-markets over five-year holding horizons, delivering consistent capital appreciation and rental yields.",
    },
    {
      id: "jewar-airport-yamuna",
      tag: "Market Insights",
      title:
        "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
      excerpt:
        "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment",
      image: "/images/insight-3.webp",
      publicationName: "News18",
      publicationLogo: "/logos/pub-news18.png",
      readTime: "6 min read",
      fullSummary:
        "According to InvestoXpert Advisory research, plotted developments and Grade-A residential projects along the Yamuna Expressway witnessed rapid value appreciation driven by Noida International Airport connectivity and Film City development.",
    },
    {
      id: "north-chennai-momentum",
      tag: "Market Insights",
      title: "North Chennai's New Momentum",
      excerpt:
        "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
      image: "/images/insight-4.webp",
      publicationName: "Times Property",
      publicationLogo: "/logos/pub-times.png",
      readTime: "4 min read",
      fullSummary:
        "With improved port connectivity, metro corridors, and integrated township developments, North Chennai is drawing first-time homebuyers and long-term yield investors seeking value-driven urban growth.",
    },
  ],

  awards: [
    {
      id: "et-now-iconic",
      tag: "Award",
      title: "Excellent Iconic Real Estate Consultancy",
      subtitle: "Awarded at ET Now Business Conclave & Awards",
      source: "Economic Times",
      image: "/images/award-1.webp",
    },
    {
      id: "et-leadership-2025",
      tag: "Award",
      title: "Excellence in Real Estate Consultancy (2025)",
      subtitle: "Awarded in ET Leadership Excellence Awards (North)",
      source: "Media Coverage",
      image: "/images/award-2.webp",
    },
    {
      id: "et-proptech-2025",
      tag: "Award",
      title: "Emerging Proptech Brand of the Year",
      subtitle: "Awarded at ET Young Industry Leaders Awards 2025",
      source: "Economic Times",
      image: "/images/award-3.webp",
    },
    {
      id: "times-realty-2024",
      tag: "Media Coverage",
      title: "Excellence in Real Estate Advisory Services (2024)",
      subtitle: "Awarded in Times Realty & Infrastructure Conclave",
      source: "Times Group",
      sourceIcon: "/logos/award-times-icon.png",
      image: "/images/award-4.webp",
    },
  ],

  whyFeatures: [
    {
      id: "verified-network",
      title: "Verified Network",
      description:
        "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
      iconBg: "#FCE4EB",
      iconColor: "#E51A4B",
      iconType: "shield",
    },
    {
      id: "strategic-advisory",
      title: "Strategic Advisory",
      description:
        "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      iconType: "rupee",
    },
    {
      id: "research-led-insights",
      title: "Research-Led Insights",
      description:
        "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance",
      iconBg: "#E0F2FE",
      iconColor: "#0284C7",
      iconType: "trend",
    },
    {
      id: "end-to-end-assistance",
      title: "End-to-End Assistance",
      description:
        "From property selection to post-sales support, we stay with you throughout your investment journey.",
      iconBg: "#FEF3C7",
      iconColor: "#D97706",
      iconType: "handshake",
    },
  ],

  offices: [
    {
      id: "noida-hq",
      city: "Noida HQ",
      type: "Head Office",
      address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-noida.webp",
      mapsQuery: "Riana Aurelia Sector 136 Noida",
    },
    {
      id: "gurgaon",
      city: "Gurgaon",
      type: "Experience Centre",
      address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-gurgaon.webp",
      mapsQuery: "JMD Megapolis Sector 48 Gurugram",
    },
    {
      id: "dubai",
      city: "Dubai",
      type: "Experience Centre",
      address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-dubai.webp",
      mapsQuery: "Conrad Business Towers Sheikh Zayed Road Dubai",
    },
    {
      id: "mumbai",
      city: "Mumbai (Thane West)",
      type: "Experience Centre",
      address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-mumbai.webp",
      mapsQuery: "Lodha Supremus Kolshet Road Thane West",
    },
    {
      id: "pune",
      city: "Pune",
      type: "Head Office",
      address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-pune.webp",
      mapsQuery: "Nyati Emporious Baner Pune",
    },
    {
      id: "bangalore",
      city: "Bangalore",
      type: "Head Office",
      address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-bangalore.webp",
      mapsQuery: "HRBR Layout 3rd Block Bengaluru",
    },
    {
      id: "hyderabad",
      city: "Hyderabad",
      type: "Head Office",
      address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-hyderabad.webp",
      mapsQuery: "Manjeera Trinity Corporate Kukatpally Hyderabad",
    },
    {
      id: "kolkata",
      city: "Kolkata",
      type: "Head Office",
      address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
      hours: "Mon - Fri: 9:30 AM - 6:30 PM",
      phone: "+91 98800 83870",
      email: "info@investoxpert.com",
      image: "/images/presence-kolkata.webp",
      mapsQuery: "Mani Casadona Newtown Kolkata",
    },
  ],

  testimonials: [
    {
      id: "rahul-nisha",
      name: "Rahul & Nisha Malhotra,",
      subtitle: "Homebuyers, Noida",
      locationLabel: "Noida",
      quote:
        "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure..",
      image: "/images/testimonial-1.webp",
      duration: "2:45",
    },
    {
      id: "vikram-mehta",
      name: "Vikram Mehta",
      subtitle: "Homebuyer, Mumbai",
      locationLabel: "Mumbai",
      quote:
        "From shortlisting Grade-A projects in Thane West to negotiating clear payment milestones, InvestoXpert gave our family complete clarity and peace of mind.",
      image: "/images/testimonial-2.webp",
      duration: "3:12",
    },
    {
      id: "rahul-sharma",
      name: "Rahul Sharma",
      subtitle: "Investor, Gurugram",
      locationLabel: "Gurugram",
      quote:
        "Their data-backed comparison across Dwarka Expressway and Golf Course Extension helped us lock in a high-appreciation residence effortlessly.",
      image: "/images/testimonial-3.webp",
      duration: "2:18",
    },
    {
      id: "rajeev-mehta",
      name: "Rajeev Mehta",
      subtitle: "Homebuyer, Pune",
      locationLabel: "Pune",
      quote:
        "Seamless site visits, transparent documentation checks, and dedicated loan assistance made our Pune home purchase genuinely stress-free.",
      image: "/images/testimonial-4.webp",
      duration: "2:54",
    },
  ],

  events: [
    {
      id: "mappic-2025",
      title: "MAPPIC 2025",
      city: "Delhi",
      attendees: "150+ Attendees",
      image: "/images/event-mappic.webp",
    },
    {
      id: "property-expo",
      title: "INVESTOXPERT PROPERTY EXPO",
      city: "Noida",
      attendees: "350+ Attendees",
      image: "/images/event-expo.webp",
    },
    {
      id: "maha-property-day-2024",
      title: "MAHA PROPERTY DAY 2024",
      city: "Noida",
      attendees: "500+ Attendees",
      image: "/images/event-maha-2024.webp",
    },
    {
      id: "maha-property-day",
      title: "MAHA PROPERTY DAY",
      city: "Noida",
      attendees: "500+ Attendees",
      image: "/images/event-maha.webp",
    },
  ],

  journeySteps: [
    {
      number: "01",
      title: "Select Property",
      subtitle: "Find Your Perfect Match",
      description:
        "Browse verified properties and choose the one that fits your needs and budget.",
      image: "/images/step-1.webp",
      iconType: "search",
    },
    {
      number: "02",
      title: "Meet Our Expert",
      subtitle: "Guidance Every Step Of The Way",
      description:
        "Get expert advice to help you make the right decision with confidence.",
      image: "/images/step-2.webp",
      iconType: "expert",
    },
    {
      number: "03",
      title: "Visit Property",
      subtitle: "See It For Yourself",
      description:
        "Schedule a visit and experience the property firsthand before making your choice.",
      image: "/images/step-3.webp",
      iconType: "visit",
    },
    {
      number: "04",
      title: "Loan Assistance",
      subtitle: "Easy Financing Options",
      description:
        "We help you find the right home loan with guidance throughout the process.",
      image: "/images/step-4.webp",
      iconType: "loan",
    },
    {
      number: "05",
      title: "Book Your Home",
      subtitle: "Make It Yours",
      description:
        "Complete the paperwork with our support and book your new home.",
      image: "/images/step-5.webp",
      iconType: "book",
    },
    {
      number: "06",
      title: "Customer Support",
      subtitle: "We're Here for You",
      description:
        "Even after your purchase, we're here to help with any questions or assistance you need.",
      image: "/images/step-6.webp",
      iconType: "support",
    },
  ],

  coreValues: [
    {
      id: "integrity",
      title: "INTEGRITY",
      description:
        "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
      iconType: "integrity",
    },
    {
      id: "accountability",
      title: "ACCOUNTABILITY",
      description:
        "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
      iconType: "accountability",
    },
    {
      id: "commitment",
      title: "CLIENT COMMITMENT",
      description:
        "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
      iconType: "commitment",
    },
    {
      id: "excellence",
      title: "EXCELLENCE",
      description:
        "We continuously raise our standards and strive for exceptional execution in everything we do.",
      iconType: "excellence",
    },
  ],

  faqs: [
    {
      id: "faq-1",
      question: "How does InvestoXpert help me choose the right property?",
      answer:
        "Our advisors evaluate your budget, investment horizon, preferred micro-markets, and builder track records using proprietary Increment Score analytics—narrowing down RERA-verified Grade-A properties tailored to your goals.",
    },
    {
      id: "faq-2",
      question: "Do you charge any fees for consultation?",
      answer:
        "No. Initial property advisory, project shortlisting, site visits, and home loan coordination are completely free of charge for homebuyers and investors.",
    },
    {
      id: "faq-3",
      question: "Can I get expert guidance for NRI investments?",
      answer:
        "Yes. We have dedicated NRI advisory desks across India and our Dubai Experience Centre to handle virtual site tours, FEMA compliance, POA documentation, and end-to-end portfolio management.",
    },
    {
      id: "faq-4",
      question: "How do I schedule a site visit or consultation?",
      answer:
        "Click any 'Contact Us', 'Schedule a Free Consultation', or 'Book Appointment' button on this page, or call our advisory desk directly at +91 98800 83870 to pick a date and city.",
    },
    {
      id: "faq-5",
      question: "What documents are required to book a property?",
      answer:
        "Typically you will need PAN Card, Aadhaar Card / Passport (for NRIs), address proof, recent photographs, and a booking cheque/RTGS reference. Our team assists with every step of the paperwork.",
    },
  ],
};
