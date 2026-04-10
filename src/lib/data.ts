import type {
  SiteConfig,
  NavLink,
  Service,
  PortfolioProject,
  ProcessStep,
  Stat,
  Testimonial,
  Value,
} from "@/types";

export const siteConfig: SiteConfig = {
  name: "Sequoia Landscape Solutions",
  tagline: "Hyderabad's only landscape design studio.",
  phone: "+91 94590 47777",
  phoneFormatted: "+919459047777",
  email: "info@sequoialandscapesolutions.com",
  address: "Plot No. 255, Prasanth Hills, Raidurgam, Hyderabad — 500032",
  mapUrl: "https://maps.google.com/?q=Raidurgam+Hyderabad",
  social: {
    instagram: "https://instagram.com/sequoialandscapesolutions",
    facebook: "https://facebook.com/sequoialandscapesolutions",
    linkedin: "https://linkedin.com/company/sequoialandscapesolutions",
  },
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export const services: Service[] = [
  {
    id: "1",
    slug: "residential-landscaping",
    title: "Residential Landscaping",
    subtitle: "Private Homes & Villas",
    category: "Residential",
    shortDescription:
      "Bespoke outdoor environments for Hyderabad's finest private residences, from intimate courtyards to expansive estate gardens.",
    description:
      "We transform private outdoor spaces into living extensions of your home. Whether it is a villa in Jubilee Hills with a statement motor court, a Kokapet penthouse terrace garden, or a Narsingi farmhouse needing an immersive natural landscape — our approach begins with understanding how you live, not just how your space looks. We design with materials, light, water, and plants as a unified palette.",
    features: [
      "Master landscape planning & concept design",
      "Terrace & rooftop garden design",
      "Swimming pool surrounds & water features",
      "Outdoor lighting design",
      "Irrigation & drainage systems",
      "Seasonal planting & maintenance plans",
    ],
    icon: "residential",
    heroColor: "#2d4a2d",
    accentColor: "#7a9e6e",
    processSteps: [
      { title: "Site Visit & Lifestyle Consultation", description: "We visit your property and understand how you and your family use outdoor spaces — entertaining, morning yoga, children's play, or quiet retreat." },
      { title: "Concept Presentation", description: "We present two distinct design directions with mood boards, material samples, and plant palettes." },
      { title: "Design Development", description: "Once a direction is chosen, we develop detailed drawings, 3D visualisations, and material specifications." },
      { title: "Execution & Installation", description: "Our in-house team executes with precision, keeping you informed at every milestone." },
    ],
  },
  {
    id: "2",
    slug: "corporate-landscaping",
    title: "Corporate Landscaping",
    subtitle: "Offices & Tech Campuses",
    category: "Corporate",
    shortDescription:
      "Biophilic workspace environments that improve wellbeing, reduce stress, and make your campus the place people want to work.",
    description:
      "The most progressive companies in Hyderabad's HITEC City and Gachibowli corridors understand that the outdoor environment is a talent retention tool. We design corporate campus landscapes that integrate seamlessly with architecture, create meaningful breakout spaces, and bring nature into the daily work experience through biophilic design principles.",
    features: [
      "Campus master planning",
      "Biophilic design integration",
      "Courtyard & atrium gardens",
      "Outdoor meeting & breakout areas",
      "Green walls & vertical gardens",
      "Sustainable stormwater management",
    ],
    icon: "corporate",
    heroColor: "#1a3a3a",
    accentColor: "#4d8080",
    processSteps: [
      { title: "Stakeholder & Brand Brief", description: "Understanding your company culture, brand values, and how employees engage with outdoor spaces." },
      { title: "Campus Analysis", description: "Detailed site survey including sun paths, wind patterns, and pedestrian flow analysis." },
      { title: "Concept & Masterplan", description: "A comprehensive landscape masterplan aligned with your architectural intent." },
      { title: "Phased Execution", description: "Structured implementation to minimise disruption to ongoing operations." },
    ],
  },
  {
    id: "3",
    slug: "hospitality-landscaping",
    title: "Hospitality Landscaping",
    subtitle: "Hotels, Resorts & Clubs",
    category: "Hospitality",
    shortDescription:
      "Arrival experiences, pool decks, and outdoor dining environments that become the most photographed parts of your property.",
    description:
      "In hospitality, the outdoor environment is often the first and last thing a guest experiences. We design landscapes that make arrivals feel cinematic, pool decks feel like sanctuaries, and garden dining feel aspirational. From boutique resort properties in Shankarpally to hotel gardens near the Financial District, we understand that great hospitality landscape design drives guest satisfaction scores and social media presence simultaneously.",
    features: [
      "Arrival driveway & porte-cochère design",
      "Pool deck & recreational landscape",
      "Outdoor dining & event lawn design",
      "Water bodies, fountains & cascades",
      "Themed garden experiences",
      "Landscape maintenance programme",
    ],
    icon: "hospitality",
    heroColor: "#3a2a1a",
    accentColor: "#9e7a4d",
    processSteps: [
      { title: "Brand & Guest Experience Brief", description: "Understanding your hospitality brand, target guest profile, and desired outdoor experience." },
      { title: "Concept Development", description: "Creating a landscape narrative that extends your property's interior design language outdoors." },
      { title: "Technical Design", description: "Detailed construction drawings, plant schedules, and specifications for all elements." },
      { title: "Installation & Handover", description: "Expert execution with dedicated site supervision and post-installation care programme." },
    ],
  },
  {
    id: "4",
    slug: "real-estate-landscaping",
    title: "Real Estate Landscaping",
    subtitle: "Gated Communities & Apartments",
    category: "Real Estate",
    shortDescription:
      "Landscape design that becomes a marketing asset — transforming amenity areas into the key differentiator that sells units.",
    description:
      "For Hyderabad's leading developers building in Kokapet, Narsingi, Tellapur, and Kondapur, landscape design is no longer an afterthought — it is a sales tool. We work with developers from design development stage to create amenity landscapes that photograph beautifully for brochures, create genuine lifestyle value for residents, and contribute meaningfully to property valuations.",
    features: [
      "Amenity landscape design (clubhouse, pool, sports)",
      "Arrival & boulevard design",
      "Children's play areas",
      "Senior citizen garden spaces",
      "Branded landscape identity for master plans",
      "Landscape as per IGBC/LEED requirements",
    ],
    icon: "realestate",
    heroColor: "#2a2a3a",
    accentColor: "#6e6e9e",
    processSteps: [
      { title: "Developer Brief & Plot Analysis", description: "Understanding unit mix, target buyer profile, and how landscape can support pricing strategy." },
      { title: "Masterplan Landscape Design", description: "Comprehensive landscape design coordinated with architecture and civil teams." },
      { title: "Design Development & BOQ", description: "Detailed drawings, bill of quantities, and tender-ready documentation." },
      { title: "Site Supervision & QC", description: "On-site supervision to ensure quality execution matching design intent." },
    ],
  },
  {
    id: "5",
    slug: "farmhouse-landscaping",
    title: "Farmhouse Landscaping",
    subtitle: "Weekend Retreats & Farm Estates",
    category: "Farmhouse",
    shortDescription:
      "Wild yet considered landscapes for Hyderabad's farmhouse belt — Shankarpally, Chevella, and beyond.",
    description:
      "Farmhouse landscapes demand a different sensibility — more naturalistic, less manicured, but equally intentional. We work with large-acreage properties on the outskirts of Hyderabad to create landscapes that feel like they belong to the land. Native tree groves, natural swimming ponds, kitchen gardens, orchards, and wandering paths that make you forget the city exists.",
    features: [
      "Naturalistic planting design with native species",
      "Natural swimming ponds & water bodies",
      "Kitchen garden & orchard design",
      "Farm tracks & pathways",
      "Outdoor entertaining pavilions",
      "Wildlife habitat creation",
    ],
    icon: "farmhouse",
    heroColor: "#2a3a1a",
    accentColor: "#7a9e4d",
    processSteps: [
      { title: "Land & Ecology Assessment", description: "Understanding existing trees, topography, soil, water sources, and wildlife presence." },
      { title: "Vision & Zoning", description: "Establishing zones for different uses — productive, recreational, naturalistic, and structured." },
      { title: "Planting & Elements Design", description: "Selecting native and climate-appropriate species, and designing key landscape structures." },
      { title: "Phased Implementation", description: "Implementing in phases suited to the growing seasons and your usage patterns." },
    ],
  },
  {
    id: "6",
    slug: "landscape-maintenance",
    title: "Landscape Maintenance",
    subtitle: "Annual Care Programmes",
    category: "Maintenance",
    shortDescription:
      "Scheduled expert care to keep your landscape performing at the level it was designed — season after season.",
    description:
      "A great landscape design is only as good as its ongoing maintenance. Our annual maintenance programmes are designed to preserve and evolve your landscape through Hyderabad's challenging seasons — the intense summer heat, monsoon flooding risks, and cool winter growth windows. Our trained teams understand the specific requirements of every plant palette we design.",
    features: [
      "Monthly site visits by senior horticulturist",
      "Seasonal planting updates",
      "Irrigation system maintenance & calibration",
      "Fertilisation & soil health programme",
      "Pest & disease management",
      "Annual landscape audit & improvement report",
    ],
    icon: "maintenance",
    heroColor: "#1a2a1a",
    accentColor: "#6e9e6e",
    processSteps: [
      { title: "Landscape Audit", description: "A thorough assessment of your existing landscape health, identifying areas requiring intervention." },
      { title: "Customised Care Plan", description: "A month-by-month maintenance schedule tailored to your specific planting palette and site conditions." },
      { title: "Dedicated Team Assignment", description: "A consistent team assigned to your property who understand its specific requirements." },
      { title: "Quarterly Reviews", description: "Formal reviews with you to discuss landscape performance and upcoming seasonal changes." },
    ],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "1",
    slug: "the-residence-jubilee-hills",
    title: "The Residence",
    category: "Residential",
    year: "2024",
    location: "Jubilee Hills, Hyderabad",
    description:
      "A 4,800 sq ft villa landscape integrating a lap pool, motor court, and private garden rooms for a senior technology executive.",
    challenge:
      "Creating distinct garden zones across a narrow 4,800 sq ft plot while maintaining visual continuity and a sense of expansive space.",
    approach:
      "We used strong geometry contrasted with soft naturalistic planting — a formal motor court giving way to informal garden rooms, each with their own character.",
    tags: ["Villa", "Pool", "Formal Garden"],
    heroColor: "#1e3a2e",
    accentColor: "#4a6741",
    area: "4,800 sq ft",
    services: ["residential-landscaping"],
  },
  {
    id: "2",
    slug: "kokapet-sky-estate",
    title: "Kokapet Sky Estate",
    category: "Residential",
    year: "2024",
    location: "Kokapet, Hyderabad",
    description:
      "A 6,000 sq ft penthouse terrace transformed into a sky garden with native grasses, a water feature, and outdoor dining pavilion.",
    challenge:
      "Extreme wind exposure at height, structural load constraints, and creating intimacy in an expansive open space.",
    approach:
      "Structural planters with engineered lightweight growing medium, windbreak planting using ornamental grasses, and a pavilion that anchors the space.",
    tags: ["Terrace", "Sky Garden", "Water Feature"],
    heroColor: "#2e3a1e",
    accentColor: "#6e9e4d",
    area: "6,000 sq ft",
    services: ["residential-landscaping"],
  },
  {
    id: "3",
    slug: "meridian-tech-campus",
    title: "Meridian Tech Campus",
    category: "Corporate",
    year: "2023",
    location: "HITEC City, Hyderabad",
    description:
      "A 12-acre campus landscape for a mid-size tech company, centred around a biophilic courtyard and 300m walking trail.",
    challenge:
      "Transforming a largely concrete campus into a restorative natural environment without disrupting ongoing operations.",
    approach:
      "A phased approach over 18 months, beginning with the central courtyard as a demonstration space before rolling out across the campus.",
    tags: ["Campus", "Biophilic", "Corporate"],
    heroColor: "#1e2a3a",
    accentColor: "#4d6e8e",
    area: "12 acres",
    services: ["corporate-landscaping"],
  },
  {
    id: "4",
    slug: "palmera-resort-shankarpally",
    title: "Palmera Resort",
    category: "Hospitality",
    year: "2023",
    location: "Shankarpally, Hyderabad",
    description:
      "Complete landscape design for a 3-acre boutique resort — arrival garden, infinity pool terrace, and outdoor event lawn.",
    challenge:
      "Creating distinct zones for arrival drama, relaxation, and event use within a compact 3-acre footprint.",
    approach:
      "A strong arrival axis leading to a plateau pool terrace, with the event lawn tucked into a naturally sheltered hollow.",
    tags: ["Resort", "Pool", "Events"],
    heroColor: "#3a2a1a",
    accentColor: "#9e7a4d",
    area: "3 acres",
    services: ["hospitality-landscaping"],
  },
  {
    id: "5",
    slug: "verdana-gated-community",
    title: "Verdana Community",
    category: "Real Estate",
    year: "2022",
    location: "Narsingi, Hyderabad",
    description:
      "Amenity landscape for a 320-unit luxury gated community — clubhouse gardens, children's zones, senior gardens, and boulevard.",
    challenge:
      "Designing a landscape identity that appeals to the broad demographic range of the buyer profile while maintaining a unified visual language.",
    approach:
      "A strong linear boulevard spine connecting all amenity zones, with each zone having its own character within a consistent material palette.",
    tags: ["Gated Community", "Amenity", "Boulevard"],
    heroColor: "#2a2a3a",
    accentColor: "#6e6e9e",
    area: "8.5 acres",
    services: ["real-estate-landscaping"],
  },
  {
    id: "6",
    slug: "green-acres-farmhouse",
    title: "Green Acres Farmhouse",
    category: "Farmhouse",
    year: "2022",
    location: "Chevella, Hyderabad",
    description:
      "A 4-acre farmhouse landscape in Chevella — natural swimming pond, food forest, and native woodland paths.",
    challenge:
      "Working sensitively with an ecologically rich site containing existing mature trees, rocky outcrops, and a seasonal stream.",
    approach:
      "A minimal intervention approach — clearing invasives, enhancing what existed, and adding only what the land seemed to want.",
    tags: ["Farmhouse", "Natural Pond", "Food Forest"],
    heroColor: "#1e2a0e",
    accentColor: "#6e8e2e",
    area: "4 acres",
    services: ["farmhouse-landscaping"],
  },
  {
    id: "7",
    slug: "banjara-manor-garden",
    title: "Banjara Manor Garden",
    category: "Residential",
    year: "2021",
    location: "Banjara Hills, Hyderabad",
    description:
      "Heritage bungalow garden restoration — preserving a 40-year-old frangipani grove while introducing a contemporary garden framework.",
    challenge:
      "Respecting a mature, character-filled garden while making it functional and beautiful for a new generation of the family.",
    approach:
      "Careful retention of every significant tree, new geometry woven around existing root systems, and planting that complements the frangipani with complementary fragrances.",
    tags: ["Heritage", "Garden Restoration", "Villa"],
    heroColor: "#3a2e1a",
    accentColor: "#9e8a4d",
    area: "3,200 sq ft",
    services: ["residential-landscaping"],
  },
  {
    id: "8",
    slug: "aqua-heights-amenity",
    title: "Aqua Heights",
    category: "Real Estate",
    year: "2021",
    location: "Kondapur, Hyderabad",
    description:
      "Award-winning amenity landscape for a 450-unit high-rise development — rooftop gardens, sky bridges, and a 3-level cascading water feature.",
    challenge:
      "Creating meaningful green space within an almost entirely vertical development with limited ground-level area.",
    approach:
      "Designing a vertical landscape system — ground plaza, podium gardens, sky terraces, and a connecting water element that ties all levels together.",
    tags: ["High-Rise", "Rooftop", "Water Feature"],
    heroColor: "#1e2e3a",
    accentColor: "#4d7a9e",
    area: "18,000 sq ft (across levels)",
    services: ["real-estate-landscaping"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Consultation",
    description:
      "Every project begins with a conversation, not a quote. We spend time understanding how you live, what you love, and what your outdoor space needs to become. Site visits, precedent studies, and a shared vision document follow.",
  },
  {
    number: "02",
    title: "Site Analysis & Concept",
    description:
      "We analyse sun paths, prevailing winds, soil conditions, existing vegetation, and architectural context. From this, we develop two distinct design concepts — different philosophies for your consideration.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "With a direction chosen, we develop detailed plans, sections, elevations, and 3D visualisations. Material boards, plant palettes, and lighting schemes are presented for your approval before any work begins.",
  },
  {
    number: "04",
    title: "Execution & Installation",
    description:
      "Our in-house team executes every element of the design with the same care given to its creation. We document progress, maintain clear communication, and never cut corners on quality — regardless of timelines.",
  },
  {
    number: "05",
    title: "Handover & Aftercare",
    description:
      "We hand over a comprehensive maintenance guide tailored to your specific landscape. Our aftercare programme keeps us involved through the first year — the critical period when a landscape establishes itself.",
  },
];

export const stats: Stat[] = [
  { label: "Projects Delivered", value: 250, suffix: "+" },
  { label: "Years of Practice", value: 15, suffix: "+" },
  { label: "Satisfied Clients", value: 500, suffix: "+" },
  { label: "Crore Work Delivered", value: 200, suffix: "Cr+" },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Arjun Mehta",
    role: "Founder & CEO",
    company: "Meridian Technologies",
    project: "Meridian Tech Campus, HITEC City",
    location: "Hyderabad",
    content:
      "Sequoia transformed our campus from a grey concrete environment into something our employees genuinely love. The biophilic courtyard has become the heart of our office culture. I cannot overstate the impact it has had on our talent retention conversations.",
    excerpt:
      "Sequoia transformed our campus. The biophilic courtyard has become the heart of our office culture.",
  },
  {
    id: "2",
    name: "Kavya Reddy",
    role: "Director",
    company: "Palmera Resorts",
    project: "Palmera Resort, Shankarpally",
    location: "Hyderabad",
    content:
      "From the first meeting, Priya and her team understood that our landscape needed to create an arrival experience that justified our room rates. They delivered beyond expectation. Our pool terrace is now the single most photographed space in Hyderabad's resort circuit.",
    excerpt:
      "Our pool terrace is now the most photographed resort space in Hyderabad. They understood our vision completely.",
  },
  {
    id: "3",
    name: "Rahul Singhania",
    role: "Managing Director",
    company: "Singhania Developments",
    project: "Verdana Gated Community, Narsingi",
    location: "Hyderabad",
    content:
      "We have worked with several landscape contractors over the years. Sequoia is the first team that approached our project as design partners, not vendors. The Verdana landscape became a key part of our sales narrative — buyers specifically cited it as a purchase decision factor.",
    excerpt:
      "The first team that approached our project as design partners, not vendors. The landscape became a key sales factor.",
  },
  {
    id: "4",
    name: "Preethi Iyer",
    role: "Homeowner",
    company: "",
    project: "Private Villa, Jubilee Hills",
    location: "Hyderabad",
    content:
      "I was sceptical that anyone could make our narrow plot feel generous and beautiful. What Sequoia designed made me realise I had been thinking about the space entirely wrong. Every morning in our garden now feels like a gift.",
    excerpt:
      "Every morning in our garden now feels like a gift. They made me realise I had been thinking about the space entirely wrong.",
  },
  {
    id: "5",
    name: "Vikram Nair",
    role: "Homeowner",
    company: "",
    project: "Farmhouse Estate, Chevella",
    location: "Hyderabad",
    content:
      "Our farmhouse landscape required someone who could work with the land rather than against it. Sequoia's approach was deeply respectful of the ecology of the site. Two years on, it genuinely feels as though the landscape has always been there.",
    excerpt:
      "Two years on, it genuinely feels as though the landscape has always been there. Deeply respectful of the ecology.",
  },
];

export const values: Value[] = [
  {
    number: "01",
    title: "Design Before Execution",
    description:
      "We invest heavily in the thinking before a single plant is specified. Great landscapes are designed twice — first on paper, then on the ground.",
  },
  {
    number: "02",
    title: "The Land Has a Voice",
    description:
      "Every site has existing qualities — light, wind, topography, ecology. Our best designs listen to what the land is already saying and respond with intelligence.",
  },
  {
    number: "03",
    title: "Materials Are Honest",
    description:
      "We specify materials for their authenticity, durability, and how they age. We avoid anything that looks premium at installation but degrades within five years.",
  },
  {
    number: "04",
    title: "The First Year Is Critical",
    description:
      "A landscape is not complete at handover — it is a living system that needs establishment. Our aftercare commitment is part of every project we undertake.",
  },
];
