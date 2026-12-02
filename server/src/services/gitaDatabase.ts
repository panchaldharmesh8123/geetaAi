export interface ShlokaEntry {
  chapter: number;
  verse: number;
  chapterTitle: {
    sanskrit: string;
    english: string;
    hindi: string;
    gujarati: string;
  };
  sanskrit: string;
  transliteration: string;
  translations: {
    en: string;
    hi: string;
    gu: string;
  };
  meanings: {
    en: string;
    hi: string;
    gu: string;
  };
  empathy: {
    en: string;
    hi: string;
    gu: string;
  };
  practicalSolutions: {
    en: string[];
    hi: string[];
    gu: string[];
  };
  tags: string[];
}

export interface ChapterSummary {
  chapter: number;
  name: string;
  sanskritName: string;
  englishTitle: string;
  versesCount: number;
  summary: {
    en: string;
    hi: string;
    gu: string;
  };
}

export const GITA_CHAPTERS: ChapterSummary[] = [
  {
    chapter: 1,
    name: "Arjuna Vishada Yoga",
    sanskritName: "अर्जुनविषादयोग",
    englishTitle: "The Yoga of Arjuna's Despondency",
    versesCount: 47,
    summary: {
      en: "Observing both armies on the sacred battlefield of Kurukshetra, Arjuna is overwhelmed by grief, moral dilemma, and anxiety, laying down his bow.",
      hi: "कुरुक्षेत्र के मैदान में दोनों सेनाओं को देखकर अर्जुन विषाद और मोह से घिर जाते हैं और अपना गांडीव धनुष रख देते हैं।",
      gu: "કુરુક્ષેત્રના મેદાનમાં બંને સેનાઓને જોઈને અર્જુન શોક અને મોહમાં પડી જાય છે અને પોતાનું ધનુષ્ય મૂકી દે છે."
    }
  },
  {
    chapter: 2,
    name: "Sankhya Yoga",
    sanskritName: "सांख्ययोग",
    englishTitle: "The Yoga of Analytical Knowledge & Eternal Soul",
    versesCount: 72,
    summary: {
      en: "Lord Krishna imparts the immortal nature of the Soul (Atman), the philosophy of Nishkama Karma (selfless duty), and the qualities of a peaceful, steady mind (Sthitaprajna).",
      hi: "भगवान श्रीकृष्ण आत्मा की अमरता, निष्काम कर्म योग और स्थितप्रज्ञ पुरुष के लक्षणों का दिव्य उपदेश देते हैं।",
      gu: "ભગવાન શ્રીકૃષ્ણ આત્માની અમરતા, નિષ્કામ કર્મયોગ અને સ્થિતપ્રજ્ઞ વ્યક્તિના લક્ષણોનો દિવ્ય ઉપદેશ આપે છે."
    }
  },
  {
    chapter: 3,
    name: "Karma Yoga",
    sanskritName: "कर्मयोग",
    englishTitle: "The Yoga of Dedicated Action",
    versesCount: 43,
    summary: {
      en: "Krishna explains why action is superior to inaction and how performing one's natural duty without selfish attachment frees the soul.",
      hi: "श्रीकृष्ण समझाते हैं कि कर्म संन्यास से कर्मयोग श्रेष्ठ है। बिना फल की आसक्ति के अपना कर्तव्य करना ही मुक्ति का मार्ग है।",
      gu: "શ્રીકૃષ્ણ સમજાવે છે કે કર્મ ત્યાગ કરતાં કર્મયોગ શ્રેષ્ઠ છે. ફળની આસક્તિ વગર પોતાનું કર્તવ્ય કરવું એ જ મુક્તિનો માર્ગ છે."
    }
  },
  {
    chapter: 4,
    name: "Jnana Karma Sanyasa Yoga",
    sanskritName: "ज्ञानकर्मसंन्यासयोग",
    englishTitle: "The Yoga of Knowledge and the Disciplines of Action",
    versesCount: 42,
    summary: {
      en: "The mystery of Divine incarnation (Avatar), the power of supreme spiritual wisdom to burn away karmic doubts, and selfless sacrifice.",
      hi: "ईश्वरीय अवतार का रहस्य और ज्ञान की वह अग्नि जो समस्त संशयों और कर्मबंधनों को भस्म कर देती है।",
      gu: "ઈશ્વરીય અવતારનું રહસ્ય અને જ્ઞાનની અગ્નિ જે તમામ શંકાઓ અને કર્મોના બંધનને બાળી નાખે છે."
    }
  },
  {
    chapter: 5,
    name: "Karma Sanyasa Yoga",
    sanskritName: "कर्मसंन्यासयोग",
    englishTitle: "The Yoga of Renunciation of Action",
    versesCount: 29,
    summary: {
      en: "The harmonious integration of action and renunciation; how remaining unaffected like a lotus leaf in water brings supreme tranquility.",
      hi: "कर्म और संन्यास का समन्वय; जिस प्रकार कमल का पत्ता जल में रहकर भी निर्लिप्त रहता है, वैसे ही योगी संसार में शांत रहता है।",
      gu: "કર્મ અને સંન્યાસનો સમન્વય; જેમ કમળનું પાન પાણીમાં રહીને પણ અલિપ્ત રહે છે, તેમ યોગી સંસારમાં શાંત રહે છે."
    }
  },
  {
    chapter: 6,
    name: "Dhyana Yoga (Atma Samyama Yoga)",
    sanskritName: "आत्मसंयमयोग",
    englishTitle: "The Yoga of Meditation and Self-Control",
    versesCount: 47,
    summary: {
      en: "The mastery of the mind through meditation, breath control, and constant practice (Abhyasa) and dispassion (Vairagya).",
      hi: "मन को मित्र बनाने की कला, ध्यान योग और अभ्यास व वैराग्य द्वारा चंचल मन को वश में करने का मार्ग।",
      gu: "મનને મિત્ર બનાવવાની કળા, ધ્યાન યોગ અને અભ્યાસ તેમજ વૈરાગ્ય દ્વારા ચંચળ મનને વશ કરવાનો માર્ગ."
    }
  },
  {
    chapter: 7,
    name: "Jnana Vijnana Yoga",
    sanskritName: "ज्ञानविज्ञानयोग",
    englishTitle: "The Yoga of Knowledge and Realization",
    versesCount: 30,
    summary: {
      en: "Knowledge of the ultimate reality, the divine energies of the Cosmos, and surrendering beyond the illusions of Maya.",
      hi: "परमात्मा की दिव्य शक्तियों, प्रकृति के तीन गुणों और माया के पार ईश्वर की शरण में जाने का रहस्य।",
      gu: "પરમાત્માની દિવ્ય શક્તિઓ, પ્રકૃતિના ત્રણ ગુણો અને માયાની પાર ઈશ્વરના શરણમાં જવાનું રહસ્ય."
    }
  },
  {
    chapter: 8,
    name: "Aksara Brahma Yoga",
    sanskritName: "अक्षरब्रह्मयोग",
    englishTitle: "The Yoga of the Imperishable Absolute",
    versesCount: 28,
    summary: {
      en: "Attaining the eternal Supreme Abode by remembering the Divine at the final moment of life and throughout daily living.",
      hi: "जीवन के अंतिम समय में और निरंतर प्रभु स्मरण द्वारा परम अविनाशी धाम को प्राप्त करने का मार्ग।",
      gu: "જીવનના અંતિમ સમયે અને નિરંતર પ્રભુ સ્મરણ દ્વારા પરમ અવિનાશી ધામને પામવાનો માર્ગ."
    }
  },
  {
    chapter: 9,
    name: "Raja Vidya Raja Guhya Yoga",
    sanskritName: "राजविद्याराजगुह्ययोग",
    englishTitle: "The Yoga of the Sovereign Science and Sovereign Secret",
    versesCount: 34,
    summary: {
      en: "The royal, sublime wisdom of direct devotion. Krishna promises that those who meditate on Him will receive preservation and care (Yoga-Kshema).",
      hi: "परम गोपनीय राजविद्या; जो अनन्य भाव से प्रभु का ध्यान करते हैं, उनका योग-क्षेम स्वयं भगवान वहन करते हैं।",
      gu: "પરમ ગોપનીય રાજવિદ્યા; જે અનન્ય ભાવથી પ્રભુનું ધ્યાન કરે છે, તેમનો યોગ-ક્ષેમ સ્વયં ભગવાન વહન કરે છે."
    }
  },
  {
    chapter: 10,
    name: "Vibhuti Yoga",
    sanskritName: "विभूतियोग",
    englishTitle: "The Yoga of Divine Glories and Splendor",
    versesCount: 42,
    summary: {
      en: "Krishna reveals His divine manifestations across all creation—the sun among lights, the Himalayas among mountains, and the soul in all beings.",
      hi: "समस्त सृष्टि में परमात्मा की अलौकिक विभूतियों का दर्शन—सूर्य में तेज, पर्वतों में हिमालय और सब जीवों में चेतना।",
      gu: "સમસ્ત સૃષ્ટિમાં પરમાત્માની અલૌકિક વિભૂતિઓનું દર્શન—સૂર્યમાં તેજ, પર્વતોમાં હિમાલય અને સર્વ જીવોમાં ચેતના."
    }
  },
  {
    chapter: 11,
    name: "Vishwaroopa Darshana Yoga",
    sanskritName: "विश्वरूपदर्शनयोग",
    englishTitle: "The Yoga of the Vision of the Cosmic Form",
    versesCount: 55,
    summary: {
      en: "Arjuna is granted divine cosmic vision (Divya Chakshu) to witness Krishna's infinite, awe-inspiring Cosmic Form encompassing time, creation, and destruction.",
      hi: "अर्जुन को दिव्य चक्षु प्राप्त होते हैं और वे भगवान के अनंत, तेजोमय और काल-स्वरूप विश्वरूप का दर्शन करते हैं।",
      gu: "અર્જુનને દિવ્ય દ્રષ્ટિ પ્રાપ્ત થાય છે અને તેઓ ભગવાનના અનંત, તેજોમય અને કાળ-સ્વરૂપ વિશ્વરૂપનું દર્શન કરે છે."
    }
  },
  {
    chapter: 12,
    name: "Bhakti Yoga",
    sanskritName: "भक्तियोग",
    englishTitle: "The Yoga of Pure Loving Devotion",
    versesCount: 20,
    summary: {
      en: "The direct and loving path of devotion; the supreme qualities of a true devotee who harbors no malice, remains balanced in joy and grief, and is dear to God.",
      hi: "अनन्य प्रेम और भक्ति का मार्ग; वह भक्त जो किसी से द्वेष नहीं करता, सुख-दुख में समान रहता है, भगवान को अत्यंत प्रिय है।",
      gu: "અનન્ય પ્રેમ અને ભક્તિનો માર્ગ; તે ભક્ત જે કોઈના પ્રત્યે દ્વેષ રાખતો નથી, સુખ-દુઃખમાં સમાન રહે છે, તે ભગવાનને પ્રિય છે."
    }
  },
  {
    chapter: 13,
    name: "Kshetra Kshetrajna Vibhaga Yoga",
    sanskritName: "क्षेत्रक्षेत्रज्ञविभागयोग",
    englishTitle: "The Yoga of Difference between the Field and Knower of the Field",
    versesCount: 35,
    summary: {
      en: "Distinguishing the physical body and mental faculties (the field) from the immortal observer consciousness (the knower).",
      hi: "शरीर (क्षेत्र) और आत्मा (क्षेत्रज्ञ) के भेद को समझना; ज्ञाता और दृश्यमान संसार की स्पष्टता।",
      gu: "શરીર (ક્ષેત્ર) અને આત્મા (ક્ષેત્રજ્ઞ) વચ્ચેનો ભેદ સમજવો; જ્ઞાતા અને સંસાર વચ્ચેની સ્પષ્ટતા."
    }
  },
  {
    chapter: 14,
    name: "Gunatraya Vibhaga Yoga",
    sanskritName: "गुणत्रयविभागयोग",
    englishTitle: "The Yoga of the Three Modes of Material Nature",
    versesCount: 27,
    summary: {
      en: "Understanding the three Gunas: Sattva (purity/light), Rajas (passion/desire), and Tamas (inertia/darkness), and how to transcend them.",
      hi: "प्रकृति के तीन गुणों (सत्त्व, रज, तम) का प्रभाव और इनसे ऊपर उठकर गुणातीत बनने की विधि।",
      gu: "પ્રકૃતિના ત્રણ ગુણો (સત્ત્વ, રજ, તમ) નો પ્રભાવ અને તેનાથી ઉપર ઊઠીને ગુણાતીત બનવાની રીત."
    }
  },
  {
    chapter: 15,
    name: "Purushottama Yoga",
    sanskritName: "पुरुषोत्तमयोग",
    englishTitle: "The Yoga of the Supreme Person",
    versesCount: 20,
    summary: {
      en: "The allegory of the cosmic inverted Ashvattha tree; cutting worldly entanglement with the axe of detachment and realizing the Supreme Soul.",
      hi: "उलटे संसार रूपी अश्वत्थ वृक्ष का रूपक; वैराग्य रूपी कुल्हाड़ी से मोह को काटकर परम पुरुषोत्तम को प्राप्त करना।",
      gu: "ઊંધા સંસાર રૂપી અશ્વત્થ વૃક્ષનું રૂપક; વૈરાગ્ય રૂપી કુહાડીથી મોહને કાપીને પરમ પુરુષોત્તમને પામવું."
    }
  },
  {
    chapter: 16,
    name: "Daivasura Sampad Vibhaga Yoga",
    sanskritName: "दैवासुरसम्पद्विभागयोग",
    englishTitle: "The Yoga of Division between Divine and Demonic Natures",
    versesCount: 24,
    summary: {
      en: "Contrasting the 26 divine virtues (fearlessness, compassion, humility) with destructive traits (lust, anger, greed—the three gates to darkness).",
      hi: "दैवी संपदा (अभय, करुणा, सत्य) और आसुरी वृत्तियों का भेद; काम, क्रोध और लोभ को आत्मा का नाश करने वाले तीन द्वार बताया गया है।",
      gu: "દૈવી સંપદા (અભય, કરુણા, સત્ય) અને આસુરી વૃત્તિઓ વચ્ચેનો ભેદ; કામ, ક્રોધ અને લોભ આત્માનો નાશ કરનારા ત્રણ દ્વાર છે."
    }
  },
  {
    chapter: 17,
    name: "Shraddhatraya Vibhaga Yoga",
    sanskritName: "श्रद्धात्रयविभागयोग",
    englishTitle: "The Yoga of the Threefold Division of Faith",
    versesCount: 28,
    summary: {
      en: "The classification of faith, food, charity, and austerity into Sattvic, Rajasic, and Tamasic, guided by the sacred mantra 'Om Tat Sat'.",
      hi: "मनुष्य की श्रद्धा, आहार, दान और तप के तीन प्रकार; ॐ तत् सत् के पवित्र महामंत्र द्वारा समस्त कर्मों का पवित्रीकरण।",
      gu: "માનવીની શ્રદ્ધા, આહાર, દાન અને તપના ત્રણ પ્રકાર; ૐ તત્ સત્ ના પવિત્ર મહામંત્ર દ્વારા તમામ કર્મોની પવિત્રતા."
    }
  },
  {
    chapter: 18,
    name: "Moksha Sanyasa Yoga",
    sanskritName: "मोક્ષसंन्यासयोग",
    englishTitle: "The Yoga of Liberation through Complete Surrender",
    versesCount: 78,
    summary: {
      en: "The grand synthesis of the Bhagavad Gita: true renunciation of selfish desire, performing duty with devotion, and Krishna's ultimate assurance: 'Surrender all unto Me, I shall deliver you from all despair.'",
      hi: "गीता का संपूर्ण सार; त्याग का वास्तविक अर्थ, कर्म का समर्पण और भगवान का परम आश्वासन: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज'—मैं तुम्हें समस्त पापों व दुखों से मुक्त कर दूंगा।",
      gu: "ગીતાનો સંપૂર્ણ સાર; ત્યાગનો સાચો અર્થ, કર્મનું સમર્પણ અને ભગવાનનું પરમ આશ્વાસન: 'મારા શરણમાં આવી જાઓ, હું તમને તમામ દુઃખોમાંથી મુક્ત કરીશ'."
    }
  }
];

