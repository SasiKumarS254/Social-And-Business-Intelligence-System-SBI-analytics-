import React, { createContext, useContext, useState, useEffect } from 'react';
import { SupportedLanguage } from '../types';

export interface Translations {
  // Brand & Nav
  appTitle: string;
  appSubtitle: string;
  brandName: string;
  navDashboard: string;
  navDataSources: string;
  navPreprocessing: string;
  navSentiment: string;
  navBehaviour: string;
  navTrends: string;
  navReports: string;
  navRecommendations: string;
  navDatasetLibrary: string;
  navSettings: string;
  navPresentation: string;
  
  // Modules
  module1: string;
  module2: string;
  module3: string;
  module4: string;
  
  // Header & Controls
  searchPlaceholder: string;
  dateRange: string;
  allTime: string;
  last7Days: string;
  last30Days: string;
  last90Days: string;
  allCategories: string;
  allSources: string;
  filterButton: string;
  refreshButton: string;
  exportData: string;
  downloadSample: string;
  themeToggle: string;
  languageSelect: string;
  tourButton: string;
  notifications: string;
  markAllRead: string;
  noNotifications: string;
  dataQualityHealth: string;
  healthExcellent: string;
  
  // Dashboard KPIs
  kpiTotalRecords: string;
  kpiTotalRecordsSub: string;
  kpiSentimentRatio: string;
  kpiSentimentRatioSub: string;
  kpiEngagementRate: string;
  kpiEngagementRateSub: string;
  kpiEmergingTrends: string;
  kpiEmergingTrendsSub: string;
  kpiSatisfactionScore: string;
  kpiSatisfactionScoreSub: string;
  kpiTrendGrowth: string;
  kpiTrendGrowthSub: string;

  // Chart Titles & Sections
  chartSentimentDist: string;
  chartSentimentTrend: string;
  chartTrendingKeywords: string;
  chartEngagementBySource: string;
  chartProductInterest: string;
  chartCustomerSegments: string;
  recentInsightsTitle: string;
  systemActivityTitle: string;

  // Sentiment Studio
  sentimentStudioTitle: string;
  sentimentStudioSub: string;
  liveAnalyzerTitle: string;
  liveAnalyzerPlaceholder: string;
  analyzeButton: string;
  analyzingText: string;
  detectedSentiment: string;
  confidenceScore: string;
  polarityScore: string;
  topKeywords: string;
  complaintsDriversTitle: string;
  commonComplaints: string;
  featureRequests: string;
  satisfactionDrivers: string;
  analyzedRecordsTable: string;

  // Web Mining & Behaviour
  behaviourTitle: string;
  behaviourSub: string;
  totalSessions: string;
  pageViews: string;
  bounceRate: string;
  avgDuration: string;
  conversionRate: string;
  funnelTitle: string;
  clusterTitle: string;
  associationTitle: string;
  antecedent: string;
  consequent: string;
  support: string;
  confidence: string;
  lift: string;
  sessionExplorer: string;
  ruleExplanation: string;

  // Trend Intelligence
  trendTitle: string;
  trendSub: string;
  forecastTitle: string;
  historicalVsForecast: string;
  historicalSeries: string;
  forecastSeries: string;
  confidenceInterval: string;
  emergingTopicsTitle: string;
  momentum: string;
  statusHot: string;
  statusRising: string;
  statusStable: string;
  strategicPriorities: string;

  // Data Preprocessing
  prepTitle: string;
  prepSub: string;
  cleanPipelineTitle: string;
  cleanAllButton: string;
  cleaningInProgress: string;
  statsBeforeAfter: string;
  rawRecords: string;
  cleanRecords: string;
  duplicatesRemoved: string;
  missingHandled: string;
  normalizedText: string;
  retentionRate: string;
  anomalySummary: string;
  previewDataset: string;

  // Data Sources
  sourcesTitle: string;
  sourcesSub: string;
  uploadDataset: string;
  dragDropCsvJson: string;
  urlIngestTitle: string;
  urlPlaceholder: string;
  fetchValidateUrl: string;
  manualAddRecord: string;
  activeFeeds: string;

  // Reports Centre
  reportsTitle: string;
  reportsSub: string;
  generateReport: string;
  reportTypeExecutive: string;
  reportTypeSentiment: string;
  reportTypeBehaviour: string;
  reportTypeForecasting: string;
  printReport: string;
  exportPdfCsv: string;
  reportGeneratedAt: string;
  executiveSummary: string;
  methodologyNotes: string;

  // Recommendations
  recTitle: string;
  recSub: string;
  priorityHigh: string;
  priorityMedium: string;
  priorityLow: string;
  recCategoryMarketing: string;
  recCategoryProduct: string;
  recCategoryRetention: string;
  recCategoryContent: string;
  estimatedImpact: string;
  evidence: string;
  actionSteps: string;

  // Dataset Library & Settings
  libraryTitle: string;
  librarySub: string;
  recordCount: string;
  fileSize: string;
  lastUpdated: string;
  actions: string;
  settingsTitle: string;
  settingsSub: string;
  generalPrefs: string;
  themeSelection: string;
  lightMode: string;
  darkMode: string;
  resetDefaultData: string;
  resetConfirm: string;
  saveChanges: string;

