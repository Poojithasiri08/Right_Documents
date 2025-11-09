// ======================================================
// RIGHT DOCUMENTS  — bilingual (English / Telugu-pronounced)
// Base logic file – Step 1
// ======================================================

// ELEMENT REFERENCES
const serviceGrid = document.getElementById('serviceGrid');
const servicesTitle = document.getElementById('servicesTitle');
const searchInput = document.getElementById('searchInput');
const docList = document.getElementById('docList');
const detailTitle = document.getElementById('detailTitle');
const detailMeta = document.getElementById('detailMeta');
const details = document.getElementById('details');
const detailsEmpty = document.getElementById('detailsEmpty');
const emptyState = document.getElementById('emptyState');
const searchLabel = document.getElementById('searchLabel');
const langBtn = document.getElementById('langBtn');

let currentLang = "en";

// =================================================================
// STEP 2 will insert the big “services” array here
// Each service will have:  name_en, name_te, documents_en, documents_te
// =================================================================
const services = [
  {
    id: "agri-land-val",
    category: "land",
    name_en: "Agricultural Land Value Application",
    name_te: "అగ్రికల్చరల్ ల్యాండ్ వాల్యూ అప్లికేషన్",
    duration: "10 days (CAT B)",
    charges: "₹50 + Postal",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Registration Documents",
      "Pattadhar Passbook",
      "Title Deed",
      "Encumbrance Certificate issued by Sub-Registrar"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రిజిస్ట్రేషన్ డాక్యుమెంట్స్",
      "పట్టాదార్ పాస్‌బుక్",
      "టైటిల్ డీడ్",
      "సబ్-రిజిస్ట్రార్ ఇచ్చిన ఎన్‌కంబరెన్స్ సర్టిఫికేట్"
    ]
  },
  {
    id: "ror-1b",
    category: "land",
    name_en: "ROR – 1B",
    name_te: "ఆర్‌ఓఆర్ – 1బి",
    duration: "15 Minutes (CAT A)",
    charges: "₹40",
    authority: "Tahsildar",
    documents_en: ["N/A"],
    documents_te: ["లేవు"]
  },
  {
    id: "extract-d-form-patta",
    category: "land",
    name_en: "Extract of D-Form Patta",
    name_te: "డి-ఫారం పట్టా ఎక్స్ట్రాక్ట్",
    duration: "7 Days (CAT B)",
    charges: "₹50 + Postal",
    authority: "Deputy Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  },
  {
    id: "extract-house-site-patta",
    category: "land",
    name_en: "Extract of House Site Patta",
    name_te: "హౌస్ సైట్ పట్టా ఎక్స్ట్రాక్ట్",
    duration: "7 Days (CAT B)",
    charges: "₹50 + Postal",
    authority: "Deputy Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  },
  {
    id: "title-deed-ppb-print",
    category: "land",
    name_en: "Printing of Title Deed cum PPB",
    name_te: "టైటిల్ డీడ్ కమ్ పీపీబీ ప్రింటింగ్",
    duration: "15 Minutes (CAT A)",
    charges: "₹40",
    authority: "Tahsildar",
    documents_en: ["N/A", "Signature scanned copy (if required)"],
    documents_te: ["లేవు", "సంతకం స్కాన్ కాపీ (అవసరమైతే)"]
  },
  {
    id: "possession-cert",
    category: "land",
    name_en: "Possession Certificate",
    name_te: "పొజెషన్ సర్టిఫికేట్",
    duration: "15 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar / RDO",
    documents_en: ["Application Form", "Income Certificate / Ration Card"],
    documents_te: ["అప్లికేషన్ ఫారం", "ఇన్‌కమ్ సర్టిఫికేట్ / రేషన్ కార్డ్"]
  },
  {
    id: "no-property",
    category: "land",
    name_en: "No Property Application Service",
    name_te: "నో ప్రాపర్టీ అప్లికేషన్ సర్వీస్",
    duration: "30 Days (CAT B)",
    charges: "₹50 + Postal",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Ration Card / EPIC / Aadhaar",
      "Death Certificate",
      "Copy of Family Member Certificate"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రేషన్ కార్డ్ / ఐడీ / ఆధార్",
      "డెత్ సర్టిఫికేట్",
      "ఫ్యామిలీ మెంబర్ సర్టిఫికేట్ కాపీ"
    ]
  },
  {
    id: "claims-dotted-lands",
    category: "land",
    name_en: "Claims under Dotted Lands Rules 2017",
    name_te: "డాటెడ్ ల్యాండ్స్ రూల్స్ 2017 కింద క్లెయిమ్స్",
    duration: "60 Days (CAT B)",
    charges: "₹50",
    authority: "Joint Collector",
    documents_en: [
      "Application Form",
      "Registered Documents",
      "Encumbrance Certificate",
      "Adangal Copy",
      "10(1) Account",
      "Court Order (if any)",
      "Aadhaar / Voter ID / Ration Card"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రిజిస్టర్‌డ్ డాక్యుమెంట్స్",
      "ఎన్‌కంబరెన్స్ సర్టిఫికేట్",
      "అడంగల్ కాపీ",
      "10(1) అకౌంట్",
      "కోర్టు ఆర్డర్ (ఉంటే)",
      "ఆధార్ / ఓటర్ ఐడి / రేషన్ కార్డ్"
    ]
  },
  {
    id: "mod-22a-a",
    category: "land",
    name_en: "Modifications in 22A List – (1)(A)",
    name_te: "22A లిస్ట్ మోడిఫికేషన్ – (1)(A)",
    duration: "30 Days (CAT B)",
    charges: "₹50",
    authority: "Joint Collector / Collector",
    documents_en: ["Application Form", "Proof of Address", "Proof of Possession"],
    documents_te: ["అప్లికేషన్ ఫారం", "అడ్రెస్ ప్రూఫ్", "పొజెషన్ ప్రూఫ్"]
  }
  //  ⇢ continue with other land services next
  ,
  {
    id: "income-cert",
    category: "cert",
    name_en: "Income Certificate",
    name_te: "ఇన్‌కమ్ సర్టిఫికేట్",
    duration: "7 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Ration Card / Aadhaar",
      "Income Proof",
      "Passport Photo"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రేషన్ కార్డ్ / ఆధార్",
      "ఇన్‌కమ్ ప్రూఫ్",
      "పాస్‌పోర్ట్ ఫోటో"
    ]
  },
  {
    id: "caste-cert",
    category: "cert",
    name_en: "Caste Certificate",
    name_te: "కాస్ట్ సర్టిఫికేట్",
    duration: "30 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Aadhaar Card",
      "Ration Card",
      "Parent Caste Certificate",
      "Address Proof",
      "Photo"
    ],
    documents_te: [
      "ఆధార్ కార్డ్",
      "రేషన్ కార్డ్",
      "తల్లిదండ్రుల కాస్ట్ సర్టిఫికేట్",
      "అడ్రెస్ ప్రూఫ్",
      "ఫోటో"
    ]
  },
  {
    id: "family-member-cert",
    category: "cert",
    name_en: "Family Member Certificate",
    name_te: "ఫ్యామిలీ మెంబర్ సర్టిఫికేట్",
    duration: "10 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Affidavit",
      "Death Certificate (if applicable)"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "అఫిడవిట్",
      "డెత్ సర్టిఫికేట్ (ఉంటే)"
    ]
  },
  {
    id: "no-earning-cert",
    category: "cert",
    name_en: "No Earning Certificate",
    name_te: "నో ఎర్నింగ్ సర్టిఫికేట్",
    duration: "7 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Ration Card / Aadhaar",
      "Death Certificate (if needed)"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రేషన్ కార్డ్ / ఆధార్",
      "డెత్ సర్టిఫికేట్ (అవసరమైతే)"
    ]
  },
  {
    id: "ews-cert",
    category: "cert",
    name_en: "Income & Asset Certificate (EWS)",
    name_te: "ఇన్‌కమ్ అండ్ అసెట్ సర్టిఫికేట్ (EWS)",
    duration: "30 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Aadhaar",
      "IT Returns / Pay Slip",
      "Affidavit"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఆధార్",
      "ఐటి రిటర్న్స్ / పే స్లిప్",
      "అఫిడవిట్"
    ]
  },
  {
    id: "local-candidate-cert",
    category: "cert",
    name_en: "Local Candidate Certificate",
    name_te: "లోకల్ క్యాండిడేట్ సర్టిఫికేట్",
    duration: "7 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  }
  ,
  {
    id: "arm-fresh",
    category: "lic",
    name_en: "Issue of Arm Licence (Fresh)",
    name_te: "ఆర్మ్ లైసెన్స్ (ఫ్రెష్)",
    duration: "45 Days (CAT B)",
    charges: "₹50 + ₹750 స్టాట్యుటరీ",
    authority: "Collector",
    documents_en: [
      "Application Form",
      "Photo",
      "Address Proof",
      "PAN Card",
      "Aadhaar Card"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఫోటో",
      "అడ్రెస్ ప్రూఫ్",
      "ప్యాన్ కార్డ్",
      "ఆధార్ కార్డ్"
    ]
  },
  {
    id: "arm-renew",
    category: "lic",
    name_en: "Issue of Arm Licence (Renewal)",
    name_te: "ఆర్మ్ లైసెన్స్ (రిన్యువల్)",
    duration: "45 Days (CAT B)",
    charges: "₹50 + ₹375 స్టాట్యుటరీ",
    authority: "Collector",
    documents_en: [
      "Application Form",
      "Photo",
      "Address Proof",
      "PAN Card",
      "Aadhaar Card"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఫోటో",
      "అడ్రెస్ ప్రూఫ్",
      "ప్యాన్ కార్డ్",
      "ఆధార్ కార్డ్"
    ]
  },
  {
    id: "cracker-license",
    category: "lic",
    name_en: "Crackers Licence for Diwali",
    name_te: "దీపావళి క్రాకర్స్ లైసెన్స్",
    duration: "30 Days (CAT B)",
    charges: "₹50 + ₹300 స్టాట్యుటరీ",
    authority: "Collector",
    documents_en: [
      "Application Form",
      "ID Proof",
      "Fire NOC",
      "Police Verification"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఐడి ప్రూఫ్",
      "ఫైర్ ఎన్ఓసీ",
      "పోలీస్ వెరిఫికేషన్"
    ]
  },
  {
    id: "storage-explosive",
    category: "lic",
    name_en: "Storage of Explosive Material Licence",
    name_te: "ఎక్స్‌ప్లోసివ్ మెటీరియల్ స్టోరేజ్ లైసెన్స్",
    duration: "30 Days (CAT B)",
    charges: "₹50 + ₹1000 స్టాట్యుటరీ",
    authority: "Collector",
    documents_en: [
      "Application Form",
      "Address Proof",
      "Police Verification",
      "Fire NOC"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "అడ్రెస్ ప్రూఫ్",
      "పోలీస్ వెరిఫికేషన్",
      "ఫైర్ ఎన్ఓసీ"
    ]
  },
  {
    id: "noc-petroleum",
    category: "lic",
    name_en: "NOC for Storing Petroleum Products",
    name_te: "పెట్రోలియం ప్రోడక్ట్స్ స్టోరేజ్ ఎన్‌ఓసీ",
    duration: "45 Days (CAT B)",
    charges: "₹50",
    authority: "Collector",
    documents_en: [
      "Application Form",
      "Site Plan",
      "Title Deed",
      "Letter from Oil Company"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "సైట్ ప్లాన్",
      "టైటిల్ డీడ్",
      "ఆయిల్ కంపెనీ లేఖ"
    ]
  },
  {
    id: "renew-cinema",
    category: "lic",
    name_en: "Renewal of Cinema Licence",
    name_te: "సినిమా లైసెన్స్ రిన్యువల్",
    duration: "15 Days (CAT B)",
    charges: "₹50 + స్టాట్యుటరీ ఫీ",
    authority: "RDO",
    documents_en: [
      "Application Form",
      "B-Form Copy",
      "Electrical & Fire Certificates"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "బి-ఫారం కాపీ",
      "ఎలక్ట్రికల్ మరియు ఫైర్ సర్టిఫికేట్లు"
    ]
  }
  ,
  {
    id: "change-name",
    category: "reg",
    name_en: "Change of Name Application",
    name_te: "పేరు మార్చే అప్లికేషన్",
    duration: "15 Days (CAT B)",
    charges: "₹50 + Postal",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Photo",
      "Affidavit",
      "ID Proof"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఫోటో",
      "అఫిడవిట్",
      "ఐడి ప్రూఫ్"
    ]
  },
  {
    id: "late-birth",
    category: "reg",
    name_en: "Late Registration of Birth",
    name_te: "బర్త్ లేట్ రిజిస్ట్రేషన్",
    duration: "30 Days (CAT B)",
    charges: "₹50 + ₹5 per year",
    authority: "RDO",
    documents_en: [
      "Non-Availability Certificate",
      "Ration Card",
      "DOB Proof",
      "Self Affidavit"
    ],
    documents_te: [
      "నాన్ అవైలబిలిటీ సర్టిఫికేట్",
      "రేషన్ కార్డ్",
      "జనన ప్రూఫ్",
      "సెల్ఫ్ అఫిడవిట్"
    ]
  },
  {
    id: "late-death",
    category: "reg",
    name_en: "Late Registration of Death",
    name_te: "డెత్ లేట్ రిజిస్ట్రేషన్",
    duration: "30 Days (CAT B)",
    charges: "₹50 + ₹5 per year",
    authority: "RDO",
    documents_en: [
      "Non-Availability Certificate",
      "Ration Card",
      "Self Affidavit"
    ],
    documents_te: [
      "నాన్ అవైలబిలిటీ సర్టిఫికేట్",
      "రేషన్ కార్డ్",
      "సెల్ఫ్ అఫిడవిట్"
    ]
  },
  {
    id: "marriage-cert",
    category: "reg",
    name_en: "Marriage Certificate",
    name_te: "మారేజ్ సర్టిఫికేట్",
    duration: "Varies",
    charges: "Varies",
    authority: "RDO / Tahsildar",
    documents_en: [
      "Aadhaar of Bride & Groom",
      "Photos",
      "Age Proof",
      "Two Witnesses"
    ],
    documents_te: [
      "వరుడు – వధువు ఆధార్",
      "ఫోటోలు",
      "ఏజ్ ప్రూఫ్",
      "రెండు విట్నెస్‌లు"
    ]
  }
  ,
  {
    id: "old-age-pension",
    category: "pens",
    name_en: "Old Age Pension",
    name_te: "ఓల్డ్ ఏజ్ పెన్షన్",
    duration: "Varies",
    charges: "Nil",
    authority: "Welfare Department",
    documents_en: [
      "Aadhaar Card",
      "Age Proof",
      "Ration Card",
      "Bank Passbook"
    ],
    documents_te: [
      "ఆధార్ కార్డ్",
      "ఏజ్ ప్రూఫ్",
      "రేషన్ కార్డ్",
      "బ్యాంక్ పాస్‌బుక్"
    ]
  },
  {
    id: "widow-pension",
    category: "pens",
    name_en: "Widow Pension",
    name_te: "విడో పెన్షన్",
    duration: "Varies",
    charges: "Nil",
    authority: "Welfare Department",
    documents_en: [
      "Aadhaar Card",
      "Death Certificate of Husband",
      "Bank Passbook"
    ],
    documents_te: [
      "ఆధార్ కార్డ్",
      "భర్త డెత్ సర్టిఫికేట్",
      "బ్యాంక్ పాస్‌బుక్"
    ]
  }
  ,
  {
    id: "agri-income-cert",
    category: "agri",
    name_en: "Agriculture Income Certificate",
    name_te: "అగ్రికల్చర్ ఇన్‌కమ్ సర్టిఫికేట్",
    duration: "7 Days (CAT B)",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Aadhaar Card",
      "Ration Card"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఆధార్ కార్డ్",
      "రేషన్ కార్డ్"
    ]
  },
  {
    id: "computerized-adangal",
    category: "agri",
    name_en: "Computerized Adangal",
    name_te: "కంప్యూటరైజ్డ్ అడంగల్",
    duration: "15 Min – 7 Days",
    charges: "₹40 – ₹50",
    authority: "Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  },
  {
    id: "manual-adangal",
    category: "agri",
    name_en: "Manual Adangal",
    name_te: "మాన్యువల్ అడంగల్",
    duration: "7 Days",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  },
  {
    id: "small-marginal-farmer",
    category: "agri",
    name_en: "Small & Marginal Farmer Certificate",
    name_te: "స్మాల్ మార్జినల్ ఫార్మర్ సర్టిఫికేట్",
    duration: "7 Days",
    charges: "₹50 + Postal",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Pattadar Passbook",
      "Self Declaration"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "పట్టాదార్ పాస్‌బుక్",
      "సెల్ఫ్ డిక్లరేషన్"
    ]
  },
  {
    id: "dig-well-permission",
    category: "agri",
    name_en: "Permission for Digging Agricultural / Drinking Well",
    name_te: "వ్యవసాయ / తాగునీటి బావి తవ్వడానికి పర్మిషన్",
    duration: "7 Days",
    charges: "₹50 + Postal",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Land Ownership Documents",
      "Small Farmer Certificate"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "భూమి ఓనర్‌షిప్ డాక్యుమెంట్స్",
      "స్మాల్ ఫార్మర్ సర్టిఫికేట్"
    ]
  }
  ,
  {
    id: "cert-copies-dy-tahsildar",
    category: "misc",
    name_en: "Certified Copies by Dy. Tahsildar",
    name_te: "డెప్యూటీ తహసీల్దార్ సర్టిఫైడ్ కాపీలు",
    duration: "30 Days (CAT B)",
    charges: "₹50",
    authority: "Deputy Tahsildar",
    documents_en: [
      "Application Form",
      "Extract Passbook",
      "Affidavit"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఎక్స్‌ట్రాక్ట్ పాస్‌బుక్",
      "అఫిడవిట్"
    ]
  },
  {
    id: "cert-copies-rdo",
    category: "misc",
    name_en: "Certified Copies by RDO",
    name_te: "ఆర్డీవో సర్టిఫైడ్ కాపీలు",
    duration: "7 Days (CAT B)",
    charges: "₹50",
    authority: "RDO",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  },
  {
    id: "epassbook-replace",
    category: "misc",
    name_en: "E-Passbook Replacement",
    name_te: "ఇ-పాస్‌బుక్ రిప్లేస్‌మెంట్",
    duration: "7 Days",
    charges: "₹50 + ₹100",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "Registered Document Copy",
      "Photo",
      "Signature"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "రిజిస్టర్‌డ్ డాక్యుమెంట్ కాపీ",
      "ఫోటో",
      "సంతకం"
    ]
  },
  {
    id: "epassbook-duplicate",
    category: "misc",
    name_en: "E-Passbook Duplicate",
    name_te: "ఇ-పాస్‌బుక్ డూప్లికేట్",
    duration: "7 Days",
    charges: "₹50 + ₹100",
    authority: "Tahsildar",
    documents_en: [
      "Application Form",
      "FIR Copy",
      "NOC from Bank",
      "Registered Documents"
    ],
    documents_te: [
      "అప్లికేషన్ ఫారం",
      "ఎఫ్‌ఐఆర్ కాపీ",
      "బ్యాంక్ ఎన్‌ఓసీ",
      "రిజిస్టర్‌డ్ డాక్యుమెంట్స్"
    ]
  },
  {
    id: "aadhaar-seeding",
    category: "misc",
    name_en: "Mobile Number & Pattadar Aadhaar Seeding",
    name_te: "మొబైల్ నంబర్ మరియు పట్టాదార్ ఆధార్ సీడింగ్",
    duration: "7 Days",
    charges: "₹50",
    authority: "Tahsildar",
    documents_en: ["Aadhaar Card"],
    documents_te: ["ఆధార్ కార్డ్"]
  },
  {
    id: "lpm-corr",
    category: "misc",
    name_en: "LPM Correlation Certificate",
    name_te: "ఎల్‌పిఎం కారెలేషన్ సర్టిఫికేట్",
    duration: "15 Minutes",
    charges: "₹40",
    authority: "Tahsildar",
    documents_en: ["Application Form"],
    documents_te: ["అప్లికేషన్ ఫారం"]
  }
];



