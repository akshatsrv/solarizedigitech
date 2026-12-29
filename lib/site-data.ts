export const CONTACT_INFO = {
  company: 'Solarize DigiTech LLC',
  tagline:
    'Transforming organizational communication into a connected canvas that informs, inspires, and influences.',
  address: 'Sharjah Media City (Shams), Al Messaned, Al Bataeh, Sharjah, United Arab Emirates',
  indiaOffices: 'Content & Software Development Centers: Gurgaon & Indore, India',
  email: 'sales@solarizedigitech.com',
  infoEmail: 'info@solarizedigitech.com',
  phone: '+971 56 487 1647',
  phoneHref: 'tel:+971564871647',
}

export type SolutionKey = 'iot' | 'cloud' | 'ai-analytics' | 'enterprise' | 'digital-signage'

export interface SolutionItem {
  slug: SolutionKey
  href: string
  index: string
  stage: string
  name: string
  shortDescription: string
  heroTitle: string
  heroSubtitle: string
  whoItsFor: string
  problem: string
  provides: string[]
  image: string
  imageCaption: string
  steps: { index: string; text: string }[]
  evidenceNote: string
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: 'iot',
    href: '/solutions/iot',
    index: '01',
    stage: 'CAPTURE',
    name: 'IoT & Digital Engineering',
    shortDescription:
      'Connect industrial equipment, cranes, environmental sensors and rugged mini PCs for real-time operational visibility.',
    heroTitle: 'See what your equipment is telling you.',
    heroSubtitle:
      'Connect equipment, sensors and fanless industrial edge gateways so operations teams can monitor live performance and act before downtime happens.',
    whoItsFor:
      'Operations, plant, port and facility teams overseeing physical assets, production lines and multi-site infrastructure.',
    problem:
      'Equipment status often lives on isolated panels or gets recorded manually, making it difficult to spot faults before unplanned downtime happens.',
    provides: [
      'Industrial sensor integration, BMS, FAS & parking management connectivity',
      'Fanless industrial mini PCs & edge gateways (24/7 rated)',
      'Thermal/temperature cameras & anonymous people counting sensors',
      'Live KPI dashboards, environmental monitoring (CO2, humidity) & alerts',
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80',
    imageCaption: 'EDGE COMPUTING & IOT HARDWARE',
    steps: [
      { index: '01', text: 'Select equipment, sensors and facility systems (BMS/FAS/cranes) to connect.' },
      { index: '02', text: 'Process readings on rugged industrial mini PCs or in a connected platform.' },
      { index: '03', text: 'Surface live KPI status, thermal alerts and analytics in real-time dashboards.' },
    ],
    evidenceNote:
      'Abu Dhabi Ports: Deployment of industrial-grade mini PCs on cranes and digital signage screens integrated with a remote content management system. Balmer Lawrie & Co. Ltd (UAE): Real-time industrial production and KPI dashboards on LED screens managed remotely via enterprise CMS software.',
  },
  {
    slug: 'cloud',
    href: '/solutions/cloud',
    index: '02',
    stage: 'CONNECT',
    name: 'Cloud Solutions',
    shortDescription:
      'Build scalable cloud foundations, serverless APIs and hybrid infrastructure connecting your applications, data and remote sites.',
    heroTitle: 'Build a cloud foundation that fits your operations.',
    heroSubtitle:
      'Plan migrations, serverless APIs and multi-site cloud infrastructure that connect your applications, displays, data and teams.',
    whoItsFor:
      'IT, platform and enterprise teams modernizing infrastructure, connecting remote branches or deploying cloud-managed signage and AI.',
    problem:
      'Applications and screens spread across separate environments make infrastructure harder to secure, update and scale across locations.',
    provides: [
      'Public, private & hybrid cloud architecture and migration planning',
      'Serverless cloud function APIs for scalable document & data pipelines',
      'Cloud & on-premise CMS software deployment options',
      'LAN/WAN network infrastructure, firewalls, routers, switches & monitoring',
    ],
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1400&q=80',
    imageCaption: 'CLOUD & NETWORK INFRASTRUCTURE',
    steps: [
      { index: '01', text: 'Map workloads, remote site connectivity and data source dependencies.' },
      { index: '02', text: 'Architect a cloud or hybrid target environment tailored to your operations.' },
      { index: '03', text: 'Automate serverless APIs, remote device management and proactive monitoring.' },
    ],
    evidenceNote:
      'Documentation Automation API: Built on serverless cloud function APIs integrated with modern NLP models, delivering a consistent 70–80% accuracy rate in automated document classification across corporate workflows. Multi-site CMS deployments also connect remote UAE hospitality and retail locations over WAN/LAN.',
  },
  {
    slug: 'ai-analytics',
    href: '/solutions/ai-analytics',
    index: '03',
    stage: 'UNDERSTAND',
    name: 'AI & Data Analytics',
    shortDescription:
      'Deploy generative AI, intelligent chatbots, predictive ML models, Digital Human avatars and audience analytics.',
    heroTitle: 'Turn operational data into decisions.',
    heroSubtitle:
      'From fine-tuned language models and predictive healthcare chatbots to inventory demand forecasting and AI-powered Digital Human kiosks.',
    whoItsFor:
      'Healthcare, hospitality, retail, F&B, manufacturing and enterprise leaders who need clearer visibility, faster service and smarter forecasting.',
    problem:
      'Scattered operational data, slow manual responses and static reporting make it difficult to predict demand, spot anomalies or personalize customer engagement.',
    provides: [
      'Generative AI, fine-tuned language models & intelligent enterprise chatbots',
      'AI-Driven Digital Human Avatars (multilingual: English, Arabic, Hindi)',
      'Predictive analytics, ML demand forecasting & automated NLP pipelines',
      'Computer vision & anonymous audience analytics (dwell time, queue length)',
    ],
    image: '/assets/ai-avatar.jpg',
    imageCaption: 'AI DIGITAL HUMAN & PREDICTIVE ANALYTICS',
    steps: [
      { index: '01', text: 'Identify the high-impact decision or workflow and prepare the relevant data.' },
      { index: '02', text: 'Train or fine-tune custom AI, NLP and machine learning models.' },
      { index: '03', text: 'Deploy insights into live dashboards, CRM tools, kiosks or chatbots.' },
    ],
    evidenceNote:
      'Generative AI for CRM: Achieved a 27% improvement in customer response times and satisfaction. HealthInsightAI Chatbot: Predictive healthcare assistant delivering a 20% improvement in forecasting accuracy. Pharma Inventory AI: 35–45% reduction in inventory holding costs. Resume NLP Pipeline: 25% faster recruitment operations.',
  },
  {
    slug: 'enterprise',
    href: '/solutions/enterprise',
    index: '04',
    stage: 'ACT',
    name: 'Enterprise Solutions',
    shortDescription:
      'Connect ERP, CRM, HIS, PMS, QMS, BMS and custom web applications into one streamlined operational workflow.',
    heroTitle: 'Connect the workflows your business runs on.',
    heroSubtitle:
      'Bring processes and data together with custom Manufacturing ERP, CRM integrations, document automation APIs and smart building workflows.',
    whoItsFor:
      'Business leaders, plant managers, IT departments and operations heads replacing disconnected tools and manual handoffs.',
    problem:
      'Teams working in separate systems lose visibility into work orders, inventory, billing and customer requests—leading to delays and duplicate effort.',
    provides: [
      'Custom Manufacturing ERP (work orders, BOM, WIP & finished goods tracking)',
      'AI-based inventory software (batch/lot/expiry intelligence & auto-reorder)',
      'Enterprise integrations with API, SQL, XML, JSON, PMS, HIS, QMS & BMS',
      'Meeting room booking, desk management & role-based access workflows',
    ],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=80',
    imageCaption: 'ENTERPRISE SYSTEMS & INTEGRATION',
    steps: [
      { index: '01', text: 'Map business processes, ERP/CRM/HIS dependencies and role permissions.' },
      { index: '02', text: 'Build custom web applications, API connectors and workflow automation.' },
      { index: '03', text: 'Deploy dashboards, stock alerts and automated reporting to all teams.' },
    ],
    evidenceNote:
      'Manufacturing ERP Web Application: Centralized work orders, bills of materials (BOM), raw materials/WIP and stock alerts for factory teams. AI Pharma Inventory Transformation: Batch/lot/expiry intelligence delivering 35–45% holding cost reduction and near-zero expiry losses. Emaar Socio Park Dubai Hills: Elevator signage integrated directly with BMS.',
  },
  {
    slug: 'digital-signage',
    href: '/solutions/digital-signage',
    index: '05',
    stage: 'DISPLAY',
    name: 'Digital Signage',
    shortDescription:
      'Enterprise CMS software, indoor/outdoor LEDs, 55" interactive wayfinding kiosks, Electronic Shelf Labels and Managed Content Services.',
    heroTitle: 'Make information visible where it matters.',
    heroSubtitle:
      'Complete AV/IT and digital signage ecosystems—combining centralized CMS software, commercial LED/LCD displays, interactive kiosks, and ongoing content support.',
    whoItsFor:
      'Hospitality, healthcare, retail, airports, corporate, F&B and real estate teams managing screens, video walls and kiosks across venues.',
    problem:
      'Static posters and disconnected screens require manual updates, raise printing costs and fail to deliver consistent real-time messaging across locations.',
    provides: [
      'Data-driven Digital Signage CMS software (cloud or on-premise)',
      'Indoor, outdoor IP65, transparent & 360° creative LED walls',
      'Interactive wayfinding & self-service touch kiosks (32"–55"+)',
      'Digital Art Frames, Electronic Shelf Labels (ESL) & Managed Content Services (MCS)',
    ],
    image: '/assets/led-wall.jpg',
    imageCaption: 'INDOOR LED VIDEO WALL & DIGITAL SIGNAGE',
    steps: [
      { index: '01', text: 'Site survey to evaluate audience, viewing distance and space conditions.' },
      { index: '02', text: 'Select LED/LCD/kiosk hardware and configure CMS software & live data feeds.' },
      { index: '03', text: 'Install, commission and support with Managed Content Services (MCS) & SLAs.' },
    ],
    evidenceNote:
      'Flagship UAE deployments include Emaar Socio Park Dubai Hills (BMS-integrated elevator signage), Holiday Inn (LED displays & network infrastructure), Four Points by Sheraton (remote CMS), Sharjah Corniche Hotel (marketing signage), Emirates Sands (F&B digital menu boards), and Tajmeel Clinic — Burjeel Holding (doctor room signage).',
  },
]

export type IndustryKey = 'manufacturing' | 'healthcare' | 'retail' | 'hospitality' | 'corporate'

export interface IndustryItem {
  slug: IndustryKey
  href: string
  index: string
  name: string
  bannerTitle: string
  bannerDescription: string
  ctaLabel: string
  heroTitle: string
  heroSubtitle: string
  whoItsFor: string
  problem: string
  provides: string[]
  image: string
  imageCaption?: string
  steps: { index: string; text: string }[]
  evidenceNote: string
  relatedSolutions: { label: string; href: string }[]
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'manufacturing',
    href: '/industries/manufacturing',
    index: '01',
    name: 'Manufacturing',
    bannerTitle: "See what's happening on the production floor.",
    bannerDescription:
      'Connect equipment data, production KPI LED screens, crane mini PCs and custom ERP software so teams act before downtime happens.',
    ctaLabel: 'Explore manufacturing',
    heroTitle: "See what's happening on the production floor.",
    heroSubtitle:
      'Connect equipment data, production monitoring, custom ERP work orders and AI inventory forecasting across factories and industrial ports.',
    whoItsFor:
      'Plant managers, maintenance engineers, port operators and manufacturing leaders overseeing production lines and inventory.',
    problem:
      'Unplanned downtime, fragmented work-order/BOM tracking and limited visibility into live KPIs slow output and drive reactive maintenance.',
    provides: [
      'Real-time industrial production & KPI dashboards on LED screens',
      'Industrial-grade fanless mini PCs for cranes, plants and harsh environments',
      'Custom Manufacturing ERP (work orders, BOM, raw materials/WIP, stock alerts)',
      'AI-driven inventory & pharma batch/lot/expiry forecasting platforms',
    ],
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1400&q=80',
    steps: [
      { index: '01', text: 'Select production assets, cranes or inventory workflows to monitor.' },
      { index: '02', text: 'Deploy industrial mini PCs, ERP modules and CMS data connectors.' },
      { index: '03', text: 'Surface live KPIs, alerts and predictive forecasts to plant teams.' },
    ],
    evidenceNote:
      'Balmer Lawrie & Co. Ltd (UAE): Real-time industrial production and KPI dashboards on LED screens managed remotely via CMS software. Abu Dhabi Ports: Industrial-grade mini PCs deployed on cranes with remote signage CMS. Pharma Inventory AI: 35–45% reduction in inventory holding costs and near-zero expiry losses.',
    relatedSolutions: [
      { label: 'IoT & Digital Engineering', href: '/solutions/iot' },
      { label: 'Enterprise Solutions', href: '/solutions/enterprise' },
    ],
  },
  {
    slug: 'healthcare',
    href: '/industries/healthcare',
    index: '02',
    name: 'Healthcare',
    bannerTitle: 'Connect clinical records, workflows and patient spaces.',
    bannerDescription:
      'Ease patient anxiety and streamline clinic operations with doctor room screens, wayfinding kiosks, QMS/HIS integrations and AI patient assistants.',
    ctaLabel: 'Explore healthcare',
    heroTitle: 'Support clinical and operational teams with clearer information.',
    heroSubtitle:
      'Digital signage, interactive wayfinding kiosks, digital donor walls, QMS/HIS integration and AI-powered patient assistants for hospitals and clinics.',
    whoItsFor:
      'Hospitals, clinics, emergency rooms, dental practices, diagnostic labs and healthcare insurance offices.',
    problem:
      'Long check-ins, anxious waiting rooms, crowded information desks and disconnected records create friction for both patients and clinical staff.',
    provides: [
      'Doctor room signage screens, waiting room displays & digital donor walls',
      '55" interactive wayfinding & self-service check-in kiosks (QMS/HIS integrated)',
      'Emergency room real-time alerts & internal break-room staff communication',
      'Predictive healthcare chatbots & multilingual AI Avatar patient concierge',
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1400&q=80',
    steps: [
      { index: '01', text: 'Assess reception, OPD, waiting area and emergency communication bottlenecks.' },
      { index: '02', text: 'Integrate signage displays, wayfinding kiosks and HIS/QMS/EMR data feeds.' },
      { index: '03', text: 'Deploy calming patient content, queue visibility and AI assistant tools.' },
    ],
    evidenceNote:
      'Tajmeel Clinic — Burjeel Holding: Deployed specialized doctor room signage screens powered by enterprise CMS software for efficient patient flow and communication. HealthInsightAI Chatbot: Predictive healthcare assistant forecasting potential health issues with a 20% improvement in accuracy.',
    relatedSolutions: [
      { label: 'Digital Signage', href: '/solutions/digital-signage' },
      { label: 'AI & Data Analytics', href: '/solutions/ai-analytics' },
    ],
  },
  {
    slug: 'retail',
    href: '/industries/retail',
    index: '03',
    name: 'Retail',
    bannerTitle: 'Align store spaces, pricing and customer data.',
    bannerDescription:
      'Unite Electronic Shelf Labels (ESL), indoor/outdoor LED walls, interactive kiosks and AI-powered promotions across every store.',
    ctaLabel: 'Explore retail',
    heroTitle: 'Keep stores, pricing and channels in sync.',
    heroSubtitle:
      'Modernize retail with e-paper Electronic Shelf Labels, transparent LED storefronts, self-service kiosks and centralized cloud CMS.',
    whoItsFor:
      'Supermarkets, shopping malls, luxury retail, electronics stores, pharmacies, QSR chains and duty-free airport outlets.',
    problem:
      'Manual paper price tags, static posters and disconnected online/in-store inventory slow promotions and reduce pricing accuracy.',
    provides: [
      'Electronic Shelf Label (ESL) e-paper systems synced with POS/ERP (5–10 yr battery)',
      'Transparent LED storefronts, LED posters & indoor video walls',
      'Interactive product discovery & self-ordering kiosks (32"–55"+)',
      'AI audience analytics, dynamic promotions & Digital Art Frames',
    ],
    image: '/assets/esl-labels.jpg',
    imageCaption: 'ELECTRONIC SHELF LABELS & RETAIL TECH',
    steps: [
      { index: '01', text: 'Map shopper touchpoints, shelf-edge pricing and high-traffic window zones.' },
      { index: '02', text: 'Connect ESL, POS/ERP, LED displays and cloud CMS platforms.' },
      { index: '03', text: 'Automate real-time price updates, promos and engagement analytics.' },
    ],
    evidenceNote:
      'Emirates Sands F&B Outlets: Deployed digital menu boards and remote content management. Our retail stack combines cloud CMS software, interactive kiosks, transparent LEDs and POS-integrated ESL solutions.',
    relatedSolutions: [
      { label: 'Digital Signage', href: '/solutions/digital-signage' },
      { label: 'AI & Data Analytics', href: '/solutions/ai-analytics' },
    ],
  },
  {
    slug: 'hospitality',
    href: '/industries/hospitality',
    index: '04',
    name: 'Hospitality',
    bannerTitle: 'Improve the guest journey and the operations behind it.',
    bannerDescription:
      'From lobby LED walls and welcome boards to digital menu boards, FIDS flight displays, IPTV and AI concierge avatars.',
    ctaLabel: 'Explore hospitality',
    heroTitle: 'From lobby to lounge, digital signage at every step.',
    heroSubtitle:
      'Merge upscale aesthetics with practical utility through centralized CMS software, self-check-in kiosks, digital menu boards, IPTV and AI guest assistants.',
    whoItsFor:
      'Hotels, resorts, airport lounges, restaurants, bars and convention venues across the UAE & GCC.',
    problem:
      'Fragmented property systems, static printed menus and manual concierge desks slow service and miss valuable upselling opportunities.',
    provides: [
      'Welcome boards, lobby LED walls, elevator signage & Digital Art Frames',
      'Digital menu boards, self-check-in kiosks & 24/7 AI Digital Human concierge',
      'Wayfinding maps, 3D floor plans & Flight Information Displays (FIDS)',
      'PMS, BMS, meeting room & IPTV media distribution integration',
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80',
    steps: [
      { index: '01', text: 'Map guest arrival, lobby, dining, elevator and conference touchpoints.' },
      { index: '02', text: 'Integrate CMS software, PMS/FIDS/IPTV feeds and interactive kiosks.' },
      { index: '03', text: 'Manage seasonal promotions and menus remotely with Managed Content Services.' },
    ],
    evidenceNote:
      'Holiday Inn: LED displays and network infrastructure. Four Points by Sheraton: Remote Content Management software. Sharjah Corniche Hotel: Digital signage screens for marketing. Emaar Socio Park Dubai Hills: BMS-integrated lift signage. The Devon Valley Hotel & Emirates Sands F&B digital menus.',
    relatedSolutions: [
      { label: 'Digital Signage', href: '/solutions/digital-signage' },
      { label: 'IoT & Digital Engineering', href: '/solutions/iot' },
    ],
  },
  {
    slug: 'corporate',
    href: '/industries/corporate',
    index: '05',
    name: 'Corporate',
    bannerTitle: 'Give distributed teams a single operational view.',
    bannerDescription:
      'Bring together BMS-integrated elevator screens, digital directories, meeting room booking, desk management and AI automation.',
    ctaLabel: 'Explore corporate',
    heroTitle: 'Connect workplace workflows and reporting across teams.',
    heroSubtitle:
      'Reduce friction across offices with smart building signage, room booking panels, CRM AI automation and centralized corporate communications.',
    whoItsFor:
      'Corporate headquarters, real estate developments, business parks, IT departments and executive leadership teams.',
    problem:
      'Teams working across locations lose visibility when meeting spaces, building updates, KPIs and CRM processes live in separate tools.',
    provides: [
      'Digital directories, elevator signage & BMS-integrated smart building displays',
      'Meeting room booking panels, desk management & wireless presentation systems',
      'Generative AI CRM optimization & cloud document automation APIs',
      'Corporate KPI dashboards, visitor management & internal communications',
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80',
    steps: [
      { index: '01', text: 'Identify workplace, visitor navigation and internal workflow bottlenecks.' },
      { index: '02', text: 'Connect enterprise calendars, directory systems, BMS and signage software.' },
      { index: '03', text: 'Roll out automated room panels, dashboards and AI productivity tools.' },
    ],
    evidenceNote:
      'Emaar — Socio Park Dubai Hills: Lift signage screens powered by enterprise CMS software and network infrastructure integrated with BMS. Generative AI for CRM: 27% improvement in customer response times. Automated Resume NLP Pipeline: 25% faster recruitment operations. Documentation Automation API: 70–80% accuracy.',
    relatedSolutions: [
      { label: 'Enterprise Solutions', href: '/solutions/enterprise' },
      { label: 'Cloud Solutions', href: '/solutions/cloud' },
    ],
  },
]

export const DELIVERY_STEPS = [
  {
    index: '01',
    title: 'Scope the system',
    description:
      'Identify the business workflow, equipment and applications the project needs to connect.',
  },
  {
    index: '02',
    title: 'Implement the connections',
    description:
      'Bring the relevant devices, platforms, data and interfaces together for the chosen use case.',
  },
  {
    index: '03',
    title: 'Support the rollout',
    description:
      'Solarize describes technical support for installation and usage issues, content development and service-based SLAs. Confirm coverage when scoping the project.',
  },
]

export const INSIGHTS = [
  {
    index: '01',
    category: 'AI & DATA ANALYTICS',
    title: 'Where should enterprise AI start?',
    excerpt:
      'Start with a decision that needs to improve, not a model you want to deploy.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    href: '/insights',
  },
  {
    index: '02',
    category: 'IOT & ENGINEERING',
    title: 'From machine signals to maintenance decisions',
    excerpt:
      "A practical way to plan a connected monitoring project without collecting data you won't use.",
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80',
    href: '/insights',
  },
  {
    index: '03',
    category: 'DIGITAL SIGNAGE',
    title: 'What to decide before specifying a display',
    excerpt:
      'Viewing distance, content and ownership matter as much as the size of an LED display.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    href: '/insights',
  },
]

export const EXTRA_SOLUTIONS = [
  {
    index: '06',
    name: 'Digital Hybrid Workplace',
    tagline: 'Smart office tools that help teams book, find and make better use of space.',
    bullets: ['Room booking and room panels', 'Hot desking platforms', 'Occupancy and people counting'],
    href: '/contact',
  },
  {
    index: '07',
    name: 'Unified Communications',
    tagline: 'Video, audio and content sharing that make every meeting room easy to use.',
    bullets: ['Video conferencing rooms', 'Wireless presentation', 'Audio distribution and room control'],
    href: '/contact',
  },
  {
    index: '08',
    name: 'Media Distribution & Broadcast',
    tagline: 'IPTV, broadcast headend and live video delivered reliably to every screen.',
    bullets: ['IPTV for hotels, hospitals and venues', 'Digital and broadcast headend', 'Live streaming across your network'],
    href: '/contact',
  },
  {
    index: '09',
    name: 'Creative & Maintenance Services',
    tagline: 'Content management, naked-eye 3D creative and ongoing support after handover.',
    bullets: ['Content Management Services', 'Naked-Eye 3D Content Creation', 'Ad hoc, quarterly or annual maintenance'],
    href: '/contact',
  },
]

export const DELIVERY_TIERS = [
  {
    index: '01',
    title: 'Consultation',
    description: 'Site survey, budget optimisation and a clear project discussion.',
  },
  {
    index: '02',
    title: 'Design',
    description: 'Schematic design, workflow planning and a transparent proposal.',
  },
  {
    index: '03',
    title: 'Integration',
    description: 'Installation, testing and commissioning by a dedicated engineering team.',
  },
  {
    index: '04',
    title: 'Maintenance',
    description: 'Ad hoc, quarterly or annual SLA-backed support from the team that built it.',
  },
]

export const PARTNERS = [
  {
    name: 'PADS4 (NDS)',
    logo: '/logos/pads4.png',
    category: 'Smart Building & Signage CMS',
    description:
      'Enterprise CMS connecting API, SQL, XML, JSON, FIDS, QMS, PMS, HIS and BMS data sources across screens, kiosks and video walls.',
  },
  {
    name: 'ECS Taiwan LIVA',
    logo: '/logos/ecs.png',
    category: 'Edge Computing & Mini PCs',
    description:
      'Ultra-compact, fanless 24/7 LIVA Z, LIVA One and LIVA X/ZE mini PCs powering kiosks, signage players and IoT edge nodes.',
  },
  {
    name: 'MileStrong LED',
    logo: '/logos/milestrong.png',
    category: 'Indoor, Outdoor & Creative LED',
    description:
      'Fine-pitch indoor/outdoor LED walls, transparent glass-facade LEDs, 360° sphere/cube displays and smart LED posters.',
  },
  {
    name: 'Samsung Business',
    logo: '/logos/samsung.png',
    category: 'Commercial 4K UHD Displays',
    description:
      'High-brightness 500 cd/m² commercial panels and bezel-free video wall displays engineered for 24/7 operation.',
  },
  {
    name: 'LG Business',
    logo: '/logos/lg.png',
    category: 'Commercial Signage & OLED',
    description:
      'Commercial-grade digital signage, OLED and stretch displays for retail, hospitality, corporate and transport.',
  },
  {
    name: 'Dahua Technology',
    logo: '/logos/dahua.png',
    category: 'AI Vision & Audience Analytics',
    description:
      'ISAPI thermal/temperature cameras, people counting and anonymous audience measurement sensors.',
  },
  {
    name: 'Azure & AWS',
    logo: '/logos/azure-aws.png',
    category: 'Cloud & Generative AI',
    description:
      'Scalable cloud infrastructure, serverless APIs, Azure OpenAI and enterprise data analytics platforms.',
  },
  {
    name: 'RC Stars',
    logo: '/logos/rcstars.png',
    category: 'Commercial LCD & Outdoor Kiosks',
    description:
      '43"/55"/65" freestanding totems, IP65 sunlight-readable outdoor displays and self-service kiosks with printers and scanners.',
  },
]

export const CLIENTS = [
  { name: 'Emaar', logo: '/logos/emaar.png', sector: 'Real Estate & Smart Elevators' },
  { name: 'Abu Dhabi Ports', logo: '/logos/adports.png', sector: 'Maritime & Industrial' },
  { name: 'Burjeel Holding', logo: '/logos/burjeel.png', sector: 'Healthcare' },
  { name: 'Four Points by Sheraton', logo: '/logos/fourpoints.png', sector: 'Hospitality' },
  { name: 'Holiday Inn', logo: '/logos/holidayinn.png', sector: 'Hospitality' },
  { name: 'Sharjah Corniche Hotel', logo: '/logos/sharjah-corniche.png', sector: 'Hospitality' },
  { name: 'Balmer Lawrie & Co. Ltd', logo: '/logos/balmer-lawrie.png', sector: 'Manufacturing' },
  { name: 'DUBCO Construction LLC', logo: '/logos/dubco.png', sector: 'Construction' },
  { name: 'Emirates Sands Contracting', logo: '/logos/emirates-sands.png', sector: 'F&B & Contracting' },
  { name: 'The Devon Valley Hotel', logo: '/logos/devon-valley.png', sector: 'Hospitality' },
  { name: 'Burger Point', logo: '/logos/burger-point.png', sector: 'QSR & F&B' },
  { name: 'Amna Awan LLC', logo: '/logos/amna-awan.png', sector: 'Communications' },
]

export const PRODUCTS = [
  {
    index: '01',
    category: 'HOSPITALITY',
    name: 'Hospitality Kiosks',
    description:
      'Self-service check-in, concierge and guest information kiosks designed for hotel lobbies, resorts, airport lounges and reception desks.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80',
  },
  {
    index: '02',
    category: 'WAYFINDING HARDWARE',
    name: 'Interactive Wayfinding Kiosks',
    description:
      'Floor-standing 4K UHD touch kiosks (32"–55"+) with multi-floor maps, directory search, QR mobile handoff and multilingual navigation.',
    image: '/assets/kiosk-55.png',
  },
  {
    index: '03',
    category: 'AI CONCIERGE',
    name: 'AI Avatar & Digital Human Kiosks',
    description:
      'Conversational, multilingual virtual assistant kiosks for 24/7 customer greeting, FAQs, queue guidance and service desk automation.',
    image: '/assets/ai-avatar.jpg',
  },
  {
    index: '04',
    category: 'RETAIL & F&B',
    name: 'Self-Ordering & Payment Kiosks',
    description:
      'Touchscreen ordering, ticketing and payment terminals built for restaurants, QSR chains, supermarkets, cinemas and service counters.',
    image: '/assets/interactive-kiosk.jpg',
  },
  {
    index: '05',
    category: 'RETAIL AUTOMATION',
    name: 'Electronic Shelf Labels (ESL)',
    description:
      'Ultra-low-power e-paper digital price tags synced in real time with POS and inventory systems—with QR, NFC and stock-picking LEDs.',
    image: '/assets/esl-labels.jpg',
  },
  {
    index: '06',
    category: 'LED TECHNOLOGY',
    name: 'Indoor, Outdoor & Creative LED Walls',
    description:
      'Fine-pitch indoor video walls, transparent glass-facade LEDs, 360° creative displays, LED posters and IP65 weatherproof billboards.',
    image: '/assets/milestrong-led.jpg',
  },
  {
    index: '07',
    category: 'OUTDOOR DISPLAYS',
    name: 'Outdoor Weatherproof Smart Terminals',
    description:
      'High-brightness, sunlight-readable IP65 outdoor kiosks and totems built for extreme UAE conditions, transport hubs and smart cities.',
    image: '/assets/led-wall.jpg',
  },
  {
    index: '08',
    category: 'F&B & QUICK SERVICE',
    name: 'Digital Menu Boards & KDS',
    description:
      'Dynamic menu screens, combo promotion displays and kitchen order status boards with centralized remote scheduling across branches.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80',
  },
  {
    index: '09',
    category: 'EDGE COMPUTING',
    name: 'Fanless Mini PCs & Signage Players',
    description:
      'Ultra-compact, 24/7-rated VESA-mount media players and industrial edge gateways powering digital signage, kiosks and IoT networks.',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=900&q=80',
  },
  {
    index: '10',
    category: 'AMBIENT DISPLAY',
    name: 'Digital Art Frames & Smart Mirrors',
    description:
      'Cloud-managed living artwork canvases, interactive smart mirror screens and 3D hologram fans for luxury retail, lobbies and events.',
    image: '/assets/digital-art-frame.jpg',
  },
  {
    index: '11',
    category: 'SMART WORKPLACE',
    name: 'Meeting Room Panels & Booking Systems',
    description:
      'Room scheduling touch panels, wireless presentation hubs and occupancy sensors integrated with corporate calendars and building systems.',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=900&q=80',
  },
  {
    index: '12',
    category: 'IOT HARDWARE',
    name: 'Industrial Sensors & Gateways',
    description:
      'Connected monitoring sensors, people counters and rugged gateways linking physical equipment and spaces to live analytics dashboards.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80',
  },
]

export const PORTFOLIO_PROJECTS = [
  {
    index: '01',
    sector: 'HOSPITALITY & REAL ESTATE SIGNAGE',
    title: 'Emaar Socio Park Dubai Hills, Holiday Inn, Four Points & Sharjah Corniche Hotel.',
    challenge:
      'Deliver consistent guest communication, elevator displays and F&B menu management across premier UAE properties.',
    implementation:
      'PADS4-powered lift signage screens integrated with BMS, indoor LED walls, remote CMS and Emirates Sands F&B digital menu boards.',
    outcome: 'Centralized multi-property content updates and elevated guest & visitor engagement.',
    image: '/assets/led-wall.jpg',
    href: '/industries/hospitality',
  },
  {
    index: '02',
    sector: 'HEALTHCARE & INDUSTRIAL INFRASTRUCTURE',
    title: 'Tajmeel Clinic (Burjeel Holding), Balmer Lawrie & Abu Dhabi Ports.',
    challenge:
      'Provide real-time patient flow visibility in clinics and rugged operational KPIs across factories and port cranes.',
    implementation:
      'Doctor room signage via PADS4 at Tajmeel Clinic, production KPI LED dashboards at Balmer Lawrie, and industrial-grade mini PCs on Abu Dhabi Ports cranes.',
    outcome: 'Real-time operational visibility across clinical, factory and port environments.',
    image: '/assets/interactive-kiosk.jpg',
    href: '/solutions/iot',
  },
  {
    index: '03',
    sector: 'GENERATIVE AI & CLOUD',
    title: 'Generative AI for CRM & Azure Documentation Automation API.',
    challenge:
      'Slow manual CRM email responses and high-volume corporate document classification bottlenecks.',
    implementation:
      'Fine-tuned language models using LoRA, Prompt Tuning & PEFT alongside serverless Azure Function APIs with Hugging Face NLP pipelines.',
    outcome: '27% improvement in customer response times and 70–80% automated classification accuracy.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    href: '/solutions/ai-analytics',
  },
  {
    index: '04',
    sector: 'AI HEALTHCARE & PHARMA TRANSFORMATION',
    title: 'HealthInsightAI Chatbot & AI-Driven Pharma Inventory Platform.',
    challenge:
      'Proactive medical issue detection for patients and high expiry/holding costs in pharmaceutical inventory.',
    implementation:
      'Azure AI Engine predictive chatbot (HealthInsightAI) plus AI-based batch/lot/expiry forecasting and auto-reorder ERP dashboards.',
    outcome: '20% forecasting accuracy gain and 35–45% reduction in pharma inventory holding costs.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
    href: '/industries/healthcare',
  },
  {
    index: '05',
    sector: 'ENTERPRISE ERP & NLP PIPELINES',
    title: 'Manufacturing ERP Web App, Resume NLP Pipeline & Airline Analytics.',
    challenge:
      'Fragmented factory work-order/BOM tracking, slow manual recruitment parsing and passenger satisfaction analysis.',
    implementation:
      'Custom Manufacturing ERP (work orders, BOM, WIP, stock alerts), Python NLP resume parser and Python/ML predictive passenger satisfaction models.',
    outcome: '25% faster recruitment operations and unified real-time factory production visibility.',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200&q=80',
    href: '/solutions/enterprise',
  },
]

export const EXTRA_VERTICALS = [
  {
    index: '06',
    name: 'Airports & Smart AeroFood',
    summary:
      'FIDS flight-aware advertising, multilingual AI Digital Human greeters, QR/kiosk self-ordering and live order tracking for terminal food courts and lounges.',
  },
  {
    index: '07',
    name: 'Food & Beverage (F&B)',
    summary:
      'AI-powered dynamic menu boards, self-ordering kiosks, Kitchen Display Systems (KDS) and drive-thru outdoor LED menus driving 10–30% upselling.',
  },
  {
    index: '08',
    name: 'Real Estate & Construction',
    summary:
      '75" interactive property finder kiosks, 3D walkthroughs, EMI calculators, outdoor project LEDs and live site safety/progress dashboards.',
  },
  {
    index: '09',
    name: 'Automobile Showrooms',
    summary:
      'AI digital receptionists, interactive vehicle configurators, test-drive booking zones and fine-pitch indoor LED launch walls.',
  },
  {
    index: '10',
    name: 'Education & Smart Campuses',
    summary:
      'Interactive Flat Panel Displays (IFPD), lecture capture, auditorium LED walls, campus emergency alerts and AI student information kiosks.',
  },
  {
    index: '11',
    name: 'Gyms & Fitness Centers',
    summary:
      'AI-personalized workout screens, virtual trainer kiosks, computer-vision occupancy heatmaps and time-of-day class automation.',
  },
]

export const COMPANY_MILESTONES = [
  {
    year: '2021',
    title: 'Foundation & PADS4',
    detail: 'IT infrastructure and PADS4 Digital Signage Software Solutions & Development.',
  },
  {
    year: '2022',
    title: 'Office Automation',
    detail: 'Expanded into smart workplace and office automation alongside IT & signage.',
  },
  {
    year: '2023',
    title: 'LED & Audio Visual',
    detail: 'Added indoor/outdoor LED signage and full Audio-Visual integration.',
  },
  {
    year: '2025',
    title: 'Point of Convergence & AI',
    detail: 'AI-powered guest engagement, Digital Human kiosks and end-to-end enterprise AI/ML.',
  },
]

export const DELIVERY_APPROACH_4 = [
  {
    index: '01',
    phase: 'DISCOVER',
    items: ['Requirement Gathering', 'Site Visit', 'Assessment'],
  },
  {
    index: '02',
    phase: 'DESIGN',
    items: ['Solution Architecture', 'PADS4 Configuration', 'Business Application Design & Integration'],
  },
  {
    index: '03',
    phase: 'DEPLOY',
    items: ['Hardware Installation', 'System Integration', 'Testing & Commissioning'],
  },
  {
    index: '04',
    phase: 'SUPPORT',
    items: ['Remote Management', 'Content Updates', 'Proactive Monitoring'],
  },
]

export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/971564871647',
  instagram: 'https://www.instagram.com/solarize.digitech/',
  linkedin: 'https://www.linkedin.com/company/solarizedigitech?originalSubdomain=ae',
  facebook: 'https://www.facebook.com/profile.php?id=61598176943400',
}

export const ONLINE_PRESENCE = [
  {
    name: 'Google Business Profile',
    href: 'https://share.google/4wBGnlCZ86Gcf7lB9',
    category: 'Google Search & Maps',
  },
  {
    name: 'GoodFirms',
    href: 'https://www.goodfirms.co/company/solarize-digitech',
    category: 'Verified Reviews',
  },
  {
    name: 'JustSearch UAE',
    href: 'https://justsearch.ae/business/solarize-digitech-15dbf303',
    category: 'UAE Directory',
  },
  {
    name: 'Enterprise League',
    href: 'https://enterpriseleague.com/company/solarize-digitech',
    category: 'B2B Network',
  },
  {
    name: 'Dubai Companies List',
    href: 'https://dubaicompanieslist.com/business/solarize-digitech-llc/',
    category: 'UAE Directory',
  },
  {
    name: 'Trustpilot',
    href: 'https://www.trustpilot.com/review/solarizedigitech.com',
    category: 'Customer Reviews',
  },
  {
    name: 'Crunchbase',
    href: 'https://www.crunchbase.com/organization/solarize-digitech',
    category: 'Company Database',
  },
]