  // Table Columns & Common
  colId: string;
  colCustomer: string;
  colProduct: string;
  colSource: string;
  colText: string;
  colSentiment: string;
  colRating: string;
  colDate: string;
  colStatus: string;
  positive: string;
  negative: string;
  neutral: string;
  cleanStatus: string;
  dirtyStatus: string;
  showingRecords: string;
  previous: string;
  next: string;
  close: string;
  viewAll: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  en: {
    appTitle: "Social & Business Intelligence System",
    appSubtitle: "Emerging Customer Trends • Text Mining • Web Mining • Behaviour Analysis",
    brandName: "SBI Analytics",
    navDashboard: "Executive Overview",
    navDataSources: "Data Sources",
    navPreprocessing: "Data Preprocessing",
    navSentiment: "Sentiment Studio",
    navBehaviour: "Behaviour Explorer",
    navTrends: "Trend Intelligence",
    navReports: "Reports Centre",
    navRecommendations: "Actionable Insights",
    navDatasetLibrary: "Dataset Library",
    navSettings: "Settings & System",
    navPresentation: "Capstone Review 1",

    module1: "Ingestion & Preprocessing",
    module2: "Text Mining & NLP Studio",
    module3: "Web Mining & Behaviour Analytics",
    module4: "Trend Prediction & Business Intelligence",

    searchPlaceholder: "Search records, keywords, products, patterns...",
    dateRange: "Date Window",
    allTime: "All Historical Time (6M)",
    last7Days: "Last 7 Days",
    last30Days: "Last 30 Days",
    last90Days: "Last 90 Days",
    allCategories: "All Categories",
    allSources: "All Sources",
    filterButton: "Filter",
    refreshButton: "Refresh Data",
    exportData: "Export Clean CSV",
    downloadSample: "Download Sample Dataset",
    themeToggle: "Toggle Theme",
    languageSelect: "Language",
    tourButton: "Interactive Tour",
    notifications: "System Alerts",
    markAllRead: "Mark all as read",
    noNotifications: "No new notifications",
    dataQualityHealth: "Data Quality Health Index",
    healthExcellent: "98.4% Clean & Verified",

    kpiTotalRecords: "Total Records Analyzed",
    kpiTotalRecordsSub: "Live customer & web events",
    kpiSentimentRatio: "Sentiment Distribution",
    kpiSentimentRatioSub: "Pos / Neu / Neg ratio",
    kpiEngagementRate: "Engagement Rate",
    kpiEngagementRateSub: "Avg clicks per active session",
    kpiEmergingTrends: "Emerging Trends Detected",
    kpiEmergingTrendsSub: "Statistical velocity spikes",
    kpiSatisfactionScore: "Customer Satisfaction (CSAT)",
    kpiSatisfactionScoreSub: "Based on 360+ verified reviews",
    kpiTrendGrowth: "Predicted Trend Growth",
    kpiTrendGrowthSub: "Next quarter trajectory",

    chartSentimentDist: "Sentiment Polarity Breakdown",
    chartSentimentTrend: "Customer Sentiment Velocity (Time Series)",
    chartTrendingKeywords: "Top Extracted Keywords (TF-IDF Weighted)",
    chartEngagementBySource: "Customer Engagement by Channel Source",
    chartProductInterest: "Product Category Affinity & Interest",
    chartCustomerSegments: "Behavioural Customer Segmentation (K-Means)",
    recentInsightsTitle: "AI Executive Recommendations",
    systemActivityTitle: "Real-Time Pipeline Ingestion Activity",

    sentimentStudioTitle: "Text Mining & Sentiment Analysis Studio",
    sentimentStudioSub: "NLP classification, TF-IDF term extraction, and customer driver synthesis",
    liveAnalyzerTitle: "Instant NLP Sentiment Tester",
    liveAnalyzerPlaceholder: "Type or paste real customer feedback, social post, or product review to classify in real-time...",
    analyzeButton: "Run Sentiment Analysis",
    analyzingText: "Processing NLP tokens...",
    detectedSentiment: "Detected Sentiment",
    confidenceScore: "Confidence Score",
    polarityScore: "Polarity Score",
    topKeywords: "Significant Extracted Keywords",
    complaintsDriversTitle: "Customer Drivers & Voice of Customer",
    commonComplaints: "High-Priority Friction Points",
    featureRequests: "Requested Capabilities",
    satisfactionDrivers: "Key Delight Factors",
    analyzedRecordsTable: "Analyzed Text Feedback Repository",

    behaviourTitle: "Web Mining & User Behaviour Analytics",
    behaviourSub: "Clickstream telemetry, session paths, behavioural clustering, and association rules",
    totalSessions: "Total Tracked Sessions",
    pageViews: "Aggregated Page Views",
    bounceRate: "Global Bounce Rate",
    avgDuration: "Avg Session Duration",
    conversionRate: "Conversion Rate",
    funnelTitle: "Omnichannel Customer Journey Funnel",
    clusterTitle: "Behavioural Segmentation (K-Means Clustering)",
    associationTitle: "Association Rule Mining (Apriori Co-occurrence)",
    antecedent: "Antecedent Item",
    consequent: "Consequent Item",
    support: "Support",
    confidence: "Confidence",
    lift: "Lift Ratio",
    sessionExplorer: "Interactive Session Explorer",
    ruleExplanation: "Commercial Meaning & Cross-sell Guidance",

    trendTitle: "Trend Prediction & Business Intelligence",
    trendSub: "Statistical time-series forecasting, momentum tracking, and executive decision models",
    forecastTitle: "Time-Series Customer Demand Forecast (6M Past + 3M Projected)",
    historicalVsForecast: "Historical Actuals vs Algorithmic Forecast",
    historicalSeries: "Historical Mentions & Demand",
    forecastSeries: "Projected Trend Trajectory",
    confidenceInterval: "95% Confidence Interval (Upper / Lower Bounds)",
    emergingTopicsTitle: "Emerging Market Topics & Fast-Rising Clusters",
    momentum: "Momentum Growth",
    statusHot: "Breakout",
    statusRising: "Accelerating",
    statusStable: "Established",
    strategicPriorities: "Executive Priority Matrix",

    prepTitle: "Data Collection & Preprocessing Pipeline",
    prepSub: "Automated cleansing, deduplication, regex normalization, and before/after audit",
    cleanPipelineTitle: "Active Preprocessing Engine",
    cleanAllButton: "Execute Complete Cleansing Pipeline",
    cleaningInProgress: "Running Preprocessing Algorithms...",
    statsBeforeAfter: "Before & After Dataset Verification Audit",
    rawRecords: "Raw Ingested Records",
    cleanRecords: "Sanitized Production Records",
    duplicatesRemoved: "Exact Duplicates Pruned",
    missingHandled: "Missing Values Imputed",
    normalizedText: "Normalized Text Strings",
    retentionRate: "Data Integrity Retention",
    anomalySummary: "Detected Data Anomalies & Noise Distribution",
    previewDataset: "Dataset Inspection & Transformation Table",

    sourcesTitle: "Data Source Management & Connectors",
    sourcesSub: "Configure social media feeds, review portals, web telemetry, and file uploads",
    uploadDataset: "Upload External Dataset (CSV / JSON)",
    dragDropCsvJson: "Drag & drop file here or click to browse (Max 50MB)",
    urlIngestTitle: "Authorized Public Feed & Web Ingestion URL",
    urlPlaceholder: "https://api.example.com/customer-reviews/v1/feed.json",
    fetchValidateUrl: "Validate & Ingest Feed",
    manualAddRecord: "Manually Record New Interaction Event",
    activeFeeds: "Active Real-Time Telemetry Connectors",

    reportsTitle: "Reports Centre & Strategic Export",
    reportsSub: "Generate enterprise-grade intelligence dossiers with charts, KPIs, and recommendations",
    generateReport: "Generate Intelligence Briefing",
    reportTypeExecutive: "C-Level Executive Comprehensive Summary",
    reportTypeSentiment: "Text Mining & Sentiment Deep-Dive",
    reportTypeBehaviour: "Web Mining & User Conversion Report",
    reportTypeForecasting: "Quarterly Demand & Trend Forecasting",
    printReport: "Print / Save PDF Report",
    exportPdfCsv: "Export Analysis (CSV / JSON)",
    reportGeneratedAt: "Briefing Compiled On",
    executiveSummary: "Executive Digest & Strategic Synthesis",
    methodologyNotes: "Methodology & Statistical Rigor Notes",

    recTitle: "Actionable Business Recommendations",
    recSub: "Data-driven interventions prioritized by strategic impact and estimated business ROI",
    priorityHigh: "High Priority",
    priorityMedium: "Medium Priority",
    priorityLow: "Low Priority",
    recCategoryMarketing: "Marketing & Growth",
    recCategoryProduct: "Product Engineering",
    recCategoryRetention: "Retention & Loyalty",
    recCategoryContent: "Content & Community",
    estimatedImpact: "Projected Business Impact",
    evidence: "Underlying Data Evidence",
    actionSteps: "Recommended Tactical Action",

    libraryTitle: "Dataset Management Library",
    librarySub: "Repository of raw, transformed, synthetic, and imported data assets",
    recordCount: "Record Count",
    fileSize: "Estimated Size",
    lastUpdated: "Last Transformed",
    actions: "Actions",
    settingsTitle: "Platform Settings & Algorithms",
    settingsSub: "Fine-tune NLP thresholds, UI parameters, language localization, and reset states",
    generalPrefs: "General Application Preferences",
    themeSelection: "Appearance & Theme Mode",
    lightMode: "Enterprise Light Theme",
    darkMode: "Executive Dark Theme",
    resetDefaultData: "Restore Demonstration Baseline Dataset",
    resetConfirm: "Are you sure you want to reset all records to the original 360 baseline?",
    saveChanges: "Save Configuration",

    colId: "Record ID",
    colCustomer: "Customer",
    colProduct: "Product / Entity",
    colSource: "Source Channel",
    colText: "Extracted Comment / Payload",
    colSentiment: "Sentiment",
    colRating: "Rating",
    colDate: "Timestamp",
    colStatus: "Quality Status",
    positive: "Positive",
    negative: "Negative",
    neutral: "Neutral",
    cleanStatus: "Clean",
    dirtyStatus: "Needs Cleaning",
    showingRecords: "Showing",
    previous: "Previous",
    next: "Next",
    close: "Close",
    viewAll: "View All"
  },

