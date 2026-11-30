import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import {
  Mic,
  MicOff,
  Volume2,
  CheckCircle,
  RotateCcw,
  Clock,
  Wallet,
  AlertTriangle,
  Copy,
  Phone,
  FileText,
  ArrowLeft,
  History,
  Play,
  Globe,
  User,
  Settings,
  ChevronRight,
  Headphones,
} from "lucide-react";

const LANGUAGES = {
  Tamil: {
    code: "ta-IN",
    welcome: "வணக்கம்",
    greeting: "இன்று வேலை எப்படி இருந்தது?",
    speak: "பேச தொடங்குங்கள்",
    press: "அழுத்தி பேசுங்கள்",
    verify: "உங்கள் விவரங்களை சரிபார்க்கவும்",
    correct: "ஆம், சரி",
    again: "மீண்டும் சொல்லுங்கள்",
    hours: "வேலை நேரம்",
    promised: "சொன்ன கூலி",
    received: "பெற்ற கூலி",
    missing: "குறைந்த தொகை",
    fair: "நியாயமான கூலி",
    result: "உங்கள் வேலை அறிக்கை",
    records: "என் பதிவுகள்",
    action: "இப்போது என்ன செய்யலாம்?",
    contractor: "ஒப்பந்ததாரரிடம் என்ன சொல்லலாம்?",
    complaint: "புகார் கடிதம் உருவாக்கவும்",
    help: "உதவி அழைக்கவும்",
    retry: "மெதுவாகவும் தெளிவாகவும் பேசுங்கள். மீண்டும் முயற்சிக்கவும்.",
    askName: "உங்கள் பெயர் என்ன?",
    sayName: "உங்கள் பெயரை சொல்லுங்கள்",
    listeningName: "உங்கள் பெயரை கேட்கிறேன்...",
    helloName: "வணக்கம்",
    askLang:
      "எந்த மொழியில் பேச வேண்டும்? தமிழ், ஆங்கிலம், இந்தி என்று சொல்லுங்கள்",
  },
  English: {
    code: "en-IN",
    welcome: "Hello",
    greeting: "How was your work today?",
    speak: "Start speaking",
    press: "Press and speak",
    verify: "Verify your details",
    correct: "YES, CORRECT",
    again: "SAY AGAIN",
    hours: "Working hours",
    promised: "Promised amount",
    received: "Received amount",
    missing: "Missing amount",
    fair: "Fair pay",
    result: "Your work report",
    records: "My records",
    action: "What would you like to do?",
    contractor: "What to say to contractor",
    complaint: "Make complaint letter",
    help: "Call for help",
    retry: "Please speak slowly and clearly. Try again.",
    askName: "What is your name?",
    sayName: "Say your name",
    listeningName: "Listening for your name...",
    helloName: "Hello",
    askLang:
      "Which language do you want? Say Tamil, English, Hindi, Telugu, Malayalam or Kannada",
  },
  Hindi: {
    code: "hi-IN",
    welcome: "नमस्ते",
    greeting: "आज काम कैसा रहा?",
    speak: "बोलना शुरू करें",
    press: "दबाएं और बोलें",
    verify: "अपनी जानकारी जांचें",
    correct: "हाँ, सही है",
    again: "फिर से बोलें",
    hours: "काम के घंटे",
    promised: "तय मजदूरी",
    received: "मिली मजदूरी",
    missing: "बाकी राशि",
    fair: "उचित मजदूरी",
    result: "आपकी काम की रिपोर्ट",
    records: "मेरे रिकॉर्ड",
    action: "अब क्या करना चाहेंगे?",
    contractor: "ठेकेदार से क्या कहें",
    complaint: "शिकायत पत्र बनाएं",
    help: "मदद के लिए कॉल करें",
    retry: "कृपया धीरे और साफ बोलें। फिर कोशिश करें।",
    askName: "आपका नाम क्या है?",
    sayName: "अपना नाम बोलिए",
    listeningName: "आपका नाम सुन रहा हूँ...",
    helloName: "नमस्ते",
    askLang: "आप किस भाषा में बात करना चाहते हैं? तमिल, अंग्रेजी, हिंदी बोलिए",
  },
  Telugu: {
    code: "te-IN",
    welcome: "నమస్కారం",
    greeting: "ఈ రోజు పని ఎలా ఉంది?",
    speak: "మాట్లాడటం ప్రారంభించండి",
    press: "నొక్కి మాట్లాడండి",
    verify: "మీ వివరాలను తనిఖీ చేయండి",
    correct: "అవును, సరైనది",
    again: "మళ్ళీ చెప్పండి",
    hours: "పని గంటలు",
    promised: "చెప్పిన కూలి",
    received: "అందిన కూలి",
    missing: "బాకీ మొత్తం",
    fair: "న్యాయమైన కూలి",
    result: "మీ పని నివేదిక",
    records: "నా రికార్డులు",
    action: "ఇప్పుడు ఏమి చేయాలి?",
    contractor: "కాంట్రాక్టర్‌తో ఏమి చెప్పాలి",
    complaint: "ఫిర్యాదు లేఖ తయారు చేయండి",
    help: "సహాయం కోసం కాల్ చేయండి",
    retry: "దయచేసి నెమ్మదిగా స్పష్టంగా మాట్లాడండి.",
    askName: "మీ పేరు ఏమిటి?",
    sayName: "మీ పేరు చెప్పండి",
    listeningName: "మీ పేరు వింటున్నాను...",
    helloName: "నమస్కారం",
    askLang: "ఏ భాషలో మాట్లాడాలి? తమిళం, ఇంగ్లీష్, హిందీ అని చెప్పండి",
  },
  Malayalam: {
    code: "ml-IN",
    welcome: "നമസ്കാരം",
    greeting: "ഇന്നത്തെ ജോലി എങ്ങനെയുണ്ടായിരുന്നു?",
    speak: "സംസാരിക്കാൻ തുടങ്ങുക",
    press: "അമർത്തി സംസാരിക്കുക",
    verify: "വിവരങ്ങൾ പരിശോധിക്കുക",
    correct: "അതെ, ശരിയാണ്",
    again: "വീണ്ടും പറയുക",
    hours: "ജോലി സമയം",
    promised: "വാഗ്ദാനം ചെയ്ത കൂലി",
    received: "ലഭിച്ച കൂലി",
    missing: "ബാക്കി തുക",
    fair: "ന്യായമായ കൂലി",
    result: "നിങ്ങളുടെ ജോലി റിപ്പോർട്ട്",
    records: "എന്റെ രേഖകൾ",
    action: "ഇനി എന്ത് ചെയ്യണം?",
    contractor: "കരാറുകാരനോട് എന്ത് പറയണം",
    complaint: "പരാതി കത്ത് തയ്യാറാക്കുക",
    help: "സഹായത്തിന് വിളിക്കുക",
    retry: "ദയവായി പതുക്കെ വ്യക്തമായി സംസാരിക്കുക.",
    askName: "നിങ്ങളുടെ പേര് എന്താണ്?",
    sayName: "നിങ്ങളുടെ പേര് പറയൂ",
    listeningName: "നിങ്ങളുടെ പേര് കേൾക്കുന്നു...",
    helloName: "നമസ്കാരം",
    askLang: "ഏത് ഭാഷയിൽ സംസാരിക്കണം? തമിഴ്, ഇംഗ്ലീഷ്, ഹിന്ദി എന്ന് പറയൂ",
  },
  Kannada: {
    code: "kn-IN",
    welcome: "ನಮಸ್ಕಾರ",
    greeting: "ಇಂದು ಕೆಲಸ ಹೇಗಿತ್ತು?",
    speak: "ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
    press: "ಒತ್ತಿ ಮಾತನಾಡಿ",
    verify: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
    correct: "ಹೌದು, ಸರಿ",
    again: "ಮತ್ತೆ ಹೇಳಿ",
    hours: "ಕೆಲಸದ ಸಮಯ",
    promised: "ಭರವಸೆ ನೀಡಿದ ಕೂಲಿ",
    received: "ಪಡೆದ ಕೂಲಿ",
    missing: "ಬಾಕಿ ಮೊತ್ತ",
    fair: "ನ್ಯಾಯಯುತ ಕೂಲಿ",
    result: "ನಿಮ್ಮ ಕೆಲಸದ ವರದಿ",
    records: "ನನ್ನ ದಾಖಲೆಗಳು",
    action: "ಈಗ ಏನು ಮಾಡಬೇಕು?",
    contractor: "ಗುತ್ತಿಗೆದಾರರಿಗೆ ಏನು ಹೇಳಬೇಕು",
    complaint: "ದೂರು ಪತ್ರ ರಚಿಸಿ",
    help: "ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಮಾಡಿ",
    retry: "ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.",
    askName: "ನಿಮ್ಮ ಹೆಸರೇನು?",
    sayName: "ನಿಮ್ಮ ಹೆಸರು ಹೇಳಿ",
    listeningName: "ನಿಮ್ಮ ಹೆಸರು ಕೇಳುತ್ತಿದ್ದೇನೆ...",
    helloName: "ನಮಸ್ಕಾರ",
    askLang: "ಯಾವ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಬೇಕು? ತಮಿಳು, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಎಂದು ಹೇಳಿ",
  },
};

