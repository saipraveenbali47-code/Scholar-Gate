import type { Language } from '../types/scholarship';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Navigation & Brand
    brandTitle: 'SCHOLAR GATE',
    brandSubtitle: 'Scholarship & Sponsorship Portal',
    navHome: 'Home',
    navFeatured: 'Featured',
    navFind: 'Find Scholarships',
    navBrowse: 'Browse Schemes',
    navSaved: 'Saved',
    navFaq: 'FAQ & Help',
    navAbout: 'About CSP',
    navDemo: 'Demo Data',
    langSwitchLabel: 'తెలుగు',

    // Hero Section
    heroBadge: 'College & Community Service Project (CSP)',
    heroTitle: 'Find Verified Government Scholarships Matched to Your Schooling.',
    heroSubtitle:
      'A transparent, student-first portal helping school students (Classes 1–12) in Andhra Pradesh, Telangana, and across India discover verified government stipends, document checklists, and official portals.',
    heroCtaFind: 'Find My Scholarships',
    heroCtaBrowse: 'Explore Scholarships',
    heroQuickSearchPlaceholder: 'Search scholarship name, ministry, or keyword...',
    heroQuickFilterAll: 'All Schemes',
    heroQuickFilterAP: 'Andhra Pradesh',
    heroQuickFilterTS: 'Telangana',
    heroQuickFilterIndia: 'All India Central',

    // Trust Indicators
    trustTitle1: '10 Verified Schemes',
    trustDesc1: 'AP, TS & Central Ministries',
    trustTitle2: '100% Free & Open',
    trustDesc2: 'Zero fees or middlemen',
    trustTitle3: 'Zero Sensitive Data',
    trustDesc3: 'Runs locally in browser',
    trustTitle4: 'English & తెలుగు',
    trustDesc4: 'Bilingual rural support',

    // Discovery / Category Section
    discoveryBadge: 'Scholarship Discovery',
    discoveryTitle: 'Browse by Student Need & Category',
    discoverySubtitle:
      'Jump directly into schemes curated for your community, state, or special support category.',
    catScTitle: 'SC & ST Welfare',
    catScDesc: 'Central & State Pre-Matric stipends for Classes 5–10.',
    catObcTitle: 'OBC, EBC & DNT',
    catObcDesc: 'PM YASASVI, Top Class Schools & BC Welfare schemes.',
    catMeritTitle: 'Merit-cum-Means',
    catMeritDesc: 'NMMSS ₹12,000/year for Class 8–12 rural & EWS students.',
    catDisabilityTitle: 'Disability Support',
    catDisabilityDesc: 'DEPwD allowances & book grants for 40%+ UDID students.',
    catMinorityTitle: 'Minority Girls',
    catMinorityDesc: 'Begum Hazrat Mahal scholarship for Classes 9–12.',
    catWorkersTitle: 'Workers’ Children',
    catWorkersDesc: 'Ministry of Labour support for Beedi, Mine & Cine workers.',

    // How It Works
    howItWorksBadge: 'Simple 3-Step Journey',
    howItWorksTitle: 'How SCHOLAR GATE Works',
    howItWorksSubtitle: 'Three transparent steps to discover financial support for your schooling.',
    step1Title: '1. Enter Student Details',
    step1Desc:
      'Share basic academic details like your class, state, and category. No Aadhaar or sensitive documents needed.',
    step2Title: '2. Review Transparent Matches',
    step2Desc:
      'Our deterministic rule engine compares your profile against published government criteria and explains every match.',
    step3Title: '3. Prepare Checklist & Apply',
    step3Desc:
      'Track your certificates with persistent checklists and jump directly to official .gov.in portals.',

    // Featured Section
    featuredBadgeFlagship: 'Flagship Schemes',
    featuredTitle: 'Featured Government Scholarships',
    featuredSubtitle:
      'High-impact pre-matric and merit assistance programs across Andhra Pradesh, Telangana, and All India.',
    featuredCheckEligibility: 'Check Eligibility',
    featuredViewDetails: 'View Details & Checklist',
    browseAllCatalogBtn: 'Browse All 10 Schemes in Catalog',

    // State Coverage Spotlight
    spotlightBadge: 'Official Regional Portals',
    spotlightTitle: 'Andhra Pradesh, Telangana & Central Portals',
    spotlightSubtitle: 'Direct, verified pipelines to Union and State Government pre-matric portals.',
    spotlightApTitle: 'Andhra Pradesh JnanaBhumi',
    spotlightApDesc:
      'Direct pre-matric welfare stipends for Class 5–10 SC, ST, BC, and Minority students holding valid Rice Cards.',
    spotlightApLink: 'Browse AP Scholarships',
    spotlightTsTitle: 'Telangana ePASS (CGG)',
    spotlightTsDesc:
      'Electronic Payment and Application System of Scholarships for Classes 5 to 10 in Telangana Govt & Aided schools.',
    spotlightTsLink: 'Browse Telangana Scholarships',
    spotlightCentralTitle: 'National Scholarship Portal (NSP)',
    spotlightCentralDesc:
      'Central flagship schemes including NMMSS (₹12,000/yr), PM YASASVI, DEPwD disability support, and Labour Welfare.',
    spotlightCentralLink: 'Browse Central Scholarships',

    // Safety Awareness & Social Impact
    safetyBadge: 'Student Safety & Anti-Scam Alert',
    impactTitle: '100% Free Portal — Beware of Scholarship Agents',
    impactSubtitle:
      'SCHOLAR GATE never charges fees or collects credentials. Official government applications are always free.',
    impactPoint1Title: 'Zero Missing Opportunities',
    impactPoint1Desc:
      'Thousands of students drop out after Class 8 or 10 simply because they did not know about available pre-matric stipends.',
    impactPoint2Title: 'Avoid Unofficial Agents & Brokers',
    impactPoint2Desc:
      'Never pay anyone to apply or "guarantee" a scholarship. Only trust .gov.in / .nic.in portals and your School Headmaster.',
    impactPoint3Title: 'Safe & Privacy-First',
    impactPoint3Desc:
      'We never ask for Aadhaar numbers, caste certificate uploads, or bank OTPs. Everything runs privately on your device.',

    // Form Wizard
    formTitle: 'Student Eligibility Checker',
    formSubtitle: 'Answer a few simple questions to see which government scholarships match your profile.',
    stepIndicator1: 'Academic Details',
    stepIndicator2: 'Category & Income',
    stepIndicator3: 'Special Support',

    // Form Step 1
    fieldName: 'Student Name (Optional)',
    fieldNamePlaceholder: 'e.g., Kavitha or leave blank',
    fieldNameHelp: 'Only used to personalize your results on this device. Never sent to any server.',
    fieldState: 'Current State of Residence / Schooling',
    fieldStateSelect: '-- Select State --',
    fieldStateAP: 'Andhra Pradesh',
    fieldStateTS: 'Telangana',
    fieldStateOther: 'Other Indian State',
    fieldStateHelp: 'Determines eligibility for state-specific schemes like AP JnanaBhumi or Telangana ePASS.',
    fieldClass: 'Current Class / Grade',
    fieldClassSelect: '-- Select Current Class --',
    fieldClassHelp: 'Identifies whether you qualify for primary, middle, or secondary pre-matric schemes.',
    fieldSchoolType: 'School Institution Type',
    fieldSchoolTypeSelect: '-- Select School Type --',
    schoolTypeGovt: 'Government School (Mandal/Zilla Parishad/Municipality)',
    schoolTypeAided: 'Government-Aided School',
    schoolTypePrivate: 'Recognized Private School',
    schoolTypeNotSure: 'Not sure / Others',
    fieldSchoolTypeHelp: 'Schemes like NMMSS specifically require Government or Govt-aided schools.',

    // Form Step 2
    fieldCategory: 'Social Category / Community',
    fieldCategorySelect: '-- Select Social Category --',
    categorySC: 'Scheduled Caste (SC)',
    categoryST: 'Scheduled Tribe (ST)',
    categoryOBC: 'Backward Classes (OBC / BC)',
    categoryEBC: 'Economically Backward Class (EBC / DNT)',
    categoryMinority: 'Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)',
    categoryGeneral: 'General / Other',
    categoryPreferNot: 'Prefer not to say',
    fieldCategoryHelp:
      "Important for welfare department pre-matric programs. 'Prefer not to say' is marked for verification rather than excluded.",
    fieldIncome: 'Annual Family Income Range',
    fieldIncomeSelect: '-- Select Income Range --',
    incomeUnder1L: 'Below ₹1,00,000 (Below ₹1 Lakh)',
    income1To25L: '₹1,00,000 – ₹2,50,000 (₹1L – ₹2.5L)',
    income25To35L: '₹2,50,000 – ₹3,50,000 (₹2.5L – ₹3.5L)',
    incomeAbove35L: 'Above ₹3,50,000 (Above ₹3.5 Lakhs)',
    incomeNotSure: 'Not sure',
    fieldIncomeHelp: 'Most welfare scholarships have maximum family income caps between ₹1.2 Lakh and ₹3.5 Lakhs.',

    // Form Step 3
    fieldDisability: 'Do you have a certified benchmark disability (40%+ with UDID)?',
    disabilityYes: 'Yes, holding / applying for 40%+ disability certificate',
    disabilityNo: 'No',
    disabilityPreferNot: 'Prefer not to say',
    fieldDisabilityHelp:
      'Unlocks dedicated Department of Empowerment of Persons with Disabilities (DEPwD) pre-matric stipends.',
    fieldOccupation: 'Parent / Guardian Employment Sector',
    fieldOccupationSelect: '-- Select Employment Category --',
    occupationBeedi: 'Registered Beedi Worker',
    occupationMine: 'Eligible Non-coal Mine Worker (Iron/Manganese/Limestone)',
    occupationCine: 'Cine Worker',
    occupationNone: 'None of these / General Employment',
    occupationNotSure: 'Not sure',
    fieldOccupationHelp:
      'Ministry of Labour provides dedicated education assistance to children of these registered workers.',
    fieldAcademicPerf: 'Academic Performance / Examination Status',
    academicPass55: 'Scored 55% or above in previous class (50% for SC/ST)',
    academicPassExam: 'Appeared / Qualified in State NMMS Selection Exam',
    academicGeneral: 'Passed previous class / Regular attendance',
    fieldAcademicPerfHelp: 'Required for merit-cum-means selection and annual renewals.',

    // Form Buttons
    btnNext: 'Continue',
    btnPrev: 'Back',
    btnFind: 'Find Matching Scholarships',
    btnReset: 'Reset Form',

    // Results & Catalog Section
    resultsTitle: 'Scholarship Catalog & Personalized Matches',
    resultsSubtitle: 'Explore verified pre-matric schemes across Andhra Pradesh, Telangana, and Central Ministries.',
    resultsDisclaimer:
      'Preliminary Guidance: Matches are calculated from your profile inputs. Final eligibility is determined exclusively by the respective government department.',
    filterStateAll: 'All States',
    filterClassAll: 'All Classes',
    filterCategoryAll: 'All Categories',
    filterStatusAll: 'All Statuses',
    sortScore: 'Sort: Best Portal Match',
    sortName: 'Sort: Name (A-Z)',
    sortClass: 'Sort: Class Level',

    // Status Badges
    badgePotentialMatch: 'Potential Match',
    badgeNeedsVerification: 'Needs Verification',
    badgeNotMatched: 'Not Currently Matched',

    // Card Details
    lblAuthority: 'Administered by:',
    lblCoverage: 'Coverage:',
    lblClasses: 'Eligible Classes:',
    lblIncomeLimit: 'Family Income Limit:',
    lblBenefit: 'Estimated Benefit:',
    lblDeadline: 'Application Deadline:',
    lblStatus: 'Application Status:',
    lblBeneficiary: 'Target Beneficiary:',
    btnViewDetails: 'View Details & Checklist',
    btnSave: 'Save',
    btnSaved: 'Saved',
    btnApply: 'Official Portal',

    // Active Profile Banner
    activeProfileTitle: 'Active Student Profile:',
    activeProfileEvaluating: 'Personalized Matches',
    btnEditProfile: 'Edit Profile',
    btnClearProfile: 'Clear Profile',
    activeProfileNone:
      'Showing general catalog. Complete the 3-step eligibility checker for personalized match scores.',
    btnStartForm: 'Start Eligibility Checker',

    // Details Modal
    modalPurpose: 'Scheme Purpose & Overview',
    modalAcademicConditions: 'Academic & School Conditions',
    modalHowToApply: 'Step-by-Step Official Application Process',
    modalChecklistTitle: 'Document Checklist (Save Your Progress)',
    modalChecklistSubtitle: 'Commonly requested documents — verify official scheme guidelines.',
    btnResetChecklist: 'Reset Checklist',
    modalOfficialInfo: 'Official Scheme Information Website',
    modalOfficialApply: 'Official Online Application Portal',
    modalLastVerified: 'Information Last Verified on:',
    modalNotice:
      'Note: Government guidelines and portal application dates change periodically. Always verify with your school headmaster or official portal before applying.',
    btnClose: 'Close',

    // Saved View
    savedTitle: 'Saved Scholarships & Document Checklists',
    savedSubtitle:
      'Manage your bookmarked scholarships and track document readiness locally in your browser.',
    savedEmptyTitle: 'No saved scholarships yet',
    savedEmptyDesc:
      'Bookmark any scholarship card while browsing or matching to track its required documents and official portal here.',

    // FAQ Section
    faqTitle: 'Frequently Asked Questions & Help',
    faqSubtitle: 'Straightforward answers for school students, parents, and community workers.',
    faqSearchPlaceholder: 'Search questions by topic (e.g., income, documents, AP, TS)...',
    faqCatAll: 'All Topics',
    faqCatGeneral: 'General & Basics',
    faqCatEligibility: 'Classes & Eligibility',
    faqCatIncome: 'Income & Certificates',
    faqCatDocuments: 'Documents & Bank',
    faqCatPortals: 'How to Apply & Portals',
    faqCatSafety: 'Safety & Scam Alerts',
    helplineTitle: 'Official Government Helpdesk Directory',
    helplineSubtitle: 'Direct contact numbers, email addresses, and support hours for official welfare portals.',

    // Demo Bar
    demoBarTitle: 'Try Demo Profiles:',
    demoProfileA: 'Profile A: AP Rural SC (Class 8)',
    demoProfileB: 'Profile B: Telangana ST (Class 10)',
    demoProfileC: 'Profile C: Disability Support (Class 9)',
    demoProfileD: 'Profile D: Beedi Worker Parent (Class 7)',
    demoProfileE: 'Profile E: Higher Income (Class 11)',

    // About CSP
    aboutTitle: 'About SCHOLAR GATE — CSP Mission',
    aboutSubtitle:
      'A student-initiated College & Community Service Project (CSP) aimed at democratizing access to verified Indian school scholarships.',

    // Footer
    footerAboutTitle: 'About SCHOLAR GATE',
    footerAboutDesc:
      'SCHOLAR GATE is a student-initiated College & Community Service Project (CSP) aimed at democratizing access to verified Indian school scholarships.',
    footerNavTitle: 'Quick Navigation',
    footerPortalsTitle: 'Official Portals',
    footerDisclaimerTitle: 'Academic Project Disclaimer',
    footerDisclaimerDesc:
      'SCHOLAR GATE is an informational non-profit student project. It is not affiliated with, authorized, or endorsed by any government department. It does not submit applications or collect fees.',
    footerCopyright:
      'SCHOLAR GATE — Community Service Project (CSP). Built with React, TypeScript, Tailwind CSS & Client-Side Privacy.',
  },

  te: {
    // Navigation & Brand
    brandTitle: 'స్కాలర్ గేట్ (SCHOLAR GATE)',
    brandSubtitle: 'స్కాలర్‌షిప్ & స్పాన్సర్‌షిప్ పోర్టల్',
    navHome: 'హోమ్',
    navFeatured: 'ఫీచర్డ్ పథకాలు',
    navFind: 'స్కాలర్‌షిప్‌లు వెతకండి',
    navBrowse: 'అన్ని పథకాలు',
    navSaved: 'సేవ్ చేసినవి',
    navFaq: 'సహాయం & ప్రశ్నలు',
    navAbout: 'ప్రాజెక్ట్ గురించి',
    navDemo: 'డెమో డేటా',
    langSwitchLabel: 'English',

    // Hero Section
    heroBadge: 'కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP)',
    heroTitle: 'మీ చదువుకు తగిన ప్రభుత్వ స్కాలర్‌షిప్‌లను సులభంగా కనుగొనండి.',
    heroSubtitle:
      'ఆంధ్రప్రదేశ్, తెలంగాణ మరియు దేశవ్యాప్తంగా 1–12 తరగతుల పాఠశాల విద్యార్థులకు అర్హత మార్గదర్శకత్వం, డాక్యుమెంట్ చెక్‌లిస్టులు మరియు అధికారిక పోర్టల్ లింకులతో సహాయపడే పారదర్శక వేదిక.',
    heroCtaFind: 'నా స్కాలర్‌షిప్‌లను కనుగొనండి',
    heroCtaBrowse: 'అన్ని పథకాలను చూడండి',
    heroQuickSearchPlaceholder: 'స్కాలర్‌షిప్ పేరు లేదా కీలకపదాన్ని వెతకండి...',
    heroQuickFilterAll: 'అన్ని పథకాలు',
    heroQuickFilterAP: 'ఆంధ్రప్రదేశ్',
    heroQuickFilterTS: 'తెలంగాణ',
    heroQuickFilterIndia: 'కేంద్ర ప్రభుత్వ పథకాలు',

    // Trust Indicators
    trustTitle1: '10 ధృవీకరించిన పథకాలు',
    trustDesc1: 'ఏపీ, తెలంగాణ & కేంద్ర శాఖలు',
    trustTitle2: '100% ఉచితం & పారదర్శకం',
    trustDesc2: 'ఫీజులు లేదా దళారులు లేరు',
    trustTitle3: 'వ్యక్తిగత డేటా సేకరించబడదు',
    trustDesc3: 'మీ బ్రౌజర్‌లోనే పనిచేస్తుంది',
    trustTitle4: 'English & తెలుగు',
    trustDesc4: 'ద్విభాషా గ్రామీణ సహాయం',

    // Discovery / Category Section
    discoveryBadge: 'పథకాల విభాగాలు',
    discoveryTitle: 'విద్యార్థి అవసరం & వర్గం వారీగా చూడండి',
    discoverySubtitle:
      'మీ సామాజిక వర్గం, రాష్ట్రం లేదా ప్రత్యేక సహాయ అవసరాలకు తగిన పథకాలను నేరుగా చూడండి.',
    catScTitle: 'SC & ST సంక్షేమం',
    catScDesc: '5–10వ తరగతి విద్యార్థులకు కేంద్ర & రాష్ట్ర ప్రీ-మెట్రిక్ పథకాలు.',
    catObcTitle: 'OBC, EBC & DNT',
    catObcDesc: 'PM యశస్వి, టాప్ క్లాస్ స్కూల్స్ & BC సంక్షేమ పథకాలు.',
    catMeritTitle: 'మెరిట్-కమ్-మీన్స్',
    catMeritDesc: '8–12వ తరగతి గ్రామీణ & EWS విద్యార్థులకు NMMSS ₹12,000/ఏడాది.',
    catDisabilityTitle: 'దివ్యాంగుల సహాయం',
    catDisabilityDesc: '40%+ UDID విద్యార్థులకు DEPwD భత్యం & పుస్తకాల గ్రాంట్.',
    catMinorityTitle: 'మైనారిటీ బాలికలు',
    catMinorityDesc: '9–12వ తరగతి బాలికలకు బేగం హజ్రత్ మహల్ స్కాలర్‌షిప్.',
    catWorkersTitle: 'కార్మికుల పిల్లలు',
    catWorkersDesc: 'బీడీ, గని & సినీ కార్మికుల పిల్లలకు కార్మిక మంత్రిత్వ శాఖ సహాయం.',

    // How It Works
    howItWorksBadge: 'సులభమైన 3 దశలు',
    howItWorksSubtitle: 'మీ చదువుకు ప్రభుత్వ ఆర్థిక సహాయం పొందడానికి మూడు సులభమైన దశలు.',
    howItWorksTitle: 'స్కాలర్ గేట్ ఎలా పనిచేస్తుంది?',
    step1Title: '1. విద్యార్థి వివరాలను నమోదు చేయండి',
    step1Desc:
      'మీ తరగతి, రాష్ట్రం మరియు కేటగిరీ వివరాలను ఎంచుకోండి. ఆధార్ లేదా పత్రాల అప్‌లోడ్ అవసరం లేదు.',
    step2Title: '2. సరిపోయే పథకాలను చూడండి',
    step2Desc:
      'మా నియమ-ఆధారిత ఇంజిన్ మీ ప్రొఫైల్‌ను అధికారిక ప్రభుత్వ నిబంధనలతో పోల్చి స్పష్టమైన కారణాలను చూపుతుంది.',
    step3Title: '3. పత్రాలను సిద్ధం చేసి దరఖాస్తు చేయండి',
    step3Desc:
      'కావలసిన సర్టిఫికెట్ల చెక్‌లిస్ట్‌ను ట్రాక్ చేసి, నేరుగా అధికారిక .gov.in పోర్టల్‌లో దరఖాస్తు చేసుకోండి.',

    // Featured Section
    featuredBadgeFlagship: 'ప్రధాన పథకాలు',
    featuredTitle: 'ప్రధాన ప్రభుత్వ స్కాలర్‌షిప్‌లు',
    featuredSubtitle:
      'ఆంధ్రప్రదేశ్, తెలంగాణ మరియు దేశవ్యాప్తంగా విద్యార్థులకు ప్రయోజనం చేకూర్చే ముఖ్యమైన పథకాలు.',
    featuredCheckEligibility: 'అర్హత చూడండి',
    featuredViewDetails: 'వివరాలు & చెక్‌లిస్ట్ చూడండి',
    browseAllCatalogBtn: 'కేటలాగ్‌లో ఉన్న 10 పథకాలను చూడండి',

    // State Coverage Spotlight
    spotlightBadge: 'అధికారిక ప్రాంతీయ పోర్టల్స్',
    spotlightTitle: 'ఆంధ్రప్రదేశ్, తెలంగాణ & కేంద్ర ప్రభుత్వ పోర్టల్స్',
    spotlightSubtitle: 'రాష్ట్ర మరియు కేంద్ర ప్రీ-మెట్రిక్ సంక్షేమ పోర్టల్స్‌కు నేరుగా మార్గదర్శకత్వం.',
    spotlightApTitle: 'ఆంధ్రప్రదేశ్ జ్ఞానభూమి',
    spotlightApDesc:
      'రైస్ కార్డు కలిగిన 5 నుండి 10వ తరగతి SC, ST, BC మరియు మైనారిటీ విద్యార్థులకు ప్రత్యక్ష విద్యా సహాయం.',
    spotlightApLink: 'ఏపీ స్కాలర్‌షిప్‌లు చూడండి',
    spotlightTsTitle: 'తెలంగాణ ఈ-పాస్ (CGG)',
    spotlightTsDesc:
      'తెలంగాణ ప్రభుత్వ మరియు ఎయిడెడ్ పాఠశాలల్లో 5–10వ తరగతి చదువుతున్న విద్యార్థుల కోసం ప్రీ-మెట్రిక్ పథకాలు.',
    spotlightTsLink: 'తెలంగాణ స్కాలర్‌షిప్‌లు చూడండి',
    spotlightCentralTitle: 'నేషనల్ స్కాలర్‌షిప్ పోర్టల్ (NSP)',
    spotlightCentralDesc:
      'NMMSS (ఏడాదికి ₹12,000), PM యశస్వి, దివ్యాంగుల సహాయం మరియు కేంద్ర కార్మిక సంక్షేమ పథకాలు.',
    spotlightCentralLink: 'కేంద్ర పథకాలు చూడండి',

    // Safety Awareness & Social Impact
    safetyBadge: 'విద్యార్థి భద్రత & మోసాల నివారణ',
    impactTitle: '100% ఉచిత వేదిక — దళారులు & ఏజెంట్లతో జాగ్రత్త',
    impactSubtitle:
      'స్కాలర్ గేట్ ఎలాంటి ఫీజులు వసూలు చేయదు. అధికారిక ప్రభుత్వ దరఖాస్తులు ఎల్లప్పుడూ ఉచితం.',
    impactPoint1Title: 'అవకాశాలను చేజార్చుకోకండి',
    impactPoint1Desc:
      'ఎంతోమంది గ్రామీణ విద్యార్థులు పథకాల గురించి తెలియక 8వ లేదా 10వ తరగతి తర్వాత చదువు ఆపేస్తున్నారు.',
    impactPoint2Title: 'దళారులు & ఏజెంట్లను నమ్మవద్దు',
    impactPoint2Desc:
      'స్కాలర్‌షిప్ కోసం ఎవరికీ డబ్బు చెల్లించవద్దు. కేవలం .gov.in / .nic.in వెబ్‌సైట్లను మరియు మీ పాఠశాల హెడ్‌మాస్టర్‌ను మాత్రమే సంప్రదించండి.',
    impactPoint3Title: 'పూర్తి భద్రత & గోప్యత',
    impactPoint3Desc:
      'మేము ఆధార్ నంబర్లు, సర్టిఫికెట్ల అప్‌లోడ్ లేదా బ్యాంక్ OTP లను అడగము. అంతా మీ డివైజ్‌లోనే సురక్షితంగా ఉంటుంది.',

    // Form Wizard
    formTitle: 'విద్యార్థి అర్హత పరిశీలన ఫారమ్',
    formSubtitle: 'మీరు ఏ ప్రభుత్వ స్కాలర్‌షిప్‌లకు అర్హత పొందవచ్చో తెలుసుకోవడానికి కొన్ని ప్రాథమిక వివరాలు ఇవ్వండి.',
    stepIndicator1: 'విద్యా వివరాలు',
    stepIndicator2: 'వర్గం & ఆదాయం',
    stepIndicator3: 'ప్రత్యేక సహాయం',

    // Form Step 1
    fieldName: 'విద్యార్థి పేరు (ఐచ్ఛికం)',
    fieldNamePlaceholder: 'ఉదా: కవిత లేదా ఖాళీగా ఉంచండి',
    fieldNameHelp: 'ఫలితాలను చూపించడానికి మాత్రమే. ఎక్కడా బయటికి పంపబడదు.',
    fieldState: 'రాష్ట్రం (నివాసం / చదువుతున్న రాష్ట్రం)',
    fieldStateSelect: '-- రాష్ట్రాన్ని ఎంచుకోండి --',
    fieldStateAP: 'ఆంధ్రప్రదేశ్',
    fieldStateTS: 'తెలంగాణ',
    fieldStateOther: 'ఇతర భారతీయ రాష్ట్రం',
    fieldStateHelp: 'ఆంధ్రప్రదేశ్ జ్ఞానభూమి లేదా తెలంగాణ ఈ-పాస్ వంటి రాష్ట్ర పథకాలకు అవసరం.',
    fieldClass: 'ప్రస్తుతం చదువుతున్న తరగతి',
    fieldClassSelect: '-- తరగతిని ఎంచుకోండి --',
    fieldClassHelp: 'ప్రాథమిక, మాధ్యమిక లేదా ఉన్నత పాఠశాల స్కాలర్‌షిప్‌లను నిర్ణయిస్తుంది.',
    fieldSchoolType: 'పాఠశాల రకం',
    fieldSchoolTypeSelect: '-- పాఠశాల రకాన్ని ఎంచుకోండి --',
    schoolTypeGovt: 'ప్రభుత్వ పాఠశాల (మండల/జిల్లా పరిషత్/మున్సిపల్)',
    schoolTypeAided: 'ప్రభుత్వ ఎయిడెడ్ పాఠశాల',
    schoolTypePrivate: 'గుర్తింపు పొందిన ప్రైవేట్ పాఠశాల',
    schoolTypeNotSure: 'ఖచ్చితంగా తెలియదు / ఇతరులు',
    fieldSchoolTypeHelp: 'NMMSS వంటి పథకాలకు కేవలం ప్రభుత్వ లేదా ఎయిడెడ్ పాఠశాల విద్యార్థులు మాత్రమే అర్హులు.',

    // Form Step 2
    fieldCategory: 'సామాజిక వర్గం (కేటగిరీ)',
    fieldCategorySelect: '-- వర్గాన్ని ఎంచుకోండి --',
    categorySC: 'షెడ్యూల్డ్ కులం (SC)',
    categoryST: 'షెడ్యూల్డ్ తెగ (ST)',
    categoryOBC: 'వెనుకబడిన తరగతులు (OBC / BC)',
    categoryEBC: 'ఆర్థికంగా వెనుకబడిన వర్గాలు (EBC / DNT)',
    categoryMinority: 'మైనారిటీ (ముస్లిం, క్రైస్తవ, సిక్కు, బౌద్ధ, జైన, పార్సీ)',
    categoryGeneral: 'జనరల్ / ఇతరులు',
    categoryPreferNot: 'చెప్పడానికి ఇష్టపడలేదు',
    fieldCategoryHelp: 'సంక్షేమ శాఖల ప్రీ-మెట్రిక్ పథకాలకు ముఖ్యమైనది. చెప్పకపోతే ధృవీకరణ అవసరంగా చూపబడుతుంది.',
    fieldIncome: 'కుటుంబ వార్షిక ఆదాయం పరిధి',
    fieldIncomeSelect: '-- ఆదాయ పరిధిని ఎంచుకోండి --',
    incomeUnder1L: '₹1,00,000 లోపు (సంవత్సరానికి ₹1 లక్ష లోపు)',
    income1To25L: '₹1,00,000 – ₹2,50,000 (₹1 లక్ష నుండి ₹2.5 లక్షలు)',
    income25To35L: '₹2,50,000 – ₹3,50,000 (₹2.5 లక్షల నుండి ₹3.5 లక్షలు)',
    incomeAbove35L: '₹3,50,000 పైన (₹3.5 లక్షల కంటే ఎక్కువ)',
    incomeNotSure: 'ఖచ్చితంగా తెలియదు',
    fieldIncomeHelp: 'చాలా సంక్షేమ స్కాలర్‌షిప్‌లకు గరిష్ట ఆదాయ పరిమితి ₹1.2 లక్షల నుండి ₹3.5 లక్షల వరకు ఉంటుంది.',

    // Form Step 3
    fieldDisability: 'మీరు 40% లేదా అంతకంటే ఎక్కువ దివ్యాంగ ధృవీకరణ పత్రం (UDID) కలిగి ఉన్నారా?',
    disabilityYes: 'అవును, 40%+ దివ్యాంగ సర్టిఫికెట్ ఉంది / దరఖాస్తు చేశాను',
    disabilityNo: 'లేదు',
    disabilityPreferNot: 'చెప్పడానికి ఇష్టపడలేదు',
    fieldDisabilityHelp: 'కేంద్ర దివ్యాంగుల సాధికారత విభాగం (DEPwD) ప్రీ-మెట్రిక్ పథకానికి వర్తిస్తుంది.',
    fieldOccupation: 'తల్లిదండ్రుల / సంరక్షకుల వృత్తి రంగం',
    fieldOccupationSelect: '-- వృత్తి వర్గాన్ని ఎంచుకోండి --',
    occupationBeedi: 'గుర్తింపు పొందిన బీడీ కార్మికులు',
    occupationMine: 'అర్హతగల గని కార్మికులు (ఇనుము, సున్నపురాయి మొదలైనవి)',
    occupationCine: 'సినీ కార్మికులు',
    occupationNone: 'వీటిలో ఏదీ కాదు / సాధారణ వృత్తి',
    occupationNotSure: 'ఖచ్చితంగా తెలియదు',
    fieldOccupationHelp: 'కార్మిక మంత్రిత్వ శాఖ ఈ కార్మికుల పిల్లలకు ప్రత్యేక విద్యా సహాయాన్ని అందిస్తుంది.',
    fieldAcademicPerf: 'విద్యా ప్రతిభ / పరీక్ష స్థితి',
    academicPass55: 'మునుపటి తరగతిలో 55% లేదా అంతకంటే ఎక్కువ మార్కులు వచ్చాయి (SC/ST కి 50%)',
    academicPassExam: 'రాష్ట్ర NMMS పరీక్ష రాశాను / ఉత్తీర్ణత సాధించాను',
    academicGeneral: 'మునుపటి తరగతి ఉత్తీర్ణత / సాధారణ హాజరు',
    fieldAcademicPerfHelp: 'మెరిట్-కమ్-మీన్స్ స్కాలర్‌షిప్‌లకు మరియు రెన్యూవల్‌కు అవసరం.',

    // Form Buttons
    btnNext: 'తర్వాత',
    btnPrev: 'వెనుకకు',
    btnFind: 'స్కాలర్‌షిప్‌లను కనుగొనండి',
    btnReset: 'ఫారమ్ రీసెట్ చేయండి',

    // Results & Catalog Section
    resultsTitle: 'స్కాలర్‌షిప్ కేటలాగ్ & వ్యక్తిగత సరిపోలికలు',
    resultsSubtitle: 'ఆంధ్రప్రదేశ్, తెలంగాణ మరియు కేంద్ర మంత్రిత్వ శాఖల 10 ధృవీకరించిన ప్రీ-మెట్రిక్ పథకాలను చూడండి.',
    resultsDisclaimer:
      'ప్రాథమిక మార్గదర్శకత్వం: అందించిన సమాచారం ఆధారంగా మాత్రమే ఈ సరిపోలిక చూపబడింది. తుది అర్హతను సంబంధిత ప్రభుత్వ శాఖ నిర్ణయిస్తుంది.',
    filterStateAll: 'అన్ని రాష్ట్రాలు',
    filterClassAll: 'అన్ని తరగతులు',
    filterCategoryAll: 'అన్ని కేటగిరీలు',
    filterStatusAll: 'అన్ని స్థితులు',
    sortScore: 'క్రమం: ఉత్తమ పోర్టల్ మ్యాచ్',
    sortName: 'క్రమం: పేరు (A-Z)',
    sortClass: 'క్రమం: తరగతి స్థాయి',

    // Status Badges
    badgePotentialMatch: 'అర్హత ఉండే అవకాశం',
    badgeNeedsVerification: 'ధృవీకరణ అవసరం',
    badgeNotMatched: 'ప్రస్తుతం సరిపోలలేదు',

    // Card Details
    lblAuthority: 'నిర్వహణ సంస్థ:',
    lblCoverage: 'పరిధి:',
    lblClasses: 'అర్హత గల తరగతులు:',
    lblIncomeLimit: 'గరిష్ట కుటుంబ ఆదాయం:',
    lblBenefit: 'స్కాలర్‌షిప్ మొత్తం:',
    lblDeadline: 'దరఖాస్తు గడువు:',
    lblStatus: 'దరఖాస్తు స్థితి:',
    lblBeneficiary: 'లబ్ధిదారుల సమూహం:',
    btnViewDetails: 'వివరాలు & చెక్‌లిస్ట్ చూడండి',
    btnSave: 'సేవ్ చేయండి',
    btnSaved: 'సేవ్ చేయబడింది',
    btnApply: 'అధికారిక పోర్టల్',

    // Active Profile Banner
    activeProfileTitle: 'యాక్టివ్ విద్యార్థి ప్రొఫైల్:',
    activeProfileEvaluating: 'వ్యక్తిగత సరిపోలికలు',
    btnEditProfile: 'ప్రొఫైల్ మార్చండి',
    btnClearProfile: 'ప్రొఫైల్ తొలగించండి',
    activeProfileNone:
      'అన్ని ప్రభుత్వ స్కాలర్‌షిప్‌లు చూపబడుతున్నాయి. వ్యక్తిగత అర్హత స్కోర్ కోసం ఫారమ్ పూర్తి చేయండి.',
    btnStartForm: 'అర్హత ఫారమ్ ప్రారంభించండి',

    // Details Modal
    modalPurpose: 'పథకం ముఖ్య ఉద్దేశ్యం & ప్రయోజనాలు',
    modalAcademicConditions: 'విద్యా మరియు పాఠశాల నిబంధనలు',
    modalHowToApply: 'అధికారికంగా దరఖాస్తు చేసుకునే విధానం (దశలవారీగా)',
    modalChecklistTitle: 'కావలసిన పత్రాల చెక్‌లిస్ట్ (ప్రోగ్రెస్ సేవ్ చేయండి)',
    modalChecklistSubtitle: 'సాధారణంగా అవసరమయ్యే పత్రాలు — అధికారిక నిబంధనలను సరిచూసుకోండి.',
    btnResetChecklist: 'చెక్‌లిస్ట్ రీసెట్ చేయండి',
    modalOfficialInfo: 'అధికారిక పథక సమాచార వెబ్‌సైట్',
    modalOfficialApply: 'అధికారిక ఆన్‌లైన్ దరఖాస్తు పోర్టల్',
    modalLastVerified: 'సమాచారం చివరిసారిగా సరిచూసిన తేదీ:',
    modalNotice:
      'గమనిక: ప్రభుత్వ నిబంధనలు మరియు దరఖాస్తు తేదీలు మారుతుంటాయి. దరఖాస్తు చేసే ముందు మీ పాఠశాల ప్రధానోపాధ్యాయులను లేదా అధికారిక పోర్టల్‌ను సంప్రదించండి.',
    btnClose: 'మూసివేయి',

    // Saved View
    savedTitle: 'సేవ్ చేసిన స్కాలర్‌షిప్‌లు & డాక్యుమెంట్ చెక్‌లిస్ట్',
    savedSubtitle: 'మీరు బుక్‌మార్క్ చేసుకున్న పథకాలు మరియు పత్రాల సంసిద్ధతను ఇక్కడ ట్రాక్ చేయండి.',
    savedEmptyTitle: 'ఇంకా ఏ స్కాలర్‌షిప్‌లు సేవ్ చేయలేదు',
    savedEmptyDesc:
      'కావలసిన పత్రాలు మరియు అధికారిక లింకులను సులభంగా చూడటానికి ఏదైనా స్కాలర్‌షిప్ కార్డుపై బుక్‌మార్క్ బటన్‌ను క్లిక్ చేయండి.',

    // FAQ Section
    faqTitle: 'తరచుగా అడిగే ప్రశ్నలు & సహాయం',
    faqSubtitle: 'విద్యార్థులు, తల్లిదండ్రులు మరియు ఉపాధ్యాయులకు సులభమైన సమాధానాలు.',
    faqSearchPlaceholder: 'విషయం వారీగా ప్రశ్నలను వెతకండి (ఉదా: ఆదాయం, పత్రాలు, AP, TS)...',
    faqCatAll: 'అన్ని విషయాలు',
    faqCatGeneral: 'సాధారణ వివరాలు',
    faqCatEligibility: 'తరగతులు & అర్హత',
    faqCatIncome: 'ఆదాయం & సర్టిఫికెట్లు',
    faqCatDocuments: 'కావాల్సిన పత్రాలు & బ్యాంక్',
    faqCatPortals: 'దరఖాస్తు విధానం & పోర్టల్స్',
    faqCatSafety: 'భద్రత & మోసాల నివారణ',
    helplineTitle: 'అధికారిక ప్రభుత్వ హెల్ప్‌డెస్క్ వివరాలు',
    helplineSubtitle: 'అధికారిక పోర్టల్‌ల ఫోన్ నంబర్లు, ఈమెయిల్ మరియు సహాయ కేంద్రాల వివరాలు.',

    // Demo Bar
    demoBarTitle: 'డెమో ప్రొఫైల్స్:',
    demoProfileA: 'ప్రొఫైల్ A: ఏపీ గ్రామీణ SC (క్లాస్ 8)',
    demoProfileB: 'ప్రొఫైల్ B: తెలంగాణ ST (క్లాస్ 10)',
    demoProfileC: 'ప్రొఫైల్ C: దివ్యాంగ విద్యార్థిని (క్లాస్ 9)',
    demoProfileD: 'ప్రొఫైల్ D: బీడీ కార్మికుని బిడ్డ (క్లాస్ 7)',
    demoProfileE: 'ప్రొఫైల్ E: అధిక ఆదాయం (క్లాస్ 11)',

    // About CSP
    aboutTitle: 'స్కాలర్ గేట్ గురించి — CSP లక్ష్యం',
    aboutSubtitle:
      'పాఠశాల విద్యార్థులకు ధృవీకరించబడిన భారతీయ స్కాలర్‌షిప్ సమాచారాన్ని సులభంగా అందించడానికి ప్రారంభించిన కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP).',

    // Footer
    footerAboutTitle: 'స్కాలర్ గేట్ గురించి',
    footerAboutDesc:
      'స్కాలర్ గేట్ అనేది పాఠశాల విద్యార్థులకు ప్రభుత్వ స్కాలర్‌షిప్ సమాచారాన్ని సులభంగా అందించేందుకు ప్రారంభించిన విద్యార్థి సామాజిక సేవా ప్రాజెక్ట్ (CSP).',
    footerNavTitle: 'ప్రధాన పేజీలు',
    footerPortalsTitle: 'అధికారిక పోర్టల్స్',
    footerDisclaimerTitle: 'విద్యా ప్రాజెక్ట్ నిరాకరణ (Disclaimer)',
    footerDisclaimerDesc:
      'స్కాలర్ గేట్ అనేది కేవలం సమాచారాన్ని అందించే విద్యార్థి సేవా ప్రాజెక్ట్. ఇది ఏ ప్రభుత్వ విభాగంతోనూ అనుబంధించబడలేదు. ఇది ఎలాంటి దరఖాస్తులను స్వీకరించదు లేదా ఫీజులు వసూలు చేయదు.',
    footerCopyright:
      'స్కాలర్ గేట్ — కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ (CSP). React, TypeScript & Tailwind CSS తో నిర్మించబడింది.',
  },
};