  es: {
    appTitle: "Sistema de Inteligencia Social y Empresarial",
    appSubtitle: "Tendencias Emergentes de Clientes • Minería de Texto • Minería Web • Patrones de Conducta",
    brandName: "SBI Analytics",
    navDashboard: "Resumen Ejecutivo",
    navDataSources: "Fuentes de Datos",
    navPreprocessing: "Preprocesamiento",
    navSentiment: "Estudio de Sentimiento",
    navBehaviour: "Explorador de Conducta",
    navTrends: "Inteligencia de Tendencias",
    navReports: "Centro de Informes",
    navRecommendations: "Recomendaciones Clave",
    navDatasetLibrary: "Biblioteca de Datos",
    navSettings: "Ajustes y Sistema",
    navPresentation: "Revisión 1 Capstone",

    module1: "Captura y Preprocesamiento",
    module2: "Minería de Texto y PLN",
    module3: "Minería Web y Conducta",
    module4: "Pronóstico y BI",

    searchPlaceholder: "Buscar registros, palabras clave, productos, patrones...",
    dateRange: "Rango Temporal",
    allTime: "Todo el Periodo (6 Meses)",
    last7Days: "Últimos 7 Días",
    last30Days: "Últimos 30 Días",
    last90Days: "Últimos 90 Días",
    allCategories: "Todas las Categorías",
    allSources: "Todas las Fuentes",
    filterButton: "Filtrar",
    refreshButton: "Actualizar Datos",
    exportData: "Exportar CSV Limpio",
    downloadSample: "Descargar Datos de Muestra",
    themeToggle: "Alternar Tema",
    languageSelect: "Idioma",
    tourButton: "Guía Interactiva",
    notifications: "Alertas del Sistema",
    markAllRead: "Marcar leídas",
    noNotifications: "Sin nuevas alertas",
    dataQualityHealth: "Índice de Calidad de Datos",
    healthExcellent: "98.4% Limpio y Verificado",

    kpiTotalRecords: "Total de Registros Analizados",
    kpiTotalRecordsSub: "Eventos web y opiniones en vivo",
    kpiSentimentRatio: "Distribución de Sentimiento",
    kpiSentimentRatioSub: "Proporción Pos / Neu / Neg",
    kpiEngagementRate: "Tasa de Interacción",
    kpiEngagementRateSub: "Clics promedio por sesión activa",
    kpiEmergingTrends: "Tendencias Emergentes",
    kpiEmergingTrendsSub: "Picos de aceleración estadística",
    kpiSatisfactionScore: "Satisfacción del Cliente (CSAT)",
    kpiSatisfactionScoreSub: "Basado en 360+ reseñas verificadas",
    kpiTrendGrowth: "Crecimiento Proyectado",
    kpiTrendGrowthSub: "Trayectoria del próximo trimestre",

    chartSentimentDist: "Desglose de Polaridad del Sentimiento",
    chartSentimentTrend: "Evolución del Sentimiento del Cliente (Serie Temporal)",
    chartTrendingKeywords: "Palabras Clave Destacadas (Ponderadas TF-IDF)",
    chartEngagementBySource: "Interacción de Clientes por Canal de Origen",
    chartProductInterest: "Afinidad e Interés por Categoría de Producto",
    chartCustomerSegments: "Segmentación de Clientes por Conducta (K-Means)",
    recentInsightsTitle: "Recomendaciones Estratégicas de la IA",
    systemActivityTitle: "Actividad del Flujo de Procesamiento en Tiempo Real",

    sentimentStudioTitle: "Estudio de Minería de Texto y Sentimiento",
    sentimentStudioSub: "Clasificación con PLN, extracción TF-IDF y síntesis de factores clave",
    liveAnalyzerTitle: "Evaluador Instantáneo de Sentimiento",
    liveAnalyzerPlaceholder: "Escriba o pegue comentarios reales, publicaciones o reseñas para clasificar al instante...",
    analyzeButton: "Ejecutar Análisis de Sentimiento",
    analyzingText: "Procesando tokens de PLN...",
    detectedSentiment: "Sentimiento Detectado",
    confidenceScore: "Puntuación de Confianza",
    polarityScore: "Puntuación de Polaridad",
    topKeywords: "Palabras Clave Extraídas",
    complaintsDriversTitle: "Factores de Satisfacción y Fricción",
    commonComplaints: "Puntos de Fricción Frecuentes",
    featureRequests: "Funcionalidades Solicitadas",
    satisfactionDrivers: "Factores Clave de Aprobación",
    analyzedRecordsTable: "Repositorio de Opiniones Analizadas",

    behaviourTitle: "Minería Web y Análisis de Conducta",
    behaviourSub: "Telemetría de clics, rutas de sesión, agrupamiento y reglas de asociación",
    totalSessions: "Sesiones Totales Registradas",
    pageViews: "Vistas de Página Agregadas",
    bounceRate: "Tasa Global de Rebote",
    avgDuration: "Duración Media de Sesión",
    conversionRate: "Tasa de Conversión",
    funnelTitle: "Embudo de la Experiencia del Cliente",
    clusterTitle: "Segmentación de Conducta (Agrupamiento K-Means)",
    associationTitle: "Minería de Reglas de Asociación (Apriori)",
    antecedent: "Ítem Antecedente",
    consequent: "Ítem Consecuente",
    support: "Soporte",
    confidence: "Confianza",
    lift: "Razón de Lift",
    sessionExplorer: "Explorador Interactivo de Sesiones",
    ruleExplanation: "Significado Comercial y Venta Cruzada",

    trendTitle: "Predicción de Tendencias e Inteligencia Comercial",
    trendSub: "Modelos estadísticos de series temporales, velocidad de crecimiento y decisiones",
    forecastTitle: "Pronóstico de Demanda de Clientes (6M Pasados + 3M Proyectados)",
    historicalVsForecast: "Valores Reales Históricos vs Pronóstico Algorítmico",
    historicalSeries: "Menciones Reales y Demanda Pasada",
    forecastSeries: "Trayectoria de Tendencia Proyectada",
    confidenceInterval: "Intervalo de Confianza del 95% (Límites Superior/Inferior)",
    emergingTopicsTitle: "Temas de Mercado Emergentes y Grupos en Ascenso",
    momentum: "Impulso de Crecimiento",
    statusHot: "Revolucionario",
    statusRising: "Acelerando",
    statusStable: "Establecido",
    strategicPriorities: "Matriz de Prioridades Estratégicas",

    prepTitle: "Flujo de Recopilación y Preprocesamiento de Datos",
    prepSub: "Limpieza automatizada, eliminación de duplicados, normalización y auditoría",
    cleanPipelineTitle: "Motor Activo de Preprocesamiento",
    cleanAllButton: "Ejecutar Pipeline Completo de Limpieza",
    cleaningInProgress: "Ejecutando Algoritmos de Preprocesamiento...",
    statsBeforeAfter: "Auditoría Comparativa Antes y Después",
    rawRecords: "Registros Originales Capturados",
    cleanRecords: "Registros Sanitizados Listos",
    duplicatesRemoved: "Duplicados Exactos Eliminados",
    missingHandled: "Valores Faltantes Imputados",
    normalizedText: "Cadenas de Texto Normalizadas",
    retentionRate: "Retención de Integridad",
    anomalySummary: "Distribución de Ruido y Anomalías Detectadas",
    previewDataset: "Tabla de Inspección y Transformación de Datos",

    sourcesTitle: "Gestión de Fuentes de Datos y Conectores",
    sourcesSub: "Configuración de redes sociales, portales de reseñas y subida de archivos",
    uploadDataset: "Subir Conjunto de Datos Externo (CSV / JSON)",
    dragDropCsvJson: "Arrastre el archivo aquí o haga clic para buscar (Máx 50MB)",
    urlIngestTitle: "Fuente Pública Autorizada y URL de Ingesta Web",
    urlPlaceholder: "https://api.ejemplo.com/resenas-clientes/v1/feed.json",
    fetchValidateUrl: "Validar e Ingerir Fuente",
    manualAddRecord: "Registrar Manualmente Nuevo Evento",
    activeFeeds: "Conectores de Telemetría Activos",

    reportsTitle: "Centro de Informes y Exportación Estratégica",
    reportsSub: "Genere informes ejecutivos con gráficos interactivos, KPIs y recomendaciones",
    generateReport: "Generar Informe Ejecutivo",
    reportTypeExecutive: "Resumen Integral para Dirección General",
    reportTypeSentiment: "Informe Profundo de Minería de Texto",
    reportTypeBehaviour: "Informe de Minería Web y Conversión",
    reportTypeForecasting: "Pronóstico Trimestral de Tendencias",
    printReport: "Imprimir / Guardar Informe PDF",
    exportPdfCsv: "Exportar Análisis (CSV / JSON)",
    reportGeneratedAt: "Informe Compilado el",
    executiveSummary: "Síntesis Estratégica y Resumen Ejecutivo",
    methodologyNotes: "Notas de Rigor Metodológico y Estadístico",

    recTitle: "Recomendaciones Estratégicas y Acciones",
    recSub: "Decisiones basadas en datos priorizadas por impacto comercial y retorno de inversión",
    priorityHigh: "Alta Prioridad",
    priorityMedium: "Prioridad Media",
    priorityLow: "Prioridad Baja",
    recCategoryMarketing: "Marketing y Crecimiento",
    recCategoryProduct: "Ingeniería de Producto",
    recCategoryRetention: "Retención y Fidelización",
    recCategoryContent: "Contenido y Comunidad",
    estimatedImpact: "Impacto Proyectado en Negocio",
    evidence: "Evidencia de Datos Subyacente",
    actionSteps: "Acción Táctica Recomendada",

    libraryTitle: "Biblioteca de Conjuntos de Datos",
    librarySub: "Repositorio de datos originales, procesados, sintéticos e importados",
    recordCount: "Cantidad de Registros",
    fileSize: "Tamaño Estimado",
    lastUpdated: "Última Transformación",
    actions: "Acciones",
    settingsTitle: "Ajustes de Plataforma y Algoritmos",
    settingsSub: "Parámetros de PLN, umbrales de detección, localización y restauración",
    generalPrefs: "Preferencias Generales del Sistema",
    themeSelection: "Apariencia y Modo de Color",
    lightMode: "Tema Claro Empresarial",
    darkMode: "Tema Oscuro Ejecutivo",
    resetDefaultData: "Restaurar Conjunto de Datos Demostrativo Base",
    resetConfirm: "¿Está seguro de restablecer los datos al punto base original de 360 registros?",
    saveChanges: "Guardar Configuración",

    colId: "ID de Registro",
    colCustomer: "Cliente",
    colProduct: "Producto / Entidad",
    colSource: "Canal de Origen",
    colText: "Comentario / Contenido",
    colSentiment: "Sentimiento",
    colRating: "Calificación",
    colDate: "Fecha y Hora",
    colStatus: "Estado de Calidad",
    positive: "Positivo",
    negative: "Negativo",
    neutral: "Neutral",
    cleanStatus: "Limpio",
    dirtyStatus: "Requiere Limpieza",
    showingRecords: "Mostrando",
    previous: "Anterior",
    next: "Siguiente",
    close: "Cerrar",
    viewAll: "Ver Todo"
  },

