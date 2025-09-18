import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

// Enhanced mock data for the website
export const projects = [
  {
    id: "modern-urban-complex",
    title: "Modern Urban Complex",
    description:
      "A sustainable mixed-use development featuring residential, commercial, and office spaces with integrated green infrastructure.",
    category: "Mixed-Use",
    imageUrl: "/modern-urban-building.png",
    location: "Downtown District",
    year: "2023",
    client: "Urban Development Corp",
    area: "150,000 sq ft",
    status: "Completed",
    fullDescription:
      "This innovative mixed-use complex represents the future of urban living, combining residential, commercial, and office spaces in a single, cohesive design. The project emphasizes sustainability, community interaction, and modern architectural principles with LEED Platinum certification.",
  },
  {
    id: "residential-tower",
    title: "Residential Tower",
    description:
      "A luxury residential tower with panoramic city views, premium amenities, and sustainable design features.",
    category: "Residential",
    imageUrl: "/modern-residential-tower.png",
    location: "Midtown",
    year: "2023",
    client: "Luxury Living LLC",
    area: "200,000 sq ft",
    status: "Completed",
    fullDescription:
      "This 40-story residential tower redefines luxury living with its sleek design, premium amenities, and breathtaking city views. Each unit is carefully designed to maximize natural light and provide residents with the ultimate urban living experience.",
  },
  {
    id: "corporate-headquarters",
    title: "Corporate Headquarters",
    description:
      "A state-of-the-art corporate headquarters designed for collaboration, innovation, and employee wellbeing.",
    category: "Commercial",
    imageUrl: "/modern-corporate-hq.png",
    location: "Business District",
    year: "2022",
    client: "Tech Innovations Inc",
    area: "300,000 sq ft",
    status: "Completed",
    fullDescription:
      "This cutting-edge corporate headquarters embodies the client's commitment to innovation and collaboration. The design features flexible workspaces, advanced technology integration, and sustainable building practices.",
  },
  {
    id: "wellness-retreat",
    title: "Nature Wellness Retreat",
    description:
      "A serene wellness retreat that harmoniously blends with the natural landscape, promoting health and mindfulness.",
    category: "Hospitality",
    imageUrl: "/nature-wellness-retreat.png",
    location: "Mountain Valley",
    year: "2022",
    client: "Wellness Resorts Group",
    area: "75,000 sq ft",
    status: "Completed",
    fullDescription:
      "This wellness retreat is designed to provide guests with a transformative experience in nature. The architecture seamlessly integrates with the surrounding landscape, creating spaces for relaxation, meditation, and rejuvenation.",
  },
  {
    id: "innovation-hub",
    title: "Innovation Hub",
    description:
      "A dynamic space designed to foster creativity, technological advancement, and interdisciplinary collaboration.",
    category: "Educational",
    imageUrl: "/innovation-hub-modern.png",
    location: "Tech Campus",
    year: "2021",
    client: "Future Tech University",
    area: "120,000 sq ft",
    status: "Completed",
    fullDescription:
      "This innovation hub serves as a catalyst for technological advancement and creative collaboration. The design features flexible spaces, state-of-the-art laboratories, and areas specifically designed to encourage interdisciplinary interaction.",
  },
  {
    id: "sustainable-housing",
    title: "Sustainable Housing Complex",
    description:
      "An eco-friendly residential complex featuring renewable energy systems and sustainable building materials.",
    category: "Residential",
    imageUrl: "/sustainable-building.png",
    location: "Green Valley",
    year: "2024",
    client: "EcoLiving Developments",
    area: "180,000 sq ft",
    status: "In Progress",
    fullDescription:
      "This sustainable housing complex sets new standards for eco-friendly residential development. Featuring solar panels, rainwater harvesting, and locally sourced materials, it provides comfortable living while minimizing environmental impact.",
  },
]