const INITIAL_HISTORY = [
  { date: "Nov 29", hours: 10, promised: 600, received: 600 },
  { date: "Nov 28", hours: 12, promised: 650, received: 500 },
  { date: "Nov 27", hours: 9, promised: 550, received: 550 },
  { date: "Nov 26", hours: 12, promised: 600, received: 450 },
  { date: "Nov 25", hours: 8, promised: 500, received: 500 },
];

function readStorage(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function speak(text, language) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGUAGES[language]?.code || "en-IN";
  u.rate = 0.85;
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) =>
      v.lang.toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase()),
    );
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
}

// ROBUST PARSER - understands real speech

function parseNumber(text) {
  const cleaned = text.trim().replace(/[₹,]/g, "");
  const match = cleaned.match(/\d+(?:\.\d+)?/);
  if (match) return Number(match[0]);

  const words = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
    hundred: 100,
    thousand: 1000,
  };

  const parts = cleaned.toLowerCase().replace(/-/g, " ").split(/\s+/);
  let total = 0;
  let current = 0;

  for (const word of parts) {
    if (words[word] === undefined) continue;

    const value = words[word];

    if (value === 100 || value === 1000) {
      current = Math.max(1, current) * value;
      if (value === 1000) {
        total += current;
        current = 0;
      }
    } else {
      current += value;
    }
  }

  return total + current || null;
}