  fr: {
    appTitle: "Système d'Intelligence Sociale et Commerciale",
    appSubtitle: "Tendances Clients Émergentes • Fouille de Texte • Fouille Web • Comportements",
    brandName: "SBI Analytics",
    navDashboard: "Vue Stratégique",
    navDataSources: "Sources de Données",
    navPreprocessing: "Prétraitement",
    navSentiment: "Studio de Sentiment",
    navBehaviour: "Explorateur Comportemental",
    navTrends: "Intelligence des Tendances",
    navReports: "Centre de Rapports",
    navRecommendations: "Recommandations Clés",
    navDatasetLibrary: "Bibliothèque de Données",
    navSettings: "Paramètres Système",
    navPresentation: "Soutenance 1 Projet",

    module1: "Ingestion & Prétraitement",
    module2: "Fouille de Texte & TALN",
    module3: "Fouille Web & Comportement",
    module4: "Prédiction & Décision",

    searchPlaceholder: "Rechercher données, mots-clés, produits, modèles...",
    dateRange: "Plage Temporelle",
    allTime: "Toute la Période (6 Mois)",
    last7Days: "7 Derniers Jours",
    last30Days: "30 Derniers Jours",
    last90Days: "90 Derniers Jours",
    allCategories: "Toutes les Catégories",
    allSources: "Toutes les Sources",
    filterButton: "Filtrer",
    refreshButton: "Actualiser",
    exportData: "Exporter CSV Propre",
    downloadSample: "Télécharger Jeu d'Essai",
    themeToggle: "Changer de Thème",
    languageSelect: "Langue",
    tourButton: "Visite Guidée",
    notifications: "Alertes Système",
    markAllRead: "Tout marquer comme lu",
    noNotifications: "Aucune nouvelle notification",
    dataQualityHealth: "Indice de Qualité des Données",
    healthExcellent: "98,4% Nettoyé et Vérifié",

    kpiTotalRecords: "Total des Données Analysées",
    kpiTotalRecordsSub: "Événements web et avis en direct",
    kpiSentimentRatio: "Répartition des Sentiments",
    kpiSentimentRatioSub: "Ratio Positif / Neutre / Négatif",
    kpiEngagementRate: "Taux d'Engagement",
    kpiEngagementRateSub: "Clics moyens par session active",
    kpiEmergingTrends: "Tendances Émergentes",
    kpiEmergingTrendsSub: "Pics statistiques de vélocité",
    kpiSatisfactionScore: "Satisfaction Client (CSAT)",
    kpiSatisfactionScoreSub: "Basé sur 360+ avis vérifiés",
    kpiTrendGrowth: "Croissance Prévisionnelle",
    kpiTrendGrowthSub: "Trajectoire du prochain trimestre",

    chartSentimentDist: "Polarité des Sentiments des Clients",
    chartSentimentTrend: "Évolution Temporelle des Sentiments",
    chartTrendingKeywords: "Mots-Clés Majeurs Extraits (Pondération TF-IDF)",
    chartEngagementBySource: "Engagement par Canal d'Origine",
    chartProductInterest: "Intérêt par Catégorie de Produit",
    chartCustomerSegments: "Segmentation Comportementale (K-Means)",
    recentInsightsTitle: "Recommandations Stratégiques IA",
    systemActivityTitle: "Activité du Pipeline en Temps Réel",

    sentimentStudioTitle: "Studio de Fouille de Texte et Sentiment",
    sentimentStudioSub: "Classification TALN, pondération TF-IDF et synthèse des facteurs clients",
    liveAnalyzerTitle: "Testeur Instantané de Sentiment",
    liveAnalyzerPlaceholder: "Saisissez un commentaire client, un avis ou un message social pour une classification immédiate...",
    analyzeButton: "Analyser le Sentiment",
    analyzingText: "Traitement TALN en cours...",
    detectedSentiment: "Sentiment Détecté",
    confidenceScore: "Score de Confiance",
    polarityScore: "Score de Polarité",
    topKeywords: "Mots-Clés Significatifs",
    complaintsDriversTitle: "Facteurs de Satisfaction et Insatisfaction",
    commonComplaints: "Points de Friction Majeurs",
    featureRequests: "Fonctionnalités Sollicitées",
    satisfactionDrivers: "Facteurs d'Enchantement",
    analyzedRecordsTable: "Registre des Avis Clients Analysés",

    behaviourTitle: "Fouille Web et Analyse Comportementale",
    behaviourSub: "Télémétrie de navigation, parcours de session, segmentation et règles d'association",
    totalSessions: "Sessions Totales Enregistrées",
    pageViews: "Pages Vues Cumulées",
    bounceRate: "Taux Global de Rebond",
    avgDuration: "Durée Moyenne de Session",
    conversionRate: "Taux de Conversion",
    funnelTitle: "Entonnoir du Parcours Client",
    clusterTitle: "Segmentation Comportementale (K-Means)",
    associationTitle: "Règles d'Association (Apriori)",
    antecedent: "Élément Antécédent",
    consequent: "Élément Conséquent",
    support: "Support",
    confidence: "Confiance",
    lift: "Ratio de Lift",
    sessionExplorer: "Explorateur de Sessions Interactif",
    ruleExplanation: "Signification Commerciale et Vente Croisée",

    trendTitle: "Prédiction de Tendances et Décision",
    trendSub: "Modèles statistiques de séries chronologiques, momentum et arbitrages stratégiques",
    forecastTitle: "Prévision de la Demande Client (6M Passés + 3M Projetés)",
    historicalVsForecast: "Historique Réel vs Prévision Algorithmique",
    historicalSeries: "Mentions et Demande Réelles",
    forecastSeries: "Trajectoire de Tendance Projetée",
    confidenceInterval: "Intervalle de Confiance à 95% (Bornes Haute/Basse)",
    emergingTopicsTitle: "Thématiques Émergentes et Sujets en Forte Hausse",
    momentum: "Vitesse de Croissance",
    statusHot: "Rupture",
    statusRising: "En Accélération",
    statusStable: "Établi",
    strategicPriorities: "Matrice des Priorités Stratégiques",

    prepTitle: "Collecte et Prétraitement des Données",
    prepSub: "Nettoyage automatisé, déduplication, normalisation regex et audit comparatif",
    cleanPipelineTitle: "Moteur de Prétraitement Actif",
    cleanAllButton: "Exécuter le Pipeline de Nettoyage Complet",
    cleaningInProgress: "Exécution des Algorithmes...",
    statsBeforeAfter: "Audit de Conformité Avant / Après",
    rawRecords: "Données Brutes Collectées",
    cleanRecords: "Données Assainies Prêtes",
    duplicatesRemoved: "Doublons Supprimés",
    missingHandled: "Valeurs Manquantes Imputées",
    normalizedText: "Textes Normalisés",
    retentionRate: "Taux de Rétention",
    anomalySummary: "Répartition des Anomalies Détectées",
    previewDataset: "Tableau d'Inspection et de Transformation",

    sourcesTitle: "Gestion des Sources de Données",
    sourcesSub: "Flux de réseaux sociaux, portails d'avis et importation de fichiers",
    uploadDataset: "Importer un Fichier Externe (CSV / JSON)",
    dragDropCsvJson: "Glissez votre fichier ici ou cliquez pour parcourir (Max 50Mo)",
    urlIngestTitle: "Flux Public Autorisé et URL d'Ingestion Web",
    urlPlaceholder: "https://api.exemple.com/avis-clients/v1/flux.json",
    fetchValidateUrl: "Valider et Ingérer le Flux",
    manualAddRecord: "Enregistrer Manuellement un Événement",
    activeFeeds: "Connecteurs de Télémétrie Actifs",

    reportsTitle: "Centre de Rapports Stratégiques",
    reportsSub: "Générez des synthèses d'intelligence avec graphiques, KPIs et recommandations",
    generateReport: "Générer un Rapport Décisionnel",
    reportTypeExecutive: "Synthèse Globale pour la Direction Générale",
    reportTypeSentiment: "Rapport Détaillé Fouille de Texte",
    reportTypeBehaviour: "Rapport Comportemental & Conversion",
    reportTypeForecasting: "Prévisions Trimestrielles de Marché",
    printReport: "Imprimer / Exporter en PDF",
    exportPdfCsv: "Exporter Données (CSV / JSON)",
    reportGeneratedAt: "Rapport Établi le",
    executiveSummary: "Synthèse Stratégique et Décisionnelle",
    methodologyNotes: "Méthodologie et Validité Statistique",

    recTitle: "Recommandations Stratégiques Activables",
    recSub: "Décisions fondées sur les données priorisées par impact et retour sur investissement",
    priorityHigh: "Haute Priorité",
    priorityMedium: "Priorité Moyenne",
    priorityLow: "Basse Priorité",
    recCategoryMarketing: "Marketing et Croissance",
    recCategoryProduct: "Ingénierie Produit",
    recCategoryRetention: "Fidélisation & Rétention",
    recCategoryContent: "Contenu et Communauté",
    estimatedImpact: "Impact Commercial Estimé",
    evidence: "Données Probantes Sous-jacentes",
    actionSteps: "Plan d'Action Recommandé",

    libraryTitle: "Bibliothèque des Jeux de Données",
    librarySub: "Répertoire des données brutes, nettoyées, synthétiques et importées",
    recordCount: "Nombre de Données",
    fileSize: "Taille Estimée",
    lastUpdated: "Dernière Transformation",
    actions: "Actions",
    settingsTitle: "Paramètres de la Plateforme & Algorithmes",
    settingsSub: "Seuils NLP, paramètres d'affichage, multilinguisme et réinitialisation",
    generalPrefs: "Préférences Générales de l'Application",
    themeSelection: "Apparence et Thème Graphique",
    lightMode: "Thème Clair Entreprise",
    darkMode: "Thème Sombre Décisionnel",
    resetDefaultData: "Restaurer le Jeu de Données de Référence",
    resetConfirm: "Confirmez-vous la réinitialisation vers les 360 données d'origine ?",
    saveChanges: "Enregistrer la Configuration",

    colId: "ID de Donnée",
    colCustomer: "Client",
    colProduct: "Produit / Entité",
    colSource: "Canal Source",
    colText: "Commentaire / Extrait",
    colSentiment: "Sentiment",
    colRating: "Note",
    colDate: "Horodatage",
    colStatus: "Qualité",
    positive: "Positif",
    negative: "Négatif",
    neutral: "Neutre",
    cleanStatus: "Nettoyé",
    dirtyStatus: "À Nettoyer",
    showingRecords: "Affichage de",
    previous: "Précédent",
    next: "Suivant",
    close: "Fermer",
    viewAll: "Tout Voir"
  },