// ---------- Render functions ----------
function renderServices(list) {
  serviceGrid.innerHTML = "";
  if (!list.length) { emptyState.style.display = "block"; return; }
  emptyState.style.display = "none";
  list.forEach(s => {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `<div class="service-name">${currentLang==="en"?s.name_en:s.name_te}</div>
      <p class="meta">${s.duration || ""} ${s.charges ? " • " + s.charges : ""}</p>`;
    card.onclick = () => showDetails(s);
    serviceGrid.appendChild(card);
  });
}

function showDetails(s) {
  detailsEmpty.style.display = "none";
  details.style.display = "block";
    // make sure user sees the details panel
  document.getElementById("details").scrollIntoView({behavior: "smooth", block: "start"});
    // Restart fade-in animation each time details open
  details.style.animation = "none";
  void details.offsetWidth; // trigger reflow
  details.style.animation = "fadeIn 0.4s ease forwards";

  detailTitle.textContent = currentLang==="en"?s.name_en:s.name_te;
  detailMeta.textContent = `${s.duration || ""} ${s.charges ? " • " + s.charges : ""} ${s.authority ? " • " + s.authority : ""}`;
  const docs = currentLang==="en"?s.documents_en:s.documents_te;
  docList.innerHTML = "";
  docs.forEach(d => {
    const li = document.createElement("li");
    li.textContent = d;
    docList.appendChild(li);
  });
  document.getElementById("copyBtn").onclick = () => {
    navigator.clipboard.writeText(docs.join("\n"));
    alert(currentLang==="en"?"Copied!":"కాపీ అయింది!");
  };
  document.getElementById("downloadBtn").onclick = () => {
    const blob = new Blob([docs.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (currentLang==="en"?s.name_en:s.name_te) + "_Documents.txt";
    a.click();
  };
}

// ---------- Category handling ----------
document.querySelectorAll(".cat-card").forEach(card => {
  card.onclick = () => {
    const cat = card.dataset.cat;
    searchLabel.style.display = "none";
    details.style.display = "none";
    detailsEmpty.style.display = "block";
    if (cat === "all") {
      servicesTitle.textContent = currentLang==="en"?"All Services":"అన్ని సర్వీసులు";
      renderServices(services);
    } else {
      const filtered = services.filter(s => s.category === cat);
      const name = card.querySelector(".cat-title").textContent;
      servicesTitle.textContent = name + " Services";
      renderServices(filtered);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
});

// ---------- Search handling ----------
searchInput.oninput = (e) => {
  const q = e.target.value.toLowerCase();
  if (q === "") {
    searchLabel.style.display = "none";
    servicesTitle.textContent = currentLang==="en"?"All Services":"అన్ని సర్వీసులు";
    renderServices(services);
    return;
  }
  const result = services.filter(s => s.name_en.toLowerCase().includes(q));
  searchLabel.style.display = "block";
  servicesTitle.textContent = currentLang==="en"
      ? `Matching Services (${result.length})`
      : `మ్యాచింగ్ సర్వీసులు (${result.length})`;
  renderServices(result);
  if (result.length) serviceGrid.scrollIntoView({ behavior: "smooth" });
};

// ---------- Language toggle ----------
langBtn.onclick = () => {
  currentLang = currentLang === "en" ? "te" : "en";
  langBtn.textContent = currentLang === "en" ? "తెలుగు" : "English";
  document.getElementById("mainTitle").textContent = currentLang==="en"?"RIGHT DOCUMENTS":"రైట్ డాక్యుమెంట్స్";
  document.getElementById("subTitle").textContent = currentLang==="en"
    ? "Find the exact documents you need for every government service — quick and easy!"
    : "ప్రతి సర్వీస్ కి కావాల్సిన డాక్యుమెంట్స్ సులభంగా కనుగొనండి!";
  document.getElementById("searchInput").placeholder = currentLang==="en"
    ? "Search for a service (e.g., Income Certificate, Patta, Arm Licence)..."
    : "సర్వీస్ పేరు టైప్ చేయండి (ఉదా: ఇన్‌కమ్ సర్టిఫికేట్, ల్యాండ్, లైసెన్స్...)";
  document.getElementById("copyBtn").textContent = currentLang==="en"?"Copy Documents":"డాక్యుమెంట్స్ కాపీ చేయి";
  document.getElementById("downloadBtn").textContent = currentLang==="en"?"Download Documents":"డాక్యుమెంట్స్ డౌన్‌లోడ్ చేయి";
  document.getElementById("detailsEmpty").querySelector(".details-title").textContent =
    currentLang==="en"?"Select a service to view required documents":"డాక్యుమెంట్స్ చూడటానికి సర్వీస్ ఎంచుకోండి";
      // ===== Update Category Boxes =====
  const catTexts = {
    en: {
      all: {title:"All Services", sub:"View every service"},
      land:{title:"Land & Property", sub:"Patta, ROR, etc."},
      cert:{title:"Certificates", sub:"Caste, Income, etc."},
      lic:{title:"Licenses", sub:"Arm, Trade, NOC"},
      reg:{title:"Registration", sub:"Birth, Death, Name"},
      pens:{title:"Pensions", sub:"Old Age, Widow"},
      agri:{title:"Agriculture", sub:"Farmer, Adangal"},
      misc:{title:"Miscellaneous", sub:"Copies, Aadhaar"}
    },
    te: {
      all: {title:"అన్ని సర్వీసులు", sub:"అన్ని సర్వీసులు చూడండి"},
      land:{title:"ల్యాండ్ & ప్రాపర్టీ", sub:"పట్టా, ఆర్‌ఓఆర్ మొదలైనవి"},
      cert:{title:"సర్టిఫికేట్లు", sub:"కాస్ట్, ఇన్‌కమ్ మొదలైనవి"},
      lic:{title:"లైసెన్సులు", sub:"ఆర్మ్, ట్రేడ్, ఎన్‌ఓసీ"},
      reg:{title:"రిజిస్ట్రేషన్", sub:"బర్త్, డెత్, నేమ్"},
      pens:{title:"పెన్షన్లు", sub:"ఓల్డ్ ఏజ్, విడో"},
      agri:{title:"అగ్రికల్చర్", sub:"ఫార్మర్, అడంగల్"},
      misc:{title:"ఇతర సేవలు", sub:"కాపీలు, ఆధార్"}
    }
  };

  document.querySelectorAll(".cat-card").forEach(card => {
    const key = card.dataset.cat;
    const info = catTexts[currentLang][key];
    card.querySelector(".cat-title").textContent = info.title;
    card.querySelector(".cat-sub").textContent = info.sub;
  });

  renderServices(services);
};

// Initial render
renderServices(services);
window.addEventListener("load", ()=>searchInput.focus());