function startListeningHelper({ langCode, onFinal, onError, onStart, onEnd }) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    onError?.(
      "Speech recognition is not supported. Please use Chrome or Edge.",
    );
    onEnd?.();
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = langCode || "en-IN";
  // Keep the session open and allow interim words while the user speaks.
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.__userStopped = false;
  recognition.__gotResult = false;
  recognition.__delivered = false;
  recognition.__restartCount = 0;

  const restart = () => {
    if (recognition.__userStopped || recognition.__delivered) return;
    if (recognition.__restartCount >= 8) {
      onError?.(
        "Still listening was interrupted. Tap the microphone and try again.",
      );
      onEnd?.();
      return;
    }
    recognition.__restartCount += 1;
    try {
      recognition.start();
    } catch {}
  };

  recognition.onstart = () => onStart?.();
  recognition.onresult = (event) => {
    let finalText = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) finalText += result[0].transcript;
    }
    finalText = finalText.trim();
    if (finalText && !recognition.__delivered) {
      recognition.__gotResult = true;
      recognition.__delivered = true;
      onFinal?.(finalText);
      try {
        recognition.stop();
      } catch {}
    }
  };
  recognition.onerror = (event) => {
    if (recognition.__userStopped || recognition.__delivered) return;
    if (
      event.error === "not-allowed" ||
      event.error === "service-not-allowed"
    ) {
      recognition.__userStopped = true;
      onError?.(
        "Microphone permission is blocked. Allow it in your browser settings.",
      );
      onEnd?.();
    } else if (event.error === "audio-capture") {
      recognition.__userStopped = true;
      onError?.("No microphone was found. Check your microphone connection.");
      onEnd?.();
    }
    // 'no-speech' and transient network errors are handled by restarting on end.
  };
  recognition.onend = () => {
    if (!recognition.__userStopped && !recognition.__delivered) {
      // Some browsers stop listening after silence; reopen the session instead of failing.
      window.setTimeout(restart, 250);
    } else {
      onEnd?.();
    }
  };

  try {
    recognition.start();
  } catch {
    onError?.("Microphone could not start. Please try again.");
    onEnd?.();
  }
  return recognition;
}