  de: {
    appTitle: "Sozial- und Business-Intelligence-System",
    appSubtitle: "Aufkommende Kundentrends • Text Mining • Web Mining • Verhaltensmuster",
    brandName: "SBI Analytics",
    navDashboard: "Führungsübersicht",
    navDataSources: "Datenquellen",
    navPreprocessing: "Datenvorverarbeitung",
    navSentiment: "Sentiment-Studio",
    navBehaviour: "Verhaltensanalyse",
    navTrends: "Trendprognosen",
    navReports: "Berichtszentrum",
    navRecommendations: "Handlungsempfehlungen",
    navDatasetLibrary: "Datensatzbibliothek",
    navSettings: "Systemeinstellungen",
    navPresentation: "Präsentation Review 1",

    module1: "Erfassung & Vorverarbeitung",
    module2: "Text Mining & NLP",
    module3: "Web Mining & Verhalten",
    module4: "Trendprognose & BI",

    searchPlaceholder: "Datensätze, Schlagwörter, Produkte, Muster suchen...",
    dateRange: "Zeitfenster",
    allTime: "Gesamter Zeitraum (6 Monate)",
    last7Days: "Letzte 7 Tage",
    last30Days: "Letzte 30 Tage",
    last90Days: "Letzte 90 Tage",
    allCategories: "Alle Kategorien",
    allSources: "Alle Quellen",
    filterButton: "Filtern",
    refreshButton: "Aktualisieren",
    exportData: "Bereinigte CSV exportieren",
    downloadSample: "Beispieldatensatz herunterladen",
    themeToggle: "Design umschalten",
    languageSelect: "Sprache",
    tourButton: "Interaktive Führung",
    notifications: "Systemmeldungen",
    markAllRead: "Alle als gelesen markieren",
    noNotifications: "Keine neuen Benachrichtigungen",
    dataQualityHealth: "Datenqualitätsindex",
    healthExcellent: "98,4% Bereinigt & Geprüft",

    kpiTotalRecords: "Analysierte Datensätze",
    kpiTotalRecordsSub: "Live-Kunden- und Webereignisse",
    kpiSentimentRatio: "Stimmungsverteilung",
    kpiSentimentRatioSub: "Verhältnis Pos / Neu / Neg",
    kpiEngagementRate: "Interaktionsrate",
    kpiEngagementRateSub: "Durchschnittliche Klicks pro Sitzung",
    kpiEmergingTrends: "Erkannte neue Trends",
    kpiEmergingTrendsSub: "Statistische Wachstumsschübe",
    kpiSatisfactionScore: "Kundenzufriedenheit (CSAT)",
    kpiSatisfactionScoreSub: "Basierend auf 360+ Rezensionen",
    kpiTrendGrowth: "Prognostiziertes Wachstum",
    kpiTrendGrowthSub: "Entwicklung im nächsten Quartal",

    chartSentimentDist: "Polaritätsverteilung der Stimmungen",
    chartSentimentTrend: "Kundenstimmungsverlauf (Zeitreihe)",
    chartTrendingKeywords: "Bedeutende Schlüsselwörter (TF-IDF)",
    chartEngagementBySource: "Kundeninteraktion nach Kanalquelle",
    chartProductInterest: "Kategorieinteresse & Präferenzen",
    chartCustomerSegments: "Verhaltensbasierte Kundensegmente (K-Means)",
    recentInsightsTitle: "Strategische KI-Empfehlungen",
    systemActivityTitle: "Echtzeit-Pipeline-Aktivität",

    sentimentStudioTitle: "Text-Mining- und Stimmungsanalyse-Studio",
    sentimentStudioSub: "NLP-Klassifikation, TF-IDF-Extraktion und Kundenstimmensynthese",
    liveAnalyzerTitle: "Sofort-Stimmungsprüfer",
    liveAnalyzerPlaceholder: "Geben Sie Kundenfeedback, soziale Beiträge oder Bewertungen für eine Echtzeitanalyse ein...",
    analyzeButton: "Stimmungsanalyse starten",
    analyzingText: "NLP-Verarbeitung läuft...",
    detectedSentiment: "Erkannte Stimmung",
    confidenceScore: "Konfidenzwert",
    polarityScore: "Polaritätswert",
    topKeywords: "Bedeutende Schlüsselwörter",
    complaintsDriversTitle: "Zufriedenheits- und Reibungsfaktoren",
    commonComplaints: "Hauptbeschwerden",
    featureRequests: "Funktionswünsche",
    satisfactionDrivers: "Begeisterungsfaktoren",
    analyzedRecordsTable: "Verzeichnis analysierter Rückmeldungen",

    behaviourTitle: "Web-Mining & Verhaltensanalyse",
    behaviourSub: "Klickpfadanalyse, Sitzungsverläufe, Clusterbildung und Assoziationsregeln",
    totalSessions: "Erfasste Sitzungen",
    pageViews: "Seitenaufrufe gesamt",
    bounceRate: "Globale Absprungrate",
    avgDuration: "Durchschnittliche Sitzungsdauer",
    conversionRate: "Konversionsrate",
    funnelTitle: "Omnichannel-Kundenpfad-Trichter",
    clusterTitle: "Verhaltenssegmentierung (K-Means-Clustering)",
    associationTitle: "Assoziationsregeln (Apriori)",
    antecedent: "Vorausgehender Artikel",
    consequent: "Nachfolgender Artikel",
    support: "Support",
    confidence: "Konfidenz",
    lift: "Lift-Verhältnis",
    sessionExplorer: "Interaktiver Sitzungs-Explorer",
    ruleExplanation: "Wirtschaftliche Bedeutung & Cross-Selling",

    trendTitle: "Trendprognose & Unternehmensintelligenz",
    trendSub: "Statistische Zeitreihenprognosen, Momentum-Analyse und Entscheidungsmodelle",
    forecastTitle: "Kundennachfrageprognose (6M Historie + 3M Prognose)",
    historicalVsForecast: "Historische Istwerte vs. Algorithmenprognose",
    historicalSeries: "Tatsächliche Nachfrage",
    forecastSeries: "Prognostizierte Trendkurve",
    confidenceInterval: "95% Konfidenzintervall (Ober-/Untergrenze)",
    emergingTopicsTitle: "Aufstrebende Marktthemen",
    momentum: "Wachstumsimpuls",
    statusHot: "Durchbruch",
    statusRising: "Beschleunigend",
    statusStable: "Etabliert",
    strategicPriorities: "Strategische Prioritätenmatrix",

    prepTitle: "Datenerfassung & Vorverarbeitungspipeline",
    prepSub: "Automatisierte Bereinigung, Deduplizierung, Regex-Normalisierung und Prüfung",
    cleanPipelineTitle: "Aktive Vorverarbeitungs-Engine",
    cleanAllButton: "Vollständige Bereinigungspipeline ausführen",
    cleaningInProgress: "Algorithmen werden ausgeführt...",
    statsBeforeAfter: "Vorher-Nachher-Prüfungsaudit",
    rawRecords: "Erfasste Rohdaten",
    cleanRecords: "Bereinigte Produktivdaten",
    duplicatesRemoved: "Duplikate entfernt",
    missingHandled: "Fehlwerte imputiert",
    normalizedText: "Normalisierte Textstrings",
    retentionRate: "Datenintegritätsrate",
    anomalySummary: "Erkannte Datenanomalien",
    previewDataset: "Datensatz-Inspektionstabelle",

    sourcesTitle: "Datenquellenverwaltung & Konnektoren",
    sourcesSub: "Verbindung zu sozialen Netzwerken, Bewertungsportalen und Dateiuploads",
    uploadDataset: "Externen Datensatz hochladen (CSV / JSON)",
    dragDropCsvJson: "Datei hierher ziehen oder klicken zum Auswählen (Max 50MB)",
    urlIngestTitle: "Autorisierte öffentliche Datenquelle / Web-URL",
    urlPlaceholder: "https://api.beispiel.de/kundenrezensionen/v1/feed.json",
    fetchValidateUrl: "Quelle prüfen und laden",
    manualAddRecord: "Neues Ereignis manuell erfassen",
    activeFeeds: "Aktive Telemetriekonnektoren",

    reportsTitle: "Berichtszentrum & Strategischer Export",
    reportsSub: "Erstellen Sie professionelle Lageberichte mit Diagrammen, Kennzahlen und Maßnahmen",
    generateReport: "Bericht erstellen",
    reportTypeExecutive: "Umfassender Vorstandsbericht",
    reportTypeSentiment: "Text-Mining- und Stimmungsbericht",
    reportTypeBehaviour: "Web-Mining- und Konversionsbericht",
    reportTypeForecasting: "Quartalstrend- und Nachfrageprognose",
    printReport: "Drucken / Als PDF speichern",
    exportPdfCsv: "Daten exportieren (CSV / JSON)",
    reportGeneratedAt: "Bericht erstellt am",
    executiveSummary: "Zusammenfassung für die Geschäftsleitung",
    methodologyNotes: "Methodik und statistische Genauigkeit",

    recTitle: "Praxisorientierte Handlungsempfehlungen",
    recSub: "Datenbasierte Maßnahmen priorisiert nach strategischem ROI und Tragweite",
    priorityHigh: "Hohe Priorität",
    priorityMedium: "Mittlere Priorität",
    priorityLow: "Niedrige Priorität",
    recCategoryMarketing: "Marketing & Wachstum",
    recCategoryProduct: "Produktentwicklung",
    recCategoryRetention: "Kundenbindung",
    recCategoryContent: "Inhalt & Community",
    estimatedImpact: "Geschätzte wirtschaftliche Wirkung",
    evidence: "Zugrundeliegende Datenbasis",
    actionSteps: "Empfohlener Aktionsplan",

    libraryTitle: "Datensatzbibliothek",
    librarySub: "Übersicht aller rohen, bereinigten, synthetischen und importierten Daten",
    recordCount: "Anzahl Datensätze",
    fileSize: "Geschätzte Größe",
    lastUpdated: "Zuletzt verarbeitet",
    actions: "Aktionen",
    settingsTitle: "Plattformeinstellungen & Algorithmen",
    settingsSub: "NLP-Grenzwerte, UI-Parameter, Mehrsprachigkeit und Zurücksetzen",
    generalPrefs: "Allgemeine Anwendungseinstellungen",
    themeSelection: "Erscheinungsbild & Farbdesign",
    lightMode: "Helles Unternehmensdesign",
    darkMode: "Dunkles Führungsdesign",
    resetDefaultData: "Standard-Beispieldatensatz wiederherstellen",
    resetConfirm: "Möchten Sie wirklich auf die ursprünglichen 360 Datensätze zurücksetzen?",
    saveChanges: "Einstellungen speichern",

    colId: "Datensatz-ID",
    colCustomer: "Kunde",
    colProduct: "Produkt / Entität",
    colSource: "Kanalquelle",
    colText: "Extrahierter Kommentar",
    colSentiment: "Stimmung",
    colRating: "Bewertung",
    colDate: "Zeitstempel",
    colStatus: "Qualitätsstatus",
    positive: "Positiv",
    negative: "Negativ",
    neutral: "Neutral",
    cleanStatus: "Bereinigt",
    dirtyStatus: "Bereinigung nötig",
    showingRecords: "Zeige",
    previous: "Zurück",
    next: "Weiter",
    close: "Schließen",
    viewAll: "Alle ansehen"
  },

