import { useState, useRef, useEffect } from "react";

/* ══════════════════════════════════════════════════════════════════
   LANGUAGE CONFIG  — 16 Indian languages
   Each entry: { label, flag, tts, greetings, ui{...} }
══════════════════════════════════════════════════════════════════ */
const LANG_CONFIG = {
  english:    { label:"English",   native:"English",    flag:"🇮🇳", tts:"en-IN",
    ui:{ appName:"AQUAALERT", tagline:"Rural Health Intelligence System", welcome:"Hello", sympPlaceholder:"Describe your symptoms…", analyze:"Analyze Symptoms", speak:"Read Aloud", dietPlan:"Diet Plan", emergency:"Emergency 108", listening:"Listening…", detecting:"Detecting disease…", allowed:"Allowed Foods", avoid:"Foods to Avoid", symptoms:"Symptoms", goal:"Nutritional Goal", home:"Home", diet:"Diet Plans", community:"Community", waterSafety:"Water Safety", chatTitle:"AI Health Assistant", chatPlaceholder:"Ask a health question…", send:"Send", voiceBtn:"Voice", close:"Close", selectLang:"Choose Your Language", langPrompt:"Select your preferred language for the best experience", confirm:"Confirm Language" } },
  hindi:      { label:"Hindi",     native:"हिन्दी",     flag:"🇮🇳", tts:"hi-IN",
    ui:{ appName:"अक्वाअलर्ट", tagline:"ग्रामीण स्वास्थ्य बुद्धिमत्ता प्रणाली", welcome:"नमस्ते", sympPlaceholder:"अपने लक्षण बताएं…", analyze:"लक्षण विश्लेषण करें", speak:"जोर से पढ़ें", dietPlan:"आहार योजना", emergency:"आपातकाल 108", listening:"सुन रहा है…", detecting:"रोग पहचान रहा है…", allowed:"खाने योग्य भोजन", avoid:"परहेज करें", symptoms:"लक्षण", goal:"पोषण लक्ष्य", home:"होम", diet:"आहार योजनाएं", community:"समुदाय", waterSafety:"जल सुरक्षा", chatTitle:"एआई स्वास्थ्य सहायक", chatPlaceholder:"स्वास्थ्य प्रश्न पूछें…", send:"भेजें", voiceBtn:"आवाज़", close:"बंद करें", selectLang:"अपनी भाषा चुनें", langPrompt:"सर्वोत्तम अनुभव के लिए अपनी भाषा चुनें", confirm:"भाषा पुष्टि करें" } },
  telugu:     { label:"Telugu",    native:"తెలుగు",     flag:"🇮🇳", tts:"te-IN",
    ui:{ appName:"అక్వాఅలర్ట్", tagline:"గ్రామీణ ఆరోగ్య మేధావి వ్యవస్థ", welcome:"నమస్కారం", sympPlaceholder:"మీ లక్షణాలు వివరించండి…", analyze:"లక్షణాలు విశ్లేషించు", speak:"బిగ్గరగా చదవు", dietPlan:"ఆహార ప్రణాళిక", emergency:"అత్యవసర 108", listening:"వింటున్నాను…", detecting:"వ్యాధిని గుర్తిస్తున్నాను…", allowed:"తినదగిన ఆహారాలు", avoid:"నివారించవలసినవి", symptoms:"లక్షణాలు", goal:"పోషణ లక్ష్యం", home:"హోమ్", diet:"ఆహార ప్రణాళికలు", community:"సమాజం", waterSafety:"నీటి భద్రత", chatTitle:"AI ఆరోగ్య సహాయకుడు", chatPlaceholder:"ఆరోగ్య ప్రశ్న అడగండి…", send:"పంపండి", voiceBtn:"వాయిస్", close:"మూసివేయి", selectLang:"మీ భాష ఎంచుకోండి", langPrompt:"మంచి అనుభవం కోసం మీ భాష ఎంచుకోండి", confirm:"భాష నిర్ధారించు" } },
  tamil:      { label:"Tamil",     native:"தமிழ்",      flag:"🇮🇳", tts:"ta-IN",
    ui:{ appName:"அக்வாஅலர்ட்", tagline:"கிராமீய சுகாதார நுண்ணறிவு அமைப்பு", welcome:"வணக்கம்", sympPlaceholder:"உங்கள் அறிகுறிகளை விவரிக்கவும்…", analyze:"அறிகுறிகளை பகுப்பாய்வு செய்", speak:"சத்தமாக படி", dietPlan:"உணவு திட்டம்", emergency:"அவசரம் 108", listening:"கேட்கிறது…", detecting:"நோயை கண்டுபிடிக்கிறது…", allowed:"சாப்பிடக்கூடிய உணவுகள்", avoid:"தவிர்க்க வேண்டும்", symptoms:"அறிகுறிகள்", goal:"ஊட்டச்சத்து இலக்கு", home:"முகப்பு", diet:"உணவு திட்டங்கள்", community:"சமூகம்", waterSafety:"நீர் பாதுகாப்பு", chatTitle:"AI சுகாதார உதவியாளர்", chatPlaceholder:"சுகாதார கேள்வி கேளுங்கள்…", send:"அனுப்பு", voiceBtn:"குரல்", close:"மூடு", selectLang:"உங்கள் மொழியை தேர்ந்தெடுங்கள்", langPrompt:"சிறந்த அனுபவத்திற்கு மொழி தேர்ந்தெடுங்கள்", confirm:"மொழியை உறுதிப்படுத்தவும்" } },
  malayalam:  { label:"Malayalam", native:"മലയാളം",     flag:"🇮🇳", tts:"ml-IN",
    ui:{ appName:"അക്വആലർട്ട്", tagline:"ഗ്രാമീണ ആരോഗ്യ ബുദ്ധി സംവിധാനം", welcome:"നമസ്കാരം", sympPlaceholder:"നിങ്ങളുടെ ലക്ഷണങ്ങൾ വിവരിക്കൂ…", analyze:"ലക്ഷണങ്ങൾ വിശകലനം", speak:"ഉറക്കെ വായിക്കൂ", dietPlan:"ഭക്ഷണ പദ്ധതി", emergency:"അടിയന്തിരം 108", listening:"ശ്രദ്ധിക്കുന്നു…", detecting:"രോഗം കണ്ടെത്തുന്നു…", allowed:"കഴിക്കാവുന്ന ഭക്ഷണം", avoid:"ഒഴിവാക്കേണ്ടത്", symptoms:"ലക്ഷണങ്ങൾ", goal:"പോഷകാഹാര ലക്ഷ്യം", home:"ഹോം", diet:"ഭക്ഷണ പദ്ധതികൾ", community:"സമൂഹം", waterSafety:"ജല സുരക്ഷ", chatTitle:"AI ആരോഗ്യ സഹായി", chatPlaceholder:"ആരോഗ്യ ചോദ്യം ചോദിക്കൂ…", send:"അയക്കൂ", voiceBtn:"ശബ്ദം", close:"അടക്കൂ", selectLang:"നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ", langPrompt:"മികച്ച അനുഭവത്തിന് ഭാഷ തിരഞ്ഞെടുക്കൂ", confirm:"ഭാഷ സ്ഥിരീകരിക്കൂ" } },
  kannada:    { label:"Kannada",   native:"ಕನ್ನಡ",      flag:"🇮🇳", tts:"kn-IN",
    ui:{ appName:"ಅಕ್ವಾಅಲರ್ಟ್", tagline:"ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಬುದ್ಧಿಮತ್ತೆ ವ್ಯವಸ್ಥೆ", welcome:"ನಮಸ್ಕಾರ", sympPlaceholder:"ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ…", analyze:"ಲಕ್ಷಣಗಳ ವಿಶ್ಲೇಷಣೆ", speak:"ಜೋರಾಗಿ ಓದು", dietPlan:"ಆಹಾರ ಯೋಜನೆ", emergency:"ತುರ್ತು 108", listening:"ಕೇಳುತ್ತಿದ್ದೇನೆ…", detecting:"ರೋಗ ಗುರುತಿಸುತ್ತಿದ್ದೇನೆ…", allowed:"ತಿನ್ನಬಹುದಾದ ಆಹಾರಗಳು", avoid:"ತಪ್ಪಿಸಬೇಕಾದದ್ದು", symptoms:"ಲಕ್ಷಣಗಳು", goal:"ಪೋಷಣಾ ಗುರಿ", home:"ಹೋಮ್", diet:"ಆಹಾರ ಯೋಜನೆಗಳು", community:"ಸಮುದಾಯ", waterSafety:"ನೀರು ಸುರಕ್ಷತೆ", chatTitle:"AI ಆರೋಗ್ಯ ಸಹಾಯಕ", chatPlaceholder:"ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ…", send:"ಕಳಿಸು", voiceBtn:"ಧ್ವನಿ", close:"ಮುಚ್ಚು", selectLang:"ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ", langPrompt:"ಉತ್ತಮ ಅನುಭವಕ್ಕಾಗಿ ಭಾಷೆ ಆರಿಸಿ", confirm:"ಭಾಷೆ ದೃಢೀಕರಿಸಿ" } },
  bengali:    { label:"Bengali",   native:"বাংলা",      flag:"🇮🇳", tts:"bn-IN",
    ui:{ appName:"অ্যাকোয়াঅ্যালার্ট", tagline:"গ্রামীণ স্বাস্থ্য বুদ্ধিমান ব্যবস্থা", welcome:"নমস্কার", sympPlaceholder:"আপনার লক্ষণ বর্ণনা করুন…", analyze:"লক্ষণ বিশ্লেষণ করুন", speak:"জোরে পড়ুন", dietPlan:"খাদ্য পরিকল্পনা", emergency:"জরুরি 108", listening:"শুনছি…", detecting:"রোগ সনাক্ত হচ্ছে…", allowed:"খাওয়ার যোগ্য খাবার", avoid:"এড়িয়ে চলুন", symptoms:"লক্ষণ", goal:"পুষ্টির লক্ষ্য", home:"হোম", diet:"খাদ্য পরিকল্পনা", community:"সম্প্রদায়", waterSafety:"জল সুরক্ষা", chatTitle:"AI স্বাস্থ্য সহকারী", chatPlaceholder:"স্বাস্থ্য প্রশ্ন জিজ্ঞাসা করুন…", send:"পাঠান", voiceBtn:"কণ্ঠস্বর", close:"বন্ধ করুন", selectLang:"আপনার ভাষা বেছে নিন", langPrompt:"সেরা অভিজ্ঞতার জন্য ভাষা বেছে নিন", confirm:"ভাষা নিশ্চিত করুন" } },
  assamese:   { label:"Assamese",  native:"অসমীয়া",    flag:"🇮🇳", tts:"as-IN",
    ui:{ appName:"একোৱাএলাৰ্ট", tagline:"গ্ৰামীণ স্বাস্থ্য বুদ্ধিমান প্ৰণালী", welcome:"নমস্কাৰ", sympPlaceholder:"আপোনাৰ লক্ষণ বৰ্ণনা কৰক…", analyze:"লক্ষণ বিশ্লেষণ", speak:"জোৰেৰে পঢ়ক", dietPlan:"খাদ্য পৰিকল্পনা", emergency:"জৰুৰীকালীন 108", listening:"শুনিছো…", detecting:"ৰোগ চিনাক্ত হৈছে…", allowed:"খাব পৰা খাদ্য", avoid:"পৰিহাৰ কৰক", symptoms:"লক্ষণ", goal:"পুষ্টি লক্ষ্য", home:"হোম", diet:"খাদ্য পৰিকল্পনা", community:"সম্প্ৰদায়", waterSafety:"পানী সুৰক্ষা", chatTitle:"AI স্বাস্থ্য সহায়ক", chatPlaceholder:"স্বাস্থ্য প্ৰশ্ন সুধক…", send:"পঠাওক", voiceBtn:"কণ্ঠ", close:"বন্ধ কৰক", selectLang:"আপোনাৰ ভাষা বাছক", langPrompt:"সৰ্বোত্তম অভিজ্ঞতাৰ বাবে ভাষা বাছক", confirm:"ভাষা নিশ্চিত কৰক" } },
  nepali:     { label:"Nepali",    native:"नेपाली",      flag:"🇳🇵", tts:"ne-NP",
    ui:{ appName:"एक्वाअलर्ट", tagline:"ग्रामीण स्वास्थ्य बुद्धिमान प्रणाली", welcome:"नमस्ते", sympPlaceholder:"आफ्ना लक्षणहरू वर्णन गर्नुहोस्…", analyze:"लक्षणहरू विश्लेषण गर्नुहोस्", speak:"जोरसँग पढ्नुहोस्", dietPlan:"आहार योजना", emergency:"आपतकाल 108", listening:"सुन्दैछु…", detecting:"रोग पत्ता लगाउँदैछु…", allowed:"खान मिल्ने खाना", avoid:"परहेज गर्नुहोस्", symptoms:"लक्षणहरू", goal:"पोषण लक्ष्य", home:"होम", diet:"आहार योजनाहरू", community:"समुदाय", waterSafety:"पानी सुरक्षा", chatTitle:"AI स्वास्थ्य सहायक", chatPlaceholder:"स्वास्थ्य प्रश्न सोध्नुहोस्…", send:"पठाउनुहोस्", voiceBtn:"आवाज", close:"बन्द गर्नुहोस्", selectLang:"आफ्नो भाषा छान्नुहोस्", langPrompt:"राम्रो अनुभवको लागि भाषा छान्नुहोस्", confirm:"भाषा पुष्टि गर्नुहोस्" } },
  manipuri:   { label:"Manipuri",  native:"মৈতৈলোন্",   flag:"🇮🇳", tts:"mni-IN",
    ui:{ appName:"একোৱাএলার্ট", tagline:"মরুপ পাম্বী লমদা চৎনবা মতম", welcome:"হায়রোক", sympPlaceholder:"নংগি অসুক্তা অমাসুং ওইবগি মতাং পীক…", analyze:"অসুক্তা চেকশিনবা", speak:"শিংদা পড়বা", dietPlan:"চাউখৎনবা মরম", emergency:"ফজবা 108", listening:"থাজবা…", detecting:"নোংমদ তৌবা…", allowed:"চাথোকপা মরম", avoid:"থাউদোকপা", symptoms:"অসুক্তা", goal:"খরা চাউথোকপা", home:"হোম", diet:"চাউখৎনবা মরম", community:"মরূপ", waterSafety:"ইশিং থৌরাং", chatTitle:"AI লমদা সাহায্য", chatPlaceholder:"লমদা চৎনবা মতং পীক…", send:"পুথোক", voiceBtn:"থোং", close:"উৎচাক", selectLang:"নংগি লোন চৎপা", langPrompt:"নুংশিজবা মতম পায়খৎপা দা লোন চৎপা", confirm:"লোন নিংথিনখিবা" } },
  mizo:       { label:"Mizo",      native:"Mizo ṭawng",  flag:"🇮🇳", tts:"lus",
    ui:{ appName:"AQUAALERT", tagline:"Khua Leh Tui Khawsak Thuziak", welcome:"Chibai", sympPlaceholder:"I natna ziak rawh…", analyze:"Natna Zawng", speak:"Hrilhfiah rawh", dietPlan:"Ei Thu", emergency:"Hrehawm 108", listening:"A chhang mek…", detecting:"Natna hriat mek…", allowed:"Ei theih", avoid:"Ei lovin hun rawh", symptoms:"Natna", goal:"Ei thu kan tum", home:"Chhunga", diet:"Ei Thu", community:"Khua Mi", waterSafety:"Tui Thlanchhuah", chatTitle:"AI Natna Hmasawnna", chatPlaceholder:"Natna zawng rawh…", send:"Thawn", voiceBtn:"Sawi", close:"Kan", selectLang:"I ṭawng thlang rawh", langPrompt:"I ṭawng thlang rawh", confirm:"Ṭawng hriat tir" } },
  kokborok:   { label:"Kokborok",  native:"কোকবরক",     flag:"🇮🇳", tts:"trp-IN",
    ui:{ appName:"একোয়াএলার্ট", tagline:"গ্রামীণ স্বাস্থ্য বিধি প্রণালী", welcome:"নমস্কার", sympPlaceholder:"নিজর অসুখর কথা বুলাক…", analyze:"অসুখ বিসার কর", speak:"জোরে পর", dietPlan:"খাদ্য পরিকল্পনা", emergency:"জরুরি 108", listening:"শুনছে…", detecting:"রোগ চিনছে…", allowed:"খাবার যোগ্য", avoid:"এড়িয়ে চলো", symptoms:"অসুখর লক্ষণ", goal:"পুষ্টির লক্ষ্য", home:"হোম", diet:"খাদ্য পরিকল্পনা", community:"সমাজ", waterSafety:"পানি নিরাপত্তা", chatTitle:"AI স্বাস্থ্য সাহায্য", chatPlaceholder:"স্বাস্থ্য প্রশ্ন জিজ্ঞাসা…", send:"পাঠাও", voiceBtn:"আওয়াজ", close:"বন্ধ", selectLang:"নিজর ভাষা বাছ", langPrompt:"ভালো অভিজ্ঞতার জন্য ভাষা বাছ", confirm:"ভাষা নিশ্চিত কর" } },
  bodo:       { label:"Bodo",      native:"बर'/बड़ो",    flag:"🇮🇳", tts:"brx-IN",
    ui:{ appName:"एकोवाएलार्ट", tagline:"बर'नि सोमोन्दार थाखोनि प्रणाली", welcome:"नमस्कार", sympPlaceholder:"नि सोमोन्दार लक्षण बुंफाब…", analyze:"लक्षण थाखो", speak:"जोरो सोंखा", dietPlan:"दानि खानि", emergency:"बिफांखि 108", listening:"सुंफुंदों…", detecting:"नोजोर बुंफुंदों…", allowed:"दानि थाखो खानि", avoid:"दानि थाखो नाय", symptoms:"लक्षण", goal:"दानि लक्ष्य", home:"होम", diet:"दानि खानि", community:"साबगारि", waterSafety:"दानि सुरक्षा", chatTitle:"AI सोमोन्दार थाखो", chatPlaceholder:"सोमोन्दार बुंफाब…", send:"फालांगा", voiceBtn:"बाथ्राव", close:"फेलांगा", selectLang:"नि बिथांनि थाखो", langPrompt:"गोसो अनुभवनि थाखो बिथांनि थाखो", confirm:"बिथांनि नोजोर" } },
  garo:       { label:"Garo",      native:"গারো",        flag:"🇮🇳", tts:"grt-IN",
    ui:{ appName:"একোয়াএলার্ট", tagline:"গ্রামীণ স্বাস্থ্য বিধি প্রণালী", welcome:"নাংদা", sympPlaceholder:"বিমারিনো কথা লেখো…", analyze:"বিমারি বিসার", speak:"জোরে পড়ো", dietPlan:"খাদ্য পরিকল্পনা", emergency:"জরুরি 108", listening:"শুনছি…", detecting:"বিমারি চিনছে…", allowed:"খাওয়ার যোগ্য", avoid:"এড়িয়ে চলো", symptoms:"বিমারির লক্ষণ", goal:"পুষ্টির লক্ষ্য", home:"হোম", diet:"খাদ্য পরিকল্পনা", community:"সমাজ", waterSafety:"পানি নিরাপত্তা", chatTitle:"AI স্বাস্থ্য সাহায্য", chatPlaceholder:"স্বাস্থ্য প্রশ্ন করো…", send:"পাঠাও", voiceBtn:"আওয়াজ", close:"বন্ধ", selectLang:"তোমার ভাষা বেছে নাও", langPrompt:"ভালো অভিজ্ঞতার জন্য ভাষা বেছে নাও", confirm:"ভাষা নিশ্চিত করো" } },
  khasi:      { label:"Khasi",     native:"খাসি",        flag:"🇮🇳", tts:"kha-IN",
    ui:{ appName:"একোয়াএলার্ট", tagline:"স্বাস্থ্য নিরাময় প্রণালী", welcome:"খুমনো", sympPlaceholder:"রোগের বিবরণ দাও…", analyze:"রোগ বিশ্লেষণ", speak:"জোরে পড়ো", dietPlan:"খাদ্য পরিকল্পনা", emergency:"জরুরি 108", listening:"শুনছি…", detecting:"রোগ চিনছে…", allowed:"খাওয়ার যোগ্য", avoid:"এড়িয়ে চলো", symptoms:"রোগের লক্ষণ", goal:"পুষ্টির লক্ষ্য", home:"হোম", diet:"খাদ্য পরিকল্পনা", community:"সমাজ", waterSafety:"পানি নিরাপত্তা", chatTitle:"AI স্বাস্থ্য সাহায্য", chatPlaceholder:"স্বাস্থ্য প্রশ্ন করো…", send:"পাঠাও", voiceBtn:"কণ্ঠ", close:"বন্ধ", selectLang:"তোমার ভাষা বেছে নাও", langPrompt:"ভালো অভিজ্ঞতার জন্য ভাষা বেছে নাও", confirm:"ভাষা নিশ্চিত করো" } },
  wancho:     { label:"Wancho",    native:"Wancho",      flag:"🇮🇳", tts:"wry-IN",
    ui:{ appName:"AQUAALERT", tagline:"Village Health System", welcome:"Wanglam", sympPlaceholder:"Your illness describe…", analyze:"Illness Check", speak:"Read aloud", dietPlan:"Food Plan", emergency:"Emergency 108", listening:"Listening…", detecting:"Finding illness…", allowed:"Good food", avoid:"Avoid food", symptoms:"Illness signs", goal:"Food goal", home:"Home", diet:"Food Plans", community:"Village", waterSafety:"Water Safe", chatTitle:"AI Health Help", chatPlaceholder:"Ask health…", send:"Send", voiceBtn:"Voice", close:"Close", selectLang:"Choose language", langPrompt:"Choose language for best experience", confirm:"Confirm" } },
};

const LANG_KEYS  = Object.keys(LANG_CONFIG);
const LANG_GROUPS = [
  { region:"South India",    keys:["telugu","tamil","malayalam","kannada"] },
  { region:"North India",    keys:["hindi","bengali","assamese","nepali"] },
  { region:"Northeast India",keys:["manipuri","mizo","kokborok","bodo","garo","khasi","wancho"] },
  { region:"International",  keys:["english"] },
];

