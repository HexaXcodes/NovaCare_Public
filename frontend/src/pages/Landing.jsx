import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

const LABELS = {
  en: {
    title: 'NOVACARE',
    sub: 'AI-Powered Community Healthcare & Early NCD Triage',
    patient: 'Patient Portal',
    patientCode: 'PT-ACCESS',
    patientDesc: 'Access your health records, plain-language diagnostic reports, and personalized daily diet plans.',
    asha: 'ASHA Worker Portal',
    ashaCode: 'AW-ACCESS',
    ashaDesc: 'Conduct on-site patient registrations, risk assessments, voice triage, and rPPG vitals extraction.',
    doctor: 'PHC Doctor Portal',
    doctorCode: 'DR-ACCESS',
    doctorDesc: 'Review high-risk patient lists, manage health campaigns, and analyze local village risk heatmaps.',
    systemOnline: 'SYSTEM ONLINE',
    activeScreening: 'Rural screening network active',
    featuresTitle: 'PLATFORM CAPABILITIES',
    featuresSub: 'Advanced telemetry & offline-first healthcare delivery infrastructure',
    featTriage: 'AI Risk Triage',
    featTriageDesc: 'Instant composite risk indexing integrating IDRS metrics, voice biomarkers, and camera-based HRV flags.',
    featOffline: 'Offline-First Sync',
    featOfflineDesc: 'Secure local SQLite caching designed for off-grid rural clinics, seamlessly syncing with cloud MongoDB.',
    featTts: 'Multilingual TTS',
    featTtsDesc: 'Accessible plain-language medical reports translated and read aloud in 7 regional Indian languages.',
    statsVillages: 'VILLAGES COVERED',
    statsScreened: 'PATIENTS SCREENED',
    statsAsha: 'ACTIVE ASHA WORKERS',
  },
  hi: {
    title: 'नोवाकेयर',
    sub: 'एआई-संचालित सामुदायिक स्वास्थ्य सेवा और प्रारंभिक एनसीडी ट्राइएज',
    patient: 'रोगी पोर्टल',
    patientCode: 'PT-ACCESS',
    patientDesc: 'अपने स्वास्थ्य रिकॉर्ड, सरल भाषा में निदान रिपोर्ट और व्यक्तिगत दैनिक आहार योजनाओं तक पहुंचें।',
    asha: 'आशा कार्यकर्ता पोर्टल',
    ashaCode: 'AW-ACCESS',
    ashaDesc: 'साइट पर रोगी पंजीकरण, जोखिम मूल्यांकन, आवाज ट्राइएజ్ और आरपीपीजी महत्वपूर्ण डेटा निकालें।',
    doctor: 'पीएचसी डॉक्टर पोर्टल',
    doctorCode: 'DR-ACCESS',
    doctorDesc: 'उच्च जोखिम वाले रोगियों की सूची की समीक्षा करें, स्वास्थ्य अभियानों का प्रबंधन करें और ग्राम जोखिम हीटमैप का विश्लेषण करें।',
    systemOnline: 'सिस्टम ऑनलाइन',
    activeScreening: 'ग्रामीण स्वास्थ्य जांच नेटवर्क सक्रिय',
    featuresTitle: 'मंच की विशेषताएं',
    featuresSub: 'उन्नत टेलीमेट्री और ऑफलाइन-फर्స్ట్ स्वास्थ्य सेवा वितरण ढांचा',
    featTriage: 'एआई जोखिम ट्राइएज',
    featTriageDesc: 'आईडीआरएस मेट्रिक्स, वॉयस बायोमार्कर और कैमरा-आधारित एचआरवी झंडे को एकीकृत करने वाला त्वरित समग्र जोखिम सूचకాंक।',
    featOffline: 'ऑफलाइन-फర్స్ట్ సింక్',
    featOfflineDesc: 'ऑफ-ग्रिड ग्रामीण क्लीनिकों के लिए सुरक्षित स्थानीय एसक्यूलाइट कैशिंग, क्लाउड मोंगोडीबी के साथ आसानी से सिंक हो रहा है।',
    featTts: 'बहुभाषी टीटीएस',
    featTtsDesc: '7 क्षेत्रीय भारतीय भाषाओं में अनुवादित और जोर से पढ़ी जाने वाली सरल-भाषा चिकित्सा रिपोर्ट।',
    statsVillages: 'कवर किए गए गाँव',
    statsScreened: 'जांचे गए रोगी',
    statsAsha: 'सक्रिय आशा कार्यकर्ता',
  },
  kn: {
    title: 'ನೋವಾಕೇರ್',
    sub: 'ಎಐ-ಚಾಲಿತ ಸಮುದಾಯ ಆರೋಗ್ಯ ಮತ್ತು ಆರಂಭಿಕ ಎನ್‌ಸಿಡಿ ಟ್ರಯಾಜ್',
    patient: 'ರೋಗಿ ಪೋರ್ಟಲ್',
    patientCode: 'PT-ACCESS',
    patientDesc: 'ನಿಮ್ಮ ಆರೋಗ್ಯ ದಾಖಲೆಗಳು, ಸರಳ ಭಾಷೆಯ ರೋಗನಿರ್ಣಯ ವರದಿಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ದೈನಂದಿನ ಆಹಾರ ಯೋಜನೆಗಳನ್ನು ಪ್ರವೇಶಿಸಿ.',
    asha: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ ಪೋರ್ಟಲ್',
    ashaCode: 'AW-ACCESS',
    ashaDesc: 'ಸ್ಥಳದಲ್ಲೇ ರೋಗಿಗಳ ನೋಂದಣಿ, ಅಪಾಯದ ಮೌಲ್ಯಮಾపನ, ಧ್ವನಿ ಟ್ರಯಾಜ್ ಮತ್ತು ಆರ್ಪಿಪಿಜಿ ಪ್ರಮುಖ ಡೇಟಾ ಹೊರತೆಗೆಯುವಿಕೆಯನ್ನು ನಡೆಸಿ.',
    doctor: 'ಪಿಎಚ್‌ಸಿ ವೈದ್ಯರ ಪೋರ್ಟಲ್',
    doctorCode: 'DR-ACCESS',
    doctorDesc: 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ರೋಗಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಆರೋಗ್ಯ ಪ್ರಚಾರಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ಸ್ಥಳೀಯ ಗ್ರಾಮ ಅಪಾಯದ ಹೀಟ್‌ಮ್ಯಾಪ್‌ಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ.',
    systemOnline: '细统在线',
    activeScreening: 'ಗ್ರಾಮೀಣ ತಪಾಸಣೆ ನೆಟ್‌ವರ್ಕ್ ಸಕ್ರಿಯವಾಗಿದೆ',
    featuresTitle: 'ವೇದಿಕೆಯ ಸಾಮರ್ಥ್ಯಗಳು',
    featuresSub: 'ಸುಧಾರಿತ ಟೆಲಿಮೆಟ್ರಿ ಮತ್ತು ಆಫ್‌ಲೈನ್-ಫಸ್ಟ್ ಆರೋಗ್ಯ ವಿತರಣಾ ಮೂಲಸೌಕರ್ಯ',
    featTriage: 'ಎಐ ರಿಸ್ಕ್ ಟ್ರಯಾಜ್',
    featTriageDesc: 'ಐಡಿಆರ್ಎಸ್ ಮೆಟ್ರಿಕ್ಸ್, ಧ್ವನಿ ಬಯೋಮาร์ಕರ್‌ಗಳು ಮತ್ತು ಕ್ಯಾಮೆರಾ ಆಧಾರಿತ ಎಚ್‌ಆರ್‌ವಿ ಫ್ಲ್ಯಾಗ್‌ಗಳನ್ನು ಸಂಯೋಜಿಸುವ ತ್ವರಿత ಅಪಾಯದ ಸೂಚ್ಯಂಕ.',
    featOffline: 'ಆಫ್‌ಲೈನ್-ಫಸ್ಟ್ ಸಿಂಕ್',
    featOfflineDesc: 'ಆಫ್-ಗ್ರಿಡ್ ಗ್ರಾಮೀಣ ಚಿಕಿತ್ಸಾಲಯಗಳಿಗಾಗಿ ಸುಲಭ ಮತ್ತು ಸುರಕ್ಷಿತ ಸ್ಥಳೀಯ ಸಿಂಕ್.',
    featTts: 'ಬಹುಭಾಷಾ ಟಿಟಿಎಸ್',
    featTtsDesc: '7 ಪ್ರಾದೇಶಿಕ ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಸರಳ ಭಾಷೆಯ ವೈದ್ಯಕೀಯ ವರದಿಗಳು.',
    statsVillages: 'ವ್ಯಾಪಿಸಿರುವ ಹಳ್ಳಿಗಳು',
    statsScreened: 'ರೋಗಿಗಳ ತಪಾಸಣೆ',
    statsAsha: 'ಸಕ್ರಿಯ ಆಶಾ ಕಾರ್ಯಕರ್ತೆಯರು',
  },
  ta: {
    title: 'நோவாகேர்',
    sub: 'செயற்கை நுண்ணறிவு அடிப்படையிலான சமூக சுகாதாரம் மற்றும் ஆரம்பக்கட்ட என்சிடி வகைப்பாடு',
    patient: 'நோயாளி போர்டல்',
    patientCode: 'PT-ACCESS',
    patientDesc: 'உங்கள் சுகாதார பதிவுகள், எளிய மொழி மருத்துவ அறிக்கைகள் மற்றும் தனிப்பயனாக்கப்பட்ட தினசரி உணவுத் திட்டங்களை அணுகவும்.',
    asha: 'ஆஷா பணியாளர் போர்டல்',
    ashaCode: 'AW-ACCESS',
    ashaDesc: 'ஆன்-சைட் நோயாளி பதிவுகள், இடர் மதிப்பீடுகள், குரல் வகைப்பாடு மற்றும் ஆர்.பி.பி.ஜி முக்கியத் தரவுகளை மீட்டெடுக்கவும்.',
    doctor: 'பி.எச்.சி மருத்துவர் போர்டல்',
    doctorCode: 'DR-ACCESS',
    doctorDesc: 'அதிக ஆபத்துள்ள நோயாளிகளின் பட்டியலை மதிப்பாய்வு செய்யவும், சுகாதார பிரச்சாரங்களை நிர்வகிக்கவும் மற்றும் கிராமப்புற இடர் வரைபடங்களை பகுப்பாய்வு செய்யவும்.',
    systemOnline: 'சிஸ்டம் ஆன்லைன்',
    activeScreening: 'கிராமப்புற சுகாதார பரிசோதனை நெட்வொர்க் செயலில் உள்ளது',
    featuresTitle: 'தளத்தின் திறன்கள்',
    featuresSub: 'மேம்பட்ட டெலிமெட்ரி மற்றும் ஆஃப்லைன்-முதல் சுகாதார விநியோக உள்கட்டமைப்பு',
    featTriage: 'ஏஐ இடர் வகைப்பாடு',
    featTriageDesc: 'ஐடிஆர்எஸ் அளவீடுகள், குரல் பயோமார்க்ஸ் மற்றும் கேமரா அடிப்படையிலான எச்ஆர்வி கொடிகளை ஒருங்கிணைக்கும் உடனடி கூட்டு இடர் குறியீடு.',
    featOffline: 'ஆஃப்லைன்-முதல் ஒத்திசைவு',
    featOfflineDesc: 'ஆஃப்-கிரிட் கிராமப்புற கிளினிக்குகளுக்கான பாதுகாப்பான உள்ளூர் எஸ்கியூலைட் தற்காலிக சேமிப்பு, கிளவுட் மோங்கோடிபியுடன் எளிதாக ஒத்திசைக்கிறது.',
    featTts: 'பல்மொழி டிடிஎஸ்',
    featTtsDesc: '7 பிராந்திய இந்திய மொழிகளில் மொழிபெயர்க்கப்பட்டு சத்தமாக வாசிக்கப்படும் எளிய மொழி மருத்துவ அறிக்கைகள்.',
    statsVillages: 'கவரப்பட்ட கிராமங்கள்',
    statsScreened: 'பரிசோதிக்கப்பட்ட நோயாளிகள்',
    statsAsha: 'செயலில் உள்ள ஆஷா பணியாளர்கள்',
  },
  te: {
    title: 'నోవాకేర్',
    sub: 'ఏఐ-ఆధారిత కమ్యూనిటీ హెల్త్‌కేర్ & ప్రారంభ ఎన్‌సిడి ట్రయాజ్',
    patient: 'రోగి పోర్టల్',
    patientCode: 'PT-ACCESS',
    patientDesc: 'మీ ఆరోగ్య రికార్డులు, సరళమైన భాషా నివేదికలు మరియు వ్యక్తిగతీకరించిన రోజువారీ ఆహార ప్రణాళికలను యాక్సెస్ చేయండి.',
    asha: 'ఆశా కార్యకర్త పోర్టల్',
    ashaCode: 'AW-ACCESS',
    ashaDesc: 'ఆన్-సైట్ రోగి నమోదులు, ప్రమాద అంచనాలు, వాయిస్ ట్రయాజ్ మరియు ఆర్‌పిపిజి కీలక డేటాను సేకరించండి.',
    doctor: 'పిహెచ్‌సి వైద్యుల పోర్టల్',
    doctorCode: 'DR-ACCESS',
    doctorDesc: 'ఎక్కువ ప్రమాదం ఉన్న రోగుల జాబితాను సమీక్షించండి, ఆరోగ్య ప్రచారాలను నిర్వహించండి మరియు గ్రామ స్థాయి ప్రమాద హీట్‌మ్యాప్‌లను విశ్లేషించండి.',
    systemOnline: 'సిస్టమ్ ఆన్‌లైన్',
    activeScreening: 'గ్రామీణ స్క్రీనింగ్ నెట్‌వర్క్ సక్రియంగా ఉంది',
    featuresTitle: 'ప్లాట్‌ఫారమ్ సామర్థ్యాలు',
    featuresSub: 'అధునాతన టెలిమెట్రీ & ఆఫ్-లైన్ ఫస్ట్ హెల్త్‌కేర్ డెలివరీ ఇన్ఫ్రాస్ట్రక్చర్',
    featTriage: 'ఏఐ రిస్క్ ట్రయాజ్',
    featTriageDesc: 'ఐడిఆర్ఎస్ కొలతలు, వాయిస్ బయోమార్కర్లు మరియు కెమెరా ఆధారిత హెచ్ఆర్‌వి ఫ్లాగ్‌లను అనుసంధానించే తక్షణ ప్రమాద సూచీ.',
    featOffline: 'ఆఫ్‌లైన్-ఫస్ట్ సింక్',
    featOfflineDesc: 'ఆఫ్-గ్రిడ్ గ్రామీణ క్లినిక్‌ల కోసం సురక్షితమైన స్థానిక ఎస్‌క్యూలైట్ కాషింగ్, క్లౌడ్ మొంగోడిబితో సులభంగా సింక్.',
    featTts: 'బహుభాషా టిటిఎస్',
    featTtsDesc: '7 ప్రాంతీయ భారతీయ భాషలలో అనువదించబడిన మరియు బిగ్గరగా చదవగలిగే సాధారణ భాషా నివేదికలు.',
    statsVillages: 'కవర్ చేయబడిన గ్రామాలు',
    statsScreened: 'పరీక్షించిన రోగులు',
    statsAsha: 'సక్రియ ఆశా కార్యకర్తలు',
  }
}