  hi: {
    appTitle: "सामाजिक और व्यावसायिक बुद्धिमत्ता प्रणाली",
    appSubtitle: "उभरते ग्राहक रुझान • टेक्स्ट माइनिंग • वेब माइनिंग • व्यवहार प्रतिरूप विश्लेषण",
    brandName: "एसबीआई एनालिटिक्स",
    navDashboard: "कार्यकारी अवलोकन",
    navDataSources: "डेटा स्रोत",
    navPreprocessing: "डेटा पूर्व-प्रसंस्करण",
    navSentiment: "भावना विश्लेषण स्टूडियो",
    navBehaviour: "व्यवहार अन्वेषक",
    navTrends: "ट्रेंड बुद्धिमत्ता",
    navReports: "रिपोर्ट केंद्र",
    navRecommendations: "रणनीतिक अंतर्दृष्टि",
    navDatasetLibrary: "डेटासेट पुस्तकालय",
    navSettings: "सेटिंग्स और प्रणाली",
    navPresentation: "कैपस्टोन समीक्षा 1",

    module1: "अंतर्ग्रहण एवं पूर्व-प्रसंस्करण",
    module2: "टेक्स्ट माइनिंग और एनएलपी",
    module3: "वेब माइनिंग और व्यवहार",
    module4: "ट्रेंड भविष्यवाणी और बीआई",

    searchPlaceholder: "रिकॉर्ड, कीवर्ड, उत्पाद, पैटर्न खोजें...",
    dateRange: "समय सीमा",
    allTime: "संपूर्ण ऐतिहासिक अवधि (6 माह)",
    last7Days: "पिछले 7 दिन",
    last30Days: "पिछले 30 दिन",
    last90Days: "पिछले 90 दिन",
    allCategories: "सभी श्रेणियां",
    allSources: "सभी स्रोत",
    filterButton: "फ़िल्टर करें",
    refreshButton: "डेटा रीफ्रेश करें",
    exportData: "स्वच्छ सीएसवी निर्यात करें",
    downloadSample: "नमूना डेटासेट डाउनलोड करें",
    themeToggle: "थीम बदलें",
    languageSelect: "भाषा",
    tourButton: "इंटरएक्टिव गाइड",
    notifications: "सिस्टम अलर्ट",
    markAllRead: "सभी पढ़े हुए चिह्नित करें",
    noNotifications: "कोई नई सूचना नहीं",
    dataQualityHealth: "डेटा गुणवत्ता सूचकांक",
    healthExcellent: "98.4% स्वच्छ एवं सत्यापित",

    kpiTotalRecords: "कुल विश्लेषित रिकॉर्ड",
    kpiTotalRecordsSub: "लाइव ग्राहक और वेब इंटरैक्शन",
    kpiSentimentRatio: "भावना वितरण",
    kpiSentimentRatioSub: "सकारात्मक / तटस्थ / नकारात्मक अनुपात",
    kpiEngagementRate: "ग्राहक जुड़ाव दर",
    kpiEngagementRateSub: "प्रति सक्रिय सत्र औसत क्लिक",
    kpiEmergingTrends: "पहचाने गए नए रुझान",
    kpiEmergingTrendsSub: "सांख्यिकीय वृद्धि वेग",
    kpiSatisfactionScore: "ग्राहक संतुष्टि स्कोर (CSAT)",
    kpiSatisfactionScoreSub: "360+ सत्यापित समीक्षाओं पर आधारित",
    kpiTrendGrowth: "अनुमानित ट्रेंड वृद्धि",
    kpiTrendGrowthSub: "अगली तिमाही का प्रक्षेपवक्र",

    chartSentimentDist: "भावना ध्रुवीयता विश्लेषण",
    chartSentimentTrend: "ग्राहक भावना का समय-श्रृंखला रुझान",
    chartTrendingKeywords: "शीर्ष निष्कर्षित कीवर्ड (TF-IDF भारित)",
    chartEngagementBySource: "चैनल स्रोत द्वारा ग्राहक जुड़ाव",
    chartProductInterest: "उत्पाद श्रेणी रुचि और आकर्षण",
    chartCustomerSegments: "व्यवहार ग्राहक विभाजन (K-Means)",
    recentInsightsTitle: "एआई रणनीतिक व्यावसायिक सिफारिशें",
    systemActivityTitle: "वास्तविक समय डेटा पाइपलाइन गतिविधि",

    sentimentStudioTitle: "टेक्स्ट माइनिंग और भावना विश्लेषण स्टूडियो",
    sentimentStudioSub: "एनएलपी वर्गीकरण, टीएफ-आईडीएफ निष्कर्षण और ग्राहक प्रतिक्रिया संश्लेषण",
    liveAnalyzerTitle: "त्वरित एनएलपी भावना परीक्षक",
    liveAnalyzerPlaceholder: "तत्काल विश्लेषण के लिए ग्राहक समीक्षा, सोशल पोस्ट या टिप्पणी यहाँ टाइप या पेस्ट करें...",
    analyzeButton: "भावना विश्लेषण करें",
    analyzingText: "एनएलपी टोकन प्रसंस्कृत हो रहे हैं...",
    detectedSentiment: "पहचानी गई भावना",
    confidenceScore: "विश्वास स्कोर",
    polarityScore: "ध्रुवीयता स्कोर",
    topKeywords: "प्रमुख निष्कर्षित कीवर्ड",
    complaintsDriversTitle: "ग्राहक संतुष्टि एवं असंतोष के कारक",
    commonComplaints: "मुख्य ग्राहक शिकायतें",
    featureRequests: "मांगी गई नई सुविधाएं",
    satisfactionDrivers: "प्रमुख संतुष्टि चालक",
    analyzedRecordsTable: "विश्लेषित ग्राहक प्रतिक्रिया भंडार",

    behaviourTitle: "वेब माइनिंग और उपयोगकर्ता व्यवहार विश्लेषण",
    behaviourSub: "क्लिकस्ट्रीम टेलीमेट्री, सत्र पथ, व्यवहार क्लस्टरिंग और एसोसिएशन नियम",
    totalSessions: "कुल ट्रैक किए गए सत्र",
    pageViews: "कुल पृष्ठ दृश्य",
    bounceRate: "वैश्विक बाउंस दर",
    avgDuration: "औसत सत्र अवधि",
    conversionRate: "रूपांतरण दर",
    funnelTitle: "ग्राहक अनुभव यात्रा फ़नल",
    clusterTitle: "व्यवहार विभाजन (K-Means क्लस्टरिंग)",
    associationTitle: "एसोसिएशन नियम माइनिंग (Apriori)",
    antecedent: "पूर्ववर्ती उत्पाद",
    consequent: "परिणामी उत्पाद",
    support: "समर्थन (Support)",
    confidence: "विश्वास (Confidence)",
    lift: "लिफ्ट अनुपात",
    sessionExplorer: "इंटरएक्टिव सत्र अन्वेषक",
    ruleExplanation: "व्यावसायिक अर्थ और क्रॉस-सेल मार्गदर्शन",

    trendTitle: "ट्रेंड भविष्यवाणी और व्यावसायिक बुद्धिमत्ता",
    trendSub: "सांख्यिकीय समय-श्रृंखला पूर्वानुमान, मोमेंटम ट्रैकिंग और निर्णय मॉडल",
    forecastTitle: "ग्राहक मांग पूर्वानुमान (6 माह पूर्व + 3 माह अनुमानित)",
    historicalVsForecast: "ऐतिहासिक वास्तविक बनाम कलन विधि पूर्वानुमान",
    historicalSeries: "ऐतिहासिक वास्तविक मांग",
    forecastSeries: "अनुमानित ट्रेंड प्रक्षेपवक्र",
    confidenceInterval: "95% विश्वास अंतराल (उच्चतम/न्यूनतम सीमा)",
    emergingTopicsTitle: "उभरते बाजार विषय और तीव्रगामी क्लस्टर",
    momentum: "विकास मोमेंटम",
    statusHot: "अति-सक्रिय",
    statusRising: "तीव्र गति से बढ़ता",
    statusStable: "स्थापित",
    strategicPriorities: "रणनीतिक प्राथमिकता मैट्रिक्स",

    prepTitle: "डेटा संग्रह और पूर्व-प्रसंस्करण पाइपलाइन",
    prepSub: "स्वचालित सफाई, डुप्लिकेट हटाना, रिगेक्स सामान्यीकरण और तुलनात्मक ऑडिट",
    cleanPipelineTitle: "सक्रिय पूर्व-प्रसंस्करण इंजन",
    cleanAllButton: "पूर्ण डेटा सफाई पाइपलाइन निष्पादित करें",
    cleaningInProgress: "एल्गोरिदम चलाए जा रहे हैं...",
    statsBeforeAfter: "डेटासेट सत्यापन ऑडिट (पहले और बाद)",
    rawRecords: "कच्चे अंतर्ग्रहीत रिकॉर्ड",
    cleanRecords: "स्वच्छ उत्पादन रिकॉर्ड",
    duplicatesRemoved: "हटाए गए डुप्लिकेट",
    missingHandled: "प्रसंस्कृत लुप्त मान",
    normalizedText: "सामान्यीकृत टेक्स्ट स्ट्रिंग्स",
    retentionRate: "डेटा अखंडता प्रतिधारण दर",
    anomalySummary: "पहचानी गई विसंगतियां और शोर वितरण",
    previewDataset: "डेटासेट निरीक्षण और रूपांतरण तालिका",

    sourcesTitle: "डेटा स्रोत प्रबंधन और कनेक्टर",
    sourcesSub: "सोशल मीडिया फीड, समीक्षा पोर्टल और फ़ाइल अपलोड कॉन्फ़िगर करें",
    uploadDataset: "बाहरी डेटासेट अपलोड करें (CSV / JSON)",
    dragDropCsvJson: "फ़ाइल यहाँ खींचें और छोड़ें या ब्राउज़ करें (अधिकतम 50MB)",
    urlIngestTitle: "अधिकृत सार्वजनिक फ़ीड और वेब अंतर्ग्रहण यूआरएल",
    urlPlaceholder: "https://api.example.com/customer-reviews/v1/feed.json",
    fetchValidateUrl: "सत्यापित करें और लोड करें",
    manualAddRecord: "नया इंटरैक्शन इवेंट मैन्युअल रूप से जोड़ें",
    activeFeeds: "सक्रिय टेलीमेट्री कनेक्टर",

    reportsTitle: "रिपोर्ट केंद्र और रणनीतिक निर्यात",
    reportsSub: "चार्ट, मेट्रिक्स और सिफारिशों के साथ पेशेवर व्यावसायिक रिपोर्ट तैयार करें",
    generateReport: "व्यावसायिक रिपोर्ट तैयार करें",
    reportTypeExecutive: "शीर्ष कार्यकारी व्यापक सारांश",
    reportTypeSentiment: "टेक्स्ट माइनिंग और भावना गहन रिपोर्ट",
    reportTypeBehaviour: "वेब माइनिंग और रूपांतरण रिपोर्ट",
    reportTypeForecasting: "त्रैमासिक मांग और ट्रेंड पूर्वानुमान",
    printReport: "प्रिंट करें / पीडीएफ सुरक्षित करें",
    exportPdfCsv: "विश्लेषण निर्यात करें (CSV / JSON)",
    reportGeneratedAt: "रिपोर्ट संकलन तिथि",
    executiveSummary: "कार्यकारी सारांश और रणनीतिक संश्लेषण",
    methodologyNotes: "पद्धति और सांख्यिकीय सटीकता नोट्स",

    recTitle: "कार्रवाई योग्य व्यावसायिक सिफारिशें",
    recSub: "व्यावसायिक प्रभाव और आरओआई के आधार पर प्राथमिकता प्राप्त डेटा-आधारित निर्णय",
    priorityHigh: "उच्च प्राथमिकता",
    priorityMedium: "मध्यम प्राथमिकता",
    priorityLow: "निम्न प्राथमिकता",
    recCategoryMarketing: "मार्केटिंग एवं विकास",
    recCategoryProduct: "उत्पाद इंजीनियरिंग",
    recCategoryRetention: "ग्राहक प्रतिधारण और निष्ठा",
    recCategoryContent: "कंटेंट एवं समुदाय",
    estimatedImpact: "अनुमानित व्यावसायिक प्रभाव",
    evidence: "आधारभूत डेटा साक्ष्य",
    actionSteps: "अनुशंसित रणनीतिक कदम",

    libraryTitle: "डेटासेट प्रबंधन पुस्तकालय",
    librarySub: "कच्चे, स्वच्छ, सिंथेटिक और आयातित डेटा संपत्तियों का भंडार",
    recordCount: "रिकॉर्ड संख्या",
    fileSize: "अनुमानित आकार",
    lastUpdated: "अंतिम अद्यतन",
    actions: "कार्रवाई",
    settingsTitle: "प्लेटफ़ॉर्म सेटिंग्स और एल्गोरिदम",
    settingsSub: "एनएलपी सीमा, इंटरफ़ेस प्राथमिकताएं, भाषा और डेटा रीसेट",
    generalPrefs: "सामान्य अनुप्रयोग प्राथमिकताएं",
    themeSelection: "दिखावट और थीम मोड",
    lightMode: "उद्यम लाइट थीम",
    darkMode: "कार्यकारी डार्क थीम",
    resetDefaultData: "मूल 360 प्रदर्शन डेटासेट पुनर्स्थापित करें",
    resetConfirm: "क्या आप वाकई सभी रिकॉर्ड को मूल 360 आधार पर रीसेट करना चाहते हैं?",
    saveChanges: "कॉन्फ़िगरेशन सुरक्षित करें",

    colId: "रिकॉर्ड आईडी",
    colCustomer: "ग्राहक",
    colProduct: "उत्पाद / वस्तु",
    colSource: "स्रोत चैनल",
    colText: "समीक्षा / टिप्पणी",
    colSentiment: "भावना",
    colRating: "रेटिंग",
    colDate: "समय",
    colStatus: "गुणवत्ता स्थिति",
    positive: "सकारात्मक",
    negative: "नकारात्मक",
    neutral: "तटस्थ",
    cleanStatus: "स्वच्छ",
    dirtyStatus: "सफाई आवश्यक",
    showingRecords: "दिखाया जा रहा है",
    previous: "पिछला",
    next: "अगला",
    close: "बंद करें",
    viewAll: "सभी देखें"
  },

  zh: {
    appTitle: "新兴客户趋势社会与商业智能系统",
    appSubtitle: "文本挖掘 • 网络挖掘 • 行为模式分析 • 商业智能决策",
    brandName: "SBI Analytics 商业智能",
    navDashboard: "高管总览看板",
    navDataSources: "数据源管理",
    navPreprocessing: "数据预处理流水线",
    navSentiment: "情绪分析工作台",
    navBehaviour: "用户行为探索器",
    navTrends: "趋势预测与智能",
    navReports: "决策报告中心",
    navRecommendations: "关键业务建议",
    navDatasetLibrary: "数据集资源库",
    navSettings: "系统与算法设置",
    navPresentation: "毕业设计审查一 (Review 1)",

    module1: "数据采集与预处理",
    module2: "文本挖掘与自然语言处理",
    module3: "网络挖掘与行为分析",
    module4: "趋势预测与商业智能",

    searchPlaceholder: "全局搜索记录、关键词、产品、模式...",
    dateRange: "时间跨度",
    allTime: "全量历史周期 (6个月)",
    last7Days: "最近 7 天",
    last30Days: "最近 30 天",
    last90Days: "最近 90 天",
    allCategories: "所有分类",
    allSources: "所有数据源",
    filterButton: "筛选",
    refreshButton: "刷新数据",
    exportData: "导出清洗后 CSV",
    downloadSample: "下载基准数据集",
    themeToggle: "切换主题",
    languageSelect: "语言选择",
    tourButton: "系统交互导览",
    notifications: "系统通知与预警",
    markAllRead: "全部标为已读",
    noNotifications: "暂无新通知",
    dataQualityHealth: "数据健康质量指数",
    healthExcellent: "98.4% 清洁与验证率",

    kpiTotalRecords: "累计分析数据条数",
    kpiTotalRecordsSub: "实时抓取客户与网页交互事件",
    kpiSentimentRatio: "情绪极性占比分布",
    kpiSentimentRatioSub: "正面 / 中立 / 负面比例",
    kpiEngagementRate: "客户互动参与率",
    kpiEngagementRateSub: "平均活跃会话点击次数",
    kpiEmergingTrends: "侦测到的新兴趋势",
    kpiEmergingTrendsSub: "统计动量突增聚类",
    kpiSatisfactionScore: "客户满意度评分 (CSAT)",
    kpiSatisfactionScoreSub: "基于 360+ 条真实评价加权",
    kpiTrendGrowth: "预测趋势复合增速",
    kpiTrendGrowthSub: "未来季度预测轨迹",

    chartSentimentDist: "客户情绪极性占比甜甜圈图",
    chartSentimentTrend: "客户情绪时序动量演变曲线",
    chartTrendingKeywords: "高频关键词提取 (TF-IDF 权重排名)",
    chartEngagementBySource: "各渠道获客与互动贡献分布",
    chartProductInterest: "产品类别关注热度对比分析",
    chartCustomerSegments: "行为模式聚类画像 (K-Means 算法)",
    recentInsightsTitle: "AI 高级战略决策建议",
    systemActivityTitle: "实时数据管道处理状态",

    sentimentStudioTitle: "文本挖掘与情感分析工作台",
    sentimentStudioSub: "NLP 自然语言分类、TF-IDF 术语权重及关键决策驱动因素提取",
    liveAnalyzerTitle: "实时 NLP 文本情感测试器",
    liveAnalyzerPlaceholder: "输入或粘贴客户反馈、社媒帖子或评语，实时评估情感极性与置信度...",
    analyzeButton: "执行情感分析",
    analyzingText: "正在进行 NLP 分词与评分...",
    detectedSentiment: "识别情感属性",
    confidenceScore: "算法置信度",
    polarityScore: "极性评分",
    topKeywords: "显著提取特征词",
    complaintsDriversTitle: "客户满意与痛点核心驱动归因",
    commonComplaints: "高频客户投诉痛点",
    featureRequests: "核心功能诉求",
    satisfactionDrivers: "用户赞誉与转化驱动力",
    analyzedRecordsTable: "已分析客户反馈语料库",

    behaviourTitle: "网络挖掘与用户行为洞察",
    behaviourSub: "点击流遥测、会话转化漏斗、聚类画像与关联规则挖掘",
    totalSessions: "追踪总会话数",
    pageViews: "总网页浏览量 (PV)",
    bounceRate: "全站跳出率",
    avgDuration: "平均会话时长",
    conversionRate: "全局转化率",
    funnelTitle: "全渠道用户转化旅程漏斗",
    clusterTitle: "行为特征客群聚类 (K-Means)",
    associationTitle: "关联规则挖掘 (Apriori 算法)",
    antecedent: "前项商品 (Antecedent)",
    consequent: "后项商品 (Consequent)",
    support: "支持度 (Support)",
    confidence: "置信度 (Confidence)",
    lift: "提升度 (Lift)",
    sessionExplorer: "交互式会话路径探索",
    ruleExplanation: "商业价值阐释与交叉销售指导",

    trendTitle: "趋势预测与商业智能分析",
    trendSub: "时间序列统计预测、趋势动量计算与高层决策支持模型",
    forecastTitle: "客户需求时序预测模型 (前6个月历史 + 未来3个月投影)",
    historicalVsForecast: "历史真实数据 vs 算法外推预测",
    historicalSeries: "历史实际提及与需求量",
    forecastSeries: "预测趋势曲线",
    confidenceInterval: "95% 置信区间 (上限与下限边界)",
    emergingTopicsTitle: "新兴市场热点与高动量概念",
    momentum: "动量增长率",
    statusHot: "爆发突破",
    statusRising: "加速上升",
    statusStable: "平稳成熟",
    strategicPriorities: "战略决策行动优先级矩阵",

    prepTitle: "数据采集与预处理流水线",
    prepSub: "自动化清洗、去除重复项、正则标准化及前后效果审计",
    cleanPipelineTitle: "预处理引擎核心流水线",
    cleanAllButton: "执行全套数据清洗管道",
    cleaningInProgress: "正在运行清洗算法...",
    statsBeforeAfter: "预处理前后对比验证审计",
    rawRecords: "原始接入数据量",
    cleanRecords: "合规可用生产数据",
    duplicatesRemoved: "已剔除重复记录",
    missingHandled: "已插补缺失值",
    normalizedText: "已格式化文本串",
    retentionRate: "数据完整保留率",
    anomalySummary: "识别异常与噪声类型分布",
    previewDataset: "数据集实时检验与转换明细表",

    sourcesTitle: "数据源连接与管理中心",
    sourcesSub: "配置社交媒体接入、电商评价接口、网页埋点及文件上传",
    uploadDataset: "导入外部数据集 (CSV / JSON)",
    dragDropCsvJson: "拖拽文件至此或点击选择 (支持最大 50MB)",
    urlIngestTitle: "授权公开数据流及 Web 采集端点",
    urlPlaceholder: "https://api.example.com/customer-reviews/v1/feed.json",
    fetchValidateUrl: "验证并拉取数据流",
    manualAddRecord: "手动录入新客户交互记录",
    activeFeeds: "实时活跃遥测连接器",

    reportsTitle: "智能报告中心与导出",
    reportsSub: "一键生成附带图表、关键指标及行动指南的企业级高管报告",
    generateReport: "生成商业智能简报",
    reportTypeExecutive: "企业高层综合战略决议简报",
    reportTypeSentiment: "文本挖掘与客户口碑专题报告",
    reportTypeBehaviour: "网络交互与转化漏斗专题报告",
    reportTypeForecasting: "季度需求与趋势预测专项分析",
    printReport: "打印 / 存为 PDF 报告",
    exportPdfCsv: "导出分析数据 (CSV / JSON)",
    reportGeneratedAt: "简报编制生成时间",
    executiveSummary: "执行摘要与战略提炼",
    methodologyNotes: "分析方法论与统计可信度说明",

    recTitle: "可执行商业决策建议",
    recSub: "由数据驱动、依据战略影响力和预期 ROI 排定的业务干预举措",
    priorityHigh: "高优先级",
    priorityMedium: "中优先级",
    priorityLow: "低优先级",
    recCategoryMarketing: "市场拓展与获客",
    recCategoryProduct: "产品功能工程",
    recCategoryRetention: "客户留存与维系",
    recCategoryContent: "内容营销与社群",
    estimatedImpact: "预期商业收益",
    evidence: "底层数据支撑证据",
    actionSteps: "推荐战术实施路径",

    libraryTitle: "数据集管理资源库",
    librarySub: "汇集原始、清洗、合成及外部导入的数据资产",
    recordCount: "记录条数",
    fileSize: "预估大小",
    lastUpdated: "最后转换时间",
    actions: "管理操作",
    settingsTitle: "系统全局设置与算法配置",
    settingsSub: "调优 NLP 阈值、界面外观、全站语言及基线数据重置",
    generalPrefs: "通用系统运行偏好",
    themeSelection: "界面外观与主题模式",
    lightMode: "企业级明亮主题",
    darkMode: "高管级暗黑主题",
    resetDefaultData: "恢复演示用基线 360 条数据",
    resetConfirm: "确定要将所有分析记录恢复为原始 360 条基线吗？",
    saveChanges: "保存配置方案",

    colId: "记录编号",
    colCustomer: "客户名称",
    colProduct: "关联产品",
    colSource: "渠道来源",
    colText: "评价内容 / 文本",
    colSentiment: "情感极性",
    colRating: "星级评分",
    colDate: "时间戳",
    colStatus: "质量状态",
    positive: "正面评价",
    negative: "负面反馈",
    neutral: "中立客观",
    cleanStatus: "已清洗",
    dirtyStatus: "待清洗",
    showingRecords: "当前显示",
    previous: "上一页",
    next: "下一页",
    close: "关闭",
    viewAll: "查看全部"
  }
};