/* ══════════════════════════════════════════════════════════════════
   DISEASE DATABASE — 16 diseases
══════════════════════════════════════════════════════════════════ */
const DB = [
  { key:"cholera",            name:"Cholera",                icon:"🦠", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["Rice-water stool","Vomiting","Rapid dehydration","Muscle cramps"],
    allowed:["ORS","Coconut Water","Rice Kanji","Banana","Curd Rice","Boiled Vegetables","Clear Soup"],
    avoid:["Spicy Food","Oily Food","Fried Food","Raw Salads","Junk Food"],
    goal:"Rapid rehydration and electrolyte replacement" },
  { key:"typhoid",            name:"Typhoid Fever",          icon:"🌡️", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"MILD",
    symptoms:["High fever","Abdominal pain","Fatigue","Headache","Constipation/diarrhea"],
    allowed:["Soft Rice","Dal Water","Suji Porridge","Boiled Eggs","Yogurt","Mashed Potatoes"],
    avoid:["High-fiber foods","Spicy meals","Raw vegetables","Fried foods"],
    goal:"High-calorie, easy-to-digest foods for recovery" },
  { key:"dysentery",          name:"Dysentery",              icon:"🩸", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["Bloody diarrhea","Abdominal cramps","Fever","Rectal pain"],
    allowed:["ORS","Rice Water","Banana","Yogurt","Light Soups"],
    avoid:["Dairy (if severe)","Spicy foods","Oily foods","Raw vegetables"],
    goal:"Fluid replacement and intestinal healing" },
  { key:"leptospirosis",      name:"Leptospirosis",          icon:"🦟", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["Fever","Muscle pain","Headache","Vomiting","Jaundice"],
    allowed:["High-protein foods","Lentils","Eggs","Fresh Fruits","Plenty of Water"],
    avoid:["Alcohol","Processed foods"],
    goal:"Boost immunity and support organ recovery" },
  { key:"giardiasis",         name:"Giardiasis",             icon:"🔬", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Diarrhea","Abdominal cramps","Bloating","Nausea","Weight loss"],
    allowed:["Bananas","Rice","Applesauce","Toast","Boiled Vegetables","Probiotic Yogurt"],
    avoid:["Fatty foods","Milk products","Sugary drinks"],
    goal:"Restore digestion and gut health" },
  { key:"cryptosporidiosis",  name:"Cryptosporidiosis",      icon:"🧫", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Watery diarrhea","Nausea","Vomiting","Stomach cramps"],
    allowed:["ORS","Banana","Rice","Boiled Potatoes"],
    avoid:["Fatty foods","Raw vegetables"],
    goal:"Maintain hydration and digestive recovery" },
  { key:"rotavirus",          name:"Rotavirus / Norovirus",  icon:"🦠", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Vomiting","Watery diarrhea","Fever","Stomach pain"],
    allowed:["ORS","Rice Porridge","Banana","Clear Soups"],
    avoid:["Sugary drinks","Oily foods","Dairy (initially)"],
    goal:"Prevent dehydration and restore fluids" },
  { key:"hepatitis",          name:"Hepatitis A / E",        icon:"🟡", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Jaundice","Fever","Fatigue","Dark urine","Abdominal discomfort"],
    allowed:["Fresh Fruits (Papaya, Apple)","Boiled Vegetables","Rice & Chapati","Coconut Water"],
    avoid:["Alcohol","Fried food","Fatty food","Spicy food"],
    goal:"Support liver recovery with low-fat diet" },
  { key:"arsenicosis",        name:"Arsenicosis",            icon:"⚗️", cat:"⚗️ Chemical Contamination",   catC:"#b45309", sev:"MILD",
    symptoms:["Skin pigmentation","Skin thickening","Abdominal pain"],
    allowed:["Antioxidant-rich fruits","Vegetables","Garlic","Turmeric"],
    avoid:["Contaminated water","Processed food"],
    goal:"Detoxification support" },
  { key:"lead",               name:"Lead Poisoning",         icon:"🧪", cat:"⚗️ Chemical Contamination",   catC:"#b45309", sev:"SEVERE",
    symptoms:["Developmental delays","Kidney damage","Behavioral issues"],
    allowed:["Milk","Yogurt","Spinach","Beans","Vitamin C Fruits"],
    avoid:["Contaminated water","Food from lead pipes"],
    goal:"Reduce lead absorption via Calcium and Iron" },
  { key:"methemoglobin",      name:"Methemoglobinemia",      icon:"💙", cat:"⚗️ Chemical Contamination",   catC:"#b45309", sev:"SEVERE",
    symptoms:["Blue-tinted skin","Breathing problems","Fatigue"],
    allowed:["Vitamin C rich fruits","Fresh vegetables"],
    avoid:["Nitrate-contaminated water"],
    goal:"Improve oxygen transport" },
  { key:"fluorosis",          name:"Fluorosis",              icon:"🦷", cat:"⚗️ Chemical Contamination",   catC:"#b45309", sev:"MILD",
    symptoms:["Stained teeth","Joint stiffness","Skeletal pain"],
    allowed:["Calcium-rich foods","Milk","Leafy vegetables"],
    avoid:["Fluoride-contaminated water"],
    goal:"Strengthen bones and mitigate staining" },
  { key:"dermatitis",         name:"Dermatitis",             icon:"🌿", cat:"🌿 Skin & Eye Conditions",    catC:"#16a34a", sev:"MILD",
    symptoms:["Skin rash","Itching","Redness","Swelling"],
    allowed:["Fruits and vegetables","Omega-3 foods","Turmeric milk"],
    avoid:["Processed food","High sugar","Known allergens"],
    goal:"Reduce skin inflammation" },
  { key:"swimmersitch",       name:"Swimmer's Itch",         icon:"🏊", cat:"🌿 Skin & Eye Conditions",    catC:"#16a34a", sev:"MILD",
    symptoms:["Skin rash after water contact","Itching","Small blisters"],
    allowed:["Hydration","Vitamin C rich foods","Zinc-rich foods"],
    avoid:["Processed food","Alcohol"],
    goal:"Reduce allergic response and support healing" },
  { key:"conjunctivitis",     name:"Conjunctivitis",         icon:"👁️", cat:"🌿 Skin & Eye Conditions",    catC:"#16a34a", sev:"MILD",
    symptoms:["Red eyes","Eye discharge","Itching","Swelling"],
    allowed:["Vitamin A foods (Carrots, Spinach)","Citrus fruits","Hydration"],
    avoid:["Spicy food","Alcohol","Salty foods"],
    goal:"Improve eye mucosal health" },
  { key:"trachoma",           name:"Trachoma",               icon:"🔍", cat:"🌿 Skin & Eye Conditions",    catC:"#16a34a", sev:"MILD",
    symptoms:["Eye pain","Discharge","Light sensitivity","Vision problems"],
    allowed:["Vitamin A rich foods","Fruits and vegetables","Eggs"],
    avoid:["Processed food","Vitamin A deficient diet"],
    goal:"Support vision and immune health" },
  { key:"amoebiasis",          name:"Amoebiasis",             icon:"🦠", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Loose stools with blood/mucus","Abdominal cramping","Fatigue","Liver abscess (severe cases)"],
    allowed:["Soft cooked foods","Boiled rice","Bananas","Pomegranate juice","Coconut water","Garlic"],
    avoid:["Raw vegetables","Dairy","Spicy foods","Alcohol","High-fiber foods (acute phase)"],
    goal:"Eliminate parasite, restore gut lining, prevent liver involvement" },
  { key:"polio",               name:"Polio",                  icon:"🦽", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"SEVERE",
    symptoms:["Fever","Fatigue","Headache","Neck/back stiffness","Muscle weakness or paralysis","Difficulty swallowing/breathing"],
    allowed:["High-calorie foods","Lean proteins","Dairy","Fruits","Vegetables","Vitamin D-rich foods"],
    avoid:["Processed/junk foods","Excess sugar","Alcohol","Inflammatory foods"],
    goal:"Support nerve repair, maintain muscle function, prevent complications" },
  { key:"schistosomiasis",     name:"Schistosomiasis",         icon:"🪱", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"SEVERE",
    symptoms:["Itchy rash after water contact","Fever and chills","Cough and muscle aches","Abdominal pain","Blood in urine or stool","Enlarged liver/spleen (chronic)"],
    allowed:["Eggs","Lean meat","Fish","Carrots","Sweet potatoes","Leafy greens","Vitamin C fruits","Whole grains","Plenty of water"],
    avoid:["Alcohol","Processed/junk foods","Raw freshwater fish","Excess salt","Fatty foods","Liver-stressing foods"],
    goal:"Reduce parasitic load, support liver health, boost immunity" },
  { key:"typhus",              name:"Typhus Fever",            icon:"🦟", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["Sudden high fever (104°F)","Severe headache","Skin rash spreading from trunk","Muscle pain and chills","Confusion or delirium (severe)"],
    allowed:["Soft easily digestible foods","Fruit juices","Soups and broths","Bananas","Boiled vegetables","Vitamin C-rich foods","Adequate fluids"],
    avoid:["Spicy and fried foods","Alcohol","Caffeine","Heavy/fatty meals","Raw foods","Processed snacks"],
    goal:"Maintain hydration, ease digestion, support immune recovery" },
  { key:"brucellosis",         name:"Brucellosis",             icon:"🐄", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"MILD",
    symptoms:["Undulant (wave-like) fever","Night sweats","Joint and muscle pain","Fatigue and weakness","Loss of appetite","Swollen lymph nodes"],
    allowed:["Pasteurized dairy","Lean proteins","Fresh fruits and vegetables","Whole grains","Nuts and seeds","Turmeric","Ginger"],
    avoid:["Unpasteurized milk/cheese","Raw meat","Alcohol","Processed foods","Excess sugar","Fatty foods"],
    goal:"Reduce inflammation, restore strength, prevent relapse" },
  { key:"campylobacter",       name:"Campylobacteriosis",      icon:"🍗", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"MILD",
    symptoms:["Watery or bloody diarrhea","Severe abdominal cramping","Fever and nausea","Vomiting","Muscle pain","Headache"],
    allowed:["Bananas","Rice","Applesauce","Toast","Clear broths","ORS","Boiled potatoes","Probiotic yogurt","Plain crackers"],
    avoid:["Raw/undercooked poultry","Unpasteurized milk","Alcohol","Caffeine","Spicy foods","High-fiber foods","Fatty/fried foods"],
    goal:"Restore gut flora, replace fluids and electrolytes" },
  { key:"salmonellosis",       name:"Salmonellosis",           icon:"🥚", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"MILD",
    symptoms:["Nausea and vomiting","Diarrhea (sometimes bloody)","Abdominal cramps","Fever 100–102°F","Headache and chills","Dehydration"],
    allowed:["Boiled rice","Bananas","Plain toast","Boiled chicken","Clear soups","ORS","Coconut water","Boiled carrots"],
    avoid:["Raw eggs","Undercooked meat","Unpasteurized dairy","Spicy foods","Fatty foods","Alcohol","Raw vegetables"],
    goal:"Prevent dehydration, allow gut to heal, restore normal digestion" },
  { key:"ecoli",               name:"E. Coli Infection (ETEC)","icon":"🧫", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"MILD",
    symptoms:["Sudden watery diarrhea","Stomach cramps and bloating","Nausea and vomiting","Low-grade fever","Fatigue","Dehydration"],
    allowed:["ORS","Bananas","White rice","Boiled potatoes","Plain crackers","Clear broths","Applesauce","Yogurt"],
    avoid:["Raw fruits and vegetables","Unpasteurized juice","Undercooked meat","Dairy products","Spicy/fatty foods","Alcohol"],
    goal:"Replenish fluids, calm intestinal inflammation, restore gut balance" },
  { key:"melioidosis",         name:"Melioidosis",             icon:"🫁", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["Fever and headache","Cough and chest pain","Skin ulcers or abscesses","Joint and muscle aches","Weight loss","Liver/spleen/lung involvement"],
    allowed:["High-protein foods","Vitamin C-rich fruits","Leafy greens","Whole grains","Soups and broths","Easily digestible foods","Plenty of fluids"],
    avoid:["Alcohol","Processed foods","Raw/undercooked foods","Excess sugar","Fatty foods","Immunity-weakening foods"],
    goal:"Support organ recovery, maintain strength, boost immune defences" },
  { key:"fascioliasis",        name:"Fascioliasis (Liver Fluke)","icon":"🫀", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Fever and nausea","Right upper abdominal pain","Enlarged and tender liver","Jaundice","Itching","Weight loss and fatigue"],
    allowed:["Low-fat liver-friendly foods","Fresh fruits and vegetables (well-washed)","Lean proteins","Whole grains","Papaya","Turmeric-based foods","Plenty of water"],
    avoid:["Alcohol (strictly)","Fatty/fried foods","Raw aquatic plants (watercress)","Processed foods","Excess red meat","Sugary foods"],
    goal:"Protect liver function, reduce inflammation, eliminate fluke" },
  { key:"guineaworm",          name:"Dracunculiasis (Guinea Worm)","icon":"🪱", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"SEVERE",
    symptoms:["Blister or ulcer on skin (legs/feet)","Burning and itching sensation","Fever, nausea, vomiting","Swelling around blister","Worm emerges through skin (extremely painful)","Secondary bacterial infection"],
    allowed:["High-protein foods for wound healing","Vitamin C-rich foods","Zinc-rich foods (pumpkin seeds, beans)","Clean safe water","Fresh fruits","Anti-inflammatory foods"],
    avoid:["Contaminated water (strictly)","Alcohol","Processed foods","Sugary foods","Wound-healing inhibitors"],
    goal:"Accelerate wound healing, prevent infection, support immunity" },
  { key:"cyclosporiasis",      name:"Cyclosporiasis",          icon:"🔬", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"MILD",
    symptoms:["Prolonged watery diarrhea","Loss of appetite and weight loss","Bloating and gas","Stomach cramps","Nausea and fatigue","Muscle aches"],
    allowed:["ORS and electrolyte drinks","Bananas","Plain rice","Boiled vegetables","Probiotic yogurt","Applesauce","Clear soups"],
    avoid:["Raw produce (especially imported berries/herbs)","Dairy","Fatty/fried foods","Alcohol","Caffeine","Spicy foods"],
    goal:"Replace lost fluids, restore gut microbiome, prevent recurrence" },
  { key:"pam",                 name:"Primary Amoebic Meningoencephalitis","icon":"🧠", cat:"🔬 Waterborne — Parasitic & Viral", catC:"#7c3aed", sev:"SEVERE",
    symptoms:["Severe headache","Fever and stiff neck","Nausea and vomiting","Confusion and hallucinations","Seizures","Coma (rapidly progressive — often fatal)"],
    allowed:["High-calorie nutritious foods","Turmeric","Ginger","Berries","Omega-3 rich foods (fish, flaxseeds)","Leafy greens","Vitamin E-rich foods","Adequate hydration"],
    avoid:["Inflammatory foods","Alcohol","Processed/junk foods","Excess sugar","Saturated fats","Immunity-weakening foods"],
    goal:"Support brain function, maximise immunity — SEEK EMERGENCY CARE IMMEDIATELY" },
  { key:"legionella",          name:"Legionellosis (Legionnaires' Disease)","icon":"💧", cat:"💧 Waterborne — Bacterial",    catC:"#0369a1", sev:"SEVERE",
    symptoms:["High fever and chills","Cough (sometimes with blood)","Shortness of breath","Chest pain","Muscle aches","Confusion (severe cases)"],
    allowed:["Vitamin C-rich foods","Zinc-rich foods","Lean proteins","Warm soups","Herbal teas","Honey and ginger","Easily digestible foods","Plenty of fluids"],
    avoid:["Alcohol","Processed foods","Excess dairy (increases mucus)","Cold foods","Fatty/fried foods"],
    goal:"Support respiratory recovery, boost immunity, maintain hydration" },
];
const DBM = Object.fromEntries(DB.map(d=>[d.key,d]));

function analyzeSymptoms(input) {
  const t = input.toLowerCase();
  // ── Emergency / immediate danger ──
  if (t.includes("unconscious")||t.includes("blue skin")||t.includes("breathing problem"))
    return {status:"SEVERE",name:"Urgent Medical Attention",icon:"🚨",key:null};
  // ── Brain / CNS ──
  if (t.includes("confusion")&&(t.includes("stiff neck")||t.includes("hallucination")||t.includes("seizure"))) return {status:"SEVERE",...DBM.pam};
  // ── Paralysis / Polio ──
  if (t.includes("paralysis")||t.includes("muscle weakness")||(t.includes("stiffness")&&(t.includes("neck")||t.includes("back"))&&t.includes("fever"))) return {status:"SEVERE",...DBM.polio};
  // ── Respiratory / Legionella ──
  if ((t.includes("shortness of breath")||t.includes("chest pain"))&&(t.includes("cough")&&t.includes("fever"))) return {status:"SEVERE",...DBM.legionella};
  // ── Cholera ──
  if (t.includes("rice water")||(t.includes("watery diarrhea")&&t.includes("cramp")))   return {status:"SEVERE",...DBM.cholera};
  // ── Amoebiasis ──
  if ((t.includes("blood")||t.includes("mucus"))&&(t.includes("stool")||t.includes("diarrhea"))&&(t.includes("cramp")||t.includes("fatigue"))) return {status:"MILD",...DBM.amoebiasis};
  // ── Dysentery ──
  if (t.includes("bloody diarrhea")||(t.includes("blood")&&t.includes("diarrhea")))     return {status:"SEVERE",...DBM.dysentery};
  // ── Schistosomiasis ──
  if ((t.includes("blood in urine")||t.includes("enlarged liver")||t.includes("enlarged spleen"))&&(t.includes("fever")||t.includes("rash"))) return {status:"SEVERE",...DBM.schistosomiasis};
  if (t.includes("schistosomiasis")||t.includes("flatworm")) return {status:"SEVERE",...DBM.schistosomiasis};
  // ── Guinea Worm ──
  if (t.includes("worm")||t.includes("guinea")||(t.includes("blister")&&t.includes("leg"))) return {status:"SEVERE",...DBM.guineaworm};
  // ── Melioidosis ──
  if (t.includes("skin ulcer")||t.includes("abscess")||(t.includes("cough")&&t.includes("chest pain")&&t.includes("fever")&&t.includes("weight loss"))) return {status:"SEVERE",...DBM.melioidosis};
  // ── Leptospirosis ──
  if (t.includes("muscle pain")&&t.includes("jaundice"))   return {status:"SEVERE",...DBM.leptospirosis};
  // ── Chemical contamination ──
  if (t.includes("methemoglobin")||t.includes("nitrate")||t.includes("blue skin"))       return {status:"SEVERE",...DBM.methemoglobin};
  if (t.includes("lead")||t.includes("developmental delay"))  return {status:"SEVERE",...DBM.lead};
  // ── Typhus ──
  if (t.includes("typhus")||(t.includes("rash")&&t.includes("trunk")&&t.includes("fever")&&t.includes("headache"))) return {status:"SEVERE",...DBM.typhus};
  // ── Brucellosis ──
  if (t.includes("brucellosis")||t.includes("undulant")||(t.includes("night sweat")&&t.includes("joint")&&t.includes("fever"))) return {status:"MILD",...DBM.brucellosis};
  // ── Fascioliasis (Liver Fluke) ──
  if (t.includes("liver fluke")||t.includes("fasciol")||(t.includes("upper abdominal")&&t.includes("jaundice")&&t.includes("itching"))) return {status:"MILD",...DBM.fascioliasis};
  if ((t.includes("enlarged liver")||t.includes("tender liver"))&&t.includes("jaundice")) return {status:"MILD",...DBM.fascioliasis};
  // ── Cyclosporiasis ──
  if (t.includes("cyclospora")||(t.includes("prolonged diarrhea")||t.includes("loss of appetite"))&&(t.includes("bloating")||t.includes("muscle ache"))) return {status:"MILD",...DBM.cyclosporiasis};
  // ── Salmonellosis ──
  if (t.includes("salmonella")||(t.includes("nausea")&&t.includes("fever")&&t.includes("abdominal cramp"))) return {status:"MILD",...DBM.salmonellosis};
  // ── Campylobacter ──
  if (t.includes("campylobacter")||(t.includes("watery")&&t.includes("fever")&&t.includes("nausea")&&t.includes("cramp"))) return {status:"MILD",...DBM.campylobacter};
  // ── E.Coli ──
  if (t.includes("e. coli")||t.includes("ecoli")||t.includes("etec")||(t.includes("watery diarrhea")&&t.includes("bloating")&&t.includes("nausea"))) return {status:"MILD",...DBM.ecoli};
  // ── Giardiasis ──
  if (t.includes("bloating")&&(t.includes("nausea")||t.includes("weight loss")))        return {status:"MILD",...DBM.giardiasis};
  // ── Cryptosporidiosis ──
  if (t.includes("watery")&&t.includes("nausea")&&t.includes("cramp"))                 return {status:"MILD",...DBM.cryptosporidiosis};
  // ── Rotavirus ──
  if (t.includes("vomit")&&t.includes("watery")&&t.includes("fever"))                  return {status:"MILD",...DBM.rotavirus};
  // ── Hepatitis ──
  if ((t.includes("yellow")||t.includes("jaundice")||t.includes("dark urine"))&&t.includes("fatigue")) return {status:"MILD",...DBM.hepatitis};
  // ── Typhoid ──
  if (t.includes("typhoid")||t.includes("fever")&&(t.includes("headache")||t.includes("abdominal")||t.includes("fatigue"))) return {status:"MILD",...DBM.typhoid};
  // ── Chemical / Skin ──
  if (t.includes("skin pigment")||t.includes("arsenic"))   return {status:"MILD",...DBM.arsenicosis};
  if (t.includes("stained teeth")||t.includes("joint stiff")||t.includes("fluorosis")) return {status:"MILD",...DBM.fluorosis};
  if (t.includes("skin rash")||t.includes("dermatitis")||t.includes("itchy skin"))     return {status:"MILD",...DBM.dermatitis};
  if (t.includes("swimmer"))  return {status:"MILD",...DBM.swimmersitch};
  // ── Eye conditions ──
  if (t.includes("red eye")||t.includes("eye discharge")||t.includes("conjunctivitis")) return {status:"MILD",...DBM.conjunctivitis};
  if (t.includes("eye pain")||t.includes("vision")||t.includes("trachoma"))            return {status:"MILD",...DBM.trachoma};
  // ── General fallback ──
  if (t.includes("diarrhea")||t.includes("vomit")||t.includes("stomach")||t.includes("loose")) return {status:"MILD",name:"Acute Gastroenteritis",icon:"💧",key:"gastro",sev:"MILD",cat:"🩺 General",catC:"#6b7280",symptoms:["Nausea","Vomiting","Diarrhea","Cramps"],allowed:["ORS","Banana","Rice","Toast","Coconut Water"],avoid:["Dairy","Fried Food","Spices"],goal:"Restore fluids and ease digestion"};
  return {status:"MILD",name:"General Illness — Consult a Doctor",icon:"💊",key:"general",sev:"MILD",cat:"🩺 General",catC:"#6b7280",symptoms:["Fatigue","Mild fever","Body ache"],allowed:["Warm Water","Fruit","Vegetables","Dal","Light Soup"],avoid:["Junk Food","Alcohol","Tobacco"],goal:"Boost immunity and overall recovery"};
}

const PREVENTION_STEPS = [
  {icon:"🪣",title:"Fill Clean Vessel",    desc:"Use a covered, sealed container. Never use open buckets."},
  {icon:"🔥",title:"Heat to Rolling Boil", desc:"Bring water to a strong, vigorous rolling boil."},
  {icon:"⏱️",title:"Boil for 20 Minutes",  desc:"Maintain full boil for a minimum of 20 minutes."},
  {icon:"❄️",title:"Cool Safely",           desc:"Cover and let cool naturally. No ice from unknown sources."},
  {icon:"🍶",title:"Store in Clean Bottle",desc:"Pour into sterilised bottle with tight-fitting lid."},
  {icon:"🙌",title:"Wash Hands First",     desc:"Always wash hands with soap for 20 seconds before drinking."},
];

const PATIENTS_INIT = [
  {id:1,name:"Rahul S.",  disease:"Typhoid",     status:"Recovering",days:3,age:28,ward:"Ward 4",color:"#d97706"},
  {id:2,name:"Priya K.",  disease:"Cholera",     status:"Critical",  days:1,age:7, ward:"Ward 2",color:"#dc2626"},
  {id:3,name:"Amit M.",   disease:"Hepatitis A", status:"Stable",    days:5,age:45,ward:"Ward 1",color:"#16a34a"},
  {id:4,name:"Sunita D.", disease:"Typhoid",     status:"Recovering",days:2,age:32,ward:"Ward 3",color:"#d97706"},
  {id:5,name:"Kiran B.",  disease:"Dermatitis",  status:"Recovered", days:7,age:19,ward:"Ward 2",color:"#15803d"},
];
const STATUS_S = {Recovering:{bg:"#fef3c7",c:"#92400e"},Critical:{bg:"#fee2e2",c:"#991b1b"},Stable:{bg:"#dbeafe",c:"#1e3a8a"},Recovered:{bg:"#dcfce7",c:"#166534"}};