export const blogPosts = [
  {
    id: "sustainable-architecture-trends",
    title: "Sustainable Architecture: Trends Shaping the Future",
    excerpt:
      "Explore the latest trends in sustainable architecture and how they're transforming the built environment for a greener tomorrow.",
    content: "Full blog post content would go here...",
    date: "2024-03-15",
    category: "Sustainability",
    readTime: "8 min read",
    tags: ["Green Building", "LEED", "Renewable Energy", "Climate Change"],
    author: {
      name: "Sarah Johnson",
      imageUrl: "/professional-woman-architect.png",
      bio: "Principal Architect with 15+ years in sustainable design",
    },
    imageUrl: "/sustainable-building.png",
  },
  {
    id: "urban-planning-challenges",
    title: "Urban Planning in the 21st Century: Challenges and Solutions",
    excerpt:
      "Examining the complex challenges facing modern urban planners and innovative solutions being implemented worldwide to create livable cities.",
    content: "Full blog post content would go here...",
    date: "2024-03-10",
    category: "Urban Planning",
    readTime: "12 min read",
    tags: ["Smart Cities", "Transportation", "Housing", "Infrastructure"],
    author: {
      name: "Michael Chen",
      imageUrl: "/professional-man-urban-planner.jpg",
      bio: "Urban Planning Director specializing in smart city development",
    },
    imageUrl: "/urban-planning-aerial-view.png",
  },
  {
    id: "biophilic-design-principles",
    title: "Biophilic Design: Bringing Nature into Architecture",
    excerpt:
      "Discover how biophilic design principles are being used to create healthier, more productive spaces that connect people with nature.",
    content: "Full blog post content would go here...",
    date: "2024-03-05",
    category: "Design",
    readTime: "6 min read",
    tags: ["Biophilic Design", "Wellness", "Natural Light", "Indoor Plants"],
    author: {
      name: "Emily Rodriguez",
      imageUrl: "/professional-interior-designer.png",
      bio: "Interior Design Lead focused on human-centered design",
    },
    imageUrl: "/biophilic-design.jpg",
  },
  {
    id: "future-of-mixed-use-development",
    title: "The Future of Mixed-Use Development",
    excerpt:
      "How mixed-use developments are reshaping urban landscapes and creating more vibrant, walkable communities.",
    content: "Full blog post content would go here...",
    date: "2024-02-28",
    category: "Urban Planning",
    readTime: "10 min read",
    tags: ["Mixed-Use", "Community Design", "Walkability", "Transit-Oriented"],
    author: {
      name: "Michael Chen",
      imageUrl: "/professional-man-urban-planner.jpg",
      bio: "Urban Planning Director specializing in smart city development",
    },
    imageUrl: "/modern-urban-building.png",
  },
  {
    id: "adaptive-reuse-architecture",
    title: "Adaptive Reuse: Breathing New Life into Old Buildings",
    excerpt:
      "Exploring the art and science of transforming existing structures for modern use while preserving historical character.",
    content: "Full blog post content would go here...",
    date: "2024-02-20",
    category: "Design",
    readTime: "9 min read",
    tags: ["Adaptive Reuse", "Historic Preservation", "Renovation", "Sustainability"],
    author: {
      name: "Sarah Johnson",
      imageUrl: "/professional-woman-architect.png",
      bio: "Principal Architect with 15+ years in sustainable design",
    },
    imageUrl: "/completed-modern-building-architecture-exterior.jpg",
  },
  {
    id: "wellness-architecture",
    title: "Designing for Wellness: Architecture's Role in Mental Health",
    excerpt:
      "Understanding how thoughtful architectural design can promote mental health and wellbeing in our daily environments.",
    content: "Full blog post content would go here...",
    date: "2024-02-15",
    category: "Design",
    readTime: "7 min read",
    tags: ["Wellness Design", "Mental Health", "Natural Light", "Stress Reduction"],
    author: {
      name: "Emily Rodriguez",
      imageUrl: "/professional-interior-designer.png",
      bio: "Interior Design Lead focused on human-centered design",
    },
    imageUrl: "/nature-wellness-retreat.png",
  },
]

export const services = [
  {
    title: "Architectural Design",
    description:
      "Comprehensive architectural design services from concept to completion, tailored to your unique vision and requirements.",
    longDescription:
      "Our architectural design services encompass the full spectrum of the design process. We begin with in-depth client consultations and site analysis to understand the unique requirements and context of each project. Our conceptual designs explore multiple approaches to address your needs while pushing creative boundaries.",
  },
  {
    title: "Interior Design",
    description:
      "Creating functional and beautiful interior spaces that reflect your style and enhance your daily experience.",
    longDescription:
      "Our interior design approach creates seamless experiences where architecture and interiors work in harmony. We develop comprehensive interior concepts that address spatial planning, material palettes, custom furnishings, lighting design, and acoustic considerations.",
  },
  {
    title: "Urban Planning",
    description:
      "Strategic planning and design of urban spaces to create sustainable, livable communities for the future.",
    longDescription:
      "Our urban planning services address the complex challenges of creating successful places at neighborhood and district scales. We develop master plans that establish clear frameworks for development while maintaining flexibility for evolution over time.",
  },
  {
    title: "Sustainability Consulting",
    description:
      "Expert guidance on sustainable building practices, green certifications, and environmental impact reduction.",
    longDescription:
      "Sustainability is fundamental to our design philosophy rather than an add-on consideration. Our integrated approach begins in the earliest design phases with site-responsive strategies, building orientation, and passive systems.",
  },
]

export const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Principal Architect",
    bio: "With over 15 years of experience in sustainable architecture, Sarah leads our design team with a focus on innovative and environmentally conscious solutions.",
    imageUrl: "/professional-woman-architect.png",
    socialLinks: {
      linkedin: "https://linkedin.com/in/sarahjohnson",
      email: "sarah@archiform.com",
    },
  },
  {
    name: "Michael Chen",
    role: "Urban Planning Director",
    bio: "Michael brings expertise in urban planning and smart city development, helping create sustainable communities that enhance quality of life.",
    imageUrl: "/professional-man-urban-planner.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com/in/michaelchen",
      twitter: "https://twitter.com/michaelchen",
      email: "michael@archiform.com",
    },
  },
  {
    name: "Emily Rodriguez",
    role: "Interior Design Lead",
    bio: "Emily specializes in creating beautiful, functional interior spaces that reflect our clients' personalities and enhance their daily lives.",
    imageUrl: "/professional-interior-designer.png",
    socialLinks: {
      linkedin: "https://linkedin.com/in/emilyrodriguez",
      email: "emily@archiform.com",
    },
  },
]

export const jobOpenings = [
  {
    title: "Senior Project Architect",
    location: "Chicago, IL",
    type: "Full-time",
    description:
      "We're seeking an experienced Project Architect to lead design teams on complex projects from concept through construction. The ideal candidate will have 8+ years of experience, strong technical skills, and excellent client communication abilities.",
    requirements: [
      "Professional architecture degree and license",
      "8+ years of professional experience",
      "Experience leading project teams and coordinating consultants",
      "Proficiency in Revit, AutoCAD, and visualization software",
      "Strong technical knowledge of building systems and construction methods",
      "Excellent design sensibility and problem-solving skills",
      "LEED accreditation preferred",
    ],
    applicationUrl: "#",
  },
  {
    title: "Architectural Designer",
    location: "Boston, MA",
    type: "Full-time",
    description:
      "We're looking for a talented Architectural Designer to join our creative team. This role will involve developing design concepts, producing presentation materials, and contributing to all phases of the design process.",
    requirements: [
      "Professional architecture degree (M.Arch preferred)",
      "2-5 years of professional experience",
      "Strong design portfolio demonstrating conceptual thinking",
      "Excellent visual communication skills",
      "Proficiency in Rhino, Revit, and Adobe Creative Suite",
      "Experience with parametric design tools a plus",
      "Collaborative mindset and ability to work in multidisciplinary teams",
    ],
    applicationUrl: "#",
  },
  {
    title: "Sustainability Specialist",
    location: "Seattle, WA",
    type: "Full-time",
    description:
      "We're seeking a Sustainability Specialist to integrate environmental strategies across our projects and advance our firm's sustainability initiatives. This role will involve energy modeling, materials research, and collaboration with design teams.",
    requirements: [
      "Degree in architecture, engineering, or environmental design",
      "3+ years of experience in sustainable design",
      "LEED AP BD+C certification",
      "Experience with energy modeling software",
      "Knowledge of sustainable building systems and materials",
      "Understanding of green building certification systems",
      "Excellent communication and collaboration skills",
    ],
    applicationUrl: "#",
  },
]
