export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Google Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(239) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Fort Myers, Cape Coral, Naples or Punta Gorda',
      acreageLabel: 'Service / Project Size',
      acreageOptions: [
        'Dumpster Rental (15 / 20 / 25 / 30 Yd)',
        'Under 1/2 Acre (Lot Clearing / Mulching)',
        '1/2 – 2 Acres Forestry Mulching',
        'Tree & Stump Removal / Storm Clean-Up',
        'Fencing (Hog Wire / Barbed / Horse)',
        'Demolition / Dirt Work / 5+ Acres',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        'Thank you! Modern Axe Land Services, LLC will follow up shortly — or call/text us directly at (239) 246-4518.',
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Property or Acreage',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 1.50)',
      customAcreagePlaceholder: 'e.g. 1.50',
      customAcreageHint: 'Enter any size from 0.25 to 100+ acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation & Brush Density',
      step3Title: '3. Optional Dumpster & Site Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Forestry Mulching & Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A free on-site walk-through helps verify brush density, access width, and dumpster placement. Book directly with Anya, our virtual assistant, or using the calendar below.',
      estimateNoteAssistantCta: 'Book with Anya (Virtual Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Jordan Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(239) 555-0142',
      addressLabel: 'Property Address / City',
      addressPlaceholder: 'Fort Myers / Cape Coral / Naples / Punta Gorda',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Quote Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'Modern Axe Land Services, LLC will review your property specs and reach out promptly to coordinate your free walk-through or dumpster drop.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Density',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'Modern Axe Land Services, LLC',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Customer Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Service Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Jordan Miller',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(239) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / City',
      propertyAddressPlaceholder: 'Fort Myers / Cape Coral / Naples, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Summary',
      acreagePlaceholder: 'e.g. 1 Acre Forestry Mulching + 20 Yd Dumpster',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Forestry Mulching',
          line: '• Single-pass FAE forestry mulching of underbrush, palmetto, and invasives into clean mulch on site.',
        },
        {
          label: 'Land & Lot Clearing',
          line: '• Selective or traditional full lot clearing and grubbing ready for new construction.',
        },
        {
          label: 'Dumpster Rental',
          line: '• Roll-off dumpster rental (15, 20, 25, or 30 yd) with driveway-safe protection and text updates.',
        },
        {
          label: 'Tree & Stump Removal',
          line: '• Tree clearing and full excavator stump pulling with clean site finish.',
        },
        {
          label: 'Fencing',
          line: '• Hog wire, barbed wire, or no-climb horse fence installed with hydraulic post pounder.',
        },
        {
          label: 'Demo / Storm / Dirt',
          line: '• Concrete demolition, brush hogging, storm clean-up, and general dirt work.',
        },
      ],
      scopePlaceholder:
        'Describe land clearing, forestry mulching, dumpster rental, tree/stump removal, fencing, demolition, or dirt work...',
      scopeFallback:
        'Land clearing, forestry mulching, dumpster rental, and clean site finish per on-site evaluation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard Southwest Florida land clearing, mulching & dumpster terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Services Terms',
      standardTerms: [
        {
          title: 'Utilities & Underground Hazards:',
          body: 'Client will mark or disclose private irrigation lines, septic tanks, drainfields, wells, low-voltage wiring, hidden concrete, or fencing prior to mobilization.',
        },
        {
          title: 'Mulch Finish & Dumpster Scope:',
          body: 'Forestry mulching grinds vegetation into organic ground cover on site. Full stump pulling, roll-off haul-off, demolition, or fencing apply only where listed above.',
        },
        {
          title: 'Permits & Property Access:',
          body: 'Client confirms property boundaries, clear equipment/truck gate access, and any applicable county, city, or HOA approvals.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling may adjust for heavy rain or severe weather to protect property surfaces. Final balance is due upon completion and walkthrough.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'Modern Axe Land Services, LLC · 2614 Larmie St, Fort Myers, FL 33907 · (239) 246-4518 · USDOT 4051861',
      authorizedContractorLabel: 'Authorized Estimator / Officer',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas en Google',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(239) 555-0199',
      locationLabel: 'Dirección o Ciudad de la Propiedad',
      locationPlaceholder: 'Ej. Fort Myers, Cape Coral, Naples o Punta Gorda',
      acreageLabel: 'Servicio / Tamaño del Proyecto',
      acreageOptions: [
        'Renta de Contenedor (15 / 20 / 25 / 30 Yd)',
        'Menos de 1/2 Acre (Lote / Desbroce)',
        '1/2 – 2 Acres Desbroce Forestal',
        'Árboles, Tocones o Limpieza por Tormenta',
        'Cercas (Hog Wire / Púas / Equina)',
        'Demolición / Tierra / 5+ Acres',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación de la propiedad.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Modern Axe Land Services, LLC se comunicará contigo muy pronto — o llámanos/escríbenos al (239) 246-4518.',
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Tamaño en acres (admite decimales, ej. 1.50)',
      customAcreagePlaceholder: 'Ej. 1.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.25 hasta 100+ acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Vegetación y Maleza',
      step3Title: '3. Contenedor y Extras Opcionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Desbroce y Limpieza',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el monto exacto hacemos una visita gratuita para evaluar maleza, accesos y ubicación del contenedor. Agenda con Anya, nuestra asistente virtual, o en el calendario abajo.',
      estimateNoteAssistantCta: 'Reservar con Anya (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Alejandro Torres',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(239) 555-0142',
      addressLabel: 'Dirección o Ciudad',
      addressPlaceholder: 'Fort Myers / Cape Coral / Naples / Punta Gorda',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección de la propiedad.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'Modern Axe Land Services, LLC revisará los detalles de tu propiedad y te contactará pronto para coordinar tu visita gratuita o entrega de contenedor.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Densidad',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'Modern Axe Land Services, LLC',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña de Cliente',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Alejandro Torres',
      clientNameFallback: 'Propietario',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(239) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Ciudad',
      propertyAddressPlaceholder: 'Fort Myers / Cape Coral / Naples, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Área / Alcance',
      acreagePlaceholder: 'Ej. 1 Acre Desbroce + Contenedor de 20 Yd',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Desbroce Forestal',
          line: '• Desbroce forestal con cabezal FAE de maleza, palmito e invasoras en mantillo natural en sitio.',
        },
        {
          label: 'Limpieza de Lote',
          line: '• Limpieza selectiva o tradicional total lista para obra nueva.',
        },
        {
          label: 'Contenedor Roll-Off',
          line: '• Renta de contenedor (15, 20, 25 o 30 yardas) con protección de entrada y avisos por texto.',
        },
        {
          label: 'Árboles y Tocones',
          line: '• Remoción de árboles y extracción completa de tocones con excavadora.',
        },
        {
          label: 'Cercas Rurales',
          line: '• Cercas hog wire, alambre de púas o malla equina con martillo hidráulico de postes.',
        },
        {
          label: 'Demo / Tormenta / Tierra',
          line: '• Demolición de concreto, brush hogging, limpieza de tormentas y trabajo de tierra.',
        },
      ],
      scopePlaceholder:
        'Describe limpieza de terreno, desbroce forestal, contenedor, tocones, cercas, demolición o trabajo de tierra...',
      scopeFallback:
        'Limpieza de terreno, desbroce forestal, renta de contenedor y acabado limpio según evaluación en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de limpieza de terrenos, desbroce y contenedores en el Suroeste de Florida.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios y Obstáculos Subterráneos:',
          body: 'El cliente señalará líneas de riego, tanques sépticos, pozos, cables ocultos, concreto o cercas antes de iniciar maniobras.',
        },
        {
          title: 'Mantillo y Contenedor:',
          body: 'El desbroce forestal tritura la vegetación en mantillo orgánico en el sitio. La extracción de tocones, contenedor, demolición o cercas aplican según el alcance anterior.',
        },
        {
          title: 'Permisos y Acceso:',
          body: 'El cliente confirma linderos, acceso para maquinaria/camión y permisos municipales, del condado o HOA cuando apliquen.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación puede ajustarse ante lluvia intensa o clima severo. El saldo vence al concluir y revisar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'Modern Axe Land Services, LLC · 2614 Larmie St, Fort Myers, FL 33907 · (239) 246-4518 · USDOT 4051861',
      authorizedContractorLabel: 'Estimador Autorizado',
    },
  },
};