/* ══════════════════════════════════════════════════════════════════
   GLOBAL CSS
══════════════════════════════════════════════════════════════════ */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  ::-webkit-scrollbar{width:0;}
  @keyframes slideInLeft{from{transform:translateX(-100%)}to{transform:translateX(0)}}
  @keyframes fadeUp   {from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
  @keyframes fadeIn   {from{opacity:0}to{opacity:1}}
  @keyframes slideUp  {from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
  @keyframes ripple   {0%{transform:scale(1);opacity:.5}100%{transform:scale(2.6);opacity:0}}
  @keyframes blink    {0%,100%{opacity:1}50%{opacity:.1}}
  @keyframes spin     {to{transform:rotate(360deg)}}
  @keyframes float    {0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes pulse2   {0%,100%{box-shadow:0 0 0 0 rgba(56,189,248,.5)}70%{box-shadow:0 0 0 16px rgba(56,189,248,0)}}
  @keyframes droplet  {0%{transform:translateY(-20px) scale(.5);opacity:0}55%{opacity:1}100%{transform:translateY(68px) scale(1.1);opacity:0}}
  @keyframes bounceIn {0%{transform:scale(.3);opacity:0}60%{transform:scale(1.1)}80%{transform:scale(.95)}100%{transform:scale(1);opacity:1}}
  @keyframes chatBubble{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes typing   {0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
  .fu {animation:fadeUp .4s cubic-bezier(.22,1,.36,1) forwards}
  .fi {animation:fadeIn .4s ease forwards}
  .su {animation:slideUp .45s cubic-bezier(.22,1,.36,1) forwards}
  .bi {animation:bounceIn .55s cubic-bezier(.22,1,.36,1) forwards}
  .sli{animation:slideInLeft .32s cubic-bezier(.22,1,.36,1) forwards}
  .blk{animation:blink 1.1s infinite}
  .spi{animation:spin 1s linear infinite;display:inline-block}
  .flt{animation:float 3s ease-in-out infinite}
  .mpl{animation:pulse2 1.5s infinite}
  .rr::before,.rr::after{content:'';position:absolute;inset:0;border-radius:50%;background:rgba(56,189,248,.25);animation:ripple 1.8s ease-out infinite}
  .rr::after{animation-delay:.9s}
  .hvr:hover{filter:brightness(1.08);transform:translateY(-1px);transition:all .18s}
  .th:hover{background:rgba(56,189,248,.09)!important}
  .ch:hover{background:#a7f3d0!important}
  .ca:hover{background:#fca5a5!important}
  .cdh:hover{box-shadow:0 7px 24px rgba(0,0,0,.12)!important;transform:translateY(-2px);transition:all .22s}
  input::placeholder,textarea::placeholder{color:#94a3b8}
  input:focus,textarea:focus,select:focus{border-color:#38bdf8!important;box-shadow:0 0 0 3px rgba(56,189,248,.16)!important;outline:none}
  select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2394a3b8' stroke-width='1.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}
  .chat-bubble{animation:chatBubble .3s ease forwards}
  .dot1,.dot2,.dot3{width:6px;height:6px;border-radius:50%;background:#94a3b8;display:inline-block;margin:0 2px;animation:typing 1.4s infinite ease-in-out}
  .dot2{animation-delay:.2s}.dot3{animation-delay:.4s}
  .overlay{position:absolute;inset:0;z-index:50;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:12px}
`;

/* ══════════════════════════════════════════════════════════════════
   SPLASH SCREEN
══════════════════════════════════════════════════════════════════ */
function SplashScreen({onDone}) {
  const [pct,setPct]=useState(0);
  const [step,setStep]=useState(0);
  const msgs=["Initialising health engine…","Loading 16-disease database…","Preparing 16-language support…","AI voice assistant ready!"];
  useEffect(()=>{
    const iv=setInterval(()=>setPct(p=>{const n=p+2;if(n>=100){clearInterval(iv);setTimeout(onDone,600);}return Math.min(n,100);}),40);
    const sv=setInterval(()=>setStep(s=>Math.min(s+1,msgs.length-1)),750);
    return()=>{clearInterval(iv);clearInterval(sv);};
  },[]);
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px 20px",background:"linear-gradient(170deg,#030f1e 0%,#0a3d62 55%,#064e72 100%)",position:"relative",overflow:"hidden"}}>
      {[...Array(8)].map((_,i)=>(
        <div key={i} style={{position:"absolute",top:"-5%",width:`${6+i%3*3}px`,height:`${9+i%3*4}px`,left:`${8+i*12}%`,borderRadius:"50% 50% 50% 50%/60% 60% 40% 40%",background:"rgba(56,189,248,.18)",animation:`droplet ${2.2+i*0.3}s ease-in infinite`,animationDelay:`${i*0.35}s`,pointerEvents:"none"}}/>
      ))}
      <div style={{textAlign:"center",position:"relative",zIndex:2}}>
        <div style={{width:108,height:108,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",margin:"0 auto 18px"}} className="bi">
          <div style={{position:"absolute",inset:-4,borderRadius:"50%",border:"2px solid rgba(56,189,248,.3)",animation:"ripple 2.5s ease-out infinite"}}/>
          <div style={{position:"absolute",inset:0,borderRadius:"50%",background:"linear-gradient(135deg,rgba(56,189,248,.2),rgba(14,165,233,.1))",border:"2px solid rgba(56,189,248,.5)",boxShadow:"0 0 40px rgba(56,189,248,.25)"}}/>
          <span style={{fontSize:44,position:"relative",zIndex:1}} className="flt">💧</span>
        </div>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:30,color:"#f0f9ff",letterSpacing:5,marginBottom:5}} className="fu">AQUAALERT</div>
        <div style={{fontFamily:"Syne",fontWeight:600,fontSize:12,color:"#7dd3fc",letterSpacing:.8,marginBottom:3}} className="fu">Rural Health Intelligence System</div>
        <div style={{fontSize:9,color:"rgba(255,255,255,.35)",marginBottom:28,fontFamily:"DM Sans"}} className="fu">16 Diseases · 16 Languages · AI-Powered · Built for Bharat</div>
        <div style={{width:"100%",maxWidth:240,height:4,background:"rgba(255,255,255,.1)",borderRadius:4,margin:"0 auto 12px",overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:4,background:"linear-gradient(90deg,#38bdf8,#0284c7)",width:`${pct}%`,transition:"width .08s linear",boxShadow:"0 0 10px rgba(56,189,248,.5)"}}/>
        </div>
        <div style={{fontFamily:"DM Sans",fontSize:11,color:"rgba(255,255,255,.5)",marginBottom:3}}>{msgs[step]}</div>
        <div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:"#38bdf8"}}>{pct}%</div>
      </div>
      <div style={{position:"absolute",bottom:16,left:0,right:0,display:"flex",justifyContent:"center",gap:6,flexWrap:"wrap",padding:"0 16px"}}>
        {["🏥 NHM","🔒 Privacy","📴 Offline","🌐 16 Languages","🦠 16 Diseases"].map(b=>(
          <span key={b} style={{background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.12)",borderRadius:20,padding:"3px 9px",fontSize:9,color:"rgba(255,255,255,.55)",fontFamily:"DM Sans"}}>{b}</span>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   OTP INPUT  — 6 individual digit boxes
══════════════════════════════════════════════════════════════════ */
function OTPInput({length=6,value,onChange}){
  const digits = (value||"").split("").concat(Array(length).fill("")).slice(0,length);
  const refs = useRef([]);
  const handle=(i,v)=>{
    if(!/^\d*$/.test(v)) return;
    const arr=[...digits]; arr[i]=v.slice(-1);
    const joined=arr.join("");
    onChange(joined);
    if(v && i<length-1) refs.current[i+1]?.focus();
  };
  const onKey=(i,e)=>{
    if(e.key==="Backspace"&&!digits[i]&&i>0){ refs.current[i-1]?.focus(); }
  };
  return(
    <div style={{display:"flex",gap:8,justifyContent:"center",margin:"14px 0"}}>
      {digits.map((d,i)=>(
        <input key={i} ref={el=>refs.current[i]=el}
          value={d} maxLength={1}
          onChange={e=>handle(i,e.target.value)}
          onKeyDown={e=>onKey(i,e)}
          style={{width:42,height:50,textAlign:"center",fontSize:22,fontWeight:800,fontFamily:"Syne",
            border:`2px solid ${d?"#0284c7":"#e2e8f0"}`,borderRadius:12,
            background:d?"#e0f2fe":"#f8fafc",color:"#0f172a",outline:"none",transition:"all .2s",
            boxShadow:d?"0 2px 8px rgba(2,132,199,.2)":""}}/>
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   FORGOT PASSWORD MODAL  — Step 0: Enter contact → Send OTP → Verify → Reset → Done
══════════════════════════════════════════════════════════════════ */
function ForgotPasswordModal({onClose}){
  const [step,setStep]=useState("input");   // input | verify | reset | done
  const [contact,setContact]=useState("");
  const [otp,setOtp]=useState("");
  const [newPass,setNewPass]=useState("");
  const [confPass,setConfPass]=useState("");
  const [showP,setShowP]=useState(false);
  const [loading,setLoad]=useState(false);
  const [err,setErr]=useState("");
  const [timer,setTimer]=useState(30);
  const [canResend,setCanResend]=useState(false);
  const DEMO_OTP="123456";

  useEffect(()=>{
    if(step==="verify"){
      setTimer(30); setCanResend(false);
      const iv=setInterval(()=>setTimer(t=>{if(t<=1){clearInterval(iv);setCanResend(true);return 0;}return t-1;}),1000);
      return()=>clearInterval(iv);
    }
  },[step]);

  const isEmail = contact.includes("@");
  const isPhone = /^\d{10}$/.test(contact.trim());
  const masked  = isEmail
    ? contact.replace(/(.{2}).+(@.+)/,"$1••••$2")
    : contact.replace(/(\d{2})\d{6}(\d{2})/,"$1••••••$2");

  const sendOTP=()=>{
    if(!contact.trim()){setErr("Please enter your email or mobile number.");return;}
    if(!isEmail && !isPhone){setErr("Enter a valid email or a 10-digit mobile number.");return;}
    setErr("");setLoad(true);
    setTimeout(()=>{setLoad(false);setStep("verify");},1400);
  };
  const resendOTP=()=>{setLoad(true);setTimeout(()=>{setLoad(false);setTimer(30);setCanResend(false);},1200);};
  const verifyOTP=()=>{
    if(otp.length<6){setErr("Enter all 6 digits.");return;}
    if(otp!==DEMO_OTP){setErr("Wrong OTP. Demo OTP is 123456.");return;}
    setErr("");setStep("reset");
  };
  const resetPass=()=>{
    if(!newPass||newPass.length<6){setErr("Password must be at least 6 characters.");return;}
    if(newPass!==confPass){setErr("Passwords do not match.");return;}
    setLoad(true);setTimeout(()=>{setLoad(false);setStep("done");},1100);
  };

  const STEP_TITLES={"input":"Forgot Password","verify":"Verify OTP","reset":"New Password","done":"Password Reset!"};
  const STEP_ICONS ={"input":"🔐","verify":"📨","reset":"🔑","done":"🎉"};

  return(
    <div style={{position:"absolute",inset:0,zIndex:90,background:"rgba(3,15,30,.75)",display:"flex",alignItems:"center",justifyContent:"center",padding:16}} className="fi">
      <div style={{width:"100%",maxWidth:340,background:"#fff",borderRadius:22,overflow:"hidden",boxShadow:"0 32px 70px rgba(0,0,0,.5)"}} className="su">

        {/* Header */}
        <div style={{background:"linear-gradient(135deg,#0c4a6e,#0369a1)",padding:"14px 16px 12px",display:"flex",alignItems:"center",gap:10}}>
          {step!=="done"&&<button onClick={onClose}
            style={{background:"rgba(255,255,255,.18)",border:"none",color:"#fff",width:28,height:28,borderRadius:"50%",cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>←</button>}
          <div style={{flex:1}}>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>{STEP_TITLES[step]}</div>
            <div style={{fontSize:9,color:"rgba(255,255,255,.6)",fontFamily:"DM Sans",marginTop:1}}>AQUAALERT Account Security</div>
          </div>
          <span style={{fontSize:24}}>{STEP_ICONS[step]}</span>
        </div>

        <div style={{padding:"18px 16px 20px"}}>

          {/* ── Step 0: Enter email or phone ── */}
          {step==="input"&&(
            <div className="fu">
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:13,color:"#0f172a",marginBottom:5}}>Enter your registered contact</div>
                <div style={{fontSize:11,color:"#64748b",fontFamily:"DM Sans",lineHeight:1.6}}>We'll send an OTP to verify your identity</div>
              </div>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:4,letterSpacing:.4}}>Email or 10-digit Mobile Number *</label>
              <div style={{display:"flex",alignItems:"center",border:`1.5px solid ${err?"#fca5a5":"#e2e8f0"}`,borderRadius:10,background:"#fff",overflow:"hidden",marginBottom:10}}>
                <span style={{padding:"0 9px",fontSize:16,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:42}}>
                  {contact.includes("@")?"📧":/^\d/.test(contact)?"📱":"🔐"}
                </span>
                <input value={contact} onChange={e=>{setContact(e.target.value.trim());setErr("");}}
                  placeholder="email@example.com  or  9876543210"
                  style={{flex:1,border:"none",background:"transparent",padding:"10px 11px",fontSize:12,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}}/>
              </div>
              {/* 10-digit hint */}
              {/^\d/.test(contact)&&contact.length>0&&(
                <div style={{fontSize:10,color:isPhone?"#16a34a":"#b45309",fontFamily:"DM Sans",marginBottom:8,display:"flex",alignItems:"center",gap:4}}>
                  {isPhone?"✅ Valid 10-digit number":`⚠️ Mobile must be exactly 10 digits (${contact.length}/10)`}
                </div>
              )}
              {err&&<div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"7px 11px",fontSize:11,color:"#b91c1c",fontFamily:"DM Sans",marginBottom:9}} className="fu">⚠️ {err}</div>}
              <button onClick={sendOTP} disabled={loading}
                style={{width:"100%",background:"linear-gradient(135deg,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,boxShadow:"0 4px 14px rgba(3,105,161,.3)",opacity:loading?.65:1}} className="hvr">
                {loading?<><span className="spi">⚙️</span> Sending OTP…</>:`📤 Send OTP`}
              </button>
            </div>
          )}

          {/* ── Step 1: Verify OTP ── */}
          {step==="verify"&&(
            <div className="fu">
              <div style={{textAlign:"center",marginBottom:4}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:13,color:"#0f172a",marginBottom:4}}>Enter the 6-digit OTP</div>
                <div style={{fontSize:11,color:"#64748b",fontFamily:"DM Sans"}}>Sent to <strong style={{color:"#0369a1"}}>{masked}</strong></div>
                <div style={{fontSize:10,color:"#94a3b8",fontFamily:"DM Sans",marginTop:3,background:"#f8fafc",borderRadius:8,padding:"4px 10px",display:"inline-block"}}>Demo OTP: <strong style={{color:"#0369a1"}}>123456</strong></div>
              </div>
              <OTPInput length={6} value={otp} onChange={v=>{setOtp(v);setErr("");}}/>
              {err&&<div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"7px 11px",fontSize:11,color:"#b91c1c",fontFamily:"DM Sans",marginBottom:9,textAlign:"center"}} className="fu">⚠️ {err}</div>}
              <button onClick={verifyOTP}
                style={{width:"100%",background:otp.length===6?"linear-gradient(135deg,#0369a1,#0284c7)":"#e2e8f0",color:otp.length===6?"#fff":"#94a3b8",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:otp.length===6?"pointer":"default",marginBottom:12,transition:"all .25s"}}>
                Verify OTP →
              </button>
              <div style={{textAlign:"center"}}>
                {canResend
                  ?<button onClick={resendOTP} style={{background:"none",border:"none",color:"#0369a1",fontSize:12,cursor:"pointer",fontFamily:"DM Sans",fontWeight:600,textDecoration:"underline"}}>🔄 Resend OTP</button>
                  :<div style={{fontSize:11,color:"#94a3b8",fontFamily:"DM Sans"}}>Resend in <strong style={{color:"#0369a1"}}>{timer}s</strong></div>
                }
              </div>
            </div>
          )}

          {/* ── Step 2: New Password ── */}
          {step==="reset"&&(
            <div className="fu">
              <div style={{textAlign:"center",marginBottom:14}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:13,color:"#0f172a",marginBottom:3}}>Choose a new password</div>
                <div style={{fontSize:11,color:"#64748b",fontFamily:"DM Sans"}}>Must be at least 6 characters</div>
              </div>
              {[{lb:"New Password",val:newPass,set:setNewPass},{lb:"Confirm Password",val:confPass,set:setConfPass}].map((f,fi)=>(
                <div key={fi} style={{marginBottom:11}}>
                  <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:4,letterSpacing:.4}}>{f.lb} *</label>
                  <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:10,background:"#fff",overflow:"hidden",position:"relative"}}>
                    <span style={{padding:"0 9px",fontSize:14,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:40}}>🔒</span>
                    <input type={showP?"text":"password"} value={f.val} onChange={e=>f.set(e.target.value)}
                      style={{flex:1,border:"none",background:"transparent",padding:"10px 36px 10px 11px",fontSize:12,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} placeholder="••••••••"/>
                    {fi===0&&<button onClick={()=>setShowP(p=>!p)} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:13}}>{showP?"🙈":"👁️"}</button>}
                  </div>
                </div>
              ))}
              {err&&<div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"7px 11px",fontSize:11,color:"#b91c1c",fontFamily:"DM Sans",marginBottom:9}} className="fu">⚠️ {err}</div>}
              <button onClick={resetPass} disabled={loading}
                style={{width:"100%",background:"linear-gradient(135deg,#16a34a,#15803d)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6,boxShadow:"0 4px 14px rgba(22,163,74,.3)",opacity:loading?.65:1}} className="hvr">
                {loading?<><span className="spi">⚙️</span> Updating…</>:"✅ Reset Password"}
              </button>
            </div>
          )}

          {/* ── Step 3: Done ── */}
          {step==="done"&&(
            <div style={{textAlign:"center",padding:"10px 0 4px"}} className="bi">
              <div style={{fontSize:52,marginBottom:12}}>🎉</div>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:"#0f172a",marginBottom:5}}>Password Reset!</div>
              <div style={{fontSize:12,color:"#64748b",fontFamily:"DM Sans",marginBottom:20,lineHeight:1.6}}>Your password has been updated successfully. Please sign in with your new password.</div>
              <button onClick={onClose}
                style={{background:"linear-gradient(135deg,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:11,padding:"12px 28px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",boxShadow:"0 4px 14px rgba(3,105,161,.3)"}} className="hvr">
                Back to Sign In →
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   LOGIN SCREEN  — with Forgot Password (OTP flow)
══════════════════════════════════════════════════════════════════ */
function LoginScreen({onLogin}) {
  const [mode,setMode]=useState("login");
  const [role,setRole]=useState("patient");
  const [email,setEmail]=useState("");
  const [mobile,setMobile]=useState("");
  const [pass,setPass]=useState("");
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [empId,setEmpId]=useState("");
  const [showP,setShowP]=useState(false);
  const [loading,setLoad]=useState(false);
  const [err,setErr]=useState("");
  const [ok,setOk]=useState(false);
  const [showForgot,setShowForgot]=useState(false);
  const DEMO={patient:{email:"patient@aqua.in",pass:"demo123"},asha:{email:"asha@aqua.in",pass:"asha123"}};

  const isMobileValid = mobile.trim()===""||/^\d{10}$/.test(mobile.trim());

  const submit=()=>{
    setErr("");
    if(!email){setErr("Please enter your email.");return;}
    if(!pass){setErr("Please enter your password.");return;}
    if(mode==="register"){
      if(!firstName.trim()){setErr("First name is required.");return;}
      if(!lastName.trim()){setErr("Last name is required.");return;}
      if(mobile.trim()&&!/^\d{10}$/.test(mobile.trim())){setErr("Mobile number must be exactly 10 digits.");return;}
      if(role==="asha"&&!empId.trim()){setErr("Employee ID is required for ASHA workers.");return;}
    }
    setLoad(true);
    const nm = mode==="register"?(firstName+" "+lastName).trim():(email.split("@")[0]);
    setTimeout(()=>{setLoad(false);setOk(true);setTimeout(()=>onLogin({name:nm,firstName:mode==="register"?firstName:nm,lastName:mode==="register"?lastName:"",role,email,mobile,empId}),800);},1600);
  };

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"14px 16px",background:"linear-gradient(170deg,#030f1e,#0a3d62,#064663)",position:"relative",overflow:"hidden"}} className="fi">
      {showForgot&&<ForgotPasswordModal onClose={()=>setShowForgot(false)}/>}
      {[...Array(6)].map((_,i)=>(
        <div key={i} style={{position:"absolute",top:"-5%",width:`${5+i%3*3}px`,height:`${8+i%3*4}px`,left:`${6+i*16}%`,borderRadius:"50% 50% 50% 50%/60% 60% 40% 40%",background:"rgba(56,189,248,.18)",animation:`droplet ${2+i*0.4}s ease-in infinite`,animationDelay:`${i*0.4}s`,pointerEvents:"none"}}/>
      ))}
      <div style={{textAlign:"center",marginBottom:12,position:"relative",zIndex:1}} className="fu">
        <div style={{width:58,height:58,borderRadius:"50%",background:"linear-gradient(135deg,rgba(56,189,248,.25),rgba(14,165,233,.1))",border:"2px solid rgba(56,189,248,.45)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 8px",boxShadow:"0 0 28px rgba(56,189,248,.2)"}} className="flt">
          <span style={{fontSize:26}}>💧</span>
        </div>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:20,color:"#f0f9ff",letterSpacing:4,marginBottom:2}}>AQUAALERT</div>
        <div style={{fontFamily:"Syne",fontWeight:600,fontSize:10,color:"#7dd3fc",letterSpacing:.5}}>Rural Health Intelligence System</div>
      </div>
      <div style={{width:"100%",background:"#fff",borderRadius:20,padding:"16px 15px",boxShadow:"0 28px 64px rgba(0,0,0,.4)",position:"relative",zIndex:1,maxHeight:"75vh",overflowY:"auto"}} className="su">
        {ok ? (
          <div style={{textAlign:"center",padding:"28px 0"}} className="bi">
            <div style={{fontSize:50,marginBottom:12}}>✅</div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:"#0f172a",marginBottom:4}}>Welcome!</div>
            <div style={{fontSize:12,color:"#64748b",fontFamily:"DM Sans"}}>Setting up your profile…</div>
          </div>
        ):(
          <>
            {/* Sign In / Register tabs */}
            <div style={{display:"flex",background:"#f1f5f9",borderRadius:11,padding:3,marginBottom:11,gap:3}}>
              {["login","register"].map(m=>(
                <button key={m} onClick={()=>{setMode(m);setErr("");}}
                  style={{flex:1,border:"none",background:mode===m?"#fff":"transparent",borderRadius:9,padding:"8px 0",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer",color:mode===m?"#0369a1":"#64748b",transition:"all .2s",boxShadow:mode===m?"0 2px 8px rgba(0,0,0,.1)":""}}>{m==="login"?"Sign In":"Register"}</button>
              ))}
            </div>
            {/* Role picker */}
            <div style={{display:"flex",gap:8,marginBottom:11}}>
              {[{r:"patient",ic:"🧑",lb:"Patient / Family"},{r:"asha",ic:"👩‍⚕️",lb:"ASHA Worker"}].map(x=>(
                <button key={x.r} onClick={()=>setRole(x.r)}
                  style={{flex:1,border:`1.5px solid ${role===x.r?"#0284c7":"#e2e8f0"}`,background:role===x.r?"#e0f2fe":"#f8fafc",borderRadius:11,padding:"9px 6px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,fontFamily:"DM Sans",color:role===x.r?"#0369a1":"#475569",transition:"all .2s",position:"relative"}}>
                  <span style={{fontSize:20}}>{x.ic}</span>
                  <span style={{fontSize:11,fontWeight:600}}>{x.lb}</span>
                  {role===x.r&&<div style={{position:"absolute",top:5,right:5,width:7,height:7,borderRadius:"50%",background:"#0284c7"}}/>}
                </button>
              ))}
            </div>

            {/* Register-only extra fields */}
            {mode==="register"&&(
              <div className="fu">
                {/* First + Last name row */}
                <div style={{display:"flex",gap:7,marginBottom:9}}>
                  {[{lb:"First Name *",val:firstName,set:setFirstName,ph:"First"},{lb:"Last Name *",val:lastName,set:setLastName,ph:"Last"}].map((f,i)=>(
                    <div key={i} style={{flex:1}}>
                      <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#475569",marginBottom:3,letterSpacing:.4}}>{f.lb}</label>
                      <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:9,background:"#fff",overflow:"hidden"}}>
                        <span style={{padding:"0 7px",fontSize:12,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:38}}>👤</span>
                        <input style={{flex:1,border:"none",background:"transparent",padding:"8px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} placeholder={f.ph} value={f.val} onChange={e=>f.set(e.target.value)}/>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Mobile number with 10-digit validation */}
                <div style={{marginBottom:9}}>
                  <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#475569",marginBottom:3,letterSpacing:.4}}>Mobile Number (10 digits)</label>
                  <div style={{display:"flex",alignItems:"center",border:`1.5px solid ${mobile.trim()&&!isMobileValid?"#fca5a5":"#e2e8f0"}`,borderRadius:9,background:"#fff",overflow:"hidden"}}>
                    <span style={{padding:"0 7px",fontSize:12,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:38}}>📱</span>
                    <input type="tel" maxLength={10} style={{flex:1,border:"none",background:"transparent",padding:"8px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} placeholder="9876543210" value={mobile} onChange={e=>setMobile(e.target.value.replace(/\D/g,"").slice(0,10))}/>
                    {mobile.trim().length>0&&<span style={{padding:"0 9px",fontSize:11}}>{isMobileValid?"✅":"❌"}</span>}
                  </div>
                  {mobile.trim().length>0&&!isMobileValid&&<div style={{fontSize:9,color:"#b45309",marginTop:3,fontFamily:"DM Sans"}}>⚠️ Must be exactly 10 digits ({mobile.trim().length}/10)</div>}
                </div>
                {/* ASHA Employee ID */}
                {role==="asha"&&(
                  <div style={{marginBottom:9}} className="fu">
                    <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#059669",marginBottom:3,letterSpacing:.4}}>Employee ID * (ASHA)</label>
                    <div style={{display:"flex",alignItems:"center",border:"1.5px solid #a7f3d0",borderRadius:9,background:"#f0fdf4",overflow:"hidden"}}>
                      <span style={{padding:"0 7px",fontSize:12,background:"#dcfce7",borderRight:"1px solid #a7f3d0",display:"flex",alignItems:"center",minHeight:38}}>🪪</span>
                      <input style={{flex:1,border:"none",background:"transparent",padding:"8px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} placeholder="e.g. ASHA-AP-00123" value={empId} onChange={e=>setEmpId(e.target.value)}/>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Email */}
            <div style={{marginBottom:9}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#475569",marginBottom:3,letterSpacing:.4}}>Email *</label>
              <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:9,background:"#fff",overflow:"hidden"}}>
                <span style={{padding:"0 7px",fontSize:12,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:38}}>📧</span>
                <input style={{flex:1,border:"none",background:"transparent",padding:"8px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} placeholder="email@example.com" value={email} onChange={e=>setEmail(e.target.value)}/>
              </div>
            </div>

            {/* Password */}
            <div style={{marginBottom:10,position:"relative"}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#475569",letterSpacing:.4,marginBottom:3}}>Password *</label>
              <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:9,background:"#fff",overflow:"hidden",position:"relative"}}>
                <span style={{padding:"0 7px",fontSize:12,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:38}}>🔒</span>
                <input style={{flex:1,border:"none",background:"transparent",padding:"8px 36px 8px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}} type={showP?"text":"password"} placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)}/>
                <button onClick={()=>setShowP(p=>!p)} style={{position:"absolute",right:7,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:13}}>{showP?"🙈":"👁️"}</button>
              </div>
              {mode==="login"&&(
                <div style={{textAlign:"right",marginTop:5}}>
                  <button onClick={()=>setShowForgot(true)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"DM Sans",fontSize:10,fontWeight:600,color:"#0284c7",padding:0}}>🔑 Forgot Password?</button>
                </div>
              )}
            </div>

            {err&&<div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"7px 11px",fontSize:11,color:"#b91c1c",marginBottom:9,fontFamily:"DM Sans"}} className="fu">⚠️ {err}</div>}
            <button onClick={submit} disabled={loading}
              style={{width:"100%",background:"linear-gradient(135deg,#0c4a6e,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,letterSpacing:.4,cursor:"pointer",marginBottom:11,display:"flex",alignItems:"center",justifyContent:"center",gap:6,boxShadow:"0 4px 14px rgba(3,105,161,.28)",opacity:loading?.65:1}} className="hvr">
              {loading?<><span className="spi">⚙️</span>{mode==="login"?"Signing In…":"Creating Account…"}</>:mode==="login"?"Sign In →":"Create Account →"}
            </button>
            <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:9}}>
              <div style={{flex:1,height:1,background:"#e2e8f0"}}/><span style={{fontSize:9,color:"#94a3b8",fontFamily:"Syne",fontWeight:700}}>Try Demo</span><div style={{flex:1,height:1,background:"#e2e8f0"}}/>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>{setRole("patient");setEmail(DEMO.patient.email);setPass(DEMO.patient.pass);setErr("");}} style={{flex:1,border:"1.5px solid #e2e8f0",background:"#f8fafc",borderRadius:10,padding:"7px 6px",fontSize:11,cursor:"pointer",fontFamily:"Syne",fontWeight:700,color:"#475569"}} className="hvr">🧑 Patient Demo</button>
              <button onClick={()=>{setRole("asha");setEmail(DEMO.asha.email);setPass(DEMO.asha.pass);setErr("");}} style={{flex:1,border:"1.5px solid #e2e8f0",background:"#f8fafc",borderRadius:10,padding:"7px 6px",fontSize:11,cursor:"pointer",fontFamily:"Syne",fontWeight:700,color:"#475569"}} className="hvr">👩‍⚕️ ASHA Demo</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PROFILE SETUP SCREEN  — first name, last name, age, occupation
   Shown immediately after login, before the rest of onboarding
══════════════════════════════════════════════════════════════════ */
const OCCUPATIONS=["Student","Employee","Teacher","Worker","Healthcare Worker","Others"];

function ProfileSetupScreen({user,onDone}){
  const guess = (user.name||"").split(" ");
  const [firstName,setFirst]=useState(guess[0]||"");
  const [lastName,setLast] =useState(guess.slice(1).join(" ")||"");
  const [age,setAge]       =useState("");
  const [occ,setOcc]       =useState("");
  const [err,setErr]       =useState("");
  const [saving,setSave]   =useState(false);

  const save=()=>{
    if(!firstName.trim()){setErr("Please enter your first name.");return;}
    if(!age||isNaN(+age)||+age<1||+age>120){setErr("Please enter a valid age (1–120).");return;}
    if(!occ){setErr("Please select your occupation.");return;}
    setSave(true);
    setTimeout(()=>{
      setSave(false);
      onDone({...user,firstName:firstName.trim(),lastName:lastName.trim(),name:(firstName.trim()+" "+lastName.trim()).trim(),age:+age,occupation:occ});
    },1200);
  };

  return(
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"16px",background:"linear-gradient(160deg,#030f1e,#0a3d62,#064663)",overflow:"auto"}} className="fi">
      {[...Array(5)].map((_,i)=>(
        <div key={i} style={{position:"absolute",top:"-5%",width:`${5+i%3*3}px`,height:`${8+i%3*4}px`,left:`${8+i*18}%`,borderRadius:"50% 50% 50% 50%/60% 60% 40% 40%",background:"rgba(56,189,248,.15)",animation:`droplet ${2+i*0.4}s ease-in infinite`,animationDelay:`${i*0.4}s`,pointerEvents:"none"}}/>
      ))}
      <div style={{width:"100%",maxWidth:370,background:"#fff",borderRadius:22,padding:"22px 18px 24px",boxShadow:"0 28px 64px rgba(0,0,0,.45)",position:"relative",zIndex:1}} className="su">

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{width:68,height:68,borderRadius:"50%",background:"linear-gradient(135deg,#0369a1,#0284c7)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",boxShadow:"0 6px 20px rgba(3,105,161,.35)"}} className="flt">
            <span style={{fontSize:32}}>👤</span>
          </div>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:20,color:"#0f172a",marginBottom:4}}>Complete Your Profile</div>
          <div style={{fontSize:12,color:"#64748b",fontFamily:"DM Sans",lineHeight:1.5}}>
            Welcome, <strong style={{color:"#0369a1"}}>{user.email?.split("@")[0]||"friend"}</strong>!<br/>
            Just a few details to personalise your experience.
          </div>
        </div>

        {/* Step indicator */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:3,marginBottom:20}}>
          {[["✓","Login"],["✓","Location"],["✓","Language"],["4","Profile →"]].map(([n,lb],i)=>(
            <div key={lb} style={{display:"flex",alignItems:"center",gap:3}}>
              <div style={{width:i===3?32:26,height:i===3?32:26,borderRadius:"50%",background:i===3?"linear-gradient(135deg,#0369a1,#0284c7)":"#e0f2fe",border:i===3?"none":"1.5px solid #0284c7",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:i===3?12:10,color:i===3?"#fff":"#0369a1",boxShadow:i===3?"0 4px 12px rgba(3,105,161,.35)":"",transition:"all .3s"}}>{n}</div>
              {i<3&&<div style={{width:16,height:2,background:"#bae6fd",borderRadius:2}}/>}
            </div>
          ))}
        </div>

        {/* First + Last name row */}
        <div style={{display:"flex",gap:9,marginBottom:12}}>
          {[{lb:"First Name *",ph:"First",val:firstName,set:setFirst},{lb:"Last Name",ph:"Last",val:lastName,set:setLast}].map(f=>(
            <div key={f.lb} style={{flex:1}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:4,letterSpacing:.4}}>{f.lb}</label>
              <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:10,background:"#fff",overflow:"hidden",transition:"border-color .2s"}}>
                <span style={{padding:"0 8px",fontSize:13,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:40}}>✏️</span>
                <input placeholder={f.ph} value={f.val} onChange={e=>f.set(e.target.value)}
                  style={{flex:1,border:"none",background:"transparent",padding:"10px 9px",fontSize:12,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}}/>
              </div>
            </div>
          ))}
        </div>

        {/* Age */}
        <div style={{marginBottom:12}}>
          <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:4,letterSpacing:.4}}>Age *</label>
          <div style={{display:"flex",alignItems:"center",border:"1.5px solid #e2e8f0",borderRadius:10,background:"#fff",overflow:"hidden"}}>
            <span style={{padding:"0 9px",fontSize:14,background:"#f8fafc",borderRight:"1px solid #e2e8f0",display:"flex",alignItems:"center",minHeight:40}}>🎂</span>
            <input type="number" min="1" max="120" placeholder="Your age in years" value={age} onChange={e=>setAge(e.target.value)}
              style={{flex:1,border:"none",background:"transparent",padding:"10px 11px",fontSize:12,fontFamily:"DM Sans",outline:"none",color:"#0f172a"}}/>
          </div>
        </div>

        {/* Occupation */}
        <div style={{marginBottom:16}}>
          <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:7,letterSpacing:.4}}>Occupation *</label>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {OCCUPATIONS.map(o=>(
              <button key={o} onClick={()=>setOcc(o)}
                style={{border:`1.5px solid ${occ===o?"#0284c7":"#e2e8f0"}`,background:occ===o?"linear-gradient(135deg,#e0f2fe,#bae6fd)":"#f8fafc",color:occ===o?"#0369a1":"#475569",borderRadius:20,padding:"6px 13px",fontFamily:"DM Sans",fontWeight:600,fontSize:11,cursor:"pointer",transition:"all .2s",boxShadow:occ===o?"0 2px 8px rgba(3,105,161,.2)":""}}>
                {o}
              </button>
            ))}
          </div>
        </div>

        {err&&<div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"8px 12px",fontSize:11,color:"#b91c1c",fontFamily:"DM Sans",marginBottom:12,display:"flex",alignItems:"center",gap:6}} className="fu"><span>⚠️</span>{err}</div>}

        <button onClick={save} disabled={saving}
          style={{width:"100%",background:"linear-gradient(135deg,#0c4a6e,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:12,padding:"13px",fontFamily:"Syne",fontWeight:800,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:7,boxShadow:"0 4px 16px rgba(3,105,161,.32)",opacity:saving?.7:1,letterSpacing:.3}} className="hvr">
          {saving?<><span className="spi">⚙️</span> Saving profile…</>:"🚀 Enter AQUAALERT →"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MICROPHONE PERMISSION SCREEN  — shown after location, before language
══════════════════════════════════════════════════════════════════ */
function MicPermissionScreen({onDone}){
  const [st,setSt]=useState("idle"); // idle | requesting | granted | denied
  const req=()=>{
    setSt("requesting");
    if(!("mediaDevices" in navigator&&"getUserMedia" in navigator.mediaDevices)){
      // No API — auto-grant (desktop or unsupported)
      setTimeout(()=>setSt("granted"),1000);
      return;
    }
    navigator.mediaDevices.getUserMedia({audio:true})
      .then(stream=>{stream.getTracks().forEach(t=>t.stop());setSt("granted");})
      .catch(()=>setSt("denied"));
  };
  return(
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"18px 16px",background:"linear-gradient(160deg,#030f1e,#1e0a3d)"}} className="fi">
      <div style={{width:"100%",background:"#fff",borderRadius:20,padding:"22px 16px",boxShadow:"0 24px 60px rgba(0,0,0,.4)"}} className="su">
        <div style={{textAlign:"center",marginBottom:16}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:
            st==="granted"?"linear-gradient(135deg,#16a34a,#15803d)":
            st==="denied"?"linear-gradient(135deg,#dc2626,#b91c1c)":
            "linear-gradient(135deg,#7c3aed,#6d28d9)",
            display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",
            boxShadow:"0 6px 24px rgba(0,0,0,.25)",transition:"background .5s"}} className={st==="requesting"?"mpl":""}>
            <span style={{fontSize:34}}>
              {st==="granted"?"✅":st==="denied"?"🚫":st==="requesting"?"📡":"🎤"}
            </span>
          </div>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:"#0f172a",marginBottom:4}}>
            {st==="granted"?"Microphone Ready!":st==="denied"?"Microphone Blocked":"Enable Microphone"}
          </div>
          <div style={{fontSize:11,color:"#64748b",fontFamily:"DM Sans",lineHeight:1.6}}>
            {st==="idle"&&"AQUAALERT uses voice input so you can describe symptoms by speaking — no typing needed"}
            {st==="requesting"&&"Waiting for browser permission…"}
            {st==="granted"&&"Voice input is enabled. You can now speak your symptoms directly to the app!"}
            {st==="denied"&&"Microphone access was blocked. You can still type symptoms manually. Enable in browser settings anytime."}
          </div>
        </div>
        {st==="idle"&&(
          <div className="fu">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:12}}>
              {[["🎤","Speak Symptoms","No typing needed"],["🌐","16 Languages","Speak in your language"],["⚡","Instant Results","Auto-detects disease"],["🔒","Private","Audio never stored"]].map(([ic,t,d])=>(
                <div key={t} style={{background:"#faf5ff",border:"1px solid #ede9fe",borderRadius:11,padding:"9px",display:"flex",gap:7,alignItems:"flex-start"}}>
                  <span style={{fontSize:18}}>{ic}</span>
                  <div><div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#6d28d9"}}>{t}</div><div style={{fontSize:10,color:"#64748b",marginTop:1}}>{d}</div></div>
                </div>
              ))}
            </div>
            <button onClick={req} style={{width:"100%",background:"linear-gradient(135deg,#7c3aed,#6d28d9)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",marginBottom:8,boxShadow:"0 4px 14px rgba(124,58,237,.35)"}} className="hvr">🎤 Allow Microphone Access</button>
            <button onClick={onDone} style={{width:"100%",background:"transparent",border:"1.5px solid #e2e8f0",color:"#94a3b8",borderRadius:11,padding:9,fontFamily:"DM Sans",fontSize:12,cursor:"pointer"}}>Skip — I'll type instead →</button>
          </div>
        )}
        {st==="requesting"&&(
          <div style={{textAlign:"center",padding:"10px 0"}} className="fi">
            <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:9}}>
              {[0,1,2,3].map(i=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#7c3aed",animation:`blink 1.2s ${i*0.25}s infinite`}}/>)}
            </div>
            <div style={{fontSize:12,color:"#64748b",fontFamily:"DM Sans"}}>Please allow microphone in your browser…</div>
          </div>
        )}
        {(st==="granted"||st==="denied")&&(
          <div className="fu">
            <button onClick={onDone} style={{width:"100%",background:`linear-gradient(135deg,${st==="granted"?"#16a34a,#15803d":"#0369a1,#0284c7"})`,color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",boxShadow:`0 4px 14px rgba(${st==="granted"?"22,163,74":"3,105,161"},.3)`}} className="hvr">
              {st==="granted"?"🚀 Continue to Language →":"Continue →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   LOCATION SCREEN
══════════════════════════════════════════════════════════════════ */
function LocationScreen({user,onLocation}) {
  const [st,setSt]=useState("idle");
  const [coords,setCoords]=useState(null);
  const [addr,setAddr]=useState("");
  const doReq=()=>{
    setSt("loading");
    if(!navigator.geolocation){setTimeout(sim,1500);return;}
    navigator.geolocation.getCurrentPosition(p=>{setCoords({lat:p.coords.latitude.toFixed(4),lng:p.coords.longitude.toFixed(4)});setAddr("Your Location Detected");setSt("success");},()=>sim());
  };
  const sim=()=>{setCoords({lat:"17.3850",lng:"78.4867"});setAddr("Hyderabad, Telangana, India");setSt("success");};
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"18px 16px",background:"linear-gradient(160deg,#030f1e,#063a4a)"}} className="fi">
      <div style={{width:"100%",background:"#fff",borderRadius:20,padding:"20px 16px",boxShadow:"0 24px 60px rgba(0,0,0,.4)"}} className="su">
        <div style={{textAlign:"center",marginBottom:14}}>
          <div style={{width:68,height:68,borderRadius:"50%",background:st==="success"?"linear-gradient(135deg,#16a34a,#15803d)":"linear-gradient(135deg,#0369a1,#0284c7)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 10px",boxShadow:"0 6px 24px rgba(0,0,0,.2)",transition:"background .5s"}} className={st==="loading"?"mpl":""}>
            <span style={{fontSize:32}}>{st==="success"?"✅":st==="loading"?"📡":"📍"}</span>
          </div>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:"#0f172a",marginBottom:3}}>{st==="success"?"Location Confirmed!":"Enable Location Access"}</div>
          <div style={{fontSize:11,color:"#64748b",fontFamily:"DM Sans",lineHeight:1.5}}>
            {st==="idle"&&"AQUAALERT uses your location for personalised health alerts"}
            {st==="loading"&&"Detecting your location…"}
            {st==="success"&&"Location secured. Now choose your language."}
          </div>
        </div>
        {st==="idle"&&(
          <div className="fu">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:11}}>
              {[["🏥","PHC Finder","Nearest health centres"],["🚨","ASHA Alerts","Local health worker alerts"],["💧","Water Alerts","Contamination warnings"],["📊","Outbreak Data","Village disease tracking"]].map(([ic,t,d])=>(
                <div key={t} style={{background:"#f8fafc",border:"1px solid #f1f5f9",borderRadius:11,padding:"9px",display:"flex",gap:7,alignItems:"flex-start"}}>
                  <span style={{fontSize:18}}>{ic}</span>
                  <div><div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0f172a"}}>{t}</div><div style={{fontSize:10,color:"#64748b",marginTop:1}}>{d}</div></div>
                </div>
              ))}
            </div>
            <div style={{background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:9,padding:"8px 11px",fontSize:10,color:"#1e40af",fontFamily:"DM Sans",marginBottom:11,textAlign:"center"}}>🔒 Your exact location is never stored or shared without consent</div>
            <button onClick={doReq} style={{width:"100%",background:"linear-gradient(135deg,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",marginBottom:7,boxShadow:"0 4px 14px rgba(3,105,161,.28)"}} className="hvr">📍 Allow Location Access</button>
            <button onClick={sim} style={{width:"100%",background:"transparent",border:"1.5px solid #e2e8f0",color:"#94a3b8",borderRadius:11,padding:9,fontFamily:"DM Sans",fontSize:12,cursor:"pointer"}}>Skip for now →</button>
          </div>
        )}
        {st==="loading"&&(
          <div style={{textAlign:"center",padding:"14px 0"}} className="fi">
            <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:9}}>
              {[0,1,2,3].map(i=><div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#0284c7",animation:`blink 1.2s ${i*0.25}s infinite`}}/>)}
            </div>
            <div style={{fontSize:12,color:"#64748b",fontFamily:"DM Sans"}}>Communicating with GPS…</div>
          </div>
        )}
        {st==="success"&&(
          <div className="fu">
            <div style={{background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:11,padding:12,marginBottom:11}}>
              {[["📍","Location",addr],["🌐","Coordinates",`${coords?.lat}°N, ${coords?.lng}°E`],["👤","User",`${user.name} (${user.role})`]].map(([ic,lb,vl])=>(
                <div key={lb} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                  <div style={{display:"flex",alignItems:"center",gap:5}}><span style={{fontSize:13}}>{ic}</span><span style={{fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#94a3b8"}}>{lb}</span></div>
                  <span style={{fontSize:11,color:"#0f172a",fontFamily:"DM Sans",fontWeight:600,textAlign:"right",maxWidth:"55%"}}>{vl}</span>
                </div>
              ))}
            </div>
            <button onClick={()=>onLocation(coords,addr)} style={{width:"100%",background:"linear-gradient(135deg,#16a34a,#15803d)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:800,fontSize:13,cursor:"pointer",boxShadow:"0 4px 14px rgba(22,163,74,.28)"}} className="hvr">Choose Your Language →</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   LANGUAGE SELECTOR SCREEN  (appears after location)
══════════════════════════════════════════════════════════════════ */
function LanguageSelector({onSelect}) {
  const [chosen,setChosen]=useState("english");
  const lc=LANG_CONFIG[chosen];
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"linear-gradient(170deg,#030f1e,#0a3d62,#064663)",overflow:"hidden"}} className="fi">
      {/* Header */}
      <div style={{background:"rgba(255,255,255,.06)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(255,255,255,.1)",padding:"16px 16px 12px",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,rgba(56,189,248,.3),rgba(14,165,233,.15))",border:"1px solid rgba(56,189,248,.4)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{fontSize:18}}>💧</span>
          </div>
          <div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#f0f9ff",letterSpacing:2}}>AQUAALERT</div>
            <div style={{fontFamily:"DM Sans",fontSize:9,color:"rgba(255,255,255,.5)"}}>Select your language to continue</div>
          </div>
        </div>
        <div style={{fontFamily:"Syne",fontWeight:700,fontSize:18,color:"#38bdf8"}}>{lc.ui.selectLang}</div>
        <div style={{fontFamily:"DM Sans",fontSize:11,color:"rgba(255,255,255,.55)",marginTop:2}}>{lc.ui.langPrompt}</div>
      </div>

      {/* Language groups */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 12px 0"}}>
        {LANG_GROUPS.map(grp=>(
          <div key={grp.region} style={{marginBottom:14}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"rgba(255,255,255,.4)",letterSpacing:1.5,marginBottom:7,paddingLeft:2}}>{grp.region.toUpperCase()}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {grp.keys.map(k=>{
                const l=LANG_CONFIG[k];
                const isSel=chosen===k;
                return (
                  <button key={k} onClick={()=>setChosen(k)}
                    style={{background:isSel?"linear-gradient(135deg,rgba(56,189,248,.25),rgba(14,165,233,.15))":"rgba(255,255,255,.06)",border:`1.5px solid ${isSel?"rgba(56,189,248,.7)":"rgba(255,255,255,.12)"}`,borderRadius:13,padding:"10px 11px",cursor:"pointer",display:"flex",alignItems:"center",gap:8,transition:"all .2s",boxShadow:isSel?"0 4px 16px rgba(56,189,248,.2)":"none"}}>
                    <span style={{fontSize:18}}>{l.flag}</span>
                    <div style={{textAlign:"left",flex:1,minWidth:0}}>
                      <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:isSel?"#38bdf8":"#e2e8f0"}}>{l.label}</div>
                      <div style={{fontFamily:"DM Sans",fontSize:10,color:"rgba(255,255,255,.45)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.native}</div>
                    </div>
                    {isSel&&<div style={{width:8,height:8,borderRadius:"50%",background:"#38bdf8",flexShrink:0}}/>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div style={{height:80}}/>
      </div>

      {/* Confirm button */}
      <div style={{background:"rgba(3,15,30,.85)",backdropFilter:"blur(12px)",borderTop:"1px solid rgba(255,255,255,.1)",padding:"12px 16px",flexShrink:0}}>
        <div style={{background:"rgba(255,255,255,.06)",borderRadius:12,padding:"10px 12px",display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
          <span style={{fontSize:22}}>{lc.flag}</span>
          <div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#38bdf8"}}>{lc.label} — {lc.native}</div>
            <div style={{fontFamily:"DM Sans",fontSize:10,color:"rgba(255,255,255,.5)"}}>App will run in this language</div>
          </div>
        </div>
        <button onClick={()=>onSelect(chosen)}
          style={{width:"100%",background:"linear-gradient(135deg,#0369a1,#0284c7,#38bdf8)",color:"#fff",border:"none",borderRadius:12,padding:"13px",fontFamily:"Syne",fontWeight:800,fontSize:14,cursor:"pointer",boxShadow:"0 4px 18px rgba(56,189,248,.35)"}} className="hvr">
          {lc.ui.confirm} →
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   AI CHATBOT COMPONENT  (floating bottom-right)
══════════════════════════════════════════════════════════════════ */
function AIChatBot({lang,parentRef}) {
  const lc = LANG_CONFIG[lang]||LANG_CONFIG.english;
  const t  = lc.ui;
  const [open,setOpen]    = useState(false);
  const [msgs,setMsgs]    = useState([{role:"ai",text:`👋 ${t.welcome}! I'm your AQUAALERT AI assistant. Ask me about any disease, symptoms, diet, or water safety.`}]);
  const [input,setInput]  = useState("");
  const [typing,setTyping]= useState(false);
  const [speaking,setSpk] = useState(false);
  const [listening,setLis]= useState(false);
  const endRef = useRef(null);
  const recRef = useRef(null);

  useEffect(()=>{ if(open) endRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs,open]);

  const getAIResponse = (q) => {
    const ql = q.toLowerCase();
    // Disease lookup
    const match = DB.find(d=>ql.includes(d.name.toLowerCase())||ql.includes(d.key));
    if(match) return `**${match.icon} ${match.name}**\n\n🩺 **Symptoms:** ${match.symptoms.join(", ")}\n\n✅ **Eat:** ${match.allowed.slice(0,4).join(", ")}\n\n❌ **Avoid:** ${match.avoid.slice(0,3).join(", ")}\n\n💡 **Goal:** ${match.goal}`;
    if(ql.includes("water")||ql.includes("boil")) return "💧 **Water Safety:** Boil water for 20 minutes before drinking. Store in a clean, sealed container. Wash hands before handling water. Report contamination to your ASHA worker immediately.";
    if(ql.includes("108")||ql.includes("emergency")) return "🚨 **Emergency:** Call **108** immediately for free ambulance service available 24/7 across India. Also alert your nearest ASHA worker.";
    if(ql.includes("asha")) return "👩‍⚕️ **ASHA Workers** are your village health champions. They provide free medicines, health advice, and can arrange emergency transport. Contact your local PHC for ASHA details.";
    if(ql.includes("diet")||ql.includes("food")||ql.includes("eat")) return "🥗 **General Diet Advice:**\n• Drink clean boiled water\n• Eat fresh fruits and vegetables\n• Avoid fried and spicy foods\n• Use ORS for dehydration\n• Eat small frequent meals when sick";
    if(ql.includes("symptom")||ql.includes("sick")||ql.includes("fever")) return "🌡️ **Common Symptoms Guide:**\n• Fever + Headache → Possible Typhoid\n• Yellow Eyes + Dark Urine → Possible Hepatitis\n• Rice-water Stool → Possible Cholera\n• Bloody Diarrhea → Possible Dysentery\n\nUse the Symptom Checker for detailed analysis.";
    if(ql.includes("prevent")||ql.includes("avoid disease")) return "🛡️ **Prevention Tips:**\n• Always drink boiled water\n• Wash hands with soap 5 times daily\n• Use proper sanitation facilities\n• Eat freshly cooked food\n• Report sick animals to authorities\n• Get vaccinated at the PHC";
    return `I can help you with information about 16 waterborne and related diseases, dietary advice, water safety, and emergency contacts. Try asking about a specific disease like "cholera" or "typhoid", or ask about symptoms, diet, or water safety tips.`;
  };

  const send = (txt) => {
    const q = (txt||input).trim();
    if(!q) return;
    setInput("");
    setMsgs(m=>[...m,{role:"user",text:q}]);
    setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      const resp=getAIResponse(q);
      setMsgs(m=>[...m,{role:"ai",text:resp}]);
    },1100+Math.random()*600);
  };

  const speakMsg = (text) => {
    const clean=text.replace(/\*\*/g,"").replace(/[#•\n]/g," ");
    window.speechSynthesis?.cancel();
    setSpk(true);
    const u=new SpeechSynthesisUtterance(clean);
    u.lang=lc.tts; u.rate=0.9;
    u.onend=()=>setSpk(false);
    window.speechSynthesis?.speak(u);
  };

  const startVoice = () => {
    if(!("webkitSpeechRecognition" in window||"SpeechRecognition" in window)){
      setInput("Voice not supported on this browser");return;
    }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    const rec=new SR(); recRef.current=rec;
    rec.lang=lc.tts; rec.interimResults=false;
    rec.onstart=()=>setLis(true);
    rec.onresult=e=>{const t=e.results[0][0].transcript;setInput(t);setLis(false);};
    rec.onerror=()=>setLis(false); rec.onend=()=>setLis(false);
    rec.start();
  };

  const QUICK_Q = ["What is Cholera?","Water safety tips","Emergency 108","Typhoid diet","Prevent diseases"];

  return (
    <>
      {/* Floating button — bottom-right */}
      {!open&&(
        <button onClick={()=>setOpen(true)}
          style={{position:"absolute",bottom:58,right:10,width:48,height:48,borderRadius:"50%",background:"linear-gradient(135deg,#0369a1,#0284c7,#38bdf8)",border:"2px solid rgba(255,255,255,.3)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 6px 20px rgba(3,105,161,.45)",zIndex:40,transition:"all .2s"}}
          className="hvr mpl">
          <span style={{fontSize:22}}>🤖</span>
        </button>
      )}

      {/* Chat panel */}
      {open&&(
        <div style={{position:"absolute",bottom:56,right:6,left:6,top:56,background:"#fff",borderRadius:18,boxShadow:"0 24px 60px rgba(0,0,0,.35)",display:"flex",flexDirection:"column",zIndex:45,overflow:"hidden",border:"1px solid #e2e8f0"}} className="su">
          {/* Chat header */}
          <div style={{background:"linear-gradient(135deg,#0c4a6e,#0369a1,#0284c7)",padding:"11px 13px",display:"flex",alignItems:"center",gap:9,flexShrink:0}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:"rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <span style={{fontSize:18}}>🤖</span>
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>{t.chatTitle}</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans"}}>16 diseases · {lc.label} · Powered by AQUAALERT AI</div>
            </div>
            <button onClick={()=>setOpen(false)} style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:26,height:26,borderRadius:"50%",cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>

          {/* Messages */}
          <div style={{flex:1,overflowY:"auto",padding:"10px 11px",background:"#f8fafc",display:"flex",flexDirection:"column",gap:8}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:"flex",flexDirection:m.role==="user"?"row-reverse":"row",gap:6,alignItems:"flex-end"}} className="chat-bubble">
                {m.role==="ai"&&<div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#0369a1,#0284c7)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginBottom:2}}><span style={{fontSize:13}}>🤖</span></div>}
                <div style={{maxWidth:"80%"}}>
                  <div style={{background:m.role==="user"?"linear-gradient(135deg,#0369a1,#0284c7)":"#fff",color:m.role==="user"?"#fff":"#0f172a",borderRadius:m.role==="user"?"14px 14px 4px 14px":"4px 14px 14px 14px",padding:"8px 11px",fontSize:11,fontFamily:"DM Sans",lineHeight:1.55,boxShadow:"0 2px 8px rgba(0,0,0,.07)",whiteSpace:"pre-line",border:m.role==="ai"?"1px solid #e2e8f0":"none"}}>
                    {m.text.replace(/\*\*/g,"")}
                  </div>
                  {m.role==="ai"&&<button onClick={()=>speakMsg(m.text)} style={{background:"none",border:"none",cursor:"pointer",fontSize:9,color:"#94a3b8",marginTop:3,fontFamily:"DM Sans",padding:"0 2px"}}>{speaking?"🔊 Speaking…":"🔊 Listen"}</button>}
                </div>
              </div>
            ))}
            {typing&&(
              <div style={{display:"flex",gap:6,alignItems:"flex-end"}} className="chat-bubble">
                <div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#0369a1,#0284c7)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{fontSize:13}}>🤖</span></div>
                <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:"4px 14px 14px 14px",padding:"10px 14px",boxShadow:"0 2px 8px rgba(0,0,0,.07)"}}>
                  <span className="dot1"/><span className="dot2"/><span className="dot3"/>
                </div>
              </div>
            )}
            <div ref={endRef}/>
          </div>

          {/* Quick questions */}
          <div style={{padding:"6px 10px",borderTop:"1px solid #f1f5f9",display:"flex",gap:4,overflowX:"auto",background:"#fff",flexShrink:0}}>
            {QUICK_Q.map(q=>(
              <button key={q} onClick={()=>send(q)}
                style={{border:"1px solid #e2e8f0",background:"#f8fafc",borderRadius:20,padding:"3px 8px",fontSize:9,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"DM Sans",color:"#475569",transition:"all .2s"}}>
                {q}
              </button>
            ))}
          </div>

          {/* Input row */}
          <div style={{padding:"8px 10px",borderTop:"1px solid #e2e8f0",display:"flex",gap:6,alignItems:"center",background:"#fff",flexShrink:0}}>
            <button onClick={startVoice}
              style={{width:34,height:34,borderRadius:"50%",background:listening?"#dc2626":"linear-gradient(135deg,#0369a1,#0284c7)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:"0 2px 8px rgba(3,105,161,.3)",transition:"background .3s"}}>
              <span style={{fontSize:15}}>{listening?"⏹️":"🎤"}</span>
            </button>
            <input
              style={{flex:1,border:"1.5px solid #e2e8f0",borderRadius:20,padding:"8px 12px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#f8fafc",color:"#0f172a"}}
              placeholder={t.chatPlaceholder}
              value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&send()}/>
            <button onClick={()=>send()}
              style={{width:34,height:34,borderRadius:"50%",background:input.trim()?"linear-gradient(135deg,#0369a1,#0284c7)":"#e2e8f0",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}}>
              <span style={{fontSize:15}}>➤</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════
   DIET LIBRARY TAB
══════════════════════════════════════════════════════════════════ */
function DietLibrary({lang}) {
  const lc = LANG_CONFIG[lang]||LANG_CONFIG.english;
  const t  = lc.ui;
  const [search,setSearch] = useState("");
  const [expanded,setExp]  = useState(null);
  const [activeCat,setAc]  = useState("all");
  const cats = [...new Set(DB.map(d=>d.cat))];
  const filtered = DB.filter(d=>{
    const q=search.toLowerCase();
    if(q) return d.name.toLowerCase().includes(q)||d.symptoms.some(s=>s.toLowerCase().includes(q))||d.allowed.some(a=>a.toLowerCase().includes(q));
    if(activeCat!=="all") return d.cat===activeCat;
    return true;
  });
  return (
    <div style={{flex:1,overflowY:"auto",background:"#f1f5f9"}}>
      <div style={{background:"linear-gradient(135deg,#0369a1,#0284c7)",padding:"13px 13px 11px",flexShrink:0}}>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:18,color:"#fff"}}>{t.diet}</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.7)",fontFamily:"DM Sans",marginTop:2}}>{DB.length} conditions · Tap any card to expand</div>
      </div>
      <div style={{padding:"10px 12px 0"}}>
        <div style={{display:"flex",alignItems:"center",background:"#fff",border:"1.5px solid #e2e8f0",borderRadius:11,padding:"7px 11px",marginBottom:9,transition:"all .2s"}}>
          <span style={{fontSize:13,marginRight:6}}>🔍</span>
          <input style={{flex:1,border:"none",outline:"none",fontSize:12,fontFamily:"DM Sans",background:"transparent",color:"#0f172a"}} placeholder="Search disease, symptom or food…" value={search} onChange={e=>{setSearch(e.target.value);setAc("all");}}/>
          {search&&<button onClick={()=>setSearch("")} style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:"#94a3b8"}}>✕</button>}
        </div>
        {!search&&(
          <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
            <button onClick={()=>setAc("all")} style={{border:`1.5px solid ${activeCat==="all"?"#0369a1":"#e2e8f0"}`,background:activeCat==="all"?"#0369a1":"#f8fafc",color:activeCat==="all"?"#fff":"#475569",borderRadius:20,padding:"3px 9px",fontSize:9,fontFamily:"Syne",fontWeight:700,cursor:"pointer",transition:"all .2s",whiteSpace:"nowrap"}}>All ({DB.length})</button>
            {cats.map(c=>(
              <button key={c} onClick={()=>setAc(c)} style={{border:`1.5px solid ${activeCat===c?"#0369a1":"#e2e8f0"}`,background:activeCat===c?"#0369a1":"#f8fafc",color:activeCat===c?"#fff":"#475569",borderRadius:20,padding:"3px 9px",fontSize:9,fontFamily:"Syne",fontWeight:700,cursor:"pointer",transition:"all .2s",whiteSpace:"nowrap"}}>{c.split(" ").slice(0,2).join(" ")} ({DB.filter(d=>d.cat===c).length})</button>
            ))}
          </div>
        )}
        {filtered.length===0&&<div style={{textAlign:"center",padding:"24px 0",color:"#94a3b8",fontFamily:"DM Sans",fontSize:12}}>No results for "{search}"</div>}
        {filtered.map(d=>{
          const open=expanded===d.key;
          return (
            <div key={d.key} style={{background:"#fff",borderRadius:11,marginBottom:7,border:"1px solid #e2e8f0",borderLeft:`4px solid ${d.catC}`,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,.04)",transition:"all .22s"}} className="cdh">
              <button onClick={()=>setExp(open?null:d.key)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",padding:"10px 12px",display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:20,minWidth:26}}>{d.icon}</span>
                <div style={{flex:1,textAlign:"left"}}>
                  <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:d.catC}}>{d.name}</div>
                  <div style={{fontSize:10,color:"#64748b",fontFamily:"DM Sans",marginTop:1}}>💡 {d.goal}</div>
                </div>
                <div style={{fontSize:15,color:"#94a3b8",transition:"transform .22s",transform:open?"rotate(180deg)":"none",lineHeight:1}}>▾</div>
              </button>
              {open&&(
                <div style={{borderTop:"1px solid #f1f5f9",padding:"10px 12px 12px"}} className="fu">
                  <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:5,letterSpacing:.4}}>🩺 {t.symptoms.toUpperCase()}</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:11}}>{d.symptoms.map(s=><span key={s} style={{background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:20,padding:"2px 8px",fontSize:9,color:"#475569",fontFamily:"DM Sans"}}>{s}</span>)}</div>
                  <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",marginBottom:5,letterSpacing:.3}}>💡 {t.goal.toUpperCase()}</div>
                  <div style={{background:"#f0f9ff",borderRadius:8,padding:"7px 10px",fontSize:10,color:"#0369a1",fontFamily:"DM Sans",marginBottom:10}}>{d.goal}</div>
                  <div style={{display:"flex",gap:8}}>
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,fontWeight:700,color:"#15803d",marginBottom:5,fontFamily:"Syne",letterSpacing:.3}}>✅ {t.allowed.toUpperCase()}</div>
                      {d.allowed.map(f=><div key={f} className="ch" style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:7,padding:"4px 8px",fontSize:10,color:"#15803d",fontWeight:600,marginBottom:3,transition:"background .2s",cursor:"default"}}>✓ {f}</div>)}
                    </div>
                    <div style={{width:1,background:"#f1f5f9",flexShrink:0}}/>
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,fontWeight:700,color:"#b91c1c",marginBottom:5,fontFamily:"Syne",letterSpacing:.3}}>❌ {t.avoid.toUpperCase()}</div>
                      {d.avoid.map(f=><div key={f} className="ca" style={{background:"#fff1f2",border:"1px solid #fecdd3",borderRadius:7,padding:"4px 8px",fontSize:10,color:"#b91c1c",fontWeight:600,marginBottom:3,transition:"background .2s",cursor:"default"}}>✗ {f}</div>)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div style={{height:12}}/>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   COMMUNITY MONITOR  (ASHA only)
══════════════════════════════════════════════════════════════════ */
function CommunityMonitor({lang,location}) {
  const lc = LANG_CONFIG[lang]||LANG_CONFIG.english;
  const t  = lc.ui;
  const [patients,setPat] = useState(PATIENTS_INIT);
  const [broadcast,setBc] = useState(false);
  const [waterRpt,setWr]  = useState(false);
  const [addOpen,setAo]   = useState(false);
  const [newName,setNn]   = useState("");
  const [newDis,setNd]    = useState("Typhoid Fever");
  const [newSt,setNs]     = useState("Stable");
  const [filter,setFt]    = useState("all");

  const save=()=>{
    if(!newName.trim())return;
    const dc=DB.find(d=>d.name===newDis)||DB[1];
    setPat(p=>[{id:Date.now(),name:newName,disease:newDis,status:newSt,days:1,age:"—",ward:"Ward ?",color:dc.catC},...p]);
    setNn("");setAo(false);
  };
  const filtered=filter==="all"?patients:patients.filter(p=>p.status===filter);
  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <div style={{background:"linear-gradient(135deg,#0f766e,#0369a1)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}}>
        <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:16,color:"#fff"}}>{t.community}</div><div style={{fontSize:9,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans",marginTop:2}}>📍 {location?.address}</div></div>
        <button onClick={()=>window.location.href="tel:108"} style={{background:"#dc2626",color:"#fff",border:"none",borderRadius:20,padding:"6px 12px",fontFamily:"Syne",fontWeight:800,fontSize:11,cursor:"pointer"}}>🚨 108</button>
      </div>
      <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"10px 0 20px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:6,padding:"0 12px",marginBottom:10}}>
          {[{v:patients.length,l:"Active Cases",bg:"#fff7ed",bc:"#fb923c",vc:"#ea580c"},{v:"3",l:"Water Reports",bg:"#fef2f2",bc:"#f87171",vc:"#dc2626"},{v:patients.filter(p=>p.status==="Critical").length,l:"Critical",bg:"#fef2f2",bc:"#f87171",vc:"#dc2626"},{v:"85%",l:"Recovery",bg:"#f0fdf4",bc:"#4ade80",vc:"#16a34a"}].map(s=>(
            <div key={s.l} style={{background:s.bg,border:`1.5px solid ${s.bc}`,borderRadius:10,padding:"8px 4px",textAlign:"center"}}>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:s.vc}}>{s.v}</div>
              <div style={{fontSize:8,color:"#64748b",fontWeight:600,lineHeight:1.3}}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:11,margin:"0 12px 9px",padding:"10px 12px",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:18}}>⚠️</span>
          <div style={{flex:1}}><div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#92400e"}}>Unsafe water reported in your area</div><div style={{fontSize:10,color:"#b45309",marginTop:1}}>Use boiled water only</div></div>
          <button onClick={()=>{setWr(true);setTimeout(()=>setWr(false),3000)}} style={{background:waterRpt?"#16a34a":"#d97706",color:"#fff",border:"none",borderRadius:9,padding:"5px 9px",fontFamily:"Syne",fontWeight:700,fontSize:10,cursor:"pointer",transition:"background .3s"}}>{waterRpt?"✓ Sent":"REPORT"}</button>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"0 12px 8px"}}>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
            {["all","Critical","Recovering","Stable","Recovered"].map(s=>(
              <button key={s} onClick={()=>setFt(s)} style={{border:"1px solid #e2e8f0",background:filter===s?"#0369a1":"#fff",color:filter===s?"#fff":"#64748b",borderRadius:20,padding:"3px 7px",fontSize:9,fontFamily:"Syne",fontWeight:700,cursor:"pointer",transition:"all .2s"}}>{s==="all"?"All":s}</button>
            ))}
          </div>
          <button onClick={()=>setAo(p=>!p)} style={{background:"#0f766e",color:"#fff",border:"none",borderRadius:8,padding:"5px 9px",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:"Syne"}}>{addOpen?"✕":"+ Add"}</button>
        </div>
        {addOpen&&(
          <div style={{background:"#f0fdfa",border:"1px solid #99f6e4",borderRadius:11,padding:11,margin:"0 12px 9px"}} className="fu">
            <input placeholder="Patient name" value={newName} onChange={e=>setNn(e.target.value)} style={{width:"100%",border:"1.5px solid #e2e8f0",borderRadius:8,padding:"7px 10px",fontSize:12,fontFamily:"DM Sans",marginBottom:7,outline:"none"}}/>
            <div style={{display:"flex",gap:7,marginBottom:7}}>
              <select value={newDis} onChange={e=>setNd(e.target.value)} style={{flex:1,border:"1.5px solid #e2e8f0",borderRadius:8,padding:"7px 10px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#fff"}}>
                {DB.map(d=><option key={d.key}>{d.name}</option>)}
              </select>
              <select value={newSt} onChange={e=>setNs(e.target.value)} style={{flex:1,border:"1.5px solid #e2e8f0",borderRadius:8,padding:"7px 10px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#fff"}}>
                {["Stable","Recovering","Critical","Recovered"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={save} style={{width:"100%",background:"#0f766e",color:"#fff",border:"none",borderRadius:8,padding:9,fontFamily:"Syne",fontWeight:700,cursor:"pointer",fontSize:12}}>Save Patient Record</button>
          </div>
        )}
        <div style={{padding:"0 12px"}}>
          {filtered.map((p,i)=>(
            <div key={p.id||i} style={{background:"#fff",borderRadius:11,padding:"9px 11px",display:"flex",alignItems:"center",gap:9,marginBottom:6,border:"1px solid #e2e8f0",boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
              <div style={{width:34,height:34,borderRadius:"50%",background:p.color||"#0369a1",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:14,flexShrink:0}}>{p.name[0]}</div>
              <div style={{flex:1}}><div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:"#0f172a"}}>{p.name}</div><div style={{fontSize:10,color:"#64748b",marginTop:2}}>{p.disease} · Age {p.age} · {p.ward}</div></div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                <div style={{...(STATUS_S[p.status]||STATUS_S.Stable),borderRadius:20,padding:"2px 7px",fontSize:9,fontFamily:"Syne",fontWeight:700,background:(STATUS_S[p.status]||STATUS_S.Stable).bg,color:(STATUS_S[p.status]||STATUS_S.Stable).c}}>{p.status}</div>
                <div style={{fontSize:9,color:"#94a3b8",fontWeight:600}}>Day {p.days}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{padding:"8px 12px 4px"}}>
          <button onClick={()=>{setBc(true);setTimeout(()=>setBc(false),3000)}} style={{width:"100%",background:broadcast?"#16a34a":"#0f766e",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer",transition:"background .3s",marginBottom:7}} className="hvr">{broadcast?"✅ Alert Broadcast to Village!":"📢 Broadcast Health Alert to Village"}</button>
          <button onClick={()=>window.location.href="tel:108"} style={{width:"100%",background:"linear-gradient(135deg,#dc2626,#b91c1c)",color:"#fff",border:"none",borderRadius:11,padding:"12px 16px",display:"flex",alignItems:"center",justifyContent:"center",gap:10,cursor:"pointer",boxShadow:"0 4px 14px rgba(220,38,38,.35)"}} className="hvr">
            <span style={{fontSize:20}}>🚑</span><span style={{fontFamily:"Syne",fontWeight:800,fontSize:13}}>{t.emergency}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MEDICINE REMINDER WIDGET
══════════════════════════════════════════════════════════════════ */
const FREQ_OPTS=["Once daily","Twice daily","Three times daily","Every 8 hours","Every 6 hours","As needed"];
const MEAL_OPTS=["Before meal","After meal","With meal","Bedtime","Morning empty stomach"];

function MedicineReminder(){
  const [meds,setMeds]=useState([
    {id:1,name:"ORS Sachet",dose:"1 packet",time:"08:00",freq:"Twice daily",meal:"After meal",active:true,notified:false},
    {id:2,name:"Zinc Tablet",dose:"20mg",time:"13:00",freq:"Once daily",meal:"After meal",active:true,notified:false},
  ]);
  const [showAdd,setShowAdd]=useState(false);
  const [nm,setNm]=useState(""); const [dose,setDose]=useState(""); const [rtime,setRtime]=useState("08:00");
  const [freq,setFreq]=useState(FREQ_OPTS[0]); const [meal,setMeal]=useState(MEAL_OPTS[0]);
  const [err,setErr]=useState("");
  const [now,setNow]=useState(new Date());

  useEffect(()=>{
    const iv=setInterval(()=>setNow(new Date()),30000);
    return()=>clearInterval(iv);
  },[]);

  // Check for due reminders
  useEffect(()=>{
    const hhmm=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    meds.forEach(m=>{
      if(m.active&&m.time===hhmm&&!m.notified){
        // Try browser notification
        if("Notification" in window&&Notification.permission==="granted"){
          new Notification(`💊 Medicine Reminder`,{body:`Time to take ${m.name} — ${m.dose}\n${m.meal}`,icon:"💊"});
        }
        // In-app toast flash
        setMeds(prev=>prev.map(x=>x.id===m.id?{...x,notified:true}:x));
        setTimeout(()=>setMeds(prev=>prev.map(x=>x.id===m.id?{...x,notified:false}:x)),60000);
      }
    });
  },[now,meds]);

  const reqNotif=()=>{
    if("Notification" in window&&Notification.permission==="default"){
      Notification.requestPermission();
    }
  };

  const addMed=()=>{
    if(!nm.trim()){setErr("Medicine name is required.");return;}
    if(!dose.trim()){setErr("Dose is required.");return;}
    setErr("");
    setMeds(p=>[...p,{id:Date.now(),name:nm.trim(),dose:dose.trim(),time:rtime,freq,meal,active:true,notified:false}]);
    setNm("");setDose("");setRtime("08:00");setFreq(FREQ_OPTS[0]);setMeal(MEAL_OPTS[0]);setShowAdd(false);
  };

  const toggle=(id)=>setMeds(p=>p.map(m=>m.id===id?{...m,active:!m.active}:m));
  const remove=(id)=>setMeds(p=>p.filter(m=>m.id!==id));

  const hhmm=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const dueSoon=(t)=>{
    const [mh,mm]=t.split(":").map(Number);
    const diff=(mh*60+mm)-(now.getHours()*60+now.getMinutes());
    return diff>=0&&diff<=30;
  };

  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11,boxShadow:"0 2px 8px rgba(0,0,0,.05)"}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#7c3aed,#6d28d9)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:20}}>💊</span>
          <div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Medicine Reminder</div>
            <div style={{fontSize:9,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans"}}>Tap bell icon for notifications</div>
          </div>
        </div>
        <div style={{display:"flex",gap:6}}>
          <button onClick={reqNotif} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>🔔 Allow</button>
          <button onClick={()=>setShowAdd(p=>!p)} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>{showAdd?"✕":"+ Add"}</button>
        </div>
      </div>

      {/* Add form */}
      {showAdd&&(
        <div style={{background:"#faf5ff",borderBottom:"1px solid #ede9fe",padding:"11px 13px"}} className="fu">
          <div style={{display:"flex",gap:8,marginBottom:8}}>
            <div style={{flex:2}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#6d28d9",marginBottom:3,letterSpacing:.3}}>MEDICINE NAME *</label>
              <input value={nm} onChange={e=>setNm(e.target.value)} placeholder="e.g. Paracetamol"
                style={{width:"100%",border:"1.5px solid #ddd6fe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#fff"}}/>
            </div>
            <div style={{flex:1}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#6d28d9",marginBottom:3,letterSpacing:.3}}>DOSE *</label>
              <input value={dose} onChange={e=>setDose(e.target.value)} placeholder="500mg"
                style={{width:"100%",border:"1.5px solid #ddd6fe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#fff"}}/>
            </div>
          </div>
          <div style={{display:"flex",gap:8,marginBottom:8}}>
            <div style={{flex:1}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#6d28d9",marginBottom:3,letterSpacing:.3}}>TIME</label>
              <input type="time" value={rtime} onChange={e=>setRtime(e.target.value)}
                style={{width:"100%",border:"1.5px solid #ddd6fe",borderRadius:8,padding:"6px 8px",fontSize:11,fontFamily:"DM Sans",outline:"none",background:"#fff"}}/>
            </div>
            <div style={{flex:1.5}}>
              <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#6d28d9",marginBottom:3,letterSpacing:.3}}>FREQUENCY</label>
              <select value={freq} onChange={e=>setFreq(e.target.value)}
                style={{width:"100%",border:"1.5px solid #ddd6fe",borderRadius:8,padding:"6px 8px",fontSize:10,fontFamily:"DM Sans",outline:"none",background:"#fff"}}>
                {FREQ_OPTS.map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div style={{marginBottom:8}}>
            <label style={{display:"block",fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#6d28d9",marginBottom:3,letterSpacing:.3}}>MEAL TIMING</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {MEAL_OPTS.map(o=>(
                <button key={o} onClick={()=>setMeal(o)}
                  style={{border:`1.5px solid ${meal===o?"#7c3aed":"#e2e8f0"}`,background:meal===o?"#ede9fe":"#f8fafc",color:meal===o?"#6d28d9":"#475569",borderRadius:20,padding:"3px 8px",fontSize:9,fontFamily:"DM Sans",fontWeight:600,cursor:"pointer",transition:"all .2s"}}>
                  {o}
                </button>
              ))}
            </div>
          </div>
          {err&&<div style={{fontSize:10,color:"#b91c1c",marginBottom:6,fontFamily:"DM Sans"}}>⚠️ {err}</div>}
          <button onClick={addMed}
            style={{width:"100%",background:"linear-gradient(135deg,#7c3aed,#6d28d9)",color:"#fff",border:"none",borderRadius:9,padding:"9px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer"}}>
            💊 Add Reminder
          </button>
        </div>
      )}

      {/* Medicine list */}
      <div style={{padding:"8px 12px 10px"}}>
        {meds.length===0&&<div style={{textAlign:"center",padding:"14px 0",color:"#94a3b8",fontFamily:"DM Sans",fontSize:12}}>No medicines added yet. Tap + Add to start.</div>}
        {meds.map(m=>(
          <div key={m.id} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 10px",background:m.notified?"#faf5ff":m.active?"#fff":"#f8fafc",borderRadius:10,marginBottom:5,border:`1px solid ${m.notified?"#c4b5fd":dueSoon(m.time)&&m.active?"#f59e0b":"#f1f5f9"}`,boxShadow:m.notified?"0 0 0 2px rgba(124,58,237,.25)":"none",transition:"all .3s"}}>
            <span style={{fontSize:20}}>{m.active?"💊":"🚫"}</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:m.active?"#0f172a":"#94a3b8"}}>{m.name}</div>
              <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginTop:1}}>{m.dose} · {m.time} · {m.freq}</div>
              <div style={{fontSize:9,color:"#6d28d9",fontFamily:"DM Sans"}}>{m.meal}</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
              {m.notified&&<div style={{background:"#7c3aed",color:"#fff",borderRadius:20,padding:"2px 8px",fontSize:8,fontFamily:"Syne",fontWeight:700}} className="mpl">⏰ DUE NOW!</div>}
              {dueSoon(m.time)&&m.active&&!m.notified&&<div style={{background:"#fef3c7",color:"#92400e",borderRadius:20,padding:"2px 7px",fontSize:8,fontFamily:"Syne",fontWeight:700}}>Due soon</div>}
              <div style={{display:"flex",gap:4}}>
                <button onClick={()=>toggle(m.id)} style={{background:m.active?"#dcfce7":"#fee2e2",border:"none",borderRadius:6,padding:"3px 7px",fontSize:9,cursor:"pointer",fontFamily:"Syne",fontWeight:700,color:m.active?"#16a34a":"#dc2626"}}>{m.active?"ON":"OFF"}</button>
                <button onClick={()=>remove(m.id)} style={{background:"#fee2e2",border:"none",borderRadius:6,padding:"3px 6px",fontSize:10,cursor:"pointer"}}>🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   NEARBY DISEASE ALERT WIDGET
══════════════════════════════════════════════════════════════════ */
const DEMO_ALERTS=[
  {id:1,disease:"Cholera",icon:"🦠",level:"HIGH",cases:12,dist:"0.8 km",ward:"Ward 3",tip:"Drink only boiled water. Avoid street food.",color:"#dc2626",bg:"#fef2f2",border:"#fca5a5"},
  {id:2,disease:"Typhoid",icon:"🌡️",level:"MEDIUM",cases:5,dist:"1.4 km",ward:"Ward 5",tip:"Wash hands before eating. Eat freshly cooked food.",color:"#d97706",bg:"#fffbeb",border:"#fde68a"},
  {id:3,disease:"Conjunctivitis",icon:"👁️",level:"LOW",cases:8,dist:"2.1 km",ward:"Ward 1",tip:"Avoid touching eyes. Do not share towels or glasses.",color:"#0369a1",bg:"#eff6ff",border:"#bfdbfe"},
];
const LEVEL_BADGE={HIGH:{bg:"#dc2626",c:"#fff"},MEDIUM:{bg:"#f59e0b",c:"#fff"},LOW:{bg:"#0369a1",c:"#fff"}};

function NearbyDiseaseAlert({location}){
  const [expanded,setExp]=useState(null);
  const [refreshing,setRef]=useState(false);
  const [alerts,setAlerts]=useState(DEMO_ALERTS);
  const refresh=()=>{setRef(true);setTimeout(()=>setRef(false),1500);};

  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11,boxShadow:"0 2px 8px rgba(0,0,0,.05)"}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#dc2626,#b91c1c)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:20}} className={refreshing?"mpl":""}>📡</span>
          <div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Nearby Disease Alerts</div>
            <div style={{fontSize:9,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans"}}>📍 {location?.address||"Your Location"}</div>
          </div>
        </div>
        <button onClick={refresh} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>
          {refreshing?"⏳…":"🔄 Refresh"}
        </button>
      </div>

      {/* Alert cards */}
      <div style={{padding:"8px 12px 10px"}}>
        <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginBottom:7}}>
          ⚠️ Active disease reports within 5km of your area — {new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"})}
        </div>
        {alerts.map(a=>(
          <div key={a.id} style={{background:a.bg,border:`1px solid ${a.border}`,borderRadius:11,padding:"9px 11px",marginBottom:6,cursor:"pointer",transition:"all .2s"}} onClick={()=>setExp(expanded===a.id?null:a.id)} className="cdh">
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:22}}>{a.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:a.color}}>{a.disease}</div>
                <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginTop:1}}>
                  📍 {a.dist} away · {a.ward} · {a.cases} reported cases
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                <div style={{...LEVEL_BADGE[a.level],borderRadius:20,padding:"2px 8px",fontSize:8,fontFamily:"Syne",fontWeight:700,background:LEVEL_BADGE[a.level].bg,color:LEVEL_BADGE[a.level].c}}>
                  {a.level} RISK
                </div>
                <span style={{fontSize:9,color:"#94a3b8"}}>{expanded===a.id?"▲":"▼"}</span>
              </div>
            </div>
            {expanded===a.id&&(
              <div style={{marginTop:8,paddingTop:8,borderTop:`1px solid ${a.border}`}} className="fu">
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:10,color:a.color,marginBottom:4}}>💡 Precautions</div>
                <div style={{fontSize:11,color:"#374151",fontFamily:"DM Sans",lineHeight:1.6,marginBottom:8}}>{a.tip}</div>
                <div style={{display:"flex",gap:6}}>
                  <button onClick={e=>{e.stopPropagation();window.location.href="tel:108";}} style={{background:a.color,color:"#fff",border:"none",borderRadius:7,padding:"5px 10px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>🚨 Call 108</button>
                  <button onClick={e=>{e.stopPropagation();setExp(null);}} style={{background:"#f1f5f9",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:7,padding:"5px 10px",fontSize:10,fontFamily:"DM Sans",cursor:"pointer"}}>Dismiss</button>
                </div>
              </div>
            )}
          </div>
        ))}
        <div style={{textAlign:"center",fontSize:9,color:"#94a3b8",fontFamily:"DM Sans",marginTop:4}}>Data updates every 6 hours · Tap any alert for precautions</div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PROFILE DRAWER  — slides in from left when avatar is tapped
══════════════════════════════════════════════════════════════════ */
function ProfileDrawer({user,location,lang,onChangeLang,onLogout,onClose}){
  const lc = LANG_CONFIG[lang]||LANG_CONFIG.english;
  const t  = lc.ui;
  const fullName = [user.firstName,user.lastName].filter(Boolean).join(" ")||user.name||"User";
  const initials = ((user.firstName||"").charAt(0)+(user.lastName||"").charAt(0)).toUpperCase()||fullName.charAt(0).toUpperCase();
  const ACCENT_COLORS=["#0369a1","#7c3aed","#0f766e","#d97706","#dc2626","#0891b2"];
  const avatarColor = ACCENT_COLORS[(fullName.charCodeAt(0)||65)%ACCENT_COLORS.length];

  const INFO=[
    {ic:"👤", lb:"Full Name",   val:fullName},
    {ic:"📧", lb:"Email",       val:user.email||"—"},
    {ic:"🎂", lb:"Age",         val:user.age?`${user.age} years`:"—"},
    {ic:"💼", lb:"Occupation",  val:user.occupation||"—"},
    {ic:"📍", lb:"Location",    val:location?.address||"—"},
    {ic:"🌐", lb:"Language",    val:`${lc.flag} ${lc.label} (${lc.native})`},
    {ic:"🩺", lb:"Role",        val:user.role==="asha"?"ASHA Worker 👩‍⚕️":"Patient / Family 🧑"},
  ];

  const QUICK_LANGS=["english","hindi","telugu","tamil","malayalam","kannada"];

  return(
    <div style={{position:"absolute",inset:0,zIndex:70,display:"flex"}} className="fi" onClick={onClose}>
      {/* ── Drawer panel ── */}
      <div style={{width:"82%",maxWidth:290,background:"#fff",height:"100%",display:"flex",flexDirection:"column",boxShadow:"6px 0 40px rgba(0,0,0,.35)",overflow:"hidden"}}
           onClick={e=>e.stopPropagation()} className="sli">

        {/* Header gradient */}
        <div style={{background:"linear-gradient(145deg,#0c4a6e,#0369a1,#0284c7)",padding:"22px 16px 18px",flexShrink:0,position:"relative"}}>
          <button onClick={onClose} style={{position:"absolute",top:12,right:12,background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:28,height:28,borderRadius:"50%",cursor:"pointer",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          {/* Avatar circle */}
          <div style={{width:62,height:62,borderRadius:"50%",background:avatarColor,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:24,color:"#fff",border:"3px solid rgba(255,255,255,.35)",boxShadow:"0 4px 16px rgba(0,0,0,.25)",marginBottom:11}}>
            {initials}
          </div>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:17,color:"#fff",lineHeight:1.2}}>{fullName}</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans",marginTop:3}}>{user.email}</div>
          <div style={{display:"inline-block",background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",borderRadius:20,padding:"3px 11px",fontSize:9,color:"#fff",fontFamily:"Syne",fontWeight:700,marginTop:8}}>
            {user.role==="asha"?"👩‍⚕️ ASHA Worker":"🧑 Patient / Family"}
          </div>
        </div>

        {/* Scrollable info body */}
        <div style={{flex:1,overflowY:"auto",padding:"10px 0"}}>
          <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#94a3b8",letterSpacing:1.4,padding:"0 16px",marginBottom:6}}>PROFILE INFORMATION</div>

          {INFO.map(r=>(
            <div key={r.lb} style={{display:"flex",alignItems:"flex-start",gap:11,padding:"9px 16px",borderBottom:"1px solid #f8fafc"}}>
              <span style={{fontSize:16,minWidth:22,marginTop:1}}>{r.ic}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:8,color:"#94a3b8",letterSpacing:.6,marginBottom:2}}>{r.lb.toUpperCase()}</div>
                <div style={{fontFamily:"DM Sans",fontSize:12,color:"#0f172a",fontWeight:500,lineHeight:1.4,wordBreak:"break-word"}}>{r.val}</div>
              </div>
            </div>
          ))}

          {/* Quick language switcher */}
          <div style={{padding:"12px 16px",borderBottom:"1px solid #f1f5f9"}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#94a3b8",letterSpacing:1.4,marginBottom:8}}>SWITCH LANGUAGE</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {QUICK_LANGS.map(k=>{
                const l=LANG_CONFIG[k];
                return(
                  <button key={k} onClick={()=>{onChangeLang(k);onClose();}}
                    style={{border:`1.5px solid ${lang===k?"#0284c7":"#e2e8f0"}`,background:lang===k?"#e0f2fe":"#f8fafc",color:lang===k?"#0369a1":"#475569",borderRadius:20,padding:"3px 9px",fontSize:9,fontFamily:"DM Sans",fontWeight:600,cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:3}}>
                    <span>{l.flag}</span><span>{l.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{height:8}}/>
        </div>

        {/* Logout button fixed at bottom */}
        <div style={{padding:"13px 14px",borderTop:"1px solid #f1f5f9",flexShrink:0}}>
          <button onClick={onLogout}
            style={{width:"100%",background:"linear-gradient(135deg,#fef2f2,#fee2e2)",border:"1.5px solid #fca5a5",color:"#dc2626",borderRadius:12,padding:"13px",fontFamily:"Syne",fontWeight:700,fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all .2s"}} className="hvr">
            <span style={{fontSize:18}}>🚪</span> {t.logout||"Logout"}
          </button>
        </div>
      </div>

      {/* Tap-outside scrim */}
      <div style={{flex:1}}/>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   DISEASE CASES GRAPH  — bar chart of cases per disease in nearby hospitals
══════════════════════════════════════════════════════════════════ */
const CASE_DATA=[
  {name:"Cholera",cases:12,color:"#0369a1"},
  {name:"Typhoid",cases:18,color:"#d97706"},
  {name:"Dysentery",cases:7,color:"#dc2626"},
  {name:"Hepatitis",cases:9,color:"#f59e0b"},
  {name:"Malaria",cases:14,color:"#7c3aed"},
  {name:"Dengue",cases:11,color:"#0891b2"},
  {name:"Amoebiasis",cases:5,color:"#16a34a"},
  {name:"Typhus",cases:3,color:"#b45309"},
];
function DiseaseCasesGraph(){
  const max=Math.max(...CASE_DATA.map(d=>d.cases));
  const [sel,setSel]=useState(null);
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11,boxShadow:"0 2px 8px rgba(0,0,0,.05)"}}>
      <div style={{background:"linear-gradient(135deg,#0c4a6e,#0369a1)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:20}}>📊</span>
          <div>
            <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Disease Cases — Nearby Hospitals</div>
            <div style={{fontSize:9,color:"rgba(255,255,255,.65)",fontFamily:"DM Sans"}}>Live data · Updated today · Within 10km</div>
          </div>
        </div>
        <div style={{background:"rgba(255,255,255,.2)",borderRadius:20,padding:"2px 9px",fontSize:9,fontFamily:"Syne",fontWeight:700,color:"#fff"}}>LIVE</div>
      </div>
      <div style={{padding:"12px 13px 6px"}}>
        {/* Bar chart */}
        <div style={{display:"flex",flexDirection:"column",gap:7}}>
          {CASE_DATA.map(d=>(
            <div key={d.name} onClick={()=>setSel(sel===d.name?null:d.name)} style={{cursor:"pointer"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                <span style={{fontFamily:"DM Sans",fontWeight:600,fontSize:10,color:"#334155"}}>{d.name}</span>
                <span style={{fontFamily:"Syne",fontWeight:800,fontSize:10,color:d.color}}>{d.cases} cases</span>
              </div>
              <div style={{background:"#f1f5f9",borderRadius:20,height:10,overflow:"hidden"}}>
                <div style={{height:"100%",borderRadius:20,background:d.color,width:`${(d.cases/max)*100}%`,transition:"width .8s cubic-bezier(.34,1.56,.64,1)"}}/>
              </div>
              {sel===d.name&&(
                <div style={{background:`${d.color}15`,border:`1px solid ${d.color}44`,borderRadius:8,padding:"5px 9px",marginTop:4,fontSize:10,color:"#334155",fontFamily:"DM Sans"}} className="fu">
                  📍 {d.cases} active cases in nearby hospitals · {d.cases>10?"⚠️ High alert — take precautions":"✅ Moderate — stay vigilant"}
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Legend */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10,paddingTop:8,borderTop:"1px solid #f1f5f9"}}>
          <div style={{fontSize:9,color:"#94a3b8",fontFamily:"DM Sans"}}>Tap any bar for details · Source: District PHC</div>
          <div style={{fontSize:9,color:"#94a3b8",fontFamily:"DM Sans"}}>Total: {CASE_DATA.reduce((a,b)=>a+b.cases,0)} cases</div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   PATIENT REGISTRATION (ASHA)
══════════════════════════════════════════════════════════════════ */
function PatientRegistration(){
  const [patients,setPatients]=useState([
    {id:1,name:"Ramesh K.",age:45,gender:"Male",village:"Ward 3",phone:"9876543210",disease:"Typhoid",status:"Recovering"},
    {id:2,name:"Sunita D.",age:32,village:"Ward 5",gender:"Female",phone:"8765432109",disease:"Cholera",status:"Critical"},
  ]);
  const [showAdd,setShowAdd]=useState(false);
  const [nm,setNm]=useState(""); const [age,setAge]=useState(""); const [gender,setGender]=useState("Male");
  const [village,setVillage]=useState(""); const [phone,setPhone]=useState(""); const [disease,setDisease]=useState(DB[0].name);
  const [err,setErr]=useState("");
  const addPatient=()=>{
    if(!nm.trim()){setErr("Name required.");return;}
    if(phone&&!/^\d{10}$/.test(phone)){setErr("Mobile must be 10 digits.");return;}
    setErr("");
    setPatients(p=>[...p,{id:Date.now(),name:nm,age,gender,village,phone,disease,status:"Stable"}]);
    setNm("");setAge("");setVillage("");setPhone("");setShowAdd(false);
  };
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#0f766e,#0d9488)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:18}}>➕👤</span>
          <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Patient Registration</div>
        </div>
        <button onClick={()=>setShowAdd(p=>!p)} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>{showAdd?"✕":"+ Add"}</button>
      </div>
      {showAdd&&(
        <div style={{background:"#f0fdfa",borderBottom:"1px solid #99f6e4",padding:"11px 13px"}} className="fu">
          <div style={{display:"flex",gap:7,marginBottom:8}}>
            <div style={{flex:2}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>NAME *</label><input value={nm} onChange={e=>setNm(e.target.value)} placeholder="Full name" style={{width:"100%",border:"1.5px solid #99f6e4",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>AGE</label><input type="number" value={age} onChange={e=>setAge(e.target.value)} placeholder="Age" style={{width:"100%",border:"1.5px solid #99f6e4",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          </div>
          <div style={{display:"flex",gap:7,marginBottom:8}}>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>GENDER</label>
              <select value={gender} onChange={e=>setGender(e.target.value)} style={{width:"100%",border:"1.5px solid #99f6e4",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}>
                {["Male","Female","Other"].map(g=><option key={g}>{g}</option>)}
              </select>
            </div>
            <div style={{flex:2}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>VILLAGE / HOUSE</label><input value={village} onChange={e=>setVillage(e.target.value)} placeholder="Ward/House no." style={{width:"100%",border:"1.5px solid #99f6e4",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          </div>
          <div style={{display:"flex",gap:7,marginBottom:8}}>
            <div style={{flex:1}}>
              <label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>MOBILE (10 digits)</label>
              <input type="tel" maxLength={10} value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="9876543210"
                style={{width:"100%",border:`1.5px solid ${phone&&!/^\d{10}$/.test(phone)?"#fca5a5":"#99f6e4"}`,borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
              {phone&&!/^\d{10}$/.test(phone)&&<div style={{fontSize:9,color:"#b91c1c",marginTop:2}}>Must be 10 digits ({phone.length}/10)</div>}
            </div>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0f766e",display:"block",marginBottom:3}}>DISEASE</label>
              <select value={disease} onChange={e=>setDisease(e.target.value)} style={{width:"100%",border:"1.5px solid #99f6e4",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}>
                {DB.map(d=><option key={d.key}>{d.name}</option>)}
              </select>
            </div>
          </div>
          {err&&<div style={{fontSize:10,color:"#b91c1c",marginBottom:7,fontFamily:"DM Sans"}}>⚠️ {err}</div>}
          <button onClick={addPatient} style={{width:"100%",background:"linear-gradient(135deg,#0f766e,#0d9488)",color:"#fff",border:"none",borderRadius:9,padding:"9px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer"}}>➕ Register Patient</button>
        </div>
      )}
      <div style={{padding:"8px 12px 10px"}}>
        {patients.map(p=>(
          <div key={p.id} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 10px",background:"#f8fafc",borderRadius:10,marginBottom:5,border:"1px solid #f1f5f9"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:"#0f766e",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:14,flexShrink:0}}>{p.name[0]}</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0f172a"}}>{p.name}</div>
              <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginTop:1}}>{p.disease} · Age {p.age} · {p.village}</div>
            </div>
            <div style={{...(STATUS_S[p.status]||STATUS_S.Stable),borderRadius:20,padding:"2px 7px",fontSize:8,fontFamily:"Syne",fontWeight:700}}>{p.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   HEALTH CHECKUP RECORDS (ASHA)
══════════════════════════════════════════════════════════════════ */
function HealthCheckup(){
  const [records,setRecords]=useState([{id:1,name:"Ramesh K.",temp:"98.6°F",bp:"120/80",weight:"68kg",symptoms:"Fever, headache",date:"Today"}]);
  const [showAdd,setShowAdd]=useState(false);
  const [nm,setNm]=useState(""); const [temp,setTemp]=useState(""); const [bp,setBp]=useState(""); const [wt,setWt]=useState(""); const [symp,setSymp]=useState("");
  const add=()=>{
    if(!nm.trim())return;
    setRecords(p=>[...p,{id:Date.now(),name:nm,temp,bp,weight:wt,symptoms:symp,date:"Today"}]);
    setNm("");setTemp("");setBp("");setWt("");setSymp("");setShowAdd(false);
  };
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#0369a1,#0284c7)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:18}}>🩺</span><div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Health Checkup Records</div></div>
        <button onClick={()=>setShowAdd(p=>!p)} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>{showAdd?"✕":"+ New"}</button>
      </div>
      {showAdd&&(
        <div style={{background:"#eff6ff",borderBottom:"1px solid #bfdbfe",padding:"11px 13px"}} className="fu">
          <div style={{display:"flex",gap:7,marginBottom:7}}>
            <div style={{flex:2}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",display:"block",marginBottom:3}}>PATIENT NAME</label><input value={nm} onChange={e=>setNm(e.target.value)} placeholder="Name" style={{width:"100%",border:"1.5px solid #bfdbfe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",display:"block",marginBottom:3}}>TEMP</label><input value={temp} onChange={e=>setTemp(e.target.value)} placeholder="98.6°F" style={{width:"100%",border:"1.5px solid #bfdbfe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          </div>
          <div style={{display:"flex",gap:7,marginBottom:7}}>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",display:"block",marginBottom:3}}>BP</label><input value={bp} onChange={e=>setBp(e.target.value)} placeholder="120/80" style={{width:"100%",border:"1.5px solid #bfdbfe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
            <div style={{flex:1}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",display:"block",marginBottom:3}}>WEIGHT</label><input value={wt} onChange={e=>setWt(e.target.value)} placeholder="68kg" style={{width:"100%",border:"1.5px solid #bfdbfe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          </div>
          <div style={{marginBottom:8}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#0369a1",display:"block",marginBottom:3}}>SYMPTOMS</label><input value={symp} onChange={e=>setSymp(e.target.value)} placeholder="Fever, headache…" style={{width:"100%",border:"1.5px solid #bfdbfe",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          <button onClick={add} style={{width:"100%",background:"linear-gradient(135deg,#0369a1,#0284c7)",color:"#fff",border:"none",borderRadius:9,padding:"9px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer"}}>💾 Save Record</button>
        </div>
      )}
      <div style={{padding:"8px 12px 10px"}}>
        {records.map(r=>(
          <div key={r.id} style={{background:"#f8fafc",borderRadius:10,padding:"8px 11px",marginBottom:5,border:"1px solid #e2e8f0"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0f172a"}}>{r.name}</div>
              <div style={{fontSize:9,color:"#94a3b8",fontFamily:"DM Sans"}}>{r.date}</div>
            </div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {[["🌡️",r.temp],["💊",r.bp],["⚖️",r.weight]].filter(x=>x[1]).map(([ic,v])=>(
                <div key={ic} style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:6,padding:"2px 7px",fontSize:9,fontFamily:"DM Sans",color:"#334155"}}>{ic} {v}</div>
              ))}
            </div>
            {r.symptoms&&<div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginTop:4}}>🩺 {r.symptoms}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MATERNAL CARE & VACCINATION TRACKER (ASHA)
══════════════════════════════════════════════════════════════════ */
function MaternalCare(){
  const [cases]=useState([
    {id:1,name:"Priya S.",weeks:28,anc:3,iron:true,next:"ANC Visit — Dec 5"},
    {id:2,name:"Kavitha R.",weeks:16,anc:1,iron:false,next:"Iron Tablets Due"},
  ]);
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#be185d,#9d174d)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>🤰</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Pregnancy & Maternal Care</div>
      </div>
      <div style={{padding:"8px 12px 10px"}}>
        {cases.map(c=>(
          <div key={c.id} style={{background:"#fdf2f8",border:"1px solid #fbcfe8",borderRadius:10,padding:"9px 11px",marginBottom:6}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
              <div>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:"#9d174d"}}>{c.name}</div>
                <div style={{fontSize:9,color:"#be185d",fontFamily:"DM Sans"}}>Week {c.weeks} · ANC visits: {c.anc}</div>
              </div>
              <div style={{background:c.iron?"#dcfce7":"#fee2e2",border:`1px solid ${c.iron?"#86efac":"#fca5a5"}`,borderRadius:20,padding:"2px 8px",fontSize:8,fontFamily:"Syne",fontWeight:700,color:c.iron?"#16a34a":"#dc2626"}}>{c.iron?"Iron ✓":"Iron ⚠"}</div>
            </div>
            <div style={{background:"#fce7f3",borderRadius:7,padding:"4px 9px",fontSize:10,color:"#9d174d",fontFamily:"DM Sans"}}>⏰ {c.next}</div>
          </div>
        ))}
        <button style={{width:"100%",background:"linear-gradient(135deg,#be185d,#9d174d)",color:"#fff",border:"none",borderRadius:9,padding:"8px",fontFamily:"Syne",fontWeight:700,fontSize:11,cursor:"pointer",marginTop:2}}>+ Add Pregnancy Case</button>
      </div>
    </div>
  );
}

function VaccinationTracker(){
  const [children]=useState([
    {id:1,name:"Baby Ramesh",age:"6 months",vaccines:["BCG","OPV","DPT"],next:"Measles — Dec 10"},
    {id:2,name:"Baby Priya",age:"2 months",vaccines:["BCG","OPV"],next:"DPT Due — Dec 8"},
  ]);
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#0891b2,#0369a1)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>💉👶</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Child Vaccination Tracker</div>
      </div>
      <div style={{padding:"8px 12px 10px"}}>
        {children.map(c=>(
          <div key={c.id} style={{background:"#f0f9ff",border:"1px solid #bae6fd",borderRadius:10,padding:"9px 11px",marginBottom:6}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <div>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0c4a6e"}}>{c.name}</div>
                <div style={{fontSize:9,color:"#0369a1",fontFamily:"DM Sans"}}>Age: {c.age}</div>
              </div>
            </div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:5}}>
              {c.vaccines.map(v=><span key={v} style={{background:"#0369a1",color:"#fff",borderRadius:20,padding:"2px 7px",fontSize:8,fontFamily:"Syne",fontWeight:700}}>✓ {v}</span>)}
            </div>
            <div style={{background:"#fef3c7",border:"1px solid #fde68a",borderRadius:7,padding:"4px 9px",fontSize:10,color:"#92400e",fontFamily:"DM Sans"}}>⏰ {c.next}</div>
          </div>
        ))}
        <button style={{width:"100%",background:"linear-gradient(135deg,#0891b2,#0369a1)",color:"#fff",border:"none",borderRadius:9,padding:"8px",fontFamily:"Syne",fontWeight:700,fontSize:11,cursor:"pointer",marginTop:2}}>+ Add Child</button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MEDICINE DISTRIBUTION TRACKER (ASHA)
══════════════════════════════════════════════════════════════════ */
function MedicineDistribution(){
  const [dist,setDist]=useState([
    {id:1,name:"ORS Packets",distributed:15,stock:35,unit:"packets"},
    {id:2,name:"Iron Tablets",distributed:10,stock:90,unit:"tablets"},
    {id:3,name:"Vitamin A",distributed:8,stock:22,unit:"doses"},
    {id:4,name:"Paracetamol",distributed:20,stock:80,unit:"tablets"},
  ]);
  const give=(id)=>setDist(p=>p.map(x=>x.id===id&&x.stock>0?{...x,distributed:x.distributed+1,stock:x.stock-1}:x));
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#7c3aed,#6d28d9)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>💊</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Medicine Distribution Tracker</div>
      </div>
      <div style={{padding:"8px 12px 10px"}}>
        {dist.map(m=>(
          <div key={m.id} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 10px",background:"#faf5ff",borderRadius:10,marginBottom:5,border:"1px solid #ede9fe"}}>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#6d28d9"}}>{m.name}</div>
              <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans",marginTop:1}}>Distributed: {m.distributed} · Stock: {m.stock} {m.unit}</div>
            </div>
            <button onClick={()=>give(m.id)} disabled={m.stock===0}
              style={{background:m.stock>0?"linear-gradient(135deg,#7c3aed,#6d28d9)":"#e2e8f0",color:m.stock>0?"#fff":"#94a3b8",border:"none",borderRadius:8,padding:"5px 10px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:m.stock>0?"pointer":"default"}}>
              {m.stock>0?"Give":"Empty"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   HOUSEHOLD HEALTH SURVEY (ASHA)
══════════════════════════════════════════════════════════════════ */
const SURVEY_QS=[
  {id:"sick",q:"Is anyone sick at home?",type:"yn"},
  {id:"water",q:"Is drinking water boiled?",type:"yn"},
  {id:"toilet",q:"Is toilet available?",type:"yn"},
  {id:"handwash",q:"Is soap/handwash available?",type:"yn"},
  {id:"pregnant",q:"Any pregnant women?",type:"yn"},
  {id:"children",q:"Children under 5 years?",type:"yn"},
];
function HouseholdSurvey(){
  const [surveys,setSurveys]=useState([{id:1,house:"House #12, Ward 3",date:"Today",answers:{sick:"Yes",water:"No",toilet:"Yes"}}]);
  const [showNew,setShowNew]=useState(false);
  const [house,setHouse]=useState("");
  const [ans,setAns]=useState({});
  const save=()=>{
    if(!house.trim())return;
    setSurveys(p=>[...p,{id:Date.now(),house,date:"Today",answers:ans}]);
    setHouse("");setAns({});setShowNew(false);
  };
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#d97706,#b45309)",padding:"11px 13px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:18}}>🏠</span><div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Household Health Survey</div></div>
        <button onClick={()=>setShowNew(p=>!p)} style={{background:"rgba(255,255,255,.2)",border:"1px solid rgba(255,255,255,.3)",color:"#fff",borderRadius:8,padding:"4px 9px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>{showNew?"✕":"+ New"}</button>
      </div>
      {showNew&&(
        <div style={{background:"#fffbeb",borderBottom:"1px solid #fde68a",padding:"11px 13px"}} className="fu">
          <div style={{marginBottom:9}}><label style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#b45309",display:"block",marginBottom:3}}>HOUSE / ADDRESS</label><input value={house} onChange={e=>setHouse(e.target.value)} placeholder="House #12, Ward 3" style={{width:"100%",border:"1.5px solid #fde68a",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/></div>
          {SURVEY_QS.map(q=>(
            <div key={q.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,padding:"6px 10px",background:"#fff",borderRadius:8,border:"1px solid #fde68a"}}>
              <span style={{fontSize:11,fontFamily:"DM Sans",color:"#334155",flex:1}}>{q.q}</span>
              <div style={{display:"flex",gap:5}}>
                {["Yes","No"].map(v=><button key={v} onClick={()=>setAns(a=>({...a,[q.id]:v}))} style={{background:ans[q.id]===v?(v==="Yes"?"#16a34a":"#dc2626"):"#f1f5f9",color:ans[q.id]===v?"#fff":"#475569",border:"none",borderRadius:7,padding:"3px 10px",fontSize:10,fontFamily:"Syne",fontWeight:700,cursor:"pointer"}}>{v}</button>)}
              </div>
            </div>
          ))}
          <button onClick={save} style={{width:"100%",background:"linear-gradient(135deg,#d97706,#b45309)",color:"#fff",border:"none",borderRadius:9,padding:"9px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer",marginTop:4}}>💾 Save Survey</button>
        </div>
      )}
      <div style={{padding:"8px 12px 10px"}}>
        {surveys.map(s=>(
          <div key={s.id} style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:10,padding:"8px 11px",marginBottom:5}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#92400e"}}>{s.house}</div>
              <div style={{fontSize:9,color:"#94a3b8",fontFamily:"DM Sans"}}>{s.date}</div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {Object.entries(s.answers).map(([k,v])=>(
                <div key={k} style={{background:v==="Yes"?"#fef3c7":"#fff",border:"1px solid #fde68a",borderRadius:6,padding:"2px 7px",fontSize:9,fontFamily:"DM Sans",color:"#92400e"}}>{SURVEY_QS.find(q=>q.id===k)?.q.slice(0,15)}…: <strong>{v}</strong></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   WATER SOURCE MONITORING (ASHA)
══════════════════════════════════════════════════════════════════ */
const WATER_ISSUES=[{id:1,issue:"Broken water pipe",loc:"Main St, Ward 3",status:"Reported",icon:"🚰",sev:"medium"},{id:2,issue:"Dirty water from tap",loc:"Ward 5 Pump",status:"Urgent",icon:"🦠",sev:"high"},{id:3,issue:"Possible contamination",loc:"Well — Ward 1",status:"Under Check",icon:"⚠️",sev:"medium"}];
function WaterMonitor(){
  const [issues,setIssues]=useState(WATER_ISSUES);
  const [newIssue,setNewIssue]=useState(""); const [loc,setLoc]=useState("");
  const report=()=>{
    if(!newIssue.trim())return;
    setIssues(p=>[...p,{id:Date.now(),issue:newIssue,loc:loc||"Unknown",status:"Reported",icon:"⚠️",sev:"medium"}]);
    setNewIssue("");setLoc("");
  };
  const SEV={high:{bg:"#fee2e2",b:"#fca5a5",c:"#b91c1c"},medium:{bg:"#fffbeb",b:"#fde68a",c:"#92400e"}};
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#0369a1,#0284c7)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>💧</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Water Source Monitoring</div>
      </div>
      <div style={{padding:"8px 12px"}}>
        <div style={{display:"flex",gap:7,marginBottom:9}}>
          <input value={newIssue} onChange={e=>setNewIssue(e.target.value)} placeholder="Report issue (e.g. Dirty water)" style={{flex:2,border:"1.5px solid #bae6fd",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
          <input value={loc} onChange={e=>setLoc(e.target.value)} placeholder="Location" style={{flex:1,border:"1.5px solid #bae6fd",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
          <button onClick={report} style={{background:"#0369a1",color:"#fff",border:"none",borderRadius:8,padding:"7px 11px",fontFamily:"Syne",fontWeight:700,fontSize:11,cursor:"pointer"}}>📤</button>
        </div>
        {issues.map(w=>(
          <div key={w.id} style={{background:SEV[w.sev].bg,border:`1px solid ${SEV[w.sev].b}`,borderRadius:10,padding:"8px 11px",marginBottom:5,display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:20}}>{w.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:SEV[w.sev].c}}>{w.issue}</div>
              <div style={{fontSize:9,color:"#64748b",fontFamily:"DM Sans"}}>📍 {w.loc}</div>
            </div>
            <div style={{background:w.status==="Urgent"?"#dc2626":"#d97706",color:"#fff",borderRadius:20,padding:"2px 8px",fontSize:8,fontFamily:"Syne",fontWeight:700}}>{w.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   OUTBREAK ALERT SYSTEM (ASHA)
══════════════════════════════════════════════════════════════════ */
function OutbreakAlert(){
  const [alerts,setAlerts]=useState([
    {id:1,disease:"Cholera",cases:5,days:2,level:"HIGH",sent:false},
    {id:2,disease:"Typhoid",cases:3,days:3,level:"MEDIUM",sent:false},
  ]);
  const broadcast=(id)=>setAlerts(p=>p.map(a=>a.id===id?{...a,sent:true}:a));
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#dc2626,#b91c1c)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>🚨</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Outbreak Alert System</div>
      </div>
      <div style={{padding:"8px 12px 10px"}}>
        {alerts.map(a=>(
          <div key={a.id} style={{background:a.level==="HIGH"?"#fef2f2":"#fffbeb",border:`1px solid ${a.level==="HIGH"?"#fca5a5":"#fde68a"}`,borderRadius:10,padding:"9px 11px",marginBottom:6}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
              <div>
                <div style={{fontFamily:"Syne",fontWeight:800,fontSize:12,color:a.level==="HIGH"?"#b91c1c":"#92400e"}}>⚠️ Possible {a.disease} Outbreak</div>
                <div style={{fontSize:10,color:"#64748b",fontFamily:"DM Sans",marginTop:2}}>{a.cases} cases reported in last {a.days} days</div>
              </div>
              <div style={{background:a.level==="HIGH"?"#dc2626":"#f59e0b",color:"#fff",borderRadius:20,padding:"2px 8px",fontSize:8,fontFamily:"Syne",fontWeight:700}}>{a.level}</div>
            </div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:7}}>
              {["⚠️ Boil water before drinking","⚠️ Avoid street food","⚠️ Wash hands frequently"].map(m=><div key={m} style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:6,padding:"2px 8px",fontSize:9,color:"#334155",fontFamily:"DM Sans"}}>{m}</div>)}
            </div>
            <button onClick={()=>broadcast(a.id)} style={{width:"100%",background:a.sent?"#16a34a":(a.level==="HIGH"?"#dc2626":"#d97706"),color:"#fff",border:"none",borderRadius:8,padding:"8px",fontFamily:"Syne",fontWeight:700,fontSize:11,cursor:"pointer",transition:"background .3s"}}>
              {a.sent?"✅ Village Alert Sent!":"📢 Broadcast to Village"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   VILLAGE HEALTH MAP (ASHA — simplified visual)
══════════════════════════════════════════════════════════════════ */
const MAP_POINTS=[
  {id:1,x:25,y:30,type:"hospital",icon:"🏥",label:"PHC"},
  {id:2,x:55,y:45,type:"hotspot",icon:"🔴",label:"Cholera Hotspot"},
  {id:3,x:35,y:65,type:"sick",icon:"🏠",label:"3 Sick — Ward 3"},
  {id:4,x:70,y:25,type:"well",icon:"💧",label:"Contaminated Well"},
  {id:5,x:80,y:70,type:"sick",icon:"🏠",label:"2 Sick — Ward 5"},
  {id:6,x:15,y:55,type:"asha",icon:"👩‍⚕️",label:"ASHA Station"},
];
function VillageMap(){
  const [sel,setSel]=useState(null);
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#0f766e,#0d9488)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>🗺️</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Village Health Map</div>
      </div>
      <div style={{padding:"10px 12px"}}>
        {/* Map canvas */}
        <div style={{position:"relative",background:"linear-gradient(135deg,#f0fdf4,#ecfdf5)",borderRadius:11,border:"1px solid #a7f3d0",height:200,overflow:"hidden",marginBottom:9}}>
          {/* Grid lines */}
          {[20,40,60,80].map(p=><>
            <div key={"h"+p} style={{position:"absolute",left:0,right:0,top:`${p}%`,height:1,background:"rgba(0,0,0,.06)"}}/>
            <div key={"v"+p} style={{position:"absolute",top:0,bottom:0,left:`${p}%`,width:1,background:"rgba(0,0,0,.06)"}}/>
          </>)}
          {/* Points */}
          {MAP_POINTS.map(pt=>(
            <div key={pt.id} onClick={()=>setSel(sel===pt.id?null:pt.id)} style={{position:"absolute",left:`${pt.x}%`,top:`${pt.y}%`,transform:"translate(-50%,-50%)",cursor:"pointer",zIndex:2}}>
              <div style={{fontSize:18,filter:sel===pt.id?"drop-shadow(0 0 6px #000)":"none",transition:"filter .2s"}}>{pt.icon}</div>
              {sel===pt.id&&(
                <div style={{position:"absolute",top:-32,left:"50%",transform:"translateX(-50%)",background:"#0f172a",color:"#fff",borderRadius:6,padding:"2px 8px",fontSize:9,fontFamily:"Syne",fontWeight:700,whiteSpace:"nowrap",zIndex:10}} className="fu">{pt.label}</div>
              )}
            </div>
          ))}
          <div style={{position:"absolute",bottom:6,right:8,fontSize:8,color:"#94a3b8",fontFamily:"DM Sans"}}>Tap icons for details</div>
        </div>
        {/* Legend */}
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
          {[["🏥","Hospital/PHC"],["🔴","Disease Hotspot"],["🏠","Sick Households"],["💧","Water Issues"],["👩‍⚕️","ASHA Station"]].map(([ic,lb])=>(
            <div key={lb} style={{display:"flex",alignItems:"center",gap:4,background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:6,padding:"2px 8px",fontSize:9,fontFamily:"DM Sans",color:"#334155"}}>
              <span>{ic}</span><span>{lb}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   HEALTH AWARENESS BROADCAST (ASHA)
══════════════════════════════════════════════════════════════════ */
const PRESET_MSGS=[
  "⚠️ Boil water before drinking — disease outbreak nearby",
  "⚠️ Wash hands with soap before eating and after toilet",
  "⚠️ Avoid street food and contaminated water sources",
  "💉 Vaccination camp tomorrow at PHC — bring children",
  "🏥 Free health checkup at village centre — 9 AM to 1 PM",
];
function HealthBroadcast(){
  const [msg,setMsg]=useState("");
  const [sent,setSent]=useState([]);
  const [custom,setCustom]=useState("");
  const send=(m)=>{
    setSent(p=>[{id:Date.now(),msg:m,time:"Just now"},...p]);
    setMsg("");setCustom("");
  };
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#d97706,#b45309)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>📢</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Health Awareness Broadcast</div>
      </div>
      <div style={{padding:"10px 12px"}}>
        <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:6,letterSpacing:.5}}>PRESET MESSAGES</div>
        <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:9}}>
          {PRESET_MSGS.map(m=>(
            <button key={m} onClick={()=>send(m)} style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:9,padding:"7px 10px",textAlign:"left",fontSize:10,fontFamily:"DM Sans",color:"#92400e",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:6}} className="cdh">
              <span style={{flex:1}}>{m}</span>
              <span style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#d97706",flexShrink:0}}>📤 Send</span>
            </button>
          ))}
        </div>
        <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:5,letterSpacing:.5}}>CUSTOM MESSAGE</div>
        <div style={{display:"flex",gap:7}}>
          <input value={custom} onChange={e=>setCustom(e.target.value)} placeholder="Type your health alert…" style={{flex:1,border:"1.5px solid #fde68a",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
          <button onClick={()=>custom.trim()&&send(custom)} style={{background:"#d97706",color:"#fff",border:"none",borderRadius:8,padding:"7px 11px",fontFamily:"Syne",fontWeight:700,fontSize:11,cursor:"pointer"}}>📤</button>
        </div>
        {sent.length>0&&(
          <div style={{marginTop:9}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#16a34a",marginBottom:5}}>✅ SENT BROADCASTS</div>
            {sent.slice(0,3).map(s=><div key={s.id} style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:8,padding:"5px 9px",fontSize:10,fontFamily:"DM Sans",color:"#15803d",marginBottom:4}}>📢 {s.msg}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   EMERGENCY CASE REPORTING
══════════════════════════════════════════════════════════════════ */
function EmergencyReport(){
  const [reports,setReports]=useState([]);
  const [name,setName]=useState(""); const [sym,setSym]=useState(""); const [sent,setSent]=useState(false);
  const send=()=>{
    if(!name.trim())return;
    setReports(p=>[...p,{id:Date.now(),name,symptoms:sym,time:"Just now"}]);
    setName("");setSym("");setSent(true);setTimeout(()=>setSent(false),3000);
  };
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#dc2626,#b91c1c)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}} className="mpl">🚑</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Emergency Case Reporting</div>
      </div>
      <div style={{padding:"10px 12px"}}>
        <div style={{display:"flex",gap:7,marginBottom:7}}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Patient name" style={{flex:1,border:"1.5px solid #fca5a5",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
          <input value={sym} onChange={e=>setSym(e.target.value)} placeholder="Symptoms / condition" style={{flex:2,border:"1.5px solid #fca5a5",borderRadius:8,padding:"7px 9px",fontSize:11,fontFamily:"DM Sans",outline:"none"}}/>
        </div>
        <div style={{display:"flex",gap:7}}>
          <button onClick={send} style={{flex:1,background:"linear-gradient(135deg,#dc2626,#b91c1c)",color:"#fff",border:"none",borderRadius:9,padding:"10px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer"}}>🚨 Send Emergency Alert</button>
          <button onClick={()=>window.location.href="tel:108"} style={{flex:1,background:"linear-gradient(135deg,#7c3aed,#6d28d9)",color:"#fff",border:"none",borderRadius:9,padding:"10px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer"}}>📞 Call 108</button>
        </div>
        {sent&&<div style={{background:"#dcfce7",border:"1px solid #86efac",borderRadius:9,padding:"8px 12px",fontSize:11,color:"#16a34a",fontFamily:"Syne",fontWeight:700,marginTop:8,textAlign:"center"}} className="fu">✅ Emergency alert sent! Ambulance notified.</div>}
        {reports.length>0&&<div style={{marginTop:8}}>
          {reports.map(r=><div key={r.id} style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"7px 10px",fontSize:10,fontFamily:"DM Sans",marginBottom:4}}>🚑 <strong>{r.name}</strong> — {r.symptoms} · {r.time}</div>)}
        </div>}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ASHA ALERTS PANEL
══════════════════════════════════════════════════════════════════ */
function AlertsPanel(){
  const [alerts]=useState([
    {id:1,type:"vaccine",icon:"💉",msg:"Vaccination day — Ward 3 & 5",time:"Tomorrow 9 AM",color:"#0369a1"},
    {id:2,type:"outbreak",icon:"🚨",msg:"Cholera outbreak alert — 5 cases",time:"Today",color:"#dc2626"},
    {id:3,type:"medicine",icon:"💊",msg:"ORS stock running low (5 left)",time:"Today",color:"#d97706"},
    {id:4,type:"anc",icon:"🤰",msg:"ANC visit due — Priya S. (Week 28)",time:"Dec 5",color:"#be185d"},
  ]);
  return(
    <div style={{background:"#fff",borderRadius:14,border:"1px solid #e2e8f0",overflow:"hidden",marginBottom:11}}>
      <div style={{background:"linear-gradient(135deg,#d97706,#b45309)",padding:"11px 13px",display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:20}}>🔔</span>
        <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff"}}>Alerts & Notifications</div>
        <div style={{background:"#dc2626",color:"#fff",borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontFamily:"Syne",fontWeight:700,marginLeft:"auto"}}>{alerts.length}</div>
      </div>
      <div style={{padding:"8px 12px 10px"}}>
        {alerts.map(a=>(
          <div key={a.id} style={{display:"flex",gap:9,alignItems:"flex-start",padding:"8px 10px",background:"#fff",borderRadius:10,marginBottom:5,border:`1px solid ${a.color}22`}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:`${a.color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{a.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0f172a"}}>{a.msg}</div>
              <div style={{fontSize:9,color:"#94a3b8",fontFamily:"DM Sans",marginTop:1}}>⏰ {a.time}</div>
            </div>
            <div style={{width:7,height:7,borderRadius:"50%",background:a.color,marginTop:4,flexShrink:0}}/>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════════════ */
function MainApp({user,location,lang,onChangeLang,onLogout}) {
  const lc = LANG_CONFIG[lang]||LANG_CONFIG.english;
  const t  = lc.ui;
  const isAsha = user.role==="asha";

  const [nav,setNav]       = useState(0);
  const [symp,setSymp]         = useState("");
  const [interimSymp,setInterim]= useState("");   // live interim transcript shown in bar
  const [result,setRes]         = useState(null);
  const [dialog,setDialog]      = useState(null);
  const [analyzing,setAn]       = useState(false);
  const [listening,setLis]      = useState(false);
  const [speaking,setSpk]       = useState(false);
  const [waterRpt,setWr]        = useState(false);
  const [subTab,setSub]         = useState("check");
  const [showLangPicker,setSlp] = useState(false);
  const [showDrawer,setDrawer]  = useState(false);
  const [micErr,setMicErr]      = useState("");    // error message for mic
  const recRef = useRef(null);
  const lisRef = useRef(null);

  // Patient gets 4 dedicated tabs; ASHA gets 5
  const [ashaTab,setAshaTab] = useState("home");
  const BOT_NAV = isAsha
    ? [{icon:"🏠",lb:"Home"},{icon:"🧑‍⚕️",lb:"Patients"},{icon:"💊",lb:"Medicines"},{icon:"📊",lb:"Reports"},{icon:"⚙️",lb:"Tools"}]
    : [{icon:"🏠",lb:t.home},{icon:"🥗",lb:t.diet},{icon:"🩺",lb:t.symptoms},{icon:"💧",lb:t.waterSafety}];

  // Avatar initials & colour for top-left icon
  const fullName = [user.firstName,user.lastName].filter(Boolean).join(" ")||user.name||"User";
  const initials = ((user.firstName||"").charAt(0)+(user.lastName||"").charAt(0)).toUpperCase()||fullName.charAt(0).toUpperCase();
  const ACCENT_COLORS=["#0369a1","#7c3aed","#0f766e","#d97706","#dc2626","#0891b2"];
  const avatarColor = ACCENT_COLORS[(fullName.charCodeAt(0)||65)%ACCENT_COLORS.length];

  const DEMO_SYM = ["fever and headache 2 days","yellow eyes dark urine fatigue","rice water diarrhea cramps","bloody diarrhea cramps","bloating nausea weight loss","skin pigmentation pain","red eye discharge","skin rash itching"];

  const doAnalyzeText = (text) => {
    if(!text.trim()) return;
    setInterim("");
    setAn(true);
    setRes(null);
    setTimeout(()=>{
      const r = analyzeSymptoms(text);
      setRes(r);
      setAn(false);
      setDialog(r);
    }, 900);
  };

  const startListening = () => {
    setMicErr("");
    setInterim("");

    // — Browser does NOT support Web Speech API — show demo simulation —
    if(!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)){
      setLis(true);
      const s = DEMO_SYM[Math.floor(Math.random()*DEMO_SYM.length)];
      // Simulate live typing word by word into the bar
      const words = s.split(" ");
      let built = "";
      words.forEach((w, i) => {
        lisRef.current = setTimeout(() => {
          built += (built ? " " : "") + w;
          setSymp(built);
          setInterim(built);
          if(i === words.length - 1){
            setLis(false);
            setInterim("");
            doAnalyzeText(built);
          }
        }, 400 + i * 350);
      });
      return;
    }

    // — Real Web Speech API —
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    recRef.current = rec;
    rec.lang = lc.tts;
    rec.interimResults = true;   // ← gives us live partial results
    rec.continuous = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => { setLis(true); setMicErr(""); };

    rec.onresult = (e) => {
      let interim = "";
      let finalText = "";
      for(let i = e.resultIndex; i < e.results.length; i++){
        const chunk = e.results[i][0].transcript;
        if(e.results[i].isFinal){
          finalText += chunk + " ";
        } else {
          interim += chunk;
        }
      }
      // Live interim: show what's being said RIGHT NOW in the bar
      if(interim){
        setInterim(interim);
        setSymp(prev => {
          // keep any previously finalised text + current interim
          const base = prev.replace(/ ?…$/, "").trim();
          return base ? base + " " + interim : interim;
        });
      }
      // Finalised chunk: commit it permanently
      if(finalText.trim()){
        setSymp(prev => {
          const base = prev.replace(/ ?…$/, "").trim();
          // remove the interim portion we were showing, add final
          return base ? base + " " + finalText.trim() : finalText.trim();
        });
        setInterim("");
      }
    };

    rec.onerror = (e) => {
      setLis(false);
      setInterim("");
      if(e.error === "not-allowed" || e.error === "permission-denied"){
        setMicErr("Microphone access denied. Please allow microphone in browser settings.");
      } else if(e.error === "no-speech"){
        setMicErr("No speech detected. Please speak louder and try again.");
      } else {
        setMicErr("Voice error: " + e.error + ". Please type your symptoms below.");
      }
    };

    rec.onend = () => {
      setLis(false);
      setInterim("");
      // Auto-analyze when speech ends
      setSymp(prev => {
        const clean = prev.replace(/ ?…$/, "").trim();
        if(clean) doAnalyzeText(clean);
        return clean;
      });
    };

    rec.start();
  };

  const stopListening = () => {
    recRef.current?.stop();
    clearTimeout(lisRef.current);
    setLis(false);
    setInterim("");
  };

  const doMic = () => { if(listening){ stopListening(); } else { startListening(); } };
  const doAnalyze = () => { if(!symp.trim()) return; doAnalyzeText(symp); };
  const doSpeak = (r) => {
    if(!r) return;
    window.speechSynthesis?.cancel();
    setSpk(true);
    const d = r.key ? DBM[r.key] : null;
    const msg = `Detected: ${r.name||r.disease}. Status: ${r.status||r.sev}. ${d?`Goal: ${d.goal}`:""}${(r.status||r.sev)==="SEVERE"?"Call 108 immediately.":"Follow dietary advice."}`;
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = lc.tts;
    u.onend = () => setSpk(false);
    window.speechSynthesis?.speak(u);
  };

  useEffect(()=>()=>{ clearTimeout(lisRef.current); recRef.current?.stop(); },[]);

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minHeight:0,position:"relative"}}>

      {/* ── PROFILE DRAWER ── */}
      {showDrawer&&(
        <ProfileDrawer
          user={user} location={location} lang={lang}
          onChangeLang={k=>{onChangeLang(k);}}
          onLogout={onLogout}
          onClose={()=>setDrawer(false)}/>
      )}

      {/* ── RESULT DIALOG (modal) ── */}
      {dialog&&(
        <div className="overlay fi" onClick={()=>setDialog(null)}>
          <div style={{width:"100%",maxWidth:350,background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 24px 60px rgba(0,0,0,.4)",maxHeight:"80vh",display:"flex",flexDirection:"column"}} onClick={e=>e.stopPropagation()} className="su">
            <div style={{background:`linear-gradient(135deg,${dialog.catC||"#dc2626"},${dialog.catC||"#dc2626"}cc)`,padding:"13px 15px",display:"flex",alignItems:"center",gap:9,flexShrink:0}}>
              <span style={{fontSize:26}}>{dialog.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>{dialog.name||dialog.disease}</div>
                <div style={{background:(dialog.status||dialog.sev)==="SEVERE"?"rgba(0,0,0,.3)":"rgba(255,255,255,.25)",display:"inline-block",borderRadius:20,padding:"2px 9px",fontSize:9,color:"#fff",fontFamily:"Syne",fontWeight:700,marginTop:3}}>{(dialog.status||dialog.sev)==="SEVERE"?"⚠️ SEVERE — Seek immediate help":"✅ Manageable condition"}</div>
              </div>
              <button onClick={()=>setDialog(null)} style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:26,height:26,borderRadius:"50%",cursor:"pointer",fontSize:12,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
            </div>
            <div style={{padding:"13px 14px",overflowY:"auto",flex:1}}>
              {dialog.symptoms&&<><div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:5,letterSpacing:.4}}>🩺 {t.symptoms.toUpperCase()}</div><div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:10}}>{dialog.symptoms.map(s=><span key={s} style={{background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:20,padding:"2px 8px",fontSize:9,color:"#475569",fontFamily:"DM Sans"}}>{s}</span>)}</div></>}
              {dialog.goal&&<div style={{background:"#f0f9ff",border:`1px solid ${dialog.catC||"#bae6fd"}`,borderRadius:8,padding:"7px 10px",fontSize:11,color:"#0369a1",fontFamily:"DM Sans",marginBottom:10}}>💡 <strong>{t.goal}:</strong> {dialog.goal}</div>}
              {dialog.allowed&&<div style={{display:"flex",gap:8,marginBottom:10}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:9,fontWeight:700,color:"#15803d",marginBottom:5,fontFamily:"Syne"}}>✅ {t.allowed.toUpperCase()}</div>
                  {dialog.allowed.map(f=><div key={f} style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:7,padding:"4px 8px",fontSize:10,color:"#15803d",fontWeight:600,marginBottom:3}}>✓ {f}</div>)}
                </div>
                <div style={{width:1,background:"#f1f5f9"}}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:9,fontWeight:700,color:"#b91c1c",marginBottom:5,fontFamily:"Syne"}}>❌ {t.avoid.toUpperCase()}</div>
                  {dialog.avoid.map(f=><div key={f} style={{background:"#fff1f2",border:"1px solid #fecdd3",borderRadius:7,padding:"4px 8px",fontSize:10,color:"#b91c1c",fontWeight:600,marginBottom:3}}>✗ {f}</div>)}
                </div>
              </div>}
              {(dialog.status||dialog.sev)==="SEVERE"&&<button onClick={()=>window.location.href="tel:108"} style={{width:"100%",background:"#dc2626",color:"#fff",border:"none",borderRadius:10,padding:"10px",fontFamily:"Syne",fontWeight:700,fontSize:12,cursor:"pointer",marginBottom:8}}>🚨 {t.emergency}</button>}
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                <button onClick={()=>doSpeak(dialog)} style={{background:"#e0f2fe",color:"#0369a1",border:"1px solid #7dd3fc",borderRadius:7,padding:"6px 10px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>{speaking?"🔊…":"🔊 "+t.speak}</button>
                {dialog.key&&<button onClick={()=>{setNav(1);setDialog(null);}} style={{background:"#dcfce7",color:"#15803d",border:"1px solid #86efac",borderRadius:7,padding:"6px 10px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>🥗 {t.dietPlan}</button>}
                <button onClick={()=>setDialog(null)} style={{background:"#f1f5f9",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:7,padding:"6px 10px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>{t.close}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── LANGUAGE PICKER OVERLAY ── */}
      {showLangPicker&&(
        <div style={{position:"absolute",inset:0,zIndex:60,display:"flex",flexDirection:"column"}} className="fi">
          <LanguageSelector onSelect={(k)=>{onChangeLang(k);setSlp(false);}}/>
        </div>
      )}

      {/* HOME PAGE */}
      {nav===0&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
          {/* ── App bar with profile icon top-left ── */}
          <div style={{background:"linear-gradient(135deg,#0c4a6e,#0369a1,#0284c7)",padding:"9px 12px",display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0}}>
            {/* Profile avatar — top left */}
            <button onClick={()=>setDrawer(true)}
              style={{width:36,height:36,borderRadius:"50%",background:avatarColor,border:"2px solid rgba(255,255,255,.4)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff",cursor:"pointer",flexShrink:0,boxShadow:"0 2px 8px rgba(0,0,0,.25)",transition:"all .2s"}}
              className="hvr">
              {initials}
            </button>
            {/* App name centre */}
            <div style={{flex:1,textAlign:"center",margin:"0 8px"}}>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#fff",letterSpacing:1.5}}>{t.appName}</div>
              <div style={{fontSize:8,color:"rgba(255,255,255,.5)",fontFamily:"DM Sans"}}>📍 {location.address}</div>
            </div>
            {/* Lang + 108 — top right */}
            <div style={{display:"flex",gap:5,alignItems:"center"}}>
              <button onClick={()=>setSlp(true)} style={{background:"rgba(255,255,255,.15)",border:"1px solid rgba(255,255,255,.25)",color:"#fff",borderRadius:14,padding:"3px 7px",fontSize:9,fontFamily:"Syne",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>
                {lc.flag} {lc.label}
              </button>
              <button onClick={()=>window.location.href="tel:108"} style={{background:"#dc2626",color:"#fff",border:"none",borderRadius:14,padding:"4px 9px",fontFamily:"Syne",fontWeight:800,fontSize:9,cursor:"pointer"}}>🚨 108</button>
            </div>
          </div>

          {/* Home content */}
          <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"11px 12px 80px"}} className="fu">
            {/* Welcome card */}
            <div style={{background:isAsha?"linear-gradient(135deg,#0f766e,#0d9488)":"linear-gradient(135deg,#0369a1,#0891b2)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div>
                <div style={{fontFamily:"Syne",fontWeight:800,fontSize:15,color:"#fff"}}>{t.welcome}, {user.firstName||user.name.split(" ")[0]} 👋</div>
                <div style={{fontSize:10,color:"rgba(255,255,255,.7)",marginTop:2,fontFamily:"DM Sans"}}>{isAsha?`ASHA Worker · ID: ${user.empId||"ASHA-AP-00123"}`:(user.phone||user.email||"")}</div>
                <div style={{fontSize:9,color:"rgba(255,255,255,.5)",marginTop:2}}>📍 {location.address}</div>
              </div>
              <span style={{fontSize:28}} className="flt">{isAsha?"👩‍⚕️":"🏥"}</span>
            </div>

            {/* ASHA quick action grid */}
            {isAsha&&(
              <div style={{marginBottom:12}}>
                <div style={{fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",marginBottom:8,letterSpacing:.5}}>⚡ QUICK ACTIONS</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    {icon:"➕👤",lb:"Register Patient",tab:"patients",bg:"#0f766e"},
                    {icon:"🩺",lb:"Health Check",tab:"patients",bg:"#0369a1"},
                    {icon:"🚨",lb:"Outbreak Alert",tab:"reports",bg:"#dc2626"},
                    {icon:"💊",lb:"Medicines",tab:"medicines",bg:"#7c3aed"},
                    {icon:"🤰",lb:"Maternal Care",tab:"tools",bg:"#be185d"},
                    {icon:"💉👶",lb:"Vaccination",tab:"tools",bg:"#0891b2"},
                    {icon:"🗺️",lb:"Village Map",tab:"reports",bg:"#d97706"},
                    {icon:"🔔",lb:"Alerts",tab:"reports",bg:"#f59e0b"},
                  ].map(q=>(
                    <button key={q.lb} onClick={()=>setNav(["home","patients","medicines","reports","tools"].indexOf(q.tab))}
                      style={{background:"#fff",border:`1.5px solid ${q.bg}22`,borderRadius:12,padding:"10px 9px",display:"flex",alignItems:"center",gap:8,cursor:"pointer",textAlign:"left",boxShadow:"0 2px 6px rgba(0,0,0,.06)",transition:"all .2s"}} className="cdh">
                      <div style={{width:36,height:36,borderRadius:10,background:`${q.bg}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{q.icon}</div>
                      <span style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#0f172a"}}>{q.lb}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Disease cases graph — both roles */}
            <DiseaseCasesGraph/>

            {/* Nearby Disease Alert */}
            <NearbyDiseaseAlert location={location}/>

            {/* Medicine Reminder — patient only */}
            {!isAsha&&<MedicineReminder/>}

            {/* ASHA: Outbreak alert on home */}
            {isAsha&&<OutbreakAlert/>}

            {/* Water alert */}
            <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:11,padding:"9px 11px",display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <span style={{fontSize:18}}>⚠️</span>
              <div style={{flex:1}}><div style={{fontFamily:"Syne",fontWeight:700,fontSize:11,color:"#92400e"}}>Unsafe water reported nearby</div><div style={{fontSize:10,color:"#b45309",marginTop:1}}>Use boiled water only · Boil for 20 min</div></div>
              <button onClick={()=>{setWr(true);setTimeout(()=>setWr(false),3000)}} style={{background:waterRpt?"#16a34a":"#d97706",color:"#fff",border:"none",borderRadius:9,padding:"5px 9px",fontFamily:"Syne",fontWeight:700,fontSize:10,cursor:"pointer",transition:"background .3s"}}>{waterRpt?"✓":"REPORT"}</button>
            </div>

            {/* Emergency */}
            <button onClick={()=>window.location.href="tel:108"}
              style={{width:"100%",background:"linear-gradient(135deg,#dc2626,#b91c1c)",color:"#fff",border:"none",borderRadius:12,padding:"13px 16px",display:"flex",alignItems:"center",justifyContent:"center",gap:10,cursor:"pointer",boxShadow:"0 4px 14px rgba(220,38,38,.35)",fontFamily:"Syne",fontWeight:800,fontSize:13}} className="hvr">
              <span style={{fontSize:22}}>🚑</span>Emergency 108
            </button>
          </div>
        </div>
      )}

      {nav===1&&<DietLibrary lang={lang}/> }

      {/* Patient tab 2 = Symptoms */}
      {!isAsha&&nav===2&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">

          {/* Header */}
          <div style={{background:"linear-gradient(135deg,#0369a1,#0891b2)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div>
              <div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>🩺 {t.symptoms}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.65)",marginTop:2}}>Tap mic → speak → auto-detect disease</div>
            </div>
            <span style={{fontSize:28}} className="flt">🔬</span>
          </div>

          {/* ── MIC BUTTON + LIVE WAVEFORM ── */}
          <div style={{textAlign:"center",padding:"8px 0 4px"}}>
            <div style={{position:"relative",display:"inline-block",marginBottom:6}}>
              {listening&&<>
                <div style={{position:"absolute",inset:-14,borderRadius:"50%",background:"rgba(220,38,38,.12)",animation:"ripple 1.6s ease-out infinite"}}/>
                <div style={{position:"absolute",inset:-28,borderRadius:"50%",background:"rgba(220,38,38,.07)",animation:"ripple 1.6s ease-out infinite",animationDelay:".55s"}}/>
                <div style={{position:"absolute",inset:-42,borderRadius:"50%",background:"rgba(220,38,38,.04)",animation:"ripple 1.6s ease-out infinite",animationDelay:"1.1s"}}/>
              </>}
              <div onClick={doMic} style={{
                width:120,height:120,borderRadius:"50%",cursor:"pointer",
                background:listening?"linear-gradient(135deg,#dc2626,#b91c1c)":"linear-gradient(135deg,#0369a1,#0284c7,#38bdf8)",
                boxShadow:listening?"0 0 0 4px rgba(220,38,38,.3),0 8px 32px rgba(220,38,38,.5)":"0 8px 32px rgba(3,105,161,.4)",
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                transition:"all .3s",position:"relative",zIndex:1,
                animation:listening?"blink 1s ease-in-out infinite":"none"}}>
                <span style={{fontSize:36,filter:listening?"drop-shadow(0 0 8px rgba(255,255,255,.8))":"none"}}>
                  {listening?"🎙️":"🎤"}
                </span>
                <span style={{color:"#fff",fontFamily:"Syne",fontWeight:800,fontSize:8,letterSpacing:1.5,marginTop:4,textAlign:"center",animation:listening?"blink 0.8s ease-in-out infinite":"none"}}>
                  {listening?"● LISTENING":"TAP TO SPEAK"}
                </span>
              </div>
            </div>

            {/* Audio waveform bars — visible while listening */}
            {listening&&(
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:3,height:28,marginTop:2,marginBottom:4}}>
                {[0.4,0.7,1,0.85,0.55,1,0.7,0.4,0.9,0.6,1,0.5,0.8,0.65,0.45].map((h,i)=>(
                  <div key={i} style={{width:3,borderRadius:3,background:"linear-gradient(to top,#dc2626,#f87171)",height:`${10+h*18}px`,animation:`blink ${0.4+(i%5)*0.15}s ease-in-out infinite`,animationDelay:`${i*0.07}s`}}/>
                ))}
              </div>
            )}

            {/* Status text */}
            <div style={{color:listening?"#dc2626":"#64748b",fontSize:11,marginTop:4,fontFamily:"Syne",fontWeight:listening?700:400,animation:listening?"blink 1.4s ease-in-out infinite":"none"}}>
              {listening?"🔴 Listening… speak your symptoms now":"Tap the mic and speak your symptoms"}
            </div>
            <div style={{color:"#94a3b8",fontSize:9,marginTop:2,fontFamily:"DM Sans"}}>
              {listening?`Speaking in ${lc.label} · Auto-stops when you finish`:`Works in ${lc.label} · Results appear automatically`}
            </div>
          </div>

          {/* ── LIVE TRANSCRIPT BAR ── */}
          <div style={{marginBottom:10,marginTop:8}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:10,color:"#475569",letterSpacing:.4,display:"flex",alignItems:"center",gap:5}}>
                {listening?<><span className="blk" style={{color:"#dc2626",fontSize:12}}>●</span>Live transcript</>:"📝 Your symptoms"}
              </div>
              {symp&&<button onClick={()=>{setSymp("");setRes(null);setInterim("");setMicErr("");}} style={{background:"none",border:"none",color:"#94a3b8",fontSize:10,cursor:"pointer",fontFamily:"DM Sans"}}>✕ Clear</button>}
            </div>
            <div style={{position:"relative"}}>
              <textarea rows={3} value={symp}
                onChange={e=>{setSymp(e.target.value);setRes(null);setMicErr("");}}
                placeholder={listening?"Your words will appear here as you speak…":t.sympPlaceholder}
                style={{width:"100%",border:listening?"2px solid #dc2626":"1.5px solid #e2e8f0",borderRadius:11,padding:"9px 11px",fontSize:12,resize:"none",fontFamily:"DM Sans",lineHeight:1.6,background:listening?"#fff5f5":"#fff",color:"#0f172a",boxShadow:listening?"0 0 0 3px rgba(220,38,38,.12)":"none",transition:"all .3s",outline:"none"}}/>
              {listening&&(
                <div style={{position:"absolute",bottom:8,right:10,display:"flex",alignItems:"center",gap:4,background:"rgba(220,38,38,.1)",borderRadius:20,padding:"2px 8px"}}>
                  <span className="blk" style={{color:"#dc2626",fontSize:10}}>●</span>
                  <span style={{fontFamily:"Syne",fontWeight:700,fontSize:8,color:"#dc2626",letterSpacing:1}}>REC</span>
                </div>
              )}
            </div>
          </div>

          {/* Mic error */}
          {micErr&&(
            <div style={{background:"#fef2f2",border:"1px solid #fca5a5",borderRadius:9,padding:"8px 12px",fontSize:11,color:"#b91c1c",fontFamily:"DM Sans",marginBottom:9,display:"flex",gap:6,alignItems:"flex-start"}} className="fu">
              <span>⚠️</span><span>{micErr}</span>
            </div>
          )}

          {/* Quick symptom chips */}
          <div style={{marginBottom:10}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:5,letterSpacing:.5}}>💡 QUICK SELECT</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {DEMO_SYM.map(s=>(
                <button key={s} onClick={()=>{setSymp(s);setRes(null);}}
                  style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:20,padding:"4px 9px",fontSize:9,cursor:"pointer",color:"#334155",fontFamily:"DM Sans",transition:"all .2s"}} className="cdh">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Language selector */}
          <div style={{marginBottom:10}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:9,color:"#64748b",marginBottom:5,letterSpacing:.5}}>🌐 VOICE LANGUAGE</div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
              {LANG_KEYS.map(k=>{const l=LANG_CONFIG[k];return(
                <button key={k} onClick={()=>onChangeLang(k)}
                  style={{border:`1px solid ${lang===k?"#0284c7":"#e2e8f0"}`,background:lang===k?"#0284c7":"#fff",color:lang===k?"#fff":"#475569",borderRadius:20,padding:"3px 7px",fontSize:9,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans",transition:"all .2s",display:"flex",alignItems:"center",gap:3}}>
                  <span>{l.flag}</span><span>{l.label}</span>
                </button>
              );})}
            </div>
          </div>

          {/* Analyze button */}
          <button onClick={doAnalyze} disabled={!symp.trim()||analyzing||listening}
            style={{width:"100%",background:"linear-gradient(135deg,#0c4a6e,#0369a1)",color:"#fff",border:"none",borderRadius:11,padding:"12px",fontFamily:"Syne",fontWeight:700,fontSize:13,cursor:"pointer",letterSpacing:.4,marginBottom:10,display:"flex",alignItems:"center",justifyContent:"center",gap:6,boxShadow:"0 3px 12px rgba(3,105,161,.22)",opacity:(!symp.trim()||listening)?0.45:1,transition:"opacity .2s"}}>
            {analyzing?<><span className="spi">⚙️</span>{t.detecting}</>:`🔍 ${t.analyze}`}
          </button>

          {/* Inline result */}
          {result&&!dialog&&(
            <div style={{background:"#fff",borderRadius:12,padding:12,border:"1px solid #e2e8f0",borderLeft:`5px solid ${result.catC||"#dc2626"}`,marginBottom:10,boxShadow:"0 2px 12px rgba(0,0,0,.06)"}} className="fu">
              <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:8}}>
                <span style={{fontSize:28}}>{result.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:result.catC||"#dc2626"}}>{result.name||result.disease}</div>
                  <div style={{display:"inline-block",background:(result.status||result.sev)==="SEVERE"?"#dc2626":(result.catC||"#0284c7"),color:"#fff",borderRadius:20,padding:"2px 9px",fontSize:9,fontFamily:"Syne",fontWeight:700,marginTop:4}}>{(result.status||result.sev)==="SEVERE"?"⚠️ SEVERE":"✅ Manageable"}</div>
                  {result.goal&&<div style={{fontSize:10,color:"#0369a1",marginTop:5,fontFamily:"DM Sans",background:"#f0f9ff",borderRadius:6,padding:"3px 7px"}}>💡 {result.goal}</div>}
                </div>
              </div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                <button onClick={()=>setDialog(result)} style={{background:"#e0f2fe",color:"#0369a1",border:"1px solid #7dd3fc",borderRadius:7,padding:"5px 9px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>📋 Full Details</button>
                <button onClick={()=>doSpeak(result)} style={{background:"#f0f9ff",color:"#0369a1",border:"1px solid #bae6fd",borderRadius:7,padding:"5px 9px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>{speaking?"🔊…":"🔊 "+t.speak}</button>
                {result.key&&<button onClick={()=>{setNav(1);setRes(null);}} style={{background:"#dcfce7",color:"#15803d",border:"1px solid #86efac",borderRadius:7,padding:"5px 9px",fontSize:10,fontWeight:600,cursor:"pointer",fontFamily:"DM Sans"}}>🥗 {t.dietPlan}</button>}
              </div>
            </div>
          )}
        </div>
      )}
      {!isAsha&&nav===3&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">
          <div style={{background:"linear-gradient(135deg,#0369a1,#0891b2)",borderRadius:13,padding:"13px 15px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:11,overflow:"hidden"}}>
            <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:15,color:"#fff"}}>{t.waterSafety}</div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:13,color:"#bae6fd"}}>Clean Water = Healthy Village</div><div style={{fontSize:10,color:"rgba(255,255,255,.6)",marginTop:3}}>Follow all 6 steps every day</div></div>
            <span style={{fontSize:40}} className="flt">💧</span>
          </div>
          {PREVENTION_STEPS.map((s,i)=>(
            <div key={i} style={{background:"#fff",borderRadius:10,padding:"10px 12px",display:"flex",alignItems:"center",gap:10,marginBottom:6,border:"1px solid #e2e8f0"}}>
              <div style={{minWidth:25,height:25,borderRadius:"50%",background:"linear-gradient(135deg,#0369a1,#0891b2)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,fontSize:11}}>{i+1}</div>
              <span style={{fontSize:20}}>{s.icon}</span>
              <div><div style={{fontFamily:"Syne",fontWeight:700,fontSize:12,color:"#0f172a"}}>{s.title}</div><div style={{fontSize:10,color:"#64748b",marginTop:2,lineHeight:1.5}}>{s.desc}</div></div>
            </div>
          ))}
          <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:11,padding:12,marginTop:4}}>
            <div style={{fontFamily:"Syne",fontWeight:700,color:"#854d0e",marginBottom:3,fontSize:12}}>💡 Reminder</div>
            <div style={{fontSize:11,color:"#713f12",lineHeight:1.6}}>Never drink from wells, ponds or rivers during monsoon. Use ORS for sick children. Boiled water prevents 80%+ of waterborne diseases.</div>
          </div>
        </div>
      )}

      {/* ASHA tab 2 = Community */}
      {/* ── ASHA: Tab 1 = Patients ── */}
      {isAsha&&nav===1&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">
          <div style={{background:"linear-gradient(135deg,#0f766e,#0d9488)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>🧑‍⚕️ Patient Management</div><div style={{fontSize:10,color:"rgba(255,255,255,.65)",marginTop:2}}>Register · Monitor · Follow-up</div></div>
            <span style={{fontSize:28}} className="flt">🏥</span>
          </div>
          <PatientRegistration/>
          <HealthCheckup/>
          <HouseholdSurvey/>
        </div>
      )}

      {/* ── ASHA: Tab 2 = Medicines ── */}
      {isAsha&&nav===2&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">
          <div style={{background:"linear-gradient(135deg,#7c3aed,#6d28d9)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>💊 Medicine & Distribution</div><div style={{fontSize:10,color:"rgba(255,255,255,.65)",marginTop:2}}>Track stock · Distribute · Broadcast</div></div>
            <span style={{fontSize:28}} className="flt">💊</span>
          </div>
          <MedicineDistribution/>
          {/* Health Awareness Broadcast */}
          <HealthBroadcast/>
          <EmergencyReport/>
        </div>
      )}

      {/* ── ASHA: Tab 3 = Reports ── */}
      {isAsha&&nav===3&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">
          <div style={{background:"linear-gradient(135deg,#dc2626,#b91c1c)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>📊 Reports & Alerts</div><div style={{fontSize:10,color:"rgba(255,255,255,.65)",marginTop:2}}>Disease data · Outbreaks · Map</div></div>
            <span style={{fontSize:28}} className="flt">📊</span>
          </div>
          <DiseaseCasesGraph/>
          <OutbreakAlert/>
          <AlertsPanel/>
          <WaterMonitor/>
          <VillageMap/>
        </div>
      )}

      {/* ── ASHA: Tab 4 = Tools ── */}
      {isAsha&&nav===4&&(
        <div style={{flex:1,overflowY:"auto",background:"#f1f5f9",padding:"12px 12px 80px"}} className="fu">
          <div style={{background:"linear-gradient(135deg,#be185d,#9d174d)",borderRadius:13,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div><div style={{fontFamily:"Syne",fontWeight:800,fontSize:14,color:"#fff"}}>🛠️ Health Tools</div><div style={{fontSize:10,color:"rgba(255,255,255,.65)",marginTop:2}}>Maternal · Vaccination · Community</div></div>
            <span style={{fontSize:28}} className="flt">🛠️</span>
          </div>
          <MaternalCare/>
          <VaccinationTracker/>
          <CommunityMonitor lang={lang} location={location}/>
        </div>
      )}

      {/* ── BOTTOM NAV ── */}
      <div style={{display:"flex",background:"#fff",borderTop:"1px solid #e2e8f0",flexShrink:0,paddingBottom:2}}>
        {BOT_NAV.map((b,i)=>(
          <button key={b.lb} className="th" onClick={()=>setNav(i)}
            style={{flex:1,border:"none",background:nav===i?"#f0f9ff":"transparent",padding:"7px 2px 5px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:1,position:"relative",transition:"background .2s"}}>
            <span style={{fontSize:19,lineHeight:1}}>{b.icon}</span>
            <span style={{fontSize:8,fontWeight:700,color:nav===i?"#0369a1":"#64748b",fontFamily:"Syne",letterSpacing:.2}}>{b.lb}</span>
            {nav===i&&<div style={{position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",width:18,height:2.5,borderRadius:2,background:"#0284c7"}}/>}
          </button>
        ))}
      </div>

      {/* AI Chatbot — floating bottom right */}
      <AIChatBot lang={lang}/>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   ROOT ORCHESTRATOR
══════════════════════════════════════════════════════════════════ */
export default function App() {
  const [phase,setPhase] = useState("splash");
  const [user,setUser]   = useState(null);
  const [loc,setLoc]     = useState(null);
  const [lang,setLang]   = useState("english");

  const handleLogout = () => {
    setUser(null); setLoc(null); setLang("english"); setPhase("login");
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#030f1e 0%,#0a3d62 50%,#063a4a 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"20px 16px",fontFamily:"'DM Sans',sans-serif"}}>
      <style>{G}</style>
      <div style={{width:390,height:"88vh",maxHeight:780,background:"#f8fafc",borderRadius:42,overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:"0 48px 96px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.07),inset 0 1px 0 rgba(255,255,255,.12)",border:"3px solid #1e293b",position:"relative"}}>
        {/* Status bar */}
        <div style={{background:"#030f1e",color:"#e2e8f0",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 20px",flexShrink:0}}>
          <span style={{fontFamily:"Syne",fontWeight:700,letterSpacing:1,fontSize:11}}>9:41</span>
          <div style={{display:"flex",gap:6,alignItems:"center",fontSize:10,color:"#94a3b8",fontFamily:"DM Sans"}}>
            <span style={{fontSize:11}}>📶</span><span>4G</span><span style={{fontSize:11}}>🔋</span><span>98%</span>
          </div>
        </div>
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minHeight:0}}>
          {phase==="splash"   && <SplashScreen onDone={()=>setPhase("login")}/>}
          {phase==="login"    && <LoginScreen  onLogin={u=>{setUser(u);setPhase("profile");}}/>}
          {phase==="profile"  && <ProfileSetupScreen user={user} onDone={u=>{setUser(u);setPhase("location");}}/>}
          {phase==="location" && <LocationScreen user={user} onLocation={(c,a)=>{setLoc({coords:c,address:a});setPhase(user?.role==="patient"?"micPermission":"language");}}/>}
          {phase==="micPermission" && <MicPermissionScreen onDone={()=>setPhase("language")}/>}
          {phase==="language" && <LanguageSelector onSelect={k=>{setLang(k);setPhase("app");}}/>}
          {phase==="app"      && <MainApp user={user} location={loc} lang={lang} onChangeLang={setLang} onLogout={handleLogout}/>}
        </div>
      </div>
      <div style={{marginTop:14,color:"rgba(255,255,255,.3)",fontSize:10,fontFamily:"DM Sans",letterSpacing:1}}>AQUAALERT · v12.0 · 16 Languages · 30 Diseases · Full ASHA Suite</div>
    </div>
  );
}