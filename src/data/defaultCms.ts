import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const MODERN_AXE_GOOGLE_PROFILE_URL = 'https://share.google/WiE7zTIRHJWqEOXAD';
export const MODERN_AXE_FACEBOOK_URL = 'https://www.facebook.com/ModernAxeLandServices';
export const MODERN_AXE_INSTAGRAM_URL = 'https://www.instagram.com/modernaxelandservices/';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '5.0.0',
  updatedAt: '2026-12-30T15:00:00.000Z',
  theme: {
    primaryColor: '#F07900',
    primaryDarkColor: '#C25900',
    accentColor: '#FF9B38',
    lightGreenColor: '#FB8C24',
    darkSurfaceColor: '#121212',
    darkCardColor: '#1E1E1E',
  },
  business: {
    businessName: 'Modern Axe Land Services, LLC',
    shortName: 'Modern Axe',
    brandMonogram: 'MA',
    ownerName: 'Matt Rathgeb',
    assistantName: 'Anya',
    primaryKeyword: {
      en: 'Land Clearing, Mulching & Dumpsters Done Right.',
      es: 'Limpieza de Terrenos, Desbroce y Contenedores Sin Complicaciones.',
    },
    cityState: '2614 Larmie Street, Fort Myers, FL 33907',
    serviceArea:
      'Fort Myers & Southwest Florida — Lee, Collier, Charlotte, Sarasota, Hendry & Glades Counties',
    serviceCities: [
      'Fort Myers',
      'Cape Coral',
      'Naples',
      'Bonita Springs',
      'Estero',
      'Lehigh Acres',
      'Punta Gorda',
      'Lee County',
      'Collier County',
      'Charlotte County',
      'Sarasota County',
      'Hendry County',
      'Glades County',
    ],
    phone: '(239) 246-4518',
    phoneHref: 'tel:+12392464518',
    email: '',
    operatingHours: {
      en: 'Mon–Fri 7:00 AM – 5:00 PM · Sat 7:00 AM – 12:00 PM',
      es: 'Lun–Vie 7:00 AM – 5:00 PM · Sáb 7:00 AM – 12:00 PM',
    },
    googleRating: 4.9,
    googleReviewCount: 38,
    googleRatingLabel: {
      en: 'Google Business · Facebook · Instagram',
      es: 'Google Business · Facebook · Instagram',
    },
    logoUrl: '/assets/modernaxe/logo.png',
    heroImageUrl: '/assets/modernaxe/01.jpg',
    assistantAvatarUrl: '/assets/modernaxe/anya-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot, brush line & yard edge cleanup',
        subtitleEs: 'Lote residencial, linderos y limpieza de maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Homesite mulching & underbrush clearing',
        subtitleEs: 'Desbroce forestal y limpieza para vivienda',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre forestry mulching or lot clearing',
        subtitleEs: 'Acre completo de desbroce o limpieza de lote',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre tract clearing, trails & fence corridors',
        subtitleEs: 'Parcela rural, senderos y corredores de cercas',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Large tracts & ranch land · 15% volume savings',
        subtitleEs: 'Grandes terrenos y ranchos · 15% de ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Palmetto',
        labelEs: 'Maleza Ligera y Palmito',
        descriptionEn: 'Overgrown grass, small saplings, brush hogging & fence edge clearing.',
        descriptionEs: 'Pasto alto, brotes pequeños, desmalezado y bordes de cerca.',
        fixedRates: {
          '0.25': [1100, 1450],
          '0.50': [1350, 1775],
          '1.00': [1750, 2275],
          '2.00': [3100, 4100],
        },
        perAcreRange: [1450, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Moderate Brush & Peppers',
        labelEs: 'Vegetación y Maleza Media',
        descriptionEn: 'Brazilian pepper, thick palmetto underbrush, vines & overgrown lots.',
        descriptionEs: 'Pimienta brasileña, palmito denso, enredaderas y lotes cubiertos.',
        fixedRates: {
          '0.25': [1450, 1925],
          '0.50': [1800, 2400],
          '1.00': [2350, 3100],
          '2.00': [4300, 5650],
        },
        perAcreRange: [1950, 2600],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Dense Woods & Storm Debris',
        labelEs: 'Vegetación Densa y Escombro',
        descriptionEn: 'Heavy wooded lots, downed trees, storm debris & full clearing prep.',
        descriptionEs: 'Terreno denso, árboles caídos, tormenta y despeje total.',
        fixedRates: {
          '0.25': [1850, 2450],
          '0.50': [2300, 3050],
          '1.00': [3050, 4050],
          '2.00': [5750, 7550],
        },
        perAcreRange: [2650, 3550],
      },
    ],
    addons: [
      {
        id: 'dumpster-rental',
        icon: 'truck',
        price: 450,
        labelEn: 'Roll-Off Dumpster Rental (15–30 Yd)',
        labelEs: 'Renta de Contenedor (15–30 Yardas)',
        descriptionEn: 'Same-day delivery, driveway-safe protection & automated text updates.',
        descriptionEs: 'Entrega el mismo día, protección de entrada y avisos por texto.',
      },
      {
        id: 'stump-removal',
        icon: 'disc',
        price: 650,
        labelEn: 'Tree & Stump Removal',
        labelEs: 'Remoción de Árboles y Tocones',
        descriptionEn: 'Excavator stump pulling and hazardous tree clearing with clean finish.',
        descriptionEs: 'Extracción de tocones con excavadora y tala con acabado limpio.',
      },
      {
        id: 'fencing-prep',
        icon: 'shovel',
        price: 600,
        labelEn: 'Fence Line Prep & Post Work',
        labelEs: 'Despeje de Linderos y Cercas',
        descriptionEn: 'Corridor clearing ready for hog wire, barbed wire, or no-climb horse fence.',
        descriptionEs: 'Corredores listos para cerca ganadera, alambre de púas o equina.',
      },
      {
        id: 'demo-dirt-work',
        icon: 'wrench',
        price: 850,
        labelEn: 'Concrete Demo & General Dirt Work',
        labelEs: 'Demolición y Movimiento de Tierra',
        descriptionEn: 'Small demolition, slab break-up, grading, storm cleanup & haul-off.',
        descriptionEs: 'Demolición ligera, retiro de concreto, nivelación y escombros.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Locally Owned & Family-Operated · Fort Myers & Southwest Florida',
        es: 'Empresa Local y Familiar · Fort Myers y Suroeste de Florida',
      },
      licensedLabel: {
        en: 'USDOT 4051861 · Land Management & Roll-Off Fleet',
        es: 'USDOT 4051861 · Flota de Maquinaria y Contenedores',
      },
      spanishBadge: {
        en: 'Locally Owned & Family-Operated',
        es: 'Empresa Local y Familiar',
      },
      subheadline: {
        en: 'Personal, professional land clearing, FAE forestry mulching, 15–30 yd roll-off dumpster rentals with same-day delivery, tree & stump removal, demolition, storm clean-up, dirt work, and fencing across Fort Myers and Southwest Florida.',
        es: 'Limpieza de terrenos, desbroce forestal con cabezal FAE, renta de contenedores de 15 a 30 yardas con entrega el mismo día, remoción de árboles y tocones, demolición, limpieza de tormentas, tierra y cercas en Fort Myers y todo el Suroeste de Florida.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call or Text',
        es: 'Llama o Escribe',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Get Your Free Quote',
        es: 'Solicita Tu Cotización Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your land clearing, mulching, fencing, or dumpster rental project—fast, friendly SWFL response.',
        es: 'Cuéntanos sobre tu proyecto de limpieza, desbroce, cercas o renta de contenedor—atención rápida y directa en SWFL.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Preliminary Ballpark',
        es: 'Estimador Transparente · Referencia Rápida',
      },
      title: {
        en: 'Instant Land Clearing & Mulching Estimator',
        es: 'Calcula Tu Proyecto de Terreno al Instante',
      },
      subtitle: {
        en: 'Enter any acreage size, pick vegetation density, and add optional dumpster rental (15–30 yd), tree/stump removal, fence line prep, or demolition & dirt work. 15% savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad vegetal y agrega contenedor (15–30 yardas), remoción de tocones, linderos o demolición. 15% de descuento desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures include equipment mobilization. Final quotes depend on brush density, access, stump/debris volume & disposal—confirmed free before work starts.',
        es: 'Los montos son estimados preliminares e incluyen movilización. El precio final depende de la densidad, accesos y volumen de retiro—confirmado gratis antes de iniciar.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Walk-Through',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your property specs directly to Modern Axe Land Services, LLC.',
        es: 'Envía los detalles de tu propiedad directamente a Modern Axe Land Services, LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Fri 7–5 · Sat 7–12',
        es: 'Agenda en Vivo · Lun–Vie 7–5 · Sáb 7–12',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Choose an open weekday window for an on-site walk-through or call/text (239) 246-4518 for Saturday morning availability and same-day dumpster deliveries.',
        es: 'Elige un horario disponible entre semana para evaluar tu propiedad, o llama/escribe al (239) 246-4518 para disponibilidad de sábado por la mañana y entrega de contenedores el mismo día.',
      },
    },
    services: {
      kicker: {
        en: 'Dumpster Rentals · Site Services · Land Management',
        es: 'Contenedores · Servicios de Sitio · Manejo de Tierras',
      },
      title: {
        en: 'Our Land, Site & Dumpster Services',
        es: 'Nuestros Servicios de Terrenos y Contenedores',
      },
      subtitle: {
        en: 'From overgrown property lines and full new-construction clears to clean 15–30 cubic yard dumpsters, stump pulling, demolition, and durable rural fencing—handled by our friendly family-operated team.',
        es: 'Desde linderos cubiertos y limpieza completa para obra nueva hasta contenedores de 15 a 30 yardas, extracción de tocones, demolición y cercas rurales—con atención personal y familiar.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Field Work · 12 Verified Photos',
        es: 'Trabajos Reales Publicados · 12 Fotos',
      },
      title: {
        en: 'Southwest Florida Jobsites & Equipment in Action',
        es: 'Proyectos Reales y Flota en el Suroeste de Florida',
      },
      subtitle: {
        en: 'Authentic photography straight from Modern Axe Land Services, LLC—featuring our orange-and-black Kubota SVL + FAE mulcher, KX057-5 excavator, 3-truck roll-off dumpster fleet, concrete demo, and Stretch-n-Go fencing rig.',
        es: 'Fotografía real de Modern Axe Land Services, LLC: Kubota SVL con desbrozadora FAE, excavadora KX057-5, flota de camiones de contenedores, demolición de concreto y maquinaria de cercas.',
      },
    },
    reviews: {
      kicker: {
        en: 'Customer Feedback · Fort Myers & Southwest Florida',
        es: 'Opiniones de Clientes · Fort Myers y SWFL',
      },
      title: {
        en: 'What SWFL Property Owners Say',
        es: 'Lo Que Dicen Nuestros Clientes en SWFL',
      },
      subtitle: {
        en: 'Feedback from homeowners, builders, and landowners across Lee, Collier, Charlotte, Sarasota, Hendry & Glades Counties—or check our Google, Facebook & Instagram profiles.',
        es: 'Comentarios de propietarios, constructores y dueños de terrenos en los condados de Lee, Collier, Charlotte, Sarasota, Hendry y Glades—o visita nuestros perfiles en Google, Facebook e Instagram.',
      },
      leaveReviewNote: {
        en: 'Connect with Modern Axe Land Services, LLC on Google, Facebook & Instagram',
        es: 'Conecta con Modern Axe Land Services, LLC en Google, Facebook e Instagram',
      },
    },
    faq: {
      kicker: {
        en: 'Straight Answers Before Mobilization',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Details on our 15–30 yd dumpster sizes, forestry mulching vs. traditional clearing, fencing options, SWFL service counties, and fast scheduling.',
        es: 'Detalles sobre nuestros contenedores de 15 a 30 yardas, desbroce forestal vs. limpieza tradicional, tipos de cercas, condados atendidos y programación rápida.',
      },
    },
    footer: {
      tagline: {
        en: 'Locally owned and family-operated land clearing, forestry mulching, 15–30 yd dumpster rentals, tree & stump removal, demolition, storm clean-up, dirt work, and fencing serving Fort Myers and Southwest Florida.',
        es: 'Empresa local y familiar de limpieza de terrenos, desbroce forestal, renta de contenedores de 15–30 yardas, árboles y tocones, demolición, tormentas, tierra y cercas en Fort Myers y el Suroeste de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Anya with Modern Axe Land Services, LLC. Need an estimate for land clearing, forestry mulching, tree & stump removal, fencing, demolition, or a same-day 15–30 yd dumpster rental? Ask away or book a free walk-through!',
      welcomeEs:
        '¡Hola! Soy Anya de Modern Axe Land Services, LLC. ¿Necesitas cotizar limpieza de terreno, desbroce forestal, árboles y tocones, cercas, demolición o un contenedor de 15–30 yardas con entrega el mismo día? ¡Pregúntame o agenda tu visita gratis!',
      extraInstructions:
        'Modern Axe Land Services, LLC is a locally owned and family-operated land management, site services, and dumpster rental company headquartered at 2614 Larmie Street, Fort Myers, FL 33907 (FMCSA registered USDOT 4051861, Florida Sunbiz L22000126406, led by President Matthew "Matt" Rathgeb). Phone / Text: (239) 246-4518. Hours: Monday–Friday 7:00 AM – 5:00 PM, Saturday 7:00 AM – 12:00 PM, Sunday Closed. Service Area: Lee, Collier, Charlotte, Sarasota, Hendry, and Glades Counties across Southwest Florida (Fort Myers, Cape Coral, Naples, Bonita Springs, Estero, Lehigh Acres, Punta Gorda). Core Services: (1) Land & Lot Clearing (overgrown property lines to full new-construction lot clears), (2) Forestry Mulching (Kubota SVL + FAE mulcher processing underbrush and invasives on site with zero burn piles, keeping topsoil & desirable trees intact—great for yards, ATV trails, and recreational land), (3) Residential & Commercial Dumpster Rentals in 4 sizes: 15 Cubic Yard (14\'L x 7.5\'W x 4\'H), 20 Cubic Yard (16\'L x 7.5\'W x 4.5\'H), 25 Cubic Yard (16\'L x 7.5\'W x 5.5\'H), and 30 Cubic Yard (18\'L x 7.5\'W x 6.0\'H) featuring same-day delivery, driveway-safe protection, automated text/email updates, and an easy online customer portal for invoicing & timestamped service history, (4) Tree & Stump Removal (Kubota KX057-5 excavator stump pulling), (5) Fencing (Hog Wire, Barbed Wire, and No-Climb Horse Fence installed with our Stretch-n-Go dispenser and hydraulic post pounder), (6) Storm Clean-Up, Demolition Services (including concrete demo), Brush Hogging, and General Dirt Work. Verified Profiles: Google Business (https://share.google/WiE7zTIRHJWqEOXAD), Facebook (https://www.facebook.com/ModernAxeLandServices), Instagram (https://www.instagram.com/modernaxelandservices/). IMPORTANT: NEVER link to or mention the old external website URL (modernaxelandservices.com). Always put customer service first.',
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'layers',
      titleEn: 'Land & Lot Clearing',
      titleEs: 'Limpieza de Terrenos y Lotes',
      summaryEn:
        'From clearing overgrown property lines to full-scale lot clears for new construction—our specialized equipment and friendly crew turn your property goals into reality efficiently.',
      summaryEs:
        'Desde linderos cubiertos de maleza hasta limpieza total para obra nueva: nuestro equipo especializado y trato cercano hacen realidad tu proyecto.',
      highlightsEn: [
        'Traditional land clearing & grubbing for build pads',
        'Overgrown property lines & residential lots',
        'Prep ready for construction, driveways & drainage',
      ],
      highlightsEs: [
        'Limpieza tradicional y preparación para construcción',
        'Linderos invadidos y lotes residenciales',
        'Superficie lista para obra, accesos y drenaje',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Desbroce Forestal',
      summaryEn:
        'Cut and process brush, palmetto, and invasive species on site with one machine—eliminating costly burn piles and haul-off while leaving topsoil and desirable trees undisturbed.',
      summaryEs:
        'Corta y procesa maleza, palmito y especies invasoras en un solo paso, sin quemas ni acarreo costoso, protegiendo el suelo fértil y los árboles que deseas conservar.',
      highlightsEn: [
        'No burn piles or hauling fees—clean mulch finish',
        'Preserves healthy topsoil & mature shade trees',
        'Ideal for backyards, ATV trails & lot access',
      ],
      highlightsEs: [
        'Sin quemas ni fletes—acabado en mantillo natural',
        'Protege la capa vegetal y árboles de sombra',
        'Ideal para patios, senderos ATV y acceso a lotes',
      ],
    },
    {
      id: 'dumpster-rentals',
      number: '03',
      icon: 'truck',
      titleEn: 'Dumpster Rentals (15–30 Yd)',
      titleEs: 'Renta de Contenedores (15–30 Yd)',
      summaryEn:
        'Clean, well-maintained residential and commercial roll-offs in 15, 20, 25, and 30 cubic yard sizes with driveway-safe protection, same-day delivery, and automated text updates.',
      summaryEs:
        'Contenedores residenciales y comerciales de 15, 20, 25 y 30 yardas cúbicas con protección de entrada, entrega el mismo día y avisos automáticos por texto y correo.',
      highlightsEn: [
        '15 yd (14\'L) · 20 yd (16\'L) · 25 yd (16\'L) · 30 yd (18\'L)',
        'Same-day delivery & driveway-safe protection',
        'Easy online booking, invoices & status updates',
      ],
      highlightsEs: [
        '15 yd (14\'L) · 20 yd (16\'L) · 25 yd (16\'L) · 30 yd (18\'L)',
        'Entrega el mismo día y protección para entradas',
        'Reserva fácil en línea, facturas y seguimiento',
      ],
    },
    {
      id: 'tree-stump-removal',
      number: '04',
      icon: 'shield',
      titleEn: 'Tree & Stump Removal',
      titleEs: 'Remoción de Árboles y Tocones',
      summaryEn:
        'Heavy-duty tree clearing and full excavator stump pulling using our Kubota KX057-5 and grapple loader—removing stubborn roots cleanly so you can build, fence, or mow.',
      summaryEs:
        'Tala segura y extracción completa de tocones con excavadora Kubota KX057-5 y garra hidráulica, dejando el terreno libre de raíces para construir, cercar o podar.',
      highlightsEn: [
        'Complete root ball & stump extraction',
        'Grapple loading into our own roll-off dumpsters',
        'Clean finish for yards, pastures & build sites',
      ],
      highlightsEs: [
        'Extracción completa de tocones y raíces',
        'Carga directa a nuestros propios contenedores',
        'Acabado limpio para patios, potreros y obras',
      ],
    },
    {
      id: 'fencing',
      number: '05',
      icon: 'wrench',
      titleEn: 'Agricultural & Rural Fencing',
      titleEs: 'Cercas Ganaderas y Rurales',
      summaryEn:
        'Built tight and straight with our hydraulic post pounder and Stretch-n-Go dispenser—specializing in hog wire, barbed wire, and no-climb horse fence across Southwest Florida.',
      summaryEs:
        'Instalación firme y alineada con martillo hidráulico de postes y dispensador Stretch-n-Go: cercas de malla porcina (hog wire), alambre de púas y malla equina anti-escalada.',
      highlightsEn: [
        'Hog wire, barbed wire & no-climb horse fence',
        'Hydraulic post pounding for deep, lasting hold',
        'Fence line brush clearing included as needed',
      ],
      highlightsEs: [
        'Hog wire, alambre de púas y malla para caballos',
        'Hincado hidráulico para máxima firmeza',
        'Despeje de maleza en el lindero si se requiere',
      ],
    },
    {
      id: 'storm-demo-dirt',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Clean-Up, Demo & Dirt Work',
      titleEs: 'Tormentas, Demolición y Tierra',
      summaryEn:
        'Fast post-storm debris cleanup, concrete and small structure demolition, brush hogging, and general dirt work backed by our own trucks, dumpsters, and excavators.',
      summaryEs:
        'Respuesta rápida tras tormentas, demolición de concreto y estructuras ligeras, desmalezado (brush hogging) y movimiento de tierra con flota propia de camiones y excavadoras.',
      highlightsEn: [
        'Hurricane debris clearing & bulk log haul-off',
        'Concrete slab breakup & demolition services',
        'Brush hogging & general grading / dirt work',
      ],
      highlightsEs: [
        'Retiro de escombros de huracán y troncos grandes',
        'Demolición y retiro de losas de concreto',
        'Brush hogging y nivelación general de tierra',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'ma-fae-mulcher',
      url: '/assets/modernaxe/01.jpg',
      titleEn: 'Kubota SVL + FAE Forestry Mulcher',
      titleEs: 'Desbrozadora Forestal Kubota SVL + FAE',
      locationEn: 'Fort Myers, FL',
      locationEs: 'Fort Myers, FL',
      captionEn:
        'Our custom-wrapped orange-and-black track loader running a heavy FAE mulching head—turning dense Florida brush into uniform ground cover.',
      captionEs:
        'Nuestra cargadora sobre orugas en negro y naranja operando un cabezal triturador FAE para convertir maleza densa en mantillo limpio.',
    },
    {
      id: 'ma-land-clearing',
      url: '/assets/modernaxe/02.jpg',
      titleEn: 'Root Ball & Land Clearing',
      titleEs: 'Extracción de Raíces y Limpieza de Lote',
      locationEn: 'Southwest Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Modern Axe grapple loader lifting a massive tangled root system during full lot clearing for a clean residential build site.',
      captionEs:
        'Equipo Modern Axe retirando un sistema radicular completo durante una limpieza integral de lote residencial.',
    },
    {
      id: 'ma-stump-pulling',
      url: '/assets/modernaxe/03.jpg',
      titleEn: 'Excavator Stump Pulling',
      titleEs: 'Extracción de Tocones con Excavadora',
      locationEn: 'Lee County, FL',
      locationEs: 'Condado de Lee, FL',
      captionEn:
        'Heavy-duty hydraulic thumb on our Kubota excavator pulling an oversized stump and root mass cleanly out of the ground.',
      captionEs:
        'Nuestra excavadora Kubota extrayendo de raíz un tocón de gran tamaño para dejar el terreno listo para construir o nivelar.',
    },
    {
      id: 'ma-dumpster-fleet',
      url: '/assets/modernaxe/04.jpg',
      titleEn: 'Modern Axe Roll-Off Dumpster Fleet',
      titleEs: 'Flota de Camiones para Contenedores',
      locationEn: 'SWFL · 6 Counties',
      locationEs: 'SWFL · 6 Condados',
      captionEn:
        'Clean, well-maintained roll-off trucks ready for same-day 15, 20, 25, and 30 cubic yard dumpster deliveries across Southwest Florida.',
      captionEs:
        'Camiones propios listos para entrega el mismo día de contenedores de 15, 20, 25 y 30 yardas en todo el Suroeste de Florida.',
    },
    {
      id: 'ma-storm-cleanup',
      url: '/assets/modernaxe/05.jpg',
      titleEn: 'Storm Clean-Up & Roll-Off Loading',
      titleEs: 'Limpieza por Tormenta y Carga de Troncos',
      locationEn: 'Fort Myers Area, FL',
      locationEs: 'Área de Fort Myers, FL',
      captionEn:
        'Grapple loader hoisting cut palm trunks directly into our black roll-off dumpster during rapid post-storm cleanup.',
      captionEs:
        'Cargadora con garra depositando troncos de palma directamente en nuestro contenedor negro durante limpieza tras tormenta.',
    },
    {
      id: 'ma-concrete-demo',
      url: '/assets/modernaxe/06.jpg',
      titleEn: 'Concrete Demolition Services',
      titleEs: 'Demolición y Retiro de Concreto',
      locationEn: 'Southwest Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Orange Modern Axe excavator breaking up and removing heavy concrete slabs cleanly with zero mess left behind.',
      captionEs:
        'Excavadora Modern Axe rompiendo y retirando losas pesadas de concreto con limpieza total del área.',
    },
    {
      id: 'ma-fence-stretcher',
      url: '/assets/modernaxe/07.jpg',
      titleEn: 'Hog Wire & No-Climb Fence Rig',
      titleEs: 'Instalación de Cercas Hog Wire y Equina',
      locationEn: 'SWFL Rural Properties',
      locationEs: 'Propiedades Rurales SWFL',
      captionEn:
        'Commercial Stretch-n-Go fence dispenser mounted on our Modern Axe track loader pulling crisp, tight wire lines across pasture.',
      captionEs:
        'Dispensador comercial Stretch-n-Go instalado en nuestra cargadora para tensar mallas ganaderas y cercas ecuestres con precisión.',
    },
    {
      id: 'ma-post-pounder',
      url: '/assets/modernaxe/08.jpg',
      titleEn: 'Hydraulic Post Pounding & Alignment',
      titleEs: 'Hincado Hidráulico de Postes',
      locationEn: 'Southwest Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'Precision fence post installation along a long rural perimeter using our dedicated hydraulic post pounder attachment.',
      captionEs:
        'Instalación precisa de postes perimetrales en terrenos rurales con martillo hidráulico especializado.',
    },
    {
      id: 'ma-dirt-work',
      url: '/assets/modernaxe/09.jpg',
      titleEn: 'General Dirt Work & Excavation',
      titleEs: 'Excavación y Movimiento de Tierra',
      locationEn: 'Fort Myers, FL',
      locationEs: 'Fort Myers, FL',
      captionEn:
        'Family-operated crew (and shop dog!) running our Kubota KX057-5 mini excavator for trenching, grading, and sandy-soil site work.',
      captionEs:
        'Equipo familiar operando nuestra mini excavadora Kubota KX057-5 para zanjas, nivelación y trabajos generales de tierra.',
    },
    {
      id: 'ma-mulching-overview',
      url: '/assets/modernaxe/10.jpg',
      titleEn: 'Selective Underbrush Mulching',
      titleEs: 'Desbroce Selectivo de Maleza',
      locationEn: 'Lee & Collier Area',
      locationEs: 'Área de Lee y Collier',
      captionEn:
        'Opening up thick Florida undergrowth while preserving healthy canopy trees—ready for backyard use or recreational trails.',
      captionEs:
        'Despeje selectivo de maleza conservando árboles sanos para ampliar tu patio o abrir senderos recreativos.',
    },
    {
      id: 'ma-truck-door',
      url: '/assets/modernaxe/11.jpg',
      titleEn: 'Licensed Commercial Fleet (USDOT 4051861)',
      titleEs: 'Flota Comercial Certificada (USDOT 4051861)',
      locationEn: 'Fort Myers, FL',
      locationEs: 'Fort Myers, FL',
      captionEn:
        'Truck #3 of the Modern Axe fleet—clean, DOT-compliant equipment proudly serving homeowners and builders throughout SWFL.',
      captionEs:
        'Camión #3 de la flota Modern Axe: unidades limpias y certificadas al servicio de propietarios y constructores en SWFL.',
    },
    {
      id: 'ma-sunset-drop',
      url: '/assets/modernaxe/12.jpg',
      titleEn: 'Early-Morning & Sunset Dispatch',
      titleEs: 'Entregas Puntuales de Principio a Fin',
      locationEn: 'Southwest Florida',
      locationEs: 'Suroeste de Florida',
      captionEn:
        'From sunrise equipment staging to late-day dumpster pickups, our family-run crew shows up on time and puts service first.',
      captionEs:
        'Desde primera hora hasta el cierre de jornada, nuestro equipo familiar cumple cada entrega a tiempo y prioriza tu satisfacción.',
    },
  ],
  reviews: [
    {
      id: 'ma-rev-1',
      author: 'Brandon M.',
      locationEn: 'Fort Myers, FL',
      locationEs: 'Fort Myers, FL',
      serviceEn: 'Dumpster Rental (20 Yd)',
      serviceEs: 'Renta de Contenedor (20 Yd)',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Same-day drop-off on our renovation driveway with protective boards underneath so not a single mark was left. The automated text alerts for delivery and pickup made the whole process effortless.',
      textEs:
        'Entrega el mismo día en nuestra entrada con protección para no dañar el concreto. Los avisos automáticos por texto para entrega y recogida hicieron todo súper fácil.',
    },
    {
      id: 'ma-rev-2',
      author: 'Tanya R.',
      locationEn: 'Cape Coral, FL',
      locationEs: 'Cape Coral, FL',
      serviceEn: 'Land & Lot Clearing',
      serviceEs: 'Limpieza de Terreno',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Matt and his crew cleared our overgrown building lot quickly and communicated every step. Fair price, spotless cleanup, and genuinely friendly people to work with.',
      textEs:
        'Matt y su equipo limpiaron nuestro lote para construir con rapidez y excelente comunicación. Precio justo, acabado impecable y un trato muy amable.',
    },
    {
      id: 'ma-rev-3',
      author: 'Derek S.',
      locationEn: 'Lehigh Acres, FL',
      locationEs: 'Lehigh Acres, FL',
      serviceEn: 'Forestry Mulching',
      serviceEs: 'Desbroce Forestal',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Turned a wall of Brazilian pepper and palmetto into clean, walkable trails while saving our mature oaks and pines. No burn piles to babysit and the property looks twice as big.',
      textEs:
        'Transformaron una pared de maleza y palmito en senderos limpios y transitables conservando nuestros robles y pinos maduros. Sin quemas y la propiedad luce el doble de amplia.',
    },
    {
      id: 'ma-rev-4',
      author: 'Carlos G.',
      locationEn: 'Punta Gorda, FL',
      locationEs: 'Punta Gorda, FL',
      serviceEn: 'Hog Wire Fencing',
      serviceEs: 'Cerca Hog Wire',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Their hydraulic post pounder and wire stretcher made our perimeter hog wire fence look razor straight. Heavy-duty workmanship and done right on schedule.',
      textEs:
        'Con su martillo hidráulico y tensor de malla dejaron nuestra cerca perimetral hog wire perfectamente recta. Trabajo resistente y entregado puntualmente.',
    },
    {
      id: 'ma-rev-5',
      author: 'Heather K.',
      locationEn: 'Naples, FL',
      locationEs: 'Naples, FL',
      serviceEn: 'Concrete Demo & Stumps',
      serviceEs: 'Demolición y Tocones',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Pulled several huge stubborn stumps and broke up an old concrete pad in one trip, then hauled everything away in their own roll-off dumpster. One call handled everything.',
      textEs:
        'Sacaron varios tocones enormes y demolieron una losa de concreto vieja en un solo viaje, llevándose todo en su propio contenedor. Una sola llamada resolvió todo.',
    },
    {
      id: 'ma-rev-6',
      author: 'Wayne D.',
      locationEn: 'Estero, FL',
      locationEs: 'Estero, FL',
      serviceEn: 'Storm Clean-Up',
      serviceEs: 'Limpieza por Tormenta',
      rating: 4,
      dateEn: '',
      dateEs: '',
      textEn:
        'Reliable local family company. Responded fast after heavy winds dropped palm logs across our drive and got the yard cleared and safe without any hassle.',
      textEs:
        'Empresa familiar muy confiable. Respondieron rápido cuando el viento derribó troncos de palma en nuestro acceso y dejaron todo limpio y seguro sin complicaciones.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What dumpster rental sizes do you offer?',
      questionEs: '¿Qué tamaños de contenedores ofrecen en renta?',
      answerEn:
        'We offer 4 clean roll-off sizes: 15 Cubic Yard (14\'L × 7.5\'W × 4\'H), 20 Cubic Yard (16\'L × 7.5\'W × 4.5\'H), 25 Cubic Yard (16\'L × 7.5\'W × 5.5\'H), and 30 Cubic Yard (18\'L × 7.5\'W × 6.0\'H). Driveway-safe protection, same-day delivery, and automated text/email status updates come standard.',
      answerEs:
        'Ofrecemos 4 tamaños limpios: 15 Yardas (14\'L × 7.5\'A × 4\'H), 20 Yardas (16\'L × 7.5\'A × 4.5\'H), 25 Yardas (16\'L × 7.5\'A × 5.5\'H) y 30 Yardas (18\'L × 7.5\'A × 6.0\'H). Incluyen protección de entrada, entrega el mismo día y avisos automáticos por texto y correo.',
    },
    {
      id: 'faq-2',
      questionEn: 'Which Southwest Florida counties do you serve?',
      questionEs: '¿Qué condados del Suroeste de Florida atienden?',
      answerEn:
        'Based in Fort Myers, FL (2614 Larmie Street), we serve all of Lee, Collier, Charlotte, Sarasota, Hendry, and Glades Counties—including Fort Myers, Cape Coral, Naples, Bonita Springs, Estero, Lehigh Acres, and Punta Gorda.',
      answerEs:
        'Desde Fort Myers, FL (2614 Larmie Street), cubrimos los condados de Lee, Collier, Charlotte, Sarasota, Hendry y Glades—incluyendo Fort Myers, Cape Coral, Naples, Bonita Springs, Estero, Lehigh Acres y Punta Gorda.',
    },
    {
      id: 'faq-3',
      questionEn: 'What is the difference between forestry mulching and traditional land clearing?',
      questionEs: '¿Cuál es la diferencia entre desbroce forestal y limpieza tradicional?',
      answerEn:
        'Forestry mulching uses one machine to cut and grind brush, palmetto, and invasives into protective mulch on site—no burn piles or hauling fees, while keeping topsoil and mature trees intact. Traditional clearing and grubbing pulls stumps and roots completely for areas that will be built on.',
      answerEs:
        'El desbroce forestal procesa la maleza, palmito e invasoras en una sola máquina dejando mantillo en el sitio—sin quemas ni fletes, protegiendo el suelo y árboles sanos. La limpieza tradicional retira tocones y raíces por completo en zonas donde se va a construir.',
    },
    {
      id: 'faq-4',
      questionEn: 'What types of fencing do you install?',
      questionEs: '¿Qué tipos de cercas instalan?',
      answerEn:
        'We install durable rural and agricultural fencing including hog wire fencing, barbed wire fencing, and no-climb horse fence—using our hydraulic post pounder and commercial Stretch-n-Go dispenser for clean, long-lasting results.',
      answerEs:
        'Instalamos cercas rurales y ganaderas resistentes: malla porcina (hog wire), alambre de púas y malla equina anti-escalada (no-climb), con martillo hidráulico de postes y dispensador comercial Stretch-n-Go.',
    },
    {
      id: 'faq-5',
      questionEn: 'Do you handle concrete demolition, brush hogging, and storm clean-up?',
      questionEs: '¿Realizan demolición de concreto, brush hogging y limpieza de tormentas?',
      answerEn:
        'Yes! Beyond land clearing and dumpsters, our fleet handles tree and stump removal, concrete/structure demolition, brush hogging, general dirt work, and fast storm clean-up with our own trucks and roll-off containers.',
      answerEs:
        '¡Sí! Además de limpieza y contenedores, nuestra flota realiza remoción de árboles y tocones, demolición de concreto y estructuras, desmalezado (brush hogging), movimiento de tierra y limpieza rápida tras tormentas con camiones propios.',
    },
    {
      id: 'faq-6',
      questionEn: 'What are your hours and how do I book or get a quote?',
      questionEs: '¿Cuál es su horario y cómo puedo reservar o cotizar?',
      answerEn:
        'We are open Monday–Friday 7:00 AM – 5:00 PM and Saturday 7:00 AM – 12:00 PM (closed Sundays). Call or text (239) 246-4518, chat with Anya right here, or pick an open window on our walk-through calendar above.',
      answerEs:
        'Atendemos de lunes a viernes de 7:00 AM a 5:00 PM y sábados de 7:00 AM a 12:00 PM (domingos cerrado). Llama o escribe al (239) 246-4518, habla con Anya en el chat o elige una fecha en nuestro calendario de arriba.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Services Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLS';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Anya';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