export const GITA_SHLOKAS: ShlokaEntry[] = [
  // 1. ANXIETY & OVERTHINKING (Ch 2, Verse 47)
  {
    chapter: 2,
    verse: 47,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",
    transliteration: "Karmanye vadhikaraste ma phaleshu kadachana,\nMa karmaphalahetur bhurma te sango'stv akarmani.",
    translations: {
      en: "You have a right only to perform your prescribed duty, but never to the fruits of action. Never consider yourself the cause of results, nor let your attachment be to inaction.",
      hi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। इसलिए कर्म के फल की इच्छा मत रखो और न ही अकर्मण्यता (आलस्य) में तुम्हारी आसक्ति हो।",
      gu: "તમારો અધિકાર માત્ર કર્મ કરવાનો છે, તેના ફળો પર ક્યારેય નહીં. તેથી કર્મના ફળની આસક્તિ રાખશો નહીં અને કર્મ ન કરવાનો આગ્રહ પણ ન રાખો."
    },
    meanings: {
      en: "Anxiety is born when your mind obsesses over an uncertain future result that is beyond your control. Krishna reminds you to shift 100% of your energy to the sincere effort in the present moment. Once you surrender the outcome, mental tension immediately dissolves.",
      hi: "चिंता और मानसिक तनाव का जन्म तब होता है जब हमारा मन भविष्य के उन परिणामों के बारे में सोचता है जो हमारे वश में नहीं हैं। भगवान कहते हैं कि वर्तमान के कर्म में अपना सौ प्रतिशत लगाओ, परिणाम की चिंता त्यागते ही मन तुरंत शांत हो जाएगा।",
      gu: "ચિંતા અને ઓવરથિંકિંગ ત્યારે જન્મે છે જ્યારે મન ભવિષ્યના એ પરિણામો પર ધ્યાન કેન્દ્રિત કરે છે જે આપણા હાથમાં નથી. કૃષ્ણ કહે છે કે વર્તમાનના પ્રયાસ પર પૂરો ભાર મૂકો, પરિણામની ચિંતા છોડતાં જ મન તુરંત શાંતિ અનુભવશે."
    },
    empathy: {
      en: "Dear soul, I feel the heavy burden weighing upon your heart. Take a deep, slow breath; you do not need to carry the weight of tomorrow right now.",
      hi: "प्रिय आत्मा, मैं आपके हृदय के भीतर चल रही उथल-पुथल और चिंता को भली-भांति समझता हूँ। एक गहरी सांस लें; आपको कल का सारा बोझ आज ही उठाने की आवश्यकता नहीं है।",
      gu: "વ્હાલા આત્મા, તમારા હૃદયમાં ચાલી રહેલી ચિંતા અને ભારને હું સારી રીતે અનુભવી રહ્યો છું. એક ઊંડો શ્વાસ લો; તમારે આવતીકાલનો આખો ભાર અત્યારે જ વહન કરવાની જરૂર નથી."
    },
    practicalSolutions: {
      en: [
        "Focus on the next single 25-minute task right in front of you without analyzing whether it will succeed or fail.",
        "Write down the 3 things causing you anxiety, circle what is directly in your power today, and consciously surrender the rest to God.",
        "Practice 5 minutes of mindful box-breathing (Inhale 4s, Hold 4s, Exhale 4s, Hold 4s) to reset your nervous system."
      ],
      hi: [
        "अगले 25 मिनट के केवल एक छोटे कार्य पर ध्यान दें, यह सोचे बिना कि इसका क्या परिणाम होगा।",
        "चिंता पैदा करने वाली बातों को एक कागज़ पर लिखें; जो आपके हाथ में है उस पर काम करें और बाकी ईश्वर को सौंप दें।",
        "5 मिनट शांत बैठकर गहरी सांस (प्राणायाम) लें ताकि आपका मन तुरंत शांत हो सके।"
      ],
      gu: [
        "આગામી ૨૫ મિનિટ માટે માત્ર એક જ કાર્ય પર ધ્યાન કેન્દ્રિત કરો, પરિણામની ચિંતા કર્યા વિના.",
        "ચિંતાની બાબતો એક કાગળ પર લખો; જે તમારા હાથમાં છે તેના પર પગલાં લો અને બાકીનું પ્રભુને સમર્પિત કરો.",
        "૫ મિનિટ શાંતિથી બેસીને ઊંડા શ્વાસ લો (પ્રાણાયામ) જેથી તમારું મન તુરંત સ્થિર થાય."
      ]
    },
    tags: ["anxiety", "overthinking", "career", "work", "stress", "future", "fear", "dilemma", "चिंता", "तनाव", "ચિંતા"]
  },

  // 2. RESTLESS MIND & LACK OF FOCUS (Ch 6, Verse 35)
  {
    chapter: 6,
    verse: 35,
    chapterTitle: {
      sanskrit: "आत्मसंयमयोग",
      english: "Dhyana Yoga",
      hindi: "आत्मसंयम योग",
      gujarati: "આત્મસંયમ યોગ"
    },
    sanskrit: "असंशयं महाबाहो मनो दुर्निग्रहं चलम्।\nअभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते॥",
    transliteration: "Asamsayam maha-baho mano durnigraham chalam,\nAbhyasena tu kaunteya vairagyena cha grihyate.",
    translations: {
      en: "O mighty-armed Arjuna, undoubtedly the mind is restless and difficult to curb, but it can be mastered through constant practice (Abhyasa) and detachment (Vairagya).",
      hi: "हे महाबाहो अर्जुन! निःसंदेह मन अत्यंत चंचल और वश में करने में कठिन है, परंतु हे कौन्तेय! इसे निरंतर अभ्यास और वैराग्य द्वारा वश में किया जा सकता है।",
      gu: "હે મહાબાહુ અર્જુન! નિઃશંક મન ખૂબ ચંચળ અને વશ કરવામાં કઠિન છે, પરંતુ હે કૌન્તેય! સતત અભ્યાસ અને વૈરાગ્ય દ્વારા તેને વશ કરી શકાય છે."
    },
    meanings: {
      en: "Krishna lovingly validates that you are not flawed for having a wandering mind. The mind naturally flits like the wind. With gentle, non-judgmental discipline (Abhyasa) and letting go of trivial mental noise (Vairagya), you can train your mind into supreme stillness.",
      hi: "भगवान कृष्ण यह स्वीकार करते हैं कि मन का भटकना स्वाभाविक है। मन वायु के समान तीव्र है, किंतु धैर्यपूर्वक अभ्यास और व्यर्थ विचारों से वैराग्य रखकर आप अपने मन के स्वामी बन सकते हैं।",
      gu: "ભગવાન કૃષ્ણ સ્વીકારે છે કે મનનું ભટકવું સ્વાભાવિક છે. મન પવન જેવું ચંચળ છે, પરંતુ ધીરજપૂર્વકના અભ્યાસ અને વ્યર્થ વિચારો પ્રત્યેના વૈરાગ્યથી તમે મનના માલિક બની શકો છો."
    },
    empathy: {
      en: "Do not be harsh on yourself because your mind is racing. Lord Krishna smiles upon your struggle and assures you that peace is achievable one gentle step at a time.",
      hi: "अपने मन के भटकाव पर खुद को दोष न दें। प्रभु श्रीकृष्ण आपकी इस मानसिक उलझन को जानते हैं और कहते हैं कि निरंतर छोटे प्रयासों से ही शांति संभव है।",
      gu: "તમારા મનના ભટકવા પર પોતાને દોષ ન આપો. પ્રભુ શ્રીકૃષ્ણ તમારી મૂંઝવણ સમજે છે અને જણાવે છે કે ધીમા પ્રયાસોથી જ પરમ શાંતિ પ્રાપ્ત થાય છે."
    },
    practicalSolutions: {
      en: [
        "Each time your mind drifts into past regrets or future anxiety, gently say 'Not now' and guide attention back to your breath.",
        "Implement digital detox: keep your phone in another room for 45 minutes during focused work or before sleep.",
        "Dedicate 10 minutes every morning to chanting 'Om' or listening to soothing flute instrumental sounds to anchor your awareness."
      ],
      hi: [
        "जब भी मन भटके, बिना चिढ़े शांत भाव से अपने ध्यान को पुनः अपनी सांसों पर वापस ले आएं।",
        "दिन में कम से कम 45 मिनट के लिए फोन और स्क्रीन से दूरी बनाएं।",
        "प्रतिदिन सुबह 10 मिनट 'ॐ' का उच्चारण या बांसुरी का शांत संगीत सुनें।"
      ],
      gu: [
        "જ્યારે પણ મન ભટકે, ગુસ્સો કર્યા વગર તમારું ધ્યાન ફરીથી તમારા શ્વાસોચ્છવાસ પર લાવો.",
        "દિવસમાં ઓછામાં ઓછી ૪૫ મિનિટ માટે ફોન અને સ્ક્રીનથી દૂર રહો.",
        "રોજ સવારે ૧૦ મિનિટ 'ૐ' નો જાપ કરો અથવા શાંત વાંસળીનું સંગીત સાંભળો."
      ]
    },
    tags: ["overthinking", "restless", "focus", "meditation", "mind", "distraction", "discipline", "चंचल मन", "एकाग्रता", "ધ્યાન"]
  },

  // 3. DEPRESSION, DESPAIR & HOPELESSNESS (Ch 2, Verse 3 & Verse 14)
  {
    chapter: 2,
    verse: 14,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥",
    transliteration: "Matra-sparshas tu kaunteya shitoshna-sukha-duhkha-dah,\nAgamapayino 'nityas tams titikshasva bharata.",
    translations: {
      en: "O son of Kunti, the contacts between the senses and their objects give rise to the fleeting feelings of heat and cold, happiness and distress. They come and go and are impermanent. Learn to endure them calmly, O Bharata.",
      hi: "हे कुन्तीपुत्र! सर्दी-गर्मी और सुख-दुःख देने वाले इन्द्रिय और विषयों के संयोग तो आने-जाने वाले तथा अनित्य (क्षणभंगुर) हैं, इसलिए हे भारत! तू इनको सहन कर (तितिक्षा रख)।",
      gu: "હે કુંતીપુત્ર! સુખ-દુઃખ અને ટાઢ-તડકો આપનારા વિષયોના સ્પર્શ તો ક્ષણિક અને અનિત્ય છે, તેથી હે ભારત! તું તેને ધીરજપૂર્વક સહન કર."
    },
    meanings: {
      en: "Every emotional storm, heavy cloud of sadness, and season of darkness is temporary by its very nature. Just as winter always gives way to spring, this pain will pass. Your eternal core is untouched by temporary sorrow.",
      hi: "संसार में कोई भी दुख, पीड़ा या अंधकार हमेशा नहीं रहता। जैसे रात के बाद सवेरा अवश्यंभावी है, वैसे ही यह कठिन समय भी बीत जाएगा। आपकी आत्मा इस अस्थायी दुख से कहीं अधिक शक्तिशाली है।",
      gu: "સંસારમાં કોઈ પણ દુઃખ કે કઠિન સમય કાયમી રહેતો નથી. રાત પછી સવાર જેમ નિશ્ચિત છે, તેમ આ દુઃખ પણ વીતી જશે. તમારો આત્મા આ ક્ષણિક દર્દથી ઘણો મહાન છે."
    },
    empathy: {
      en: "I embrace your sorrow with deep compassion. It is okay to feel exhausted and fragile right now, but remember you are never alone in this darkness.",
      hi: "मैं आपके दुख और अंतर्मन की उदासी को पूरे स्नेह के साथ समझता हूँ। इस समय थकावट या निराशा महसूस होना स्वाभाविक है, परंतु विश्वास रखें कि आप अकेले नहीं हैं।",
      gu: "હું તમારા દર્દ અને ઉદાસીને પ્રેમથી સ્વીકારું છું. અત્યારે થાક કે હતાશા અનુભવવી સ્વાભાવિક છે, પણ યાદ રાખો કે તમે આ અંધકારમાં એકલા નથી."
    },
    practicalSolutions: {
      en: [
        "Remind yourself aloud: 'This feeling is real, but it is temporary. It will pass, just like all clouds do.'",
        "Step outside into natural morning sunlight for 15 minutes and take a barefoot walk on green grass.",
        "Do one small nurturing act today: drink warm herbal tea, listen to sacred flute chants, and rest without guilt."
      ],
      hi: [
        "स्वयं को याद दिलाएं: 'यह दुख भी अस्थायी है और शीघ्र ही बीत जाएगा।'",
        "सुबह 15 मिनट धूप में बैठें और ताजी हवा में थोड़ा टहलें।",
        "आज स्वयं के प्रति दयालु रहें—अच्छा संगीत सुनें, गर्म पेय लें और बिना किसी अपराधबोध के विश्राम करें।"
      ],
      gu: [
        "પોતાને યાદ કરાવો: 'આ દુઃખ પણ ક્ષણિક છે અને ચોક્કસ વીતી જશે.'",
        "સવારે ૧૫ મિનિટ તાજા તડકામાં બેસો અને થોડું ચાલો.",
        "આજે પોતાના પ્રત્યે પ્રેમ રાખો—શાંત સંગીત સાંભળો અને વિના સંકોચે વિશ્રામ કરો."
      ]
    },
    tags: ["depression", "sadness", "hopelessness", "pain", "sorrow", "grief", "loneliness", "उदासी", "निराशा", "ડિપ્રેશન", "શોક"]
  },

  // 4. HEARTBREAK, DETACHMENT & ATTACHMENT (Ch 2, Verse 62-63)
  {
    chapter: 2,
    verse: 62,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते।\nसङ्गात्सञ्जायते कामः कामात्क्रोधोऽभिजायते॥",
    transliteration: "Dhyayato vishayan pumsah sangas teshu-pajayate,\nSangat sanjayate kamah kamat krodho 'bhijayate.",
    translations: {
      en: "While contemplating on objects of the senses, attachment develops. From attachment arises intense longing (craving), and when that longing is frustrated, anger and grief arise.",
      hi: "विषयों का निरंतर चिंतन करने वाले मनुष्य की उनमें आसक्ति हो जाती है। आसक्ति से कामना (इच्छा) उत्पन्न होती है और कामना में विघ्न पड़ने से क्रोध और संताप उत्पन्न होता है।",
      gu: "વિષયોનું સતત ચિંતન કરવાથી તેમાં આસક્તિ થાય છે. આસક્તિમાંથી કામના ઉત્પન્ન થાય છે અને કામનામાં ભંગ પડવાથી ક્રોધ અને દુઃખ જન્મે છે."
    },
    meanings: {
      en: "Heartbreak and emotional pain stem from the illusion that our inner happiness depends on an external person or outcome. Krishna teaches that attachment breeds fear of loss. True love honors freedom, while detachment restores your sovereign inner wholeness.",
      hi: "हृदय की पीड़ा और मोह का मूल कारण यह भ्रम है कि हमारी खुशी किसी अन्य व्यक्ति पर निर्भर है। भगवान सिखाते हैं कि अति-आसक्ति ही दुख का कारण है। जब आप अपनी आत्मा के आंतरिक आनंद को पहचानते हैं, तो हर बंधन से मुक्ति मिल जाती है।",
      gu: "હૃદયની વેદના અને મોહનું મુખ્ય કારણ એ ભ્રમ છે કે આપણું સુખ અન્ય વ્યક્તિ પર નિર્ભર છે. અતિ-આસક્તિ જ દર્દ આપે છે. જ્યારે તમે તમારા પોતાના આત્માનો આનંદ ઓળખો છો, ત્યારે તમે સાચી શાંતિ પામો છો."
    },
    empathy: {
      en: "A broken heart is a tender space where divine light can enter. I understand the agonizing sting of loss and shattered expectations you feel.",
      hi: "टूटे हुए हृदय का दर्द बहुत गहरा होता है। मैं आपकी इस पीड़ा और अकेलेपन को पूरी संवेदनशीलता से महसूस कर रहा हूँ।",
      gu: "તૂટેલા હૃદયનું દર્દ ઘણું ઊંડું હોય છે. તમારી આ વેદના અને એકલતાને હું પૂરી સહાનુભૂતિથી સમજું છું."
    },
    practicalSolutions: {
      en: [
        "Cease replaying old conversations and checking old memories; consciously bless the person from a distance and let go.",
        "Direct your boundless love inward through self-care, creative expression, or serving someone in need.",
        "Chant or listen to Maha-Mantra / Radhe-Krishna kirtan for 15 minutes to soothe the emotional ache in your heart."
      ],
      hi: [
        "पुरानी बातों और यादों को बार-बार दोहराना बंद करें; उस व्यक्ति को दूर से शुभकामनाएं दें और आगे बढ़ें।",
        "अपने इस प्रेम और ऊर्जा को अपनी रचनात्मकता, आत्म-विकास और किसी जरूरतमंद की सेवा में लगाएं।",
        "15 मिनट शांत भाव से 'हरे कृष्ण' या 'राधे-राधे' का नाम जप करें।"
      ],
      gu: [
        "જૂની વાતો અને સ્મૃતિઓને વારંવાર યાદ કરવાનું બંધ કરો; તે વ્યક્તિને અંતરથી શુભકામના આપી મુક્ત કરો.",
        "તમારા પ્રેમને આત્મ-વિકાસ, કલા અને કોઈ જરૂરિયાતમંદની સેવામાં વાળો.",
        "૧૫ મિનિટ શાંતિથી 'રાધે રાધે' અથવા પ્રભુનું સ્મરણ કરો."
      ]
    },
    tags: ["heartbreak", "breakup", "attachment", "love", "loss", "relationship", "letting go", "मोह", "हृदयभंग", "પ્રેમભંગ", "આસક્તિ"]
  },

  // 5. FEAR, PROTECTION & SURRENDER (Ch 18, Verse 66)
  {
    chapter: 18,
    verse: 66,
    chapterTitle: {
      sanskrit: "मोक्षसंन्यासयोग",
      english: "Moksha Sanyasa Yoga",
      hindi: "मोक्ष संन्यास योग",
      gujarati: "મોક્ષ સંન્યાસ યોગ"
    },
    sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥",
    transliteration: "Sarva-dharman parityajya mam ekam sharanam vraja,\nAham tvam sarva-papebhyo mokshayishyami ma shuchah.",
    translations: {
      en: "Abandon all varieties of anxieties and mental duties, and simply surrender unto Me alone. I shall deliver you from all sinful reactions and distress; do not grieve.",
      hi: "सब धर्मों और चिंताओं को त्यागकर केवल मेरी शरण में आ जाओ। मैं तुम्हें समस्त पापों और दुखों से मुक्त कर दूंगा, शोक मत करो।",
      gu: "તમામ ચિંતાઓ અને કર્તવ્યોનો ભાર છોડીને માત્ર મારા શરણમાં આવી જાઓ. હું તમને સર્વ પાપો અને કષ્ટોમાંથી મુક્ત કરીશ, શોક કરશો નહીં."
    },
    meanings: {
      en: "This is Krishna's ultimate promise in the Gita: Charama Shloka. When you feel helpless, overwhelmed, and burdened by guilt or fear, hand over the steering wheel of your life to the Supreme. You are under divine protection.",
      hi: "यह गीता का परम आश्वासन (चरम श्लोक) है। जब आप जीवन में पूरी तरह असहाय और थका हुआ महसूस करें, तो अपनी सारी चिंताएं प्रभु के चरणों में समर्पित कर दें। ईश्वर आपकी रक्षा का वचन देते हैं।",
      gu: "આ ગીતાનો પરમ આશ્વાસન રૂપ શ્લોક છે. જ્યારે તમે જીવનમાં લાચાર અને અસહાય અનુભવો, ત્યારે તમારી બધી ચિંતાઓ ભગવાનને સોંપી દો. પ્રભુ તમારી રક્ષા કરશે."
    },
    empathy: {
      en: "Surrender your tears and fears right now. The Supreme Divine holds you close and whispers: 'Be fearless, my child. I am with you always.'",
      hi: "अपनी सारी चिंताएं और आंसू प्रभु को सौंप दीजिए। परमात्मा आपको अपने आलिंगन में लेकर कह रहे हैं: 'डरो मत, मैं सदैव तुम्हारे साथ हूँ।'",
      gu: "તમારી તમામ ચિંતાઓ અને આંસુ પ્રભુને અર્પણ કરી દો. પરમાત્મા તમને અભયદાન આપીને કહે છે: 'ડરશો નહીં, હું સદા તમારી સાથે છું.'"
    },
    practicalSolutions: {
      en: [
        "Place your hands over your heart and repeat 3 times: 'I surrender my worries to the Divine. I am guided and protected.'",
        "Stop trying to control everything; identify what you must surrender today and let it unfold naturally.",
        "Spend 10 minutes in silent gratitude for the gifts, breath, and blessings that sustain you today."
      ],
      hi: [
        "हृदय पर हाथ रखकर 3 बार कहें: 'मैं अपनी समस्त चिंताएं ईश्वर को समर्पित करता हूँ। मैं सुरक्षित हूँ।'",
        "हर परिस्थिति को नियंत्रित करने की जिद छोड़ें और ईश्वरीय योजना पर विश्वास रखें।",
        "10 मिनट शांत बैठकर उन सभी बातों के प्रति कृतज्ञता (धन्यवाद) व्यक्त करें जो आपके पास हैं।"
      ],
      gu: [
        "હૃદય પર હાથ રાખીને ૩ વાર કહો: 'હું મારી બધી ચિંતાઓ ઈશ્વરને સોંપું છું. હું સુરક્ષિત છું.'",
        "બધું નિયંત્રિત કરવાનો પ્રયાસ છોડો અને કુદરતના ન્યાય પર ભરોસો રાખો.",
        "૧૦ મિનિટ શાંતિથી બેસીને જીવનની કૃપાઓ પ્રત્યે આભાર વ્યક્ત કરો."
      ]
    },
    tags: ["fear", "surrender", "protection", "faith", "guilt", "hopeless", "peace", "भय", "शरण", "ભય", "સમર્પણ"]
  },

  // 6. ANGER & EMOTIONAL CONTROL (Ch 2, Verse 63)
  {
    chapter: 2,
    verse: 63,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "क्रोधाद्भवति संमोहः संमोहात्स्मृतिविभ्रमः।\nस्मृतिभ्रंशाद् बुद्धिनाशो बुद्धिनाशात्प्रणश्यति॥",
    transliteration: "Krodhad bhavati sammohah sammohat smriti-vibhramah,\nSmriti-bhramshad buddhi-nasho buddhi-nashat pranashyati.",
    translations: {
      en: "From anger arises complete delusion; from delusion comes confusion of memory; from loss of memory the intellect is ruined; and when intellect is ruined, a person falls.",
      hi: "क्रोध से मूढ़ भाव (संमोह) उत्पन्न होता है, संमोह से स्मृति भ्रमित हो जाती है, स्मृति भ्रम से बुद्धि का नाश होता है और बुद्धि नष्ट होने से मनुष्य का पतन हो जाता है।",
      gu: "ક્રોધથી અજ્ઞાન અને મોહ જન્મે છે, મોહથી સ્મૃતિ ભ્રષ્ટ થાય છે, સ્મૃતિ ભ્રષ્ટ થવાથી બુદ્ધિનો નાશ થાય છે અને બુદ્ધિ નષ્ટ થવાથી મનુષ્યનો વિનાશ થાય છે."
    },
    meanings: {
      en: "Anger is like drinking poison and expecting the other person to suffer. It clouds clear judgment and destroys peace. Observing anger with awareness before reacting preserves your intellect and dignity.",
      hi: "क्रोध वह अग्नि है जो सबसे पहले उसी पात्र को जलाती है जिसमें वह रखी जाती है। क्रोध में विवेक नष्ट हो जाता है। जब आप क्रोध के क्षण में मौन धारण करते हैं, तो आपकी बुद्धि सुरक्षित रहती है।",
      gu: "ક્રોધ એ અગ્નિ છે જે સૌપ્રથમ પોતાને જ બાળે છે. ક્રોધમાં વિવેક નષ્ટ થઈ જાય છે. ક્રોધના સમયે મૌન રહેવાથી તમારી બુદ્ધિ અને શાંતિ જળવાઈ રહે છે."
    },
    empathy: {
      en: "I understand that feeling wronged or frustrated makes fire rage within your chest. Let us cool this fire together before it causes you further hurt.",
      hi: "मैं समझता हूँ कि जब हमारे साथ अन्याय होता है या चीजें मनमुताबिक नहीं होतीं तो भीतर गुस्सा धधकता है। आइए इस आग को शांत करें।",
      gu: "હું સમજુ છું કે જ્યારે આપણી સાથે અન્યાય થાય ત્યારે અંદર ક્રોધ ભડકે છે. ચાલો સાથે મળીને આ ક્રોધને શાંત કરીએ."
    },
    practicalSolutions: {
      en: [
        "Follow the 10-Second Pause Rule: when provoked, do not speak or type; take 10 slow conscious breaths before responding.",
        "Drink a glass of cool water and physically change your room or environment.",
        "Channel fiery adrenaline into high-energy physical exercise, a brisk walk, or journaling uncensored thoughts on paper and tearing it up."
      ],
      hi: [
        "10 सेकंड का नियम अपनाएं: गुस्सा आने पर तुरंत कोई प्रतिक्रिया न दें, मौन रहकर 10 गहरी सांसें लें।",
        "एक गिलास ठंडा पानी पिएं और उस स्थान से कुछ देर के लिए हट जाएं।",
        "गुस्से की ऊर्जा को व्यायाम, तेज चलने या डायरी में लिखकर शांत करें।"
      ],
      gu: [
        "૧૦ સેકન્ડનો નિયમ અપનાવો: ગુસ્સો આવે ત્યારે તુરંત જવાબ ન આપો, મૌન રહી ૧૦ ઊંડા શ્વાસ લો.",
        "એક ગ્લાસ ઠંડુ પાણી પીઓ અને થોડીવાર માટે તે જગ્યા છોડી દો.",
        "ક્રોધની ઉર્જાને વ્યાયામ અથવા ઝડપી ચાલવામાં વાળીને શાંત કરો."
      ]
    },
    tags: ["anger", "frustration", "rage", "irritation", "patience", "calm", "क्रोध", "गुस्सा", "ક્રોધ", "ગુસ્સો"]
  },

  // 7. CONFUSION, LIFE PURPOSE & DILEMMA (Ch 2, Verse 7)
  {
    chapter: 2,
    verse: 7,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "कार्पण्यदोषोपहतस्वभावः पृच्छामि त्वां धर्मसंमूढचेताः।\nयच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम्॥",
    transliteration: "Karpanya-doshopahata-svabhavah pricchami tvam dharma-sammudha-chetah,\nYac chreyah syan nishcitam bruhi tan me shishyas te 'ham shadhi mam tvam prapannam.",
    translations: {
      en: "Overwhelmed by weakness and confused about my true duty (Dharma), I ask You: Tell me clearly what is best for me. I am Your disciple; please instruct me, for I have taken refuge in You.",
      hi: "कायरता रूपी दोष से मेरा स्वभाव ग्रस्त हो गया है और मेरा मन कर्तव्य के विषय में मोहित है। इसलिए मैं आपसे पूछता हूँ कि जो मेरे लिए निश्चित रूप से कल्याणकारी हो, वह मुझे बताइए। मैं आपका शिष्य हूँ, आपकी शरण में आया हूँ, मुझे शिक्षा दीजिए।",
      gu: "દુર્બળતાને કારણે મારો સ્વભાવ ઘેરાઈ ગયો છે અને હું કર્તવ્ય બાબતે મૂંઝવણમાં છું. તેથી જે મારા માટે નિશ્ચિત કલ્યાણકારી હોય તે મને કહો. હું આપનો શિષ્ય છું, આપના શરણે આવ્યો છું, મને માર્ગદર્શન આપો."
    },
    meanings: {
      en: "Acknowledging your confusion is not weakness—it is the very beginning of spiritual awakening! Arjuna’s honest admission opened the floodgates to the greatest wisdom ever spoken. Krishna guides all who seek with an open heart.",
      hi: "अपनी उलझन और भ्रम को स्वीकार करना कोई दुर्बलता नहीं, बल्कि आत्म-ज्ञान की पहली सीढ़ी है। जब अर्जुन ने अपनी असमर्थता स्वीकार की, तभी भगवान ने गीता का अमृत दिया। सच्चे मन से खोज करने वाले को मार्ग अवश्य मिलता है.",
      gu: "પોતાની મૂંઝવણનો સ્વીકાર કરવો એ કમજોરી નથી પણ જ્ઞાનની પ્રથમ શરૂઆત છે. અર્જુને શરણાગતિ સ્વીકારી ત્યારે જ ગીતાનું દિવ્ય જ્ઞાન પ્રગટ થયું. સાચા દિલથી શોધનારને રસ્તો જરૂર મળે છે."
    },
    empathy: {
      en: "It is completely normal to reach crossroads where every path seems foggy. I am here to hold a lamp for your footsteps.",
      hi: "जीवन में ऐसे मोड़ आना बहुत सामान्य है जहाँ कोई रास्ता समझ नहीं आता। परमात्मा का दिव्य प्रकाश आपके हर कदम का मार्गदर्शन करेगा।",
      gu: "જીવનમાં એવા વળાંક આવવા સામાન્ય છે જ્યાં કોઈ રસ્તો સૂઝતો નથી. ઈશ્વરનો દિવ્ય પ્રકાશ તમારા દરેક પગલાને સાચો રસ્તો બતાવશે."
    },
    practicalSolutions: {
      en: [
        "Clarify your core duty (Svadharma): Choose the path that upholds righteousness, long-term integrity, and growth over short-term pleasure.",
        "Seek counsel from a wise mentor or elder, just as Arjuna turned to Krishna.",
        "Take one small courageous decision today rather than remaining paralyzed in over-analysis."
      ],
      hi: [
        "अपने स्वधर्म को पहचानें: उस मार्ग को चुनें जो आपके स्वाभिमान, सत्य और दीर्घकालिक कल्याण के अनुकूल हो।",
        "जैसे अर्जुन ने श्रीकृष्ण से मार्गदर्शन लिया, वैसे ही किसी ज्ञानी या मार्गदर्शक से परामर्श लें।",
        "असमंजस में रुकने के बजाय आज एक छोटा किंतु स्पष्ट निर्णय लें।"
      ],
      gu: [
        "પોતાના સ્વધર્મને ઓળખો: તે રસ્તો પસંદ કરો જે સત્ય, આત્મસન્માન અને દીર્ઘકાલીન હિત માટે શ્રેષ્ઠ હોય.",
        "જેમ અર્જુને શ્રીકૃષ્ણની સલાહ લીધી, તેમ કોઈ અનુભવી માર્ગદર્શક સાથે ચર્ચા કરો.",
        "વિચારમાં અટવાઈ રહેવા કરતાં આજે એક નાનો પણ સ્પષ્ટ નિર્ણય લો."
      ]
    },
    tags: ["confusion", "purpose", "career", "dilemma", "decision", "guidance", "duty", "dharma", "भ्रम", "कर्तव्य", "મૂંઝવણ", "ધર્મ"]
  },

  // 8. INNER PEACE & STEADY MIND (Ch 2, Verse 70)
  {
    chapter: 2,
    verse: 70,
    chapterTitle: {
      sanskrit: "सांख्ययोग",
      english: "Sankhya Yoga",
      hindi: "सांख्य योग",
      gujarati: "સાંખ્ય યોગ"
    },
    sanskrit: "आपूर्यमाणमचलप्रतिष्ठं समुद्रमापः प्रविशन्ति यद्वत्।\nतद्वत्कामा यं प्रविशन्ति सर्वे स शान्तिमाप्नोति न कामकामी॥",
    transliteration: "Apuryamanam achala-pratishtham samudram apah pravishanti yadvat,\nTadvat kama yam pravishanti sarve sa shantim apnoti na kama-kami.",
    translations: {
      en: "Just as the ocean remains undisturbed by the continuous flow of waters entering it from all rivers, so does a sage remain peaceful despite the flow of desires entering the mind. Not one who strives to satisfy every desire.",
      hi: "जैसे सब ओर से जल से परिपूर्ण समुद्र में नदियाँ आकर मिलती हैं, फिर भी वह स्थिर रहता है; वैसे ही जिस व्यक्ति में सभी कामनाएं विलीन हो जाती हैं, वही परम शांति को प्राप्त होता है, कामनाओं का दास नहीं।",
      gu: "જેમ ચારેબાજુથી પાણી ભરેલા સમુદ્રમાં નદીઓ આવીને મળે છે છતાં તે અચળ રહે છે; તેમ જે વ્યક્તિમાં બધી ઇચ્છાઓ સમાઈ જાય છે તે જ પરમ શાંતિ પામે છે, ઇચ્છાઓની પાછળ દોડનાર નહીં."
    },
    meanings: {
      en: "Be like the vast ocean: thoughts and external worldly circumstances enter your awareness, yet your core remains unshakable and deep. Peace is your natural state when you stop reacting to every transient ripple.",
      hi: "संसार के विशाल महासागर की भांति बनिए। बाहर की लहरें चाहे जितनी ऊंची उठें, समुद्र की गहराइयां सदैव शांत रहती हैं। जब आप हर बात पर प्रतिक्रिया देना बंद कर देते हैं, तो शांति आपका स्वभाव बन जाती है।",
      gu: "વિશાળ સમુદ્ર જેવા બનો. બહાર ગમે તેટલા મોજા ઉછળે, સમુદ્રનું ઊંડાણ સદા શાંત રહે છે. જ્યારે તમે દરેક વાત પર પ્રતિક્રિયા આપવાનું બંધ કરો છો, ત્યારે શાંતિ તમારો સ્વભાવ બની જાય છે."
    },
    empathy: {
      en: "Feel the calm stillness of Lord Krishna's presence settling in your heart like a quiet lake at dawn.",
      hi: "श्रीकृष्ण की कृपा की वह असीम शांति आपके हृदय में प्रवाहित हो रही है। अपने भीतर के मौन को महसूस कीजिए।",
      gu: "શ્રીકૃષ્ણની કૃપાની અસીમ શાંતિ તમારા હૃદયમાં વહી રહી છે. તમારા ભીતરના મૌન અને શાંતિને અનુભવો."
    },
    practicalSolutions: {
      en: [
        "Sit comfortably with your spine upright for 5 minutes; observe incoming thoughts without following them or fighting them.",
        "Practice non-reactivity: when someone says something irritating today, smile gently and remain unruffled like the deep ocean.",
        "Spend 10 minutes in silence without any device or distraction before bed tonight."
      ],
      hi: [
        "5 मिनट शांत बैठकर रीढ़ सीधी रखें और बिना किसी विचार में उलझे केवल साक्षी भाव से देखें।",
        "आज जब कोई आपको उकसाए तो महासागर की तरह शांत रहें और कोई तीखी प्रतिक्रिया न दें।",
        "रात को सोने से पहले 10 मिनट मौन में बैठें।"
      ],
      gu: [
        "૫ મિનિટ કરોડરજ્જુ સીધી રાખીને બેસો અને વિચારોમાં અટવાયા વગર માત્ર તેને જોતા રહો.",
        "આજે કોઈ ઉશ્કેરે તો સમુદ્રની જેમ શાંત રહો અને ઉતાવળી પ્રતિક્રિયા ન આપો.",
        "રાત્રે સૂતા પહેલા ૧૦ મિનિટ સંપૂર્ણ મૌન પાળો."
      ]
    },
    tags: ["peace", "calm", "meditation", "stillness", "serenity", "happiness", "balance", "शांति", "समत्व", "શાંતિ"]
  }
];

export function findBestShlokaMatch(query: string, language: 'en' | 'hi' | 'gu' = 'en'): ShlokaEntry {
  const lowerQuery = query.toLowerCase();

  // Score shlokas based on tag matches, text matches, and keyword semantics
  let bestScore = -1;
  let bestMatch = GITA_SHLOKAS[0];

  for (const shloka of GITA_SHLOKAS) {
    let score = 0;
    
    // Check tags
    for (const tag of shloka.tags) {
      if (lowerQuery.includes(tag.toLowerCase())) {
        score += 5;
      }
    }

    // Check english translation and meanings
    if (lowerQuery.includes("anxious") || lowerQuery.includes("anxiety") || lowerQuery.includes("worry") || lowerQuery.includes("future") || lowerQuery.includes("result") || lowerQuery.includes("चिंता") || lowerQuery.includes("ચિંતા")) {
      if (shloka.chapter === 2 && shloka.verse === 47) score += 10;
    }
    if (lowerQuery.includes("overthink") || lowerQuery.includes("restless") || lowerQuery.includes("mind") || lowerQuery.includes("focus") || lowerQuery.includes("मन") || lowerQuery.includes("મન")) {
      if (shloka.chapter === 6 && shloka.verse === 35) score += 10;
    }
    if (lowerQuery.includes("depress") || lowerQuery.includes("sad") || lowerQuery.includes("hopeless") || lowerQuery.includes("cry") || lowerQuery.includes("pain") || lowerQuery.includes("उदासी") || lowerQuery.includes("દુઃખ")) {
      if (shloka.chapter === 2 && shloka.verse === 14) score += 10;
    }
    if (lowerQuery.includes("breakup") || lowerQuery.includes("heartbreak") || lowerQuery.includes("love") || lowerQuery.includes("attach") || lowerQuery.includes("relationship") || lowerQuery.includes("मोह") || lowerQuery.includes("પ્રેમ")) {
      if (shloka.chapter === 2 && shloka.verse === 62) score += 10;
    }
    if (lowerQuery.includes("fear") || lowerQuery.includes("scared") || lowerQuery.includes("surrender") || lowerQuery.includes("god") || lowerQuery.includes("krishna") || lowerQuery.includes("डर") || lowerQuery.includes("ભય")) {
      if (shloka.chapter === 18 && shloka.verse === 66) score += 10;
    }
    if (lowerQuery.includes("anger") || lowerQuery.includes("angry") || lowerQuery.includes("furious") || lowerQuery.includes("irritat") || lowerQuery.includes("गुस्सा") || lowerQuery.includes("ગુસ્સો")) {
      if (shloka.chapter === 2 && shloka.verse === 63) score += 10;
    }
    if (lowerQuery.includes("confus") || lowerQuery.includes("career") || lowerQuery.includes("dilemma") || lowerQuery.includes("what should i do") || lowerQuery.includes("decision") || lowerQuery.includes("मार्ग") || lowerQuery.includes("રસ્તો")) {
      if (shloka.chapter === 2 && shloka.verse === 7) score += 10;
    }
    if (lowerQuery.includes("peace") || lowerQuery.includes("calm") || lowerQuery.includes("relax") || lowerQuery.includes("meditat") || lowerQuery.includes("शांति") || lowerQuery.includes("શાંતિ")) {
      if (shloka.chapter === 2 && shloka.verse === 70) score += 10;
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = shloka;
    }
  }

  return bestMatch;
}