function parseSpeech(text) {
  const clean = text.toLowerCase();
  const nums = clean.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
  if (nums.length < 2) return null;

  // 1. HOURS
  let hours = null;
  const hourMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)/i);
  if (hourMatch) hours = Number(hourMatch[1]);
  else {
    // NEW: handles BOTH "9 AM to 9 PM" AND "9:00 AM to 9:00 PM"
    const timeMatch = clean.match(
      /(\d{1,2})(?::\d{1,2})?\s*(am|pm)\s*(?:to|-)\s*(\d{1,2})(?::\d{1,2})?\s*(am|pm)/i,
    );
    if (timeMatch) {
      let s = Number(timeMatch[1]);
      let e = Number(timeMatch[3]);
      // Convert to 24h
      if (timeMatch[2].toLowerCase() === "pm" && s < 12) s += 12;
      if (timeMatch[2].toLowerCase() === "am" && s === 12) s = 0;
      if (timeMatch[4].toLowerCase() === "pm" && e < 12) e += 12;
      if (timeMatch[4].toLowerCase() === "am" && e === 12) e = 0;
      hours = e - s;
      if (hours <= 0) hours += 24;
    } else {
      // Fallback: "8 to 8" without am/pm
      const simpleTime = clean.match(/(\d{1,2})\s*(?:to|-)\s*(\d{1,2})/);
      if (simpleTime) {
        hours = Number(simpleTime[2]) - Number(simpleTime[1]);
        if (hours <= 0) hours += 12;
      } else hours = nums[0];
    }
  }

  // 2. PROMISED - number AFTER the word "promised"
  let promised = null;
  const promisedMatch = clean.match(
    /(?:promised|promise|told|agreed|say)\D*(\d+(?:\.\d+)?)/,
  );
  if (promisedMatch) promised = Number(promisedMatch[1]);

  // 3. RECEIVED - number AFTER the word "given / got / received / paid"
  let received = null;
  const receivedMatch = clean.match(
    /(?:given|gave|got|received|receive|paid|get)\D*(\d+(?:\.\d+)?)/,
  );
  if (receivedMatch) received = Number(receivedMatch[1]);

  // 4. FALLBACK - only if user said no words, like "12 hours 700 500"
  if (promised === null || received === null) {
    const moneyNums = nums.filter((n) => n !== hours);
    if (promised === null && moneyNums.length >= 1) promised = moneyNums[0];
    if (received === null && moneyNums.length >= 2) received = moneyNums[1];
  }

  if (!promised || promised <= 0) return null;
  if (received === null || received < 0) return null;

  let intensity = "Medium";
  if (/heavy|hard|கடின|भारी|కఠిన|കഠിന|ಕಠಿಣ/i.test(text)) intensity = "Heavy";
  else if (/light|easy|லேச|हल्का|తేలిక|ലഘു|ಹಗುರ/i.test(text))
    intensity = "Light";

  return { hours, intensity, promised, received };
}

function detectLanguageFromSpeech(text) {
  const t = text.toLowerCase();
  if (/tamil|tamizh|thamiz|thamil/.test(t)) return "Tamil";
  if (/hindi|hindhi|hindhi/.test(t)) return "Hindi";
  if (/telugu|telgu/.test(t)) return "Telugu";
  if (/malayalam|malayala/.test(t)) return "Malayalam";
  if (/kannada|kannad/.test(t)) return "Kannada";
  if (/english|inglish|angrezi/.test(t)) return "English";
  return null;
}

function calculateFairPay(intensity) {
  return 650 + (intensity === "Heavy" ? 50 : 0) + 50;
}

export default function App() {
  const [profile, setProfile] = useState(() => readStorage("vo-profile", null));
  const [onboardStep, setOnboardStep] = useState("language");
  const [languageInput, setLanguageInput] = useState("Tamil");
  const [nameInput, setNameInput] = useState("");
  const [screen, setScreen] = useState("home");
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState(null); // NO DEMO HERE - YOUR VOICE ONLY
  const [saved, setSaved] = useState(false);
  const [history, setHistory] = useState(() =>
    readStorage("vo-history", INITIAL_HISTORY),
  );
  const [showScript, setShowScript] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [settings, setSettings] = useState(false);
  const [aiText, setAiText] = useState("");

  const handleAiSummary = async () => {
    const key = import.meta.env.VITE_GEMINI_API_KEY;
    if (!key) {
      setAiText("key not set - add key in .env to enable AI summary");
      return;
    }
    // ... call Gemini here only if key exists
    setAiText("AI summary would load here with a valid key");
  };

  const recognitionRef = useRef(null);
  const listeningRef = useRef(false);
  const silenceTimer = useRef(null);
  const finalTranscriptRef = useRef("");

  const language = profile?.language || languageInput;
  const t = LANGUAGES[language] || LANGUAGES.English;
  const displayName = profile?.name || "Friend";
  const fairPay = draft ? calculateFairPay(draft.intensity) : 0;
  const missing = draft ? Math.max(0, draft.promised - draft.received) : 0;
  const underpaid = draft ? draft.received < fairPay : false;

  useEffect(() => {
    try {
      localStorage.setItem("vo-history", JSON.stringify(history));
    } catch {}
  }, [history]);
  useEffect(() => {
    try {
      if (profile) localStorage.setItem("vo-profile", JSON.stringify(profile));
    } catch {}
  }, [profile]);

  // Voice recognition is started separately for each prompt.
  function beginRecognition(langCode, onFinal) {
    setTranscript("");
    setError("");
    setListening(true);
    finalTranscriptRef.current = "";

    recognitionRef.current = startListeningHelper({
      langCode,
      onFinal: (text) => {
        finalTranscriptRef.current = text;
        setTranscript(text);
        onFinal?.(text);
      },
      onError: (message) => setError(message),
      onStart: () => setListening(true),
      onEnd: () => setListening(false),
    });
  }

  function stopNow() {
    try {
      if (recognitionRef.current) recognitionRef.current.__userStopped = true;
      recognitionRef.current?.abort();
    } catch {}
    recognitionRef.current = null;
    setListening(false);
  }

  // ---- ONBOARDING ----
  function askLanguageVoice() {
    speak(
      "Which language do you want? Say Tamil, English, Hindi, Telugu, Malayalam or Kannada.",
      "English",
    );
  }

  function listenForLanguage() {
    beginRecognition("en-IN", (text) => {
      const detected = detectLanguageFromSpeech(text);
      if (detected) {
        setLanguageInput(detected);
        setError("");
        setOnboardStep("name");
        speak(LANGUAGES[detected].askName, detected);
      } else {
        setError(
          "I heard: " +
            text +
            ". Please say a language name, or tap one below.",
        );
      }
    });
  }

  function chooseLanguageByTap(lang) {
    setLanguageInput(lang);
    setError("");
    setTranscript("");
    setOnboardStep("name");
    speak(LANGUAGES[lang].askName, lang);
  }

  function listenForName() {
    beginRecognition(LANGUAGES[languageInput].code, (text) => {
      let cleanName = text
        .replace(
          /my name is|mera naam|en peyar|naa peru|meri naam|en peru|my name|mera name/gi,
          "",
        )
        .trim();
      cleanName = cleanName.split(/\s+/).slice(0, 3).join(" ");
      if (!cleanName) {
        setError("Could not hear your name. Please try again.");
        return;
      }
      const newProfile = { name: cleanName, language: languageInput };
      localStorage.setItem("vo-profile", JSON.stringify(newProfile));
      setNameInput(cleanName);
      setProfile(newProfile);
      setScreen("home");
      setOnboardStep("done");
      speak(
        `${LANGUAGES[languageInput].helloName} ${cleanName}. ${LANGUAGES[languageInput].greeting}`,
        languageInput,
      );
    });
  }

  function createProfileFromTyping() {
    if (!nameInput.trim()) return;
    const newProfile = { name: nameInput.trim(), language: languageInput };
    localStorage.setItem("vo-profile", JSON.stringify(newProfile));
    setProfile(newProfile);
    setScreen("home");
    speak(
      `${LANGUAGES[languageInput].helloName} ${nameInput.trim()}. ${LANGUAGES[languageInput].greeting}`,
      languageInput,
    );
  }

  function changeLanguage(next) {
    setLanguageInput(next);
    if (profile) {
      const updated = { ...profile, language: next };
      localStorage.setItem("vo-profile", JSON.stringify(updated));
      setProfile(updated);
    }
  }
  function welcomeUser() {
    speak(`${t.welcome} ${displayName}. ${t.greeting}`, language);
  }

  function useDemo() {
    setDraft({ hours: 12, intensity: "Heavy", promised: 600, received: 500 });
    setTranscript(
      "DEMO: Today 8 AM to 8 PM, heavy work, promised 600, gave 500",
    );
    setError("");
    setSaved(false);
    setScreen("verify");
  }

  function startWorkListening() {
    setDraft(null);
    beginRecognition(t.code, (text) => {
      const parsed = parseSpeech(text);
      if (!parsed) {
        setError(
          `I heard: "${text}". Please say the hours, promised amount and received amount. Example: 12 hours, promised 700, received 500.`,
        );
        return;
      }
      setDraft(parsed);
      setSaved(false);
      setScreen("verify");
    });
  }

  function confirmEntry() {
    if (!saved && draft) {
      const entry = {
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        }),
        hours: draft.hours,
        promised: draft.promised,
        received: draft.received,
        intensity: draft.intensity,
      };
      const newHistory = [entry, ...history];
      localStorage.setItem("vo-history", JSON.stringify(newHistory));
      setHistory(newHistory);
      setSaved(true);
    }
    setScreen("result");
    setShowScript(false);
    setShowLetter(false);
  }

  function reset() {
    window.speechSynthesis?.cancel();
    stopNow();
    setScreen("home");
    setTranscript("");
    setError("");
    setSaved(false);
    setShowScript(false);
    setShowLetter(false);
  }

  function clearAllAndRestart() {
    localStorage.removeItem("vo-profile");
    localStorage.removeItem("vo-history");
    setProfile(null);
    setOnboardStep("language");
    setNameInput("");
    setDraft(null);
    setHistory(INITIAL_HISTORY);
  }

  const scriptEnglish = draft
    ? `I worked ${draft.hours} hours doing ${draft.intensity.toLowerCase()} work. You promised ₹${draft.promised}, but paid ₹${draft.received}. Please give me the remaining ₹${missing}.`
    : "";
  const scriptLocal = draft
    ? `I worked ${draft.hours} hours. Promised ${draft.promised}, got ${draft.received}, remaining ${missing}.`
    : "";
  const letter = draft
    ? `VOICE OUT - WAGE COMPLAINT\nName: ${displayName}\nDate: ${new Date().toLocaleDateString("en-IN")}\nLanguage: ${language}\nWorking hours: ${draft.hours}\nWork intensity: ${draft.intensity}\nPromised: ₹${draft.promised}\nReceived: ₹${draft.received}\nDifference: ₹${missing}\n\nI request that the outstanding wages be reviewed and paid.\nSample letter - verify before submission.`
    : "";

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied!");
    } catch {
      alert("Select and copy.");
    }
  }
  const totalHours = history.reduce((s, i) => s + Number(i.hours || 0), 0);
  const totalMissing = history.reduce(
    (s, i) => s + Math.max(0, i.promised - i.received),
    0,
  );

  if (!profile) {
    return (
      <div className="app-shell onboarding">
        <div className="onboard-logo">
          <div className="logo-icon">
            <Mic size={33} />
          </div>
          <h1>VOICE OUT</h1>
          <p>YOUR VOICE. YOUR RIGHTS.</p>
        </div>
        <div className="onboard-card">
          {onboardStep === "language" && (
            <>
              <span className="eyebrow">STEP 1 / 2 · LANGUAGE</span>
              <h2>Which language?</h2>
              <p className="muted">
                Tap OR speak. App will speak in your language from now on.
              </p>
              <button className="primary-button" onClick={askLanguageVoice}>
                <Volume2 /> Hear question
              </button>
              <button
                className="secondary-button"
                onClick={listenForLanguage}
                disabled={listening}
              >
                <Mic />{" "}
                {listening
                  ? "Listening... Say Tamil / Hindi / English"
                  : "Speak your language"}
              </button>
              {transcript && (
                <div className="transcript">
                  <strong>You said</strong>
                  <p>{transcript}</p>
                </div>
              )}
              {error && <div className="error-box">{error}</div>}
              <label>
                <Globe size={17} /> Or tap your language
              </label>
              <div className="language-grid">
                {Object.keys(LANGUAGES).map((item) => (
                  <button
                    key={item}
                    onClick={() => chooseLanguageByTap(item)}
                    className={
                      languageInput === item
                        ? "language-option selected"
                        : "language-option"
                    }
                  >
                    {item}
                    {languageInput === item && <CheckCircle size={18} />}
                  </button>
                ))}
              </div>
            </>
          )}
          {onboardStep === "name" && (
            <>
              <span className="eyebrow">
                STEP 2 / 2 · YOUR NAME · {languageInput.toUpperCase()}
              </span>
              <h2>{LANGUAGES[languageInput].askName}</h2>
              <p className="muted">{LANGUAGES[languageInput].sayName}</p>
              <button
                className="primary-button"
                onClick={() =>
                  speak(LANGUAGES[languageInput].askName, languageInput)
                }
              >
                <Volume2 /> Hear again in {languageInput}
              </button>
              <button
                className="mic-button"
                onClick={listenForName}
                disabled={listening}
                style={{ width: 90, height: 90, margin: "16px auto" }}
              >
                {listening ? <MicOff size={40} /> : <Mic size={40} />}
              </button>
              <h3>
                {listening
                  ? LANGUAGES[languageInput].listeningName
                  : LANGUAGES[languageInput].sayName}
              </h3>
              {listening && (
                <button className="secondary-button" onClick={stopNow}>
                  Tap to Stop & Save
                </button>
              )}
              {transcript && (
                <div className="transcript">
                  <strong>You said</strong>
                  <p>{transcript}</p>
                </div>
              )}
              {error && <div className="error-box">{error}</div>}
              <label>Or type your name</label>
              <input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
                className="text-input"
              />
              <button
                className="primary-button"
                disabled={!nameInput.trim()}
                onClick={createProfileFromTyping}
              >
                Continue <ChevronRight />
              </button>
              <button
                className="text-button"
                onClick={() => setOnboardStep("language")}
              >
                ← Change language
              </button>
            </>
          )}
        </div>
        <p className="onboard-footer">
          No account. No password. Your voice matters.
        </p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="logo-icon small-logo">
          <Mic />
        </div>
        <div className="brand">
          <h1>VOICE OUT</h1>
          <p>YOUR VOICE. YOUR RIGHTS.</p>
        </div>
        <button className="icon-button" onClick={() => setSettings(!settings)}>
          <Settings />
        </button>
      </header>
      {settings && (
        <div className="settings-panel">
          <strong>
            <User size={17} /> {displayName}
          </strong>
          <label>Change language</label>
          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
          >
            {Object.keys(LANGUAGES).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <button className="text-button" onClick={clearAllAndRestart}>
            Reset - Start again with voice
          </button>
          <button className="text-button" onClick={() => setSettings(false)}>
            Close
          </button>
        </div>
      )}
      <main>
        {screen === "home" && (
          <section className="home-screen">
            <div className="welcome">
              <span className="eyebrow">{t.welcome}</span>
              <h2>
                {t.welcome} {displayName}!
              </h2>
              <p>{t.greeting}</p>
              <button className="greeting-audio" onClick={welcomeUser}>
                <Volume2 size={18} /> Listen to greeting
              </button>
            </div>
            <button
              className={`mic-button ${listening ? "recording" : ""}`}
              onClick={startWorkListening}
              disabled={listening}
            >
              {listening ? <MicOff size={57} /> : <Mic size={57} />}
            </button>
            <button onClick={handleAiSummary}>AI Summary</button>
            {aiText && <p>{aiText}</p>}
            <h3>{listening ? "Listening... keep speaking" : t.speak}</h3>
            <p className="muted">{t.press}</p>
            {listening && (
              <div className="listening-indicator">
                <span />
                <span />
                <span /> Listening... it stops 4 secs after you pause
              </div>
            )}
            {listening && (
              <button className="secondary-button" onClick={stopNow}>
                Tap to Stop & Check
              </button>
            )}
            {transcript && (
              <div className="transcript">
                <strong>You said</strong>
                <p>{transcript}</p>
              </div>
            )}
            {error && <div className="error-box">{error}</div>}
            <button className="demo-button" onClick={useDemo}>
              <Play size={19} /> Try demo example (600/500)
            </button>
            <div className="privacy-note">
              <Headphones size={17} />
              <span>Your voice. Your language. Your records.</span>
            </div>
          </section>
        )}
        {screen === "verify" && draft && (
          <section className="content-screen">
            <button className="back-button" onClick={reset}>
              <ArrowLeft /> Back
            </button>
            <h2>{t.verify}</h2>
            <p className="muted">This is from YOUR voice, not demo.</p>
            {transcript && (
              <div className="transcript">
                <strong>You said</strong>
                <p>{transcript}</p>
              </div>
            )}
            <div className="details-grid">
              <Metric
                icon={<Clock />}
                label={t.hours}
                value={`${draft.hours} hrs`}
              />
              <Metric
                icon={<Wallet />}
                label="Work intensity"
                value={draft.intensity}
              />
              <Metric
                icon={<Wallet />}
                label={t.promised}
                value={`₹${draft.promised}`}
              />
              <Metric
                icon={<Wallet />}
                label={t.received}
                value={`₹${draft.received}`}
              />
            </div>
            <div className="question-box">
              <Volume2 size={27} />
              <p>Is this correct?</p>
              <small>{t.correct}</small>
              <button
                className="listen-link"
                onClick={() =>
                  speak(
                    `You said ${draft.hours} hours, ${draft.intensity} work, promised ${draft.promised}, received ${draft.received}. Is this correct?`,
                    language,
                  )
                }
              >
                <Play size={17} /> Play details
              </button>
            </div>
            <button className="primary-button" onClick={confirmEntry}>
              <CheckCircle /> {t.correct}
            </button>
            <button className="secondary-button" onClick={reset}>
              <RotateCcw /> {t.again}
            </button>
          </section>
        )}
        {screen === "result" && draft && (
          <section className="content-screen">
            <div className="result-heading">
              <span className="eyebrow">VOICE OUT · WORK REPORT</span>
              <h2>{t.result}</h2>
              <p className="muted">{displayName}'s wage report</p>
            </div>
            <div className={`verdict ${underpaid ? "bad" : "good"}`}>
              {underpaid ? (
                <AlertTriangle size={35} />
              ) : (
                <CheckCircle size={35} />
              )}
              <div>
                <strong>{underpaid ? "UNDERPAID" : "FAIRLY PAID"}</strong>
                <p>
                  {underpaid
                    ? "Your received pay is below the estimate."
                    : "Your received pay meets the estimate."}
                </p>
              </div>
            </div>
            <div className="details-grid">
              <Metric
                icon={<Clock />}
                label={t.hours}
                value={`${draft.hours} hrs`}
              />
              <Metric icon={<Clock />} label="Travel time" value="1 hr" />
              <Metric
                icon={<Wallet />}
                label={t.promised}
                value={`₹${draft.promised}`}
              />
              <Metric
                icon={<Wallet />}
                label={t.received}
                value={`₹${draft.received}`}
              />
            </div>
            <div className="amount-card missing-card">
              <span>{t.missing}</span>
              <strong>₹{missing}</strong>
            </div>
            <div className="amount-card fair-card">
              <span>{t.fair} · Demo estimate</span>
              <strong>₹{fairPay}</strong>
              <small>Base ₹650 + work bonus + experience bonus</small>
            </div>
            <p className="disclaimer">Illustrative demo calculation only.</p>
            <h3 className="section-heading">{t.action}</h3>
            <button
              className="action-button"
              onClick={() => {
                setShowScript(!showScript);
                setShowLetter(false);
              }}
            >
              <Volume2 />
              {t.contractor}
              <small>Contractor conversation</small>
            </button>
            {showScript && (
              <div className="action-panel">
                <p>{scriptLocal}</p>
                <hr />
                <p>{scriptEnglish}</p>
                <button
                  className="primary-button"
                  onClick={() => speak(scriptEnglish, language)}
                >
                  <Play /> Play Audio
                </button>
                <button
                  className="secondary-button"
                  onClick={() => copyText(scriptEnglish)}
                >
                  <Copy /> Copy message
                </button>
              </div>
            )}
            <button
              className="action-button"
              onClick={() => {
                setShowLetter(!showLetter);
                setShowScript(false);
              }}
            >
              <FileText />
              {t.complaint}
              <small>Generate a wage complaint</small>
            </button>
            {showLetter && (
              <div className="action-panel">
                <pre>{letter}</pre>
                <button
                  className="primary-button"
                  onClick={() => copyText(letter)}
                >
                  <Copy /> Copy letter
                </button>
              </div>
            )}
            <div className="dashboard">
              <h3>
                <History /> {t.records}
              </h3>
              <div className="summary-grid">
                <div>
                  <strong>{totalHours}</strong>
                  <span>Total hours</span>
                </div>
                <div>
                  <strong>₹{totalMissing}</strong>
                  <span>Total missing</span>
                </div>
              </div>
              {history.map((entry, index) => {
                const amt = Math.max(0, entry.promised - entry.received);
                return (
                  <div className="history-row" key={index}>
                    <div>
                      <strong>{entry.date}</strong>
                      <p>
                        {entry.hours} hrs · Promised ₹{entry.promised}
                      </p>
                    </div>
                    <div className="history-right">
                      <strong>Got ₹{entry.received}</strong>
                      <span className={amt ? "missing-tag" : "fair-tag"}>
                        {amt ? `Missing ₹${amt}` : "FAIR"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <a className="help-button" href="tel:14434">
              <Phone /> {t.help} · 14434
            </a>
            <button className="secondary-button" onClick={reset}>
              <RotateCcw /> New work entry
            </button>
          </section>
        )}
      </main>
      <footer>
        <h3>VOICE OUT</h3>
        <p>Your voice. Your rights.</p>
        <small>Built for India's daily-wage workers.</small>
      </footer>
    </div>
  );
}
function Metric({ icon, label, value }) {
  return (
    <div className="metric-card">
      <div className="metric-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
