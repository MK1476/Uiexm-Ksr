import { BUSINESS_INFO } from './translations';

export const CATEGORIES = [
  {
    id: 'all',
    en: 'All Machinery',
    te: 'అన్ని యంత్రాలు',
    image: '/images/ksr-sidetokri.jpeg',
  },
  {
    id: 'threshers',
    en: 'Threshers',
    te: 'థ్రెషర్లు',
    image: '/images/ksr-groundnut-multicrop-thresher.jpg',
  },
  {
    id: 'maize',
    en: 'Maize Shellers',
    te: 'మొక్కజొన్న షెల్లర్లు',
    image: '/images/ksr-maize--sheller.png',
  },
  {
    id: 'tillage',
    en: 'Ploughs & Rotavators',
    te: 'నాగళ్లు & రోటావేటర్లు',
    image: '/images/36-blades-5-feet-rotavator.png',
  },
  {
    id: 'sprayers',
    en: 'Sprayers & Crop Care',
    te: 'స్ప్రేయర్లు & పంట రక్షణ',
    image: '/images/tractor-2in1-sprayer.jpeg',
  },
  {
    id: 'graders',
    en: 'Destoner & Chaff',
    te: 'డీస్టోనర్ & చాఫ్ కట్టర్',
    image: '/images/ksr-groundnutdestoner.jpg',
  },
];

export const CROPS = [
  { id: 'groundnut', en: 'Groundnut', te: 'వేరుశెనగ', image: '/images/groundnut.png' },
  { id: 'maize', en: 'Maize', te: 'మొక్కజొన్న', image: '/images/maize.png' },
  { id: 'paddy', en: 'Paddy', te: 'వరి', image: '/images/paddy.jpg' },
  { id: 'millets', en: 'Millets', te: 'చిరుధాన్యాలు', image: '/images/millets.png' },
  { id: 'redgram', en: 'Red Gram', te: 'కందులు', image: '/images/redgram.jpg' },
  { id: 'greengram', en: 'Green Gram', te: 'పెసలు', image: '/images/greengram.png' },
  { id: 'blackgram', en: 'Black Gram', te: 'మినుములు', image: '/images/blackgram.png' },
  { id: 'bengalgram', en: 'Bengal Gram', te: 'శనగలు', image: '/images/bengalgram.png' },
  { id: 'sunflower', en: 'Sunflower', te: 'పొద్దుతిరుగుడు', image: '/images/sunflower.jpg' },
  { id: 'raagi', en: 'Ragi', te: 'రాగులు', image: '/images/raagi.png' },
];

export const PRODUCTS = [
  {
    id: 'ksr-side-tokri',
    code: 'KSR-GNT-THR-SDTK',
    category: 'threshers',
    crops: ['groundnut', 'maize', 'millets', 'greengram', 'blackgram', 'redgram'],
    image: '/images/ksr-sidetokri.jpeg',
    altImage: '/images/ksr-groundnut-side-tokri-thresher.png',
    badge: { en: 'Best Seller', te: 'అత్యధిక అమ్మకాలు' },
    tractorHp: { en: '35+ HP (540 RPM PTO)', te: '35+ HP (540 RPM PTO)' },
    outputCapacity: { en: '4+ Ton / Hr', te: '4+ టన్నులు / గంటకు' },
    name: {
      en: 'KSR Side Tokri Multicrop Thresher',
      te: 'KSR సైడ్ టోక్రి మల్టీక్రాప్ థ్రెషర్',
    },
    shortDesc: {
      en: 'Easy side-feeding tokri reduces labour cost with clean grain separation.',
      te: 'సైడ్ టోక్రి వల్ల కూలీ ఖర్చు తగ్గుతుంది, శుభ్రమైన గింజలు వస్తాయి.',
    },
    features: {
      en: [
        'Capable of threshing Groundnut, Maize, Millets, Green gram, Black gram & Red gram',
        'Side Tokri design for effortless feeding and reduced labour cost',
        'PTO driven at 540 RPM, compatible with 35 HP and above tractors',
        'Output capacity above 4 Ton/hr with clean grain separation',
        'Built with branded bearings, heavy-duty belts & precision pulleys',
      ],
      te: [
        'వేరుశెనగ, మొక్కజొన్న, చిరుధాన్యాలు, పెసలు, మినుములు & కందులు నూర్పిడికి అనువైనది',
        'సైడ్ టోక్రి వలన సులభంగా పంట వేయవచ్చు, కూలీ ఖర్చు తగ్గుతుంది',
        '35 HP మరియు ఆపై ట్రాక్టర్లకు (540 RPM PTO) సరిపోతుంది',
        'గంటకు 4 టన్నులకు పైగా శుభ్రమైన గింజల దిగుబడి',
        'నాణ్యమైన బేరింగ్లు, బెల్టులు & పుల్లీలతో దీర్ఘకాల మన్నిక',
      ],
    },
  },
  {
    id: 'ksr-groundnut-multicrop',
    code: 'KSR-GNT-THR-HSP',
    category: 'threshers',
    crops: ['groundnut', 'bengalgram', 'redgram', 'greengram', 'blackgram'],
    image: '/images/ksr-groundnut-multicrop-thresher.jpg',
    badge: { en: 'High Capacity', te: 'అధిక సామర్థ్యం' },
    tractorHp: { en: '35–50 HP Tractor', te: '35–50 HP ట్రాక్టర్' },
    outputCapacity: { en: '4+ Ton / Hr', te: '4+ టన్నులు / గంటకు' },
    name: {
      en: 'KSR Groundnut Multicrop Thresher',
      te: 'KSR వేరుశెనగ మల్టీక్రాప్ థ్రెషర్',
    },
    shortDesc: {
      en: 'High-speed groundnut & pulse thresher engineered for zero pod breakage.',
      te: 'గింజలు పగలకుండా వేగంగా వేరుశెనగ & పప్పుధాన్యాల నూర్పిడి.',
    },
    features: {
      en: [
        'High output capacity above 4 Ton/hr for commercial & custom hiring',
        'Superior cleaning blowers for dust-free, clean groundnut pods',
        'Heavy-duty chassis with branded running parts (bearings, belts, pulleys)',
        'Low diesel consumption per hour of operation',
      ],
      te: [
        'గంటకు 4 టన్నులకు పైగా అధిక సామర్థ్యం',
        'మట్టి, పొట్టు లేకుండా శుభ్రమైన కాయలు వేరు చేసే బ్లోయర్లు',
        'మన్నికైన ఛాసిస్ మరియు బ్రాండెడ్ విడిభాగాలు',
        'తక్కువ డీజిల్ ఖర్చుతో ఎక్కువ పని',
      ],
    },
  },
  {
    id: 'malwa-side-tokri',
    code: 'MALWA-SDTK',
    category: 'threshers',
    crops: ['groundnut', 'bengalgram', 'redgram', 'blackgram', 'greengram'],
    image: '/images/malwasidetokri.jpg',
    badge: { en: 'Popular', te: 'ప్రసిద్ధ మోడల్' },
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: '3.5–4 Ton / Hr', te: '3.5–4 టన్నులు / గంటకు' },
    name: {
      en: 'Malwa Side Tokri Thresher',
      te: 'మాల్వా సైడ్ టోక్రి థ్రెషర్',
    },
    shortDesc: {
      en: 'Trusted Malwa build with side hopper for fast, continuous crop feeding.',
      te: 'వేగవంతమైన నూర్పిడి కోసం సైడ్ హాపర్‌తో కూడిన మాల్వా థ్రెషర్.',
    },
    features: {
      en: [
        'Side tokri conveyor feed minimizes operator fatigue',
        'Interchangeable sieves (jalli) for multiple pulses & oilseeds',
        'Balanced rotor drum for vibration-free field performance',
      ],
      te: [
        'సులభంగా పంట అందించే సైడ్ టోక్రి డిజైన్',
        'వివిధ పంటల కోసం మార్చుకోగల జల్లెడలు',
        'కంపనం లేని స్మూత్ రోటర్ పనితీరు',
      ],
    },
  },
  {
    id: 'malwa-back-tokri',
    code: 'MALWA-BKTK',
    category: 'threshers',
    crops: ['groundnut', 'bengalgram', 'redgram', 'millets'],
    image: '/images/malwabacktokri.png',
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: '3.5–4 Ton / Hr', te: '3.5–4 టన్నులు / గంటకు' },
    name: {
      en: 'Malwa Back Tokri Thresher',
      te: 'మాల్వా బ్యాక్ టోక్రి థ్రెషర్',
    },
    shortDesc: {
      en: 'Rear-feeding tokri thresher ideal for narrow field bunds and easy transport.',
      te: 'చిన్న గట్లపై కూడా సులభంగా తీసుకెళ్లగలిగే బ్యాక్ టోక్రి థ్రెషర్.',
    },
    features: {
      en: [
        'Rear tokri layout fits tight farm pathways easily',
        'High-efficiency triple fan cleaning system',
        'Heavy-gauge steel body built for rough rural roads',
      ],
      te: [
        'సన్నని దారులలో కూడా సులభంగా తిరిగే వెనుక టోక్రి నిర్మాణం',
        'ట్రిపుల్ ఫ్యాన్ క్లీనింగ్ సిస్టమ్',
        'దృఢమైన హెవీ-గేజ్ స్టీల్ బాడీ',
      ],
    },
  },
  {
    id: 'gurunanak-4fan',
    code: 'GNA-4FAN-MCT',
    category: 'threshers',
    crops: ['paddy', 'groundnut', 'maize', 'redgram', 'millets', 'sunflower'],
    image: '/images/gurunanakmulticropthresher.jpg',
    altImage: '/images/4-fan-gna-thresher.png',
    badge: { en: '4-Fan Power', te: '4-ఫ్యాన్ శక్తి' },
    tractorHp: { en: '40–55 HP Tractor', te: '40–55 HP ట్రాక్టర్' },
    outputCapacity: { en: '4.5+ Ton / Hr', te: '4.5+ టన్నులు / గంటకు' },
    name: {
      en: 'Gurunanak 4-Fan Multicrop Thresher',
      te: 'గురునానక్ 4-ఫ్యాన్ మల్టీక్రాప్ థ్రెషర్',
    },
    shortDesc: {
      en: 'Heavy-duty 4-fan multicrop & paddy thresher for ultra-clean grain output.',
      te: 'వరి మరియు అన్ని పంటల కోసం 4-ఫ్యాన్ మల్టీక్రాప్ థ్రెషర్.',
    },
    features: {
      en: [
        '4-fan air separation delivers spotless, market-ready grain',
        'Works across Paddy, Groundnut, Red Gram, Maize & Sunflower',
        'Reinforced heavy flywheel & gearbox for non-stop season work',
      ],
      te: [
        '4-ఫ్యాన్ సిస్టమ్‌తో మార్కెట్‌కు సిద్ధంగా ఉండే శుభ్రమైన గింజలు',
        'వరి, వేరుశెనగ, కందులు, మొక్కజొన్న & పొద్దుతిరుగుడుకు అనుకూలం',
        'నాన్-స్టాప్ పని కోసం హెవీ ఫ్లైవీల్ & గేర్‌బాక్స్',
      ],
    },
  },
  {
    id: 'gurunanak-side-tokri',
    code: 'GNA-FLAG-SDTK',
    category: 'threshers',
    crops: ['groundnut', 'paddy', 'redgram', 'bengalgram'],
    image: '/images/flag-model-photoroom.png',
    tractorHp: { en: '35–50 HP Tractor', te: '35–50 HP ట్రాక్టర్' },
    outputCapacity: { en: '4 Ton / Hr', te: '4 టన్నులు / గంటకు' },
    name: {
      en: 'Gurunanak Side Tokri (Flag Model)',
      te: 'గురునానక్ సైడ్ టోక్రి (ఫ్లాగ్ మోడల్)',
    },
    shortDesc: {
      en: 'Flag-model side tokri thresher known for smooth feeding & low maintenance.',
      te: 'సులభమైన ఫీడింగ్ మరియు తక్కువ మెయింటెనెన్స్ కలిగిన ఫ్లాగ్ మోడల్.',
    },
    features: {
      en: [
        'Flag-model drum geometry prevents crop jamming',
        'Easy-access inspection doors for quick sieve changes',
        'Durable powder-coated & heavy-gauge frame',
      ],
      te: [
        'పంట ఇరుక్కోకుండా ఉండే ఫ్లాగ్ మోడల్ డ్రమ్ డిజైన్',
        'జల్లెడలు త్వరగా మార్చుకునే సౌకర్యం',
        'మన్నికైన హెవీ ఫ్రేమ్',
      ],
    },
  },
  {
    id: 'ksr-maize-ec',
    code: 'KSR-MZ-EC',
    category: 'maize',
    crops: ['maize'],
    image: '/images/ksr-maize-thresher.png',
    badge: { en: 'Elevator & Conveyor', te: 'ఎలివేటర్ మోడల్' },
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: '5–6 Ton / Hr', te: '5–6 టన్నులు / గంటకు' },
    name: {
      en: 'KSR Maize Sheller Cum Dehusker (E&C)',
      te: 'KSR మొక్కజొన్న షెల్లర్ కమ్ డీహస్కర్ (E&C)',
    },
    shortDesc: {
      en: 'Automated elevator & conveyor maize sheller for rapid bulk bagging.',
      te: 'ఆటోమేటిక్ ఎలివేటర్ & కన్వేయర్‌తో వేగంగా మొక్కజొన్న గింజలు వేరు చేస్తుంది.',
    },
    features: {
      en: [
        'Dehusks & shells whole maize cobs in a single pass',
        'Integrated elevator & conveyor saves 4–5 labourers',
        'Minimal grain breakage with clean cob separation',
      ],
      te: [
        'ఒకేసారి పొట్టు తీసి మొక్కజొన్న గింజలను వేరు చేస్తుంది',
        'ఎలివేటర్ & కన్వేయర్ వలన 4–5 మంది కూలీల ఆదా',
        'గింజలు విరగకుండా శుభ్రంగా వస్తాయి',
      ],
    },
  },
  {
    id: 'ksr-maize-sheller',
    code: 'KSR-MZ-SHL',
    category: 'maize',
    crops: ['maize'],
    image: '/images/ksr-maize--sheller.png',
    tractorHp: { en: '30+ HP Tractor', te: '30+ HP ట్రాక్టర్' },
    outputCapacity: { en: '4–5 Ton / Hr', te: '4–5 టన్నులు / గంటకు' },
    name: {
      en: 'KSR Maize Sheller Cum Dehusker',
      te: 'KSR మొక్కజొన్న షెల్లర్ కమ్ డీహస్కర్',
    },
    shortDesc: {
      en: 'Compact, high-speed maize dehusker & sheller for medium and large farms.',
      te: 'మధ్యతరహా మరియు పెద్ద రైతుల కోసం వేగవంతమైన మొక్కజొన్న షెల్లర్.',
    },
    features: {
      en: [
        'Handles both dry and semi-dry maize cobs cleanly',
        'Low power requirement — runs smoothly on 30+ HP tractors',
        'Easy hitching and transport between villages',
      ],
      te: [
        'ఎండిన మరియు తేమగా ఉన్న కంకులను కూడా సులభంగా వేరు చేస్తుంది',
        '30+ HP ట్రాక్టర్లతోనే సులభంగా నడుస్తుంది',
        'గ్రామాల మధ్య తీసుకెళ్లడం చాలా సులభం',
      ],
    },
  },
  {
    id: 'ksr-castor-thresher',
    code: 'KSR-CST-UNN',
    category: 'threshers',
    crops: ['sunflower', 'millets', 'redgram'],
    image: '/images/ksr-unnati-castrol-thresher-1.webp',
    altImage: '/images/unnati-castor.png',
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: '3+ Ton / Hr', te: '3+ టన్నులు / గంటకు' },
    name: {
      en: 'KSR Unnati Castor & Oilseed Thresher',
      te: 'KSR ఉన్నతి ఆముదం & నూనెగింజల థ్రెషర్',
    },
    shortDesc: {
      en: 'Specialized thresher for Castor & oilseeds with gentle seed handling.',
      te: 'ఆముదం మరియు నూనెగింజలు దెబ్బతినకుండా వేరు చేసే ప్రత్యేక థ్రెషర్.',
    },
    features: {
      en: [
        'Precision concave clearance prevents castor seed crushing',
        'High-velocity blower removes husk completely',
        'Rugged Unnati-grade drum & bearings',
      ],
      te: [
        'గింజలు నలగకుండా ప్రత్యేకమైన కాంకేవ్ డిజైన్',
        'పొట్టును పూర్తిగా వేరు చేసే బ్లోయర్',
        'దృఢమైన ఉన్నతి-గ్రేడ్ డ్రమ్ & బేరింగ్లు',
      ],
    },
  },
  {
    id: 'boslead-35s',
    code: 'BOS-35S',
    category: 'threshers',
    crops: ['groundnut', 'maize', 'paddy', 'millets'],
    image: '/images/ksr-bos-35s.jpg',
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: '3.5–4 Ton / Hr', te: '3.5–4 టన్నులు / గంటకు' },
    name: {
      en: 'Boslead BOS-35S Thresher',
      te: 'బోస్లీడ్ BOS-35S థ్రెషర్',
    },
    shortDesc: {
      en: 'Precision-engineered BOS-35S multicrop thresher for consistent output.',
      te: 'నిరంతరాయ పనితీరు కోసం బోస్లీడ్ BOS-35S మల్టీక్రాప్ థ్రెషర్.',
    },
    features: {
      en: [
        'Compact footprint with high threshing efficiency',
        'Low vibration & low maintenance running gear',
        'Ideal for individual farmers and custom rental operators',
      ],
      te: [
        'తక్కువ స్థలంలోనే అధిక సామర్థ్యం',
        'తక్కువ మెయింటెనెన్స్ & స్మూత్ రన్నింగ్',
        'వ్యక్తిగత రైతులు మరియు అద్దెకు నడిపే వారికి ఉత్తమం',
      ],
    },
  },
  {
    id: 'boslead-3bm',
    code: 'BOS-3BM',
    category: 'threshers',
    crops: ['groundnut', 'maize', 'redgram', 'bengalgram'],
    image: '/images/ksr-bos-3bm.jpg',
    altImage: '/images/bos-3bm.jpg',
    tractorHp: { en: '40+ HP Tractor', te: '40+ HP ట్రాక్టర్' },
    outputCapacity: { en: '4+ Ton / Hr', te: '4+ టన్నులు / గంటకు' },
    name: {
      en: 'Boslead BOS-3BM Heavy Thresher',
      te: 'బోస్లీడ్ BOS-3BM హెవీ థ్రెషర్',
    },
    shortDesc: {
      en: 'Heavy-series Boslead 3BM built for tough, high-volume threshing seasons.',
      te: 'పెద్ద మొత్తంలో పంట నూర్పిడి కోసం హెవీ-సిరీస్ బోస్లీడ్ 3BM.',
    },
    features: {
      en: [
        'Reinforced 3BM heavy frame for continuous commercial use',
        'Multi-crop screen kit included',
        'Superior grain-to-chaff separation ratio',
      ],
      te: [
        'వాణిజ్య అవసరాల కోసం బలమైన 3BM హెవీ ఫ్రేమ్',
        'మల్టీ-క్రాప్ జల్లెడల సెట్‌తో లభిస్తుంది',
        'అద్భుతమైన గింజల శుభ్రత',
      ],
    },
  },
  {
    id: 'ksr-groundnut-destoner',
    code: 'KSR-GNT-DST',
    category: 'graders',
    crops: ['groundnut', 'bengalgram', 'redgram'],
    image: '/images/ksr-groundnutdestoner.jpg',
    altImage: '/images/destoner.png',
    badge: { en: 'Better Market Price', te: 'మంచి మార్కెట్ ధర' },
    tractorHp: { en: 'Tractor / Electric', te: 'ట్రాక్టర్ / ఎలక్ట్రిక్' },
    outputCapacity: { en: '3–4 Ton / Hr', te: '3–4 టన్నులు / గంటకు' },
    name: {
      en: 'KSR Groundnut Destoner & Grader',
      te: 'KSR వేరుశెనగ డీస్టోనర్ & గ్రేడర్',
    },
    shortDesc: {
      en: 'Removes stones, mud clods & dust from groundnut pods for top mandi rates.',
      te: 'వేరుశెనగ కాయలలోని రాళ్లు, మట్టి పెళ్లలను వేరు చేసి మార్కెట్‌లో మంచి ధర తెస్తుంది.',
    },
    features: {
      en: [
        'Precision gravity & air separation removes stones and mud clods',
        'Increases mandi grading quality and farmer profit',
        'Low power consumption and easy one-person operation',
      ],
      te: [
        'రాళ్లు, మట్టి గడ్డలను పూర్తిగా వేరు చేస్తుంది',
        'మార్కెట్ యార్డులో నాణ్యమైన గ్రేడ్ & అధిక ధర',
        'ఒక్కరే సులభంగా ఆపరేట్ చేయవచ్చు',
      ],
    },
  },
  {
    id: 'rotavator-36-blade',
    code: 'KSR-RTV-5FT-36',
    category: 'tillage',
    crops: ['paddy', 'groundnut', 'maize', 'sunflower', 'millets'],
    image: '/images/36-blades-5-feet-rotavator.png',
    altImage: '/images/rotoking-heavy-series-rotary-tiller-single-and-multi-speed-big.jpg',
    badge: { en: 'Heavy Series', te: 'హెవీ సిరీస్' },
    tractorHp: { en: '35–45 HP Tractor', te: '35–45 HP ట్రాక్టర్' },
    outputCapacity: { en: '5 Feet (36 Blades)', te: '5 అడుగులు (36 బ్లేడ్లు)' },
    name: {
      en: '36-Blade 5 Feet Heavy Rotavator',
      te: '36-బ్లేడ్ 5 అడుగుల హెవీ రోటావేటర్',
    },
    shortDesc: {
      en: 'Single & multi-speed rotary tiller for fine seedbed preparation in 1–2 passes.',
      te: '1–2 దుక్కులలోనే మెత్తని మట్టిని సిద్ధం చేసే 5 అడుగుల రోటావేటర్.',
    },
    features: {
      en: [
        'Boron-steel L-type / C-type 36 blades for longer life in hard soil',
        'Heavy-duty multi-speed gearbox with leak-proof mechanical seals',
        'Suitable for both dry land and wet paddy puddling',
      ],
      te: [
        'గట్టి నేలల్లో కూడా ఎక్కువ కాలం మన్నే బోరాన్-స్టీల్ 36 బ్లేడ్లు',
        'లీక్-ప్రూఫ్ సీల్స్‌తో కూడిన మల్టీ-స్పీడ్ గేర్‌బాక్స్',
        'మెట్ట మరియు వరి మాగాణి దుక్కి రెండింటికీ అనువైనది',
      ],
    },
  },
  {
    id: 'hydraulic-reversible-plough',
    code: 'KSR-HRP-234',
    category: 'tillage',
    crops: ['groundnut', 'maize', 'redgram', 'sunflower'],
    image: '/images/4-bottom-hydraulic-reversible-plough.webp',
    altImage: '/images/3-mb-plough.webp',
    tractorHp: { en: '35–60 HP (2MB / 3MB / 4MB)', te: '35–60 HP (2MB / 3MB / 4MB)' },
    outputCapacity: { en: 'Deep Tillage', te: 'లోతైన దుక్కి' },
    name: {
      en: 'Hydraulic Reversible MB Plough (2MB / 3MB / 4MB)',
      te: 'హైడ్రాలిక్ రివర్సిబుల్ MB నాగలి (2MB / 3MB / 4MB)',
    },
    shortDesc: {
      en: 'Turns soil deeply and evenly without leaving dead furrows in the field.',
      te: 'పొలంలో గట్లు లేకుండా లోతుగా మరియు సమానంగా మట్టిని తిరగవేస్తుంది.',
    },
    features: {
      en: [
        'Available in 2-Bottom (2MB), 3-Bottom (3MB) & 4-Bottom hydraulic models',
        'Hardened wear-resistant mould boards and shares',
        'Improves soil aeration and water retention before sowing',
      ],
      te: [
        '2MB, 3MB మరియు 4MB హైడ్రాలిక్ మోడళ్లలో లభ్యం',
        'అరుగుదల తక్కువగా ఉండే దృఢమైన బ్లేడ్లు',
        'విత్తనానికి ముందు నేలలో గాలి మరియు తేమ నిల్వను పెంచుతుంది',
      ],
    },
  },
  {
    id: 'tractor-2in1-sprayer',
    code: 'KSR-SPR-2IN1',
    category: 'sprayers',
    crops: ['groundnut', 'paddy', 'maize', 'redgram', 'greengram', 'blackgram', 'sunflower'],
    image: '/images/tractor-2in1-sprayer.jpeg',
    altImage: '/images/tractor-mounted-2in1-sprayer.webp',
    badge: { en: 'Crop Protection', te: 'పంట రక్షణ' },
    tractorHp: { en: '25+ HP Tractor', te: '25+ HP ట్రాక్టర్' },
    outputCapacity: { en: 'Wide Boom + Gun', te: 'బూమ్ + గన్ స్ప్రే' },
    name: {
      en: 'Tractor Mounted 2-in-1 Boom & Gun Sprayer',
      te: 'ట్రాక్టర్ మౌంటెడ్ 2-ఇన్-1 బూమ్ & గన్ స్ప్రేయర్',
    },
    shortDesc: {
      en: 'Uniform pesticide & liquid fertilizer spraying with boom nozzles + orchard gun.',
      te: 'పురుగుమందులు & ద్రవ ఎరువులను పొలం అంతా సమానంగా పిచికారీ చేస్తుంది.',
    },
    features: {
      en: [
        'Dual mode: foldable boom for field crops + high-pressure gun for tall crops',
        'Heavy-duty HTP pump with corrosion-resistant tank',
        'Covers 10–15 acres per day with uniform droplet coverage',
      ],
      te: [
        'బూమ్ స్ప్రే మరియు హై-ప్రెజర్ గన్ స్ప్రే — రెండూ ఒకే యంత్రంలో',
        'తుప్పు పట్టని ట్యాంక్ మరియు శక్తివంతమైన HTP పంప్',
        'రోజుకు 10–15 ఎకరాల వరకు సమానంగా పిచికారీ చేయవచ్చు',
      ],
    },
  },
  {
    id: 'ksr-chaff-cutter',
    code: 'KSR-CHF-CUT',
    category: 'graders',
    crops: ['maize', 'millets', 'paddy'],
    image: '/images/ksr-chaff-cutter.png',
    tractorHp: { en: 'Electric / Tractor', te: 'ఎలక్ట్రిక్ / ట్రాక్టర్' },
    outputCapacity: { en: '1.5–2.5 Ton / Hr', te: '1.5–2.5 టన్నులు / గంటకు' },
    name: {
      en: 'KSR Heavy-Duty Chaff Cutter',
      te: 'KSR హెవీ-డ్యూటీ చాఫ్ కట్టర్ (గడ్డి కత్తిరించే యంత్రం)',
    },
    shortDesc: {
      en: 'Cuts green & dry fodder into uniform pieces for dairy & livestock farms.',
      te: 'పశువుల కోసం పచ్చి మరియు ఎండు గడ్డిని సమాన ముక్కలుగా కత్తిరిస్తుంది.',
    },
    features: {
      en: [
        'High-carbon steel blades stay sharp for long seasons',
        'Safety feed-roller guard for operator protection',
        'Saves fodder wastage by up to 30% for dairy farmers',
      ],
      te: [
        'ఎక్కువ కాలం పదును ఉండే హై-కార్బన్ స్టీల్ బ్లేడ్లు',
        'రైతు భద్రత కోసం సేఫ్టీ ఫీడ్-రోలర్ గార్డ్',
        'పశువుల మేత వృథాను 30% వరకు తగ్గిస్తుంది',
      ],
    },
  },
  {
    id: 'post-hole-digger',
    code: 'KSR-PHD-TR',
    category: 'tillage',
    crops: ['groundnut', 'sunflower'],
    image: '/images/post-hole-digger.png',
    tractorHp: { en: '35+ HP Tractor', te: '35+ HP ట్రాక్టర్' },
    outputCapacity: { en: 'Up to 3 ft Depth', te: '3 అడుగుల లోతు వరకు' },
    name: {
      en: 'Tractor Post Hole Digger',
      te: 'ట్రాక్టర్ పోస్ట్ హోల్ డిగ్గర్ (గుంతలు తవ్వే యంత్రం)',
    },
    shortDesc: {
      en: 'Fast auger digging for fencing poles, horticulture & orchard plantations.',
      te: 'కంచె స్తంభాలు మరియు పండ్ల తోటల మొక్కలు నాటడానికి వేగంగా గుంతలు తవ్వుతుంది.',
    },
    features: {
      en: [
        'Hardened spiral auger bit digs clean holes in seconds',
        'Ideal for farm fencing, mango, coconut & banana plantations',
        'Heavy-duty bevel gearbox with PTO safety shear bolt',
      ],
      te: [
        'కొన్ని సెకన్లలోనే శుభ్రమైన గుంతలు తవ్వే స్పైరల్ ఆగర్ బిట్',
        'పొలం కంచె మరియు పండ్ల తోటలకు అత్యంత ఉపయోగకరం',
        'PTO సేఫ్టీ షియర్ బోల్ట్‌తో కూడిన హెవీ గేర్‌బాక్స్',
      ],
    },
  },
];

export const SPARE_PARTS_GALLERY = [
  { id: 'sp-1', image: '/images/1.jpg', en: 'Threshing Drum, Sieves & Rotor Parts', te: 'థ్రెషింగ్ డ్రమ్, జల్లెడలు & రోటర్ భాగాలు' },
  { id: 'sp-2', image: '/images/2.jpg', en: 'Branded Bearings, Pulleys & V-Belts', te: 'బ్రాండెడ్ బేరింగ్లు, పుల్లీలు & వి-బెల్టులు' },
  { id: 'sp-3', image: '/images/3.jpg', en: 'Rotavator Blades, Gears & PTO Shafts', te: 'రోటావేటర్ బ్లేడ్లు, గేర్లు & PTO షాఫ్ట్‌లు' },
  { id: 'sp-4', image: '/images/4.jpg', en: 'Sprayer Nozzles, HTP Pumps & Plough Shares', te: 'స్ప్రేయర్ నాజిల్స్, HTP పంపులు & నాగలి కత్తులు' },
];

export function buildWhatsAppUrl(product, lang = 'en') {
  const number = BUSINESS_INFO.whatsappNumber;
  let text = '';

  if (product) {
    const productName = product.name[lang] || product.name.en;
    const priceLine = product.price ? `\n${lang === 'te' ? 'ధర' : 'Listed Price'}: ${product.price}` : '';
    if (lang === 'te') {
      text = `నమస్తే KSR ఆగ్రో! నాకు ఈ యంత్రం వివరాలు కావాలి:\n*${productName}* (${product.name.en})\nకోడ్: ${product.code}${priceLine}\nదయచేసి ధర మరియు డెలివరీ వివరాలు పంపండి.`;
    } else {
      text = `Namaste KSR Agro! I am interested in:\n*${productName}*\nProduct Code: ${product.code}${priceLine}\nPlease share price, tractor compatibility & delivery details.`;
    }
  } else {
    text =
      lang === 'te'
        ? 'నమస్తే KSR ఆగ్రో! వ్యవసాయ యంత్రాలు, స్ప్రేయర్లు లేదా విడిభాగాల వివరాలు కావాలి.'
        : 'Namaste KSR Agro! I would like to enquire about agricultural machinery, sprayers, or spare parts.';
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