export default function Landing() {
  const navigate = useNavigate()
  const { lang, changeLang, LANGS } = useLang()
  const L = LABELS[lang] || LABELS.en

  // Cinematic Netflix-style intro overlay controller (runs on component mount and page refresh)
  const [showIntro, setShowIntro] = useState(true)
  const [fadeAway, setFadeAway] = useState(false)

  useEffect(() => {
    if (showIntro) {
      const fadeTimer = setTimeout(() => {
        setFadeAway(true)
      }, 2600)

      const unmountTimer = setTimeout(() => {
        setShowIntro(false)
      }, 3800)

      return () => {
        clearTimeout(fadeTimer)
        clearTimeout(unmountTimer)
      }
    }
  }, [showIntro])

  const portals = [
    {
      name: L.patient,
      code: L.patientCode,
      desc: L.patientDesc,
      path: '/login/patient',
      accent: '#22D3EE',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#22D3EE] drop-shadow-[0_0_4px_rgba(34,211,238,0.6)]">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 8v8M8 12h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      tag: 'SECURE ENCRYPTED CHANNEL',
    },
    {
      name: L.asha,
      code: L.ashaCode,
      desc: L.ashaDesc,
      path: '/login/asha',
      accent: '#10F0A0',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#10F0A0] drop-shadow-[0_0_4px_rgba(16,240,160,0.6)]">
          <rect x="8" y="2" width="8" height="4" rx="1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 11l-3 3h6l-3 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      tag: 'OFFLINE CACHE ENABLED',
    },
    {
      name: L.doctor,
      code: L.doctorCode,
      desc: L.doctorDesc,
      path: '/login/doctor',
      accent: '#2563EB',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#2563EB] drop-shadow-[0_0_4px_rgba(37,99,235,0.6)]">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="10" strokeDasharray="3 3" className="opacity-30" />
        </svg>
      ),
      tag: 'PHC CLINIC OVERWATCH',
    },
  ]

  const features = [
    {
      title: L.featTriage,
      desc: L.featTriageDesc,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#22D3EE]">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      badge: 'REALTIME ML',
      detail: 'IDRS + Speech + rPPG'
    },
    {
      title: L.featOffline,
      desc: L.featOfflineDesc,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#22D3EE]">
          <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      badge: 'SQLITE + MONGO',
      detail: 'Auto-sync active'
    },
    {
      title: L.featTts,
      desc: L.featTtsDesc,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#22D3EE]">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      badge: '7 LANGUAGES',
      detail: 'Voiceovers ready'
    },
  ]

  return (
    <>
    {showIntro && (
      <div className={`fixed inset-0 z-[9999] bg-[#040814] flex flex-col items-center justify-center overflow-hidden cinematic-fade-layer ${fadeAway ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {/* Subtle Cybernetic Grid lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#040814_85%)] z-10 pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(34,211,238,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.15)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
          
          {/* Scanning Sweep Lasers */}
          <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent opacity-65 animate-scan z-10" />
          <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#10F0A0] to-transparent opacity-65 animate-scan-reverse z-10" />

          {/* Glowing cinematic logo container */}
          <div className="relative z-20 flex flex-col items-center justify-center" style={{ transform: 'translateY(-8%)' }}>
            {/* Soft backdrop radial cyan/emerald neon glow */}
            <div className="absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-gradient-to-br from-[#22D3EE]/8 to-[#10F0A0]/8 blur-[80px] sm:blur-[120px] pointer-events-none" />

            {/* Netflix-style cinematic zoom text */}
            <h1 className="cinematic-text mono font-black tracking-[0.25em] uppercase leading-none select-none text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#FFFFFF] to-[#10F0A0] filter drop-shadow-[0_0_12px_rgba(34,211,238,0.75)]">
              NOVA CARE
            </h1>

            {/* System initializing subtitle */}
            <div className="cinematic-sub-text mono text-[9px] sm:text-xs text-[#22D3EE] tracking-[0.45em] uppercase opacity-0 mt-5 select-none font-bold">
              INITIALIZING RURAL CLINICAL SYSTEM
            </div>
          </div>
        </div>
      )}

    <div className="w-full max-w-6xl mx-auto flex flex-col space-y-12 animate-fade px-4 sm:px-6 relative">
      {/* Dynamic Diagnostic Styles Injector */}
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Premium Enhanced Styles */
        .nc-glass-enhanced {
          background: rgba(8, 12, 28, 0.75) !important;
          backdrop-filter: blur(8px) saturate(160%);
          -webkit-backdrop-filter: blur(8px) saturate(160%);
          border: 1px solid rgba(44, 58, 110, 0.7);
          box-shadow: inset 0 0 16px rgba(34, 211, 238, 0.03), 0 4px 24px rgba(0, 0, 0, 0.6);
        }

        .nc-role-card-enhanced {
          position: relative;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          border-left: 2px solid var(--accent) !important;
        }

        .nc-role-card-enhanced:hover {
          transform: translateY(-5px);
          border-color: var(--accent) !important;
          background: rgba(12, 18, 42, 0.9) !important;
          box-shadow: 
            0 12px 30px -6px color-mix(in oklab, var(--accent) 25%, transparent),
            0 0 0 1.5px var(--accent),
            4px 4px 0 0 var(--accent) !important;
        }

        .nc-role-card-enhanced .nc-icon-wrapper {
          background: rgba(31, 42, 80, 0.3);
          border: 1px solid rgba(44, 58, 110, 0.6);
          transition: all 0.3s ease;
        }

        .nc-role-card-enhanced:hover .nc-icon-wrapper {
          border-color: var(--accent) !important;
          background: color-mix(in oklab, var(--accent) 15%, transparent) !important;
          transform: scale(1.05);
        }

        .nc-tile-enhanced {
          position: relative;
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .nc-tile-enhanced:hover {
          transform: translateY(-3px);
          border-color: #22D3EE !important;
          box-shadow: 0 8px 24px -4px rgba(34, 211, 238, 0.2), 0 0 0 1px #22D3EE !important;
        }

        /* Pulsing Radar Ring */
        .radar-pulse-ring {
          position: absolute;
          inset: -6px;
          border: 1px solid #10F0A0;
          border-radius: 9999px;
          pointer-events: none;
          opacity: 0.8;
          animation: radar-sweep 2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        @keyframes radar-sweep {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }

        /* Glowing diagnostic grids */
        .diag-grid {
          background-image: 
            radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.08) 0%, transparent 60%),
            radial-gradient(circle at 10% 80%, rgba(37, 99, 235, 0.06) 0%, transparent 50%);
          pointer-events: none;
          position: absolute;
          inset: 0;
          z-index: -2;
        }

        /* Decorative bracket markers */
        .decor-corner {
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: #22D3EE;
          border-style: solid;
          opacity: 0.55;
          pointer-events: none;
        }
        .decor-tl { top: 6px; left: 6px; border-width: 1.5px 0 0 1.5px; }
        .decor-tr { top: 6px; right: 6px; border-width: 1.5px 1.5px 0 0; }
        .decor-bl { bottom: 6px; left: 6px; border-width: 0 0 1.5px 1.5px; }
        .decor-br { bottom: 6px; right: 6px; border-width: 0 1.5px 1.5px 0; }

        /* Cinematic Netflix-style Intro Animations (Highly GPU-Optimized) */
        .cinematic-fade-layer {
          transition: opacity 1200ms cubic-bezier(0.25, 1, 0.5, 1);
          will-change: opacity;
        }

        .cinematic-text {
          font-size: 2.75rem;
          letter-spacing: 0.3em;
          animation: logo-cinematic-zoom 3.8s cubic-bezier(0.1, 0.8, 0.15, 1) forwards;
          will-change: transform, opacity;
        }

        @media (min-width: 640px) {
          .cinematic-text {
            font-size: 5rem;
            letter-spacing: 0.35em;
          }
        }

        @keyframes logo-cinematic-zoom {
          0% {
            transform: scale(0.65);
            opacity: 0;
            filter: blur(12px) drop-shadow(0 0 0px rgba(34, 211, 238, 0));
          }
          15% {
            transform: scale(0.9);
            opacity: 1;
            filter: blur(0px) drop-shadow(0 0 15px rgba(34, 211, 238, 0.85));
          }
          75% {
            transform: scale(1.15);
            opacity: 1;
            filter: blur(0px) drop-shadow(0 0 25px rgba(34, 211, 238, 1));
          }
          100% {
            transform: scale(3.5);
            opacity: 0;
            filter: blur(15px) drop-shadow(0 0 40px rgba(16, 240, 160, 0));
          }
        }

        .cinematic-sub-text {
          animation: sub-text-reveal 2.8s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          animation-delay: 0.6s;
          will-change: transform, opacity;
        }

        @keyframes sub-text-reveal {
          0% {
            opacity: 0;
            transform: translateY(12px);
            letter-spacing: 0.25em;
          }
          25% {
            opacity: 0.75;
            transform: translateY(0);
            letter-spacing: 0.45em;
          }
          75% {
            opacity: 0.75;
            transform: translateY(0);
            letter-spacing: 0.5em;
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
          }
        }

        /* Sweep laser animations */
        .animate-scan {
          animation: scan-line 3.8s linear infinite;
        }

        .animate-scan-reverse {
          animation: scan-line-reverse 3.8s linear infinite;
        }

        @keyframes scan-line {
          0% { top: 0%; opacity: 0; }
          8% { opacity: 0.65; }
          92% { opacity: 0.65; }
          100% { top: 100%; opacity: 0; }
        }

        @keyframes scan-line-reverse {
          0% { bottom: 0%; opacity: 0; }
          8% { opacity: 0.65; }
          92% { opacity: 0.65; }
          100% { bottom: 100%; opacity: 0; }
        }
      `}} />

      {/* Cybernetic ambient background overlay */}
      <div className="diag-grid" />

      {/* HEADER SECTION */}
      <header className="nc-glass-enhanced p-5 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-line relative overflow-hidden">
        {/* Decorative corner brackets inside header */}
        <span className="decor-corner decor-tl" />
        <span className="decor-corner decor-tr" />
        <span className="decor-corner decor-bl" />
        <span className="decor-corner decor-br" />

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-cyan flex items-center justify-center relative">
            <span className="absolute inset-[3px] border border-cyan/30" />
            <span className="absolute w-1.5 h-1.5 bg-cyan top-0 left-0" />
            <span className="absolute w-1.5 h-1.5 bg-cyan bottom-0 right-0" />
            <div className="w-4 h-4 bg-cyan animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="mono font-black text-cyan text-2xl tracking-[0.25em] block leading-none">
                {L.title}
              </span>
              <span className="mono text-[8px] bg-cyan/10 text-cyan border border-cyan/30 px-1 py-0.2 rounded-none font-bold uppercase tracking-widest">
                ONLINE
              </span>
            </div>
            <span className="mono text-[9px] text-ink-3 tracking-widest mt-1 block">
              RURAL NCD TRIAGE NODE // DIST.SECURE_SYNC
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 border border-line/60 px-4 py-1.5 bg-surface-2/30 relative">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10F0A0] opacity-75"></span>
              <span className="relative inline-flex rounded-none h-2 w-2 bg-[#10F0A0]"></span>
            </span>
            <span className="mono text-[10px] text-ink-2 tracking-widest uppercase">
              {L.systemOnline} // {L.activeScreening}
            </span>
          </div>

          <select
            value={lang}
            onChange={e => changeLang(e.target.value)}
            className="bg-surface border border-line text-ink-2 font-mono text-xs px-3 py-1.5 focus:outline-none focus:border-cyan cursor-pointer rounded-none hover:bg-surface-2 transition"
          >
            {Object.entries(LANGS).map(([v, label]) => (
              <option key={v} value={v} className="bg-surface">{label}</option>
            ))}
          </select>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="text-center py-8 px-4 space-y-6 max-w-3xl mx-auto relative">
        <div className="inline-flex items-center gap-3 border border-cyan/30 px-4 py-1.5 bg-cyan/5 text-cyan mono text-xs tracking-widest uppercase rounded-none relative">
          <span className="relative flex h-2 w-2">
            <span className="radar-pulse-ring" />
            <span className="relative inline-flex rounded-none h-2 w-2 bg-cyan"></span>
          </span>
          SECURE CLINICAL COMMUNICATIONS INTERFACE
        </div>

        <h1 className="mono font-black text-5xl sm:text-7xl tracking-wider text-ink leading-tight">
          {L.title} <span className="text-cyan font-light tracking-normal">PORTAL</span>
        </h1>

        <p className="text-ink-2 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          {L.sub}
        </p>

        {/* STATS MATRIX */}
        <div className="grid grid-cols-3 gap-2 border border-line/80 bg-[#070c1b]/80 p-2.5 max-w-xl mx-auto mt-8 shadow-xl relative">
          {/* Subtle corners for stats matrix */}
          <span className="decor-corner decor-tl border-cyan/40" />
          <span className="decor-corner decor-tr border-cyan/40" />
          <span className="decor-corner decor-bl border-cyan/40" />
          <span className="decor-corner decor-br border-cyan/40" />
          {[
            { value: '500+', label: L.statsVillages, code: 'LOC_NODES' },
            { value: '50K+', label: L.statsScreened, code: 'REC_UPDATED' },
            { value: '200+', label: L.statsAsha, code: 'STAFF_ACTV' },
          ].map((stat, i) => (
            <div key={i} className="border border-line/40 p-4 bg-surface-2/20 hover:bg-surface-2/60 transition group relative">
              <span className="mono text-[8px] text-ink-3 tracking-widest block mb-1.5 text-left">{stat.code}</span>
              <span className="mono text-3xl font-black text-cyan block group-hover:scale-105 transition-transform duration-200">{stat.value}</span>
              <span className="mono text-[9px] text-ink-2 tracking-wider block mt-1 uppercase leading-tight font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PORTAL NAVIGATION (THE THREE PORTAL CARDS) */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 px-1">
          <span className="mono text-cyan text-sm">[01]</span>
          <h2 className="mono font-bold text-ink text-sm tracking-wider uppercase">
            AUTHENTICATED ACCESS CHANNELS
          </h2>
          <div className="flex-1 h-[1px] bg-line/60" />
          <span className="mono text-ink-3 text-[9px] tracking-widest hidden sm:inline">SELECT USER ROLE TO INITIATE SECURITY PROTOCOL</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portals.map(portal => (
            <div
              key={portal.path}
              onClick={() => navigate(portal.path)}
              className="nc-role-card-enhanced nc-glass-enhanced p-6 cursor-pointer flex flex-col justify-between min-h-[260px] group relative overflow-hidden"
              style={{ '--accent': portal.accent }}
            >
              {/* Card visual elements */}
              <span className="decor-corner decor-tl opacity-30 group-hover:opacity-100 transition-opacity border-cyan/40" />
              <span className="decor-corner decor-tr opacity-30 group-hover:opacity-100 transition-opacity border-cyan/40" />
              <span className="decor-corner decor-bl opacity-30 group-hover:opacity-100 transition-opacity border-cyan/40" />
              <span className="decor-corner decor-br opacity-30 group-hover:opacity-100 transition-opacity border-cyan/40" />

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="mono text-[9px] text-ink-2 bg-surface px-2.5 py-1 border border-line font-bold">
                    {portal.code}
                  </span>
                  <div className="nc-icon-wrapper w-10 h-10 flex items-center justify-center text-xl">
                    {portal.icon}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="mono text-[8px] text-ink-3 tracking-widest block font-bold">
                    {portal.tag}
                  </span>
                  <h3 className="mono text-xl font-bold text-ink group-hover:text-cyan transition-colors leading-none">
                    {portal.name}
                  </h3>
                </div>

                <p className="text-xs text-ink-2 leading-relaxed font-sans">
                  {portal.desc}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-line/40">
                <span className="mono text-[10px] text-cyan tracking-widest uppercase font-bold group-hover:text-cyan-bright transition-colors">
                  SECURE SIGN IN
                </span>
                <span className="nc-role-arrow text-cyan text-base font-bold">➜</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 px-1">
          <span className="mono text-cyan text-sm">[02]</span>
          <h2 className="mono font-bold text-ink text-sm tracking-wider uppercase">
            {L.featuresTitle}
          </h2>
          <div className="flex-1 h-[1px] bg-line/60" />
          <span className="mono text-ink-3 text-[9px] tracking-widest hidden sm:inline">DISTRIBUTED HEALTH INFRASTRUCTURE MODULES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <div
              key={i}
              className="nc-tile-enhanced nc-glass-enhanced p-6 flex flex-col justify-between space-y-4 min-h-[190px] relative overflow-hidden group"
            >
              {/* Decorative brackets */}
              <span className="decor-corner decor-tl opacity-20 border-cyan/40" />
              <span className="decor-corner decor-tr opacity-20 border-cyan/40" />
              <span className="decor-corner decor-bl opacity-20 border-cyan/40" />
              <span className="decor-corner decor-br opacity-20 border-cyan/40" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-none bg-surface border border-line flex items-center justify-center group-hover:border-cyan/50 transition-colors">
                    <span className="text-lg">{feat.icon}</span>
                  </div>
                  <span className="mono text-[9px] text-cyan border border-cyan/30 px-2 py-0.5 bg-cyan/5 tracking-wider font-bold">
                    {feat.badge}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="mono text-[8px] text-ink-3 tracking-widest block font-bold uppercase">{feat.detail}</span>
                  <h3 className="mono font-bold text-ink text-base group-hover:text-cyan transition-colors">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs text-ink-2 leading-relaxed font-sans">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SYSTEM FOOTER */}
      <footer className="border-t border-line py-8 text-center flex flex-col md:flex-row justify-between items-center gap-4 px-2 relative">
        <p className="mono text-[10px] text-ink-3 tracking-widest uppercase">
          © {new Date().getFullYear()} NOVACARE DIGITAL INC // NETWORK SECURITY: SECURE // CLOUD ENCLAVE ACTIVE
        </p>
        <div className="flex items-center gap-4">
          <span className="mono text-[10px] text-ink-3 uppercase tracking-widest">
            ENCRYPTION: AES_256_GCM
          </span>
          <span className="mono text-[10px] text-cyan tracking-widest uppercase font-bold">
            NODE HASH: NC_CLI_87AF92
          </span>
        </div>
      </footer>
    </div>
    </>
  )
}