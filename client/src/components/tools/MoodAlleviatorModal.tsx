import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import { X, HeartHandshake, Sparkles, ArrowRight, ShieldCheck, Heart, Flame, Brain, Compass, Sun } from 'lucide-react';

interface MoodAlleviatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMoodPrompt: (prompt: string) => void;
}

interface MoodItem {
  id: string;
  name: string;
  sanskritName: string;
  icon: string;
  color: string;
  krishnaQuote: {
    en: string;
    hi: string;
    gu: string;
  };
  shlokaRef: string;
  prompt: {
    en: string;
    hi: string;
    gu: string;
  };
}

const MOODS: MoodItem[] = [
  {
    id: 'anxiety',
    name: 'Anxiety & Fear of Tomorrow',
    sanskritName: 'भय व चिंता',
    icon: '🌪️',
    color: 'from-amber-500 to-orange-600',
    shlokaRef: 'Chapter 2, Verse 47',
    krishnaQuote: {
      en: "Focus purely on your current noble action. Surrender the fruits of tomorrow to Me.",
      hi: "केवल वर्तमान के कर्म पर ध्यान दो। कल के फल की चिंता मुझ पर छोड़ दो।",
      gu: "માત્ર વર્તમાનના કર્મ પર ધ્યાન આપો. કાલના ફળની ચિંતા મારા પર છોડી દો."
    },
    prompt: {
      en: "I am feeling deep anxiety and fear about the future. Please grant me Krishna's calming perspective.",
      hi: "मुझे भविष्य को लेकर बहुत अधिक चिंता और घबराहट हो रही है। कृपया मुझे श्रीकृष्ण का शांति देने वाला मार्गदर्शन दें।",
      gu: "મને ભવિષ્ય અંગે ખૂબ ચિંતા અને ભય થઈ રહ્યો છે. કૃપા કરીને મને શ્રીકૃષ્ણનું શાંતિ આપનાર માર્ગદર્શન આપો."
    }
  },
  {
    id: 'depression',
    name: 'Depression, Heaviness & Grief',
    sanskritName: 'विषाद व शोक',
    icon: '🌧️',
    color: 'from-blue-600 to-indigo-700',
    shlokaRef: 'Chapter 2, Verse 14',
    krishnaQuote: {
      en: "All sorrow and joy in this world are transient. This season of darkness too shall pass.",
      hi: "संसार के समस्त सुख-दुख आने-जाने वाले हैं। यह कठिन समय भी बीत जाएगा।",
      gu: "સંસારના તમામ સુખ-દુઃખ ક્ષણિક છે. આ અંધકારનો સમય પણ વીતી જશે."
    },
    prompt: {
      en: "I feel depressed, emotionally exhausted, and overwhelmed by sadness.",
      hi: "मैं अत्यंत उदास और भीतर से थका हुआ महसूस कर रहा हूँ। मुझे आत्मिक संबल दीजिए।",
      gu: "હું ખૂબ ઉદાસ અને અંદરથી થાકેલો અનુભવી રહ્યો છું. મને આત્મિક શક્તિ આપો."
    }
  },
  {
    id: 'overthinking',
    name: 'Overthinking & Restless Mind',
    sanskritName: 'चंचल मन',
    icon: '🌀',
    color: 'from-purple-600 to-violet-700',
    shlokaRef: 'Chapter 6, Verse 35',
    krishnaQuote: {
      en: "The mind is naturally restless, but with gentle constant practice and detachment, it becomes your loyal friend.",
      hi: "मन चंचल अवश्य है, किंतु अभ्यास और वैराग्य से यह आपका सबसे बड़ा मित्र बन जाता है।",
      gu: "મન ચંચળ જરૂર છે, પરંતુ અભ્યાસ અને વૈરાગ્યથી તે તમારો સૌથી મોટો મિત્ર બની જાય છે."
    },
    prompt: {
      en: "My mind is running in endless loops of overthinking. How do I silence these turbulent thoughts?",
      hi: "मेरा मन लगातार व्यर्थ के विचारों में भटक रहा है। मैं अपने मन को कैसे शांत करूं?",
      gu: "મારું મન સતત વિચારોમાં ભટક્યા કરે છે. હું મારા મનને કેવી રીતે સ્થિર કરું?"
    }
  },
  {
    id: 'heartbreak',
    name: 'Heartbreak, Detachment & Loss',
    sanskritName: 'मोह व विरह',
    icon: '💔',
    color: 'from-rose-500 to-pink-600',
    shlokaRef: 'Chapter 2, Verse 62',
    krishnaQuote: {
      en: "Attachment is the root of pain. True wholeness resides inside your eternal divine self.",
      hi: "अति-आसक्ति ही पीड़ा का मूल है। सच्चा आनंद आपकी अपनी आत्मा के भीतर विद्यमान है।",
      gu: "અતિ-આસક્તિ જ દર્દનું મૂળ છે. સાચો આનંદ તમારા પોતાના આત્માની અંદર રહેલો છે."
    },
    prompt: {
      en: "I am suffering from heartbreak and emotional detachment. How do I find peace again?",
      hi: "मैं हृदयभंग और बिछोह के दर्द से तड़प रहा हूँ। मैं पुनः मानसिक शांति कैसे प्राप्त करूँ?",
      gu: "હું પ્રેમભંગ અને દર્દથી પીડાઈ રહ્યો છું. હું ફરીથી શાંતિ કેવી રીતે મેળવું?"
    }
  },
  {
    id: 'anger',
    name: 'Anger & Frustration',
    sanskritName: 'क्रोध व अशांति',
    icon: '🔥',
    color: 'from-orange-500 to-red-600',
    shlokaRef: 'Chapter 2, Verse 63',
    krishnaQuote: {
      en: "Anger clouds clarity and destroys peace. Pause and witness the fire without feeding it.",
      hi: "क्रोध विवेक का नाश करता है। शांत रहें और इस अग्नि में जलने के बजाय इसे साक्षी भाव से देखें।",
      gu: "ક્રોધ બુદ્ધિનો નાશ કરે છે. શાંત રહો અને આ ક્રોધની અગ્નિને ધીરજપૂર્વક શમાવો."
    },
    prompt: {
      en: "I am feeling intense anger and irritation. Guide me on how to cool this fire.",
      hi: "मुझे बहुत अधिक क्रोध और झुंझलाहट हो रही है। मुझे इस अग्नि को शांत करने का उपाय बताइए।",
      gu: "મને ખૂબ ગુસ્સો અને ચીડ ચડી રહી છે. મને આ ક્રોધને શાંત કરવાનો ઉપાય જણાવો."
    }
  },
  {
    id: 'confusion',
    name: 'Confusion & Lack of Purpose (Dharma)',
    sanskritName: 'कर्तव्य विमूढ़ता',
    icon: '🌫️',
    color: 'from-teal-600 to-emerald-700',
    shlokaRef: 'Chapter 2, Verse 7',
    krishnaQuote: {
      en: "Surrender your confusion unto Me, as Arjuna did. The righteous path will illuminate before you.",
      hi: "जैसे अर्जुन ने अपनी उलझन मुझे सौंपी, वैसे ही विश्वास रखें। सत्य का मार्ग स्वतः प्रकाशित हो जाएगा।",
      gu: "જેમ અર્જુને પોતાની મૂંઝવણ મને સોંપી, તેમ વિશ્વાસ રાખો. સત્યનો માર્ગ આપોઆપ ખુલી જશે."
    },
    prompt: {
      en: "I feel utterly lost and confused about my duty and life direction.",
      hi: "मैं अपने जीवन के मार्ग और कर्तव्य को लेकर बहुत भ्रमित हूँ। मुझे सही दिशा दिखाइए।",
      gu: "હું મારા જીવનના રસ્તા અને કર્તવ્ય અંગે ખૂબ મૂંઝાયેલો છું. મને સાચી દિશા બતાવો."
    }
  }
];

export const MoodAlleviatorModal: React.FC<MoodAlleviatorModalProps> = ({
  isOpen,
  onClose,
  onSelectMoodPrompt
}) => {
  const { language } = useChat();
  const [selectedMood, setSelectedMood] = useState<MoodItem | null>(null);

  if (!isOpen) return null;

  const handleApply = (mood: MoodItem) => {
    const promptText = language === 'hi' ? mood.prompt.hi : language === 'gu' ? mood.prompt.gu : mood.prompt.en;
    onSelectMoodPrompt(promptText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden text-vedic-navy my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md mb-2 shadow-inner border border-white/30">
            <HeartHandshake className="w-6 h-6 text-amber-100" />
          </div>

          <h3 className="text-xl font-bold font-cinzel tracking-wide text-white">
            Spiritual Mood Alleviator & Inner Healing
          </h3>
          <p className="text-xs text-amber-100 font-medium mt-0.5">
            Select your current emotional state for instant Gita remedies
          </p>
        </div>

        {/* Mood Grid */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MOODS.map(mood => {
              const isSelected = selectedMood?.id === mood.id;
              const quote = language === 'hi' ? mood.krishnaQuote.hi : language === 'gu' ? mood.krishnaQuote.gu : mood.krishnaQuote.en;

              return (
                <div
                  key={mood.id}
                  onClick={() => setSelectedMood(mood)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-100/80 border-amber-500 shadow-md ring-2 ring-amber-500/20'
                      : 'bg-white/80 hover:bg-white border-amber-200/70 hover:border-amber-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{mood.icon}</span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{mood.name}</h4>
                        <p className="text-[10px] text-amber-800 font-sanskrit font-semibold">
                          {mood.sanskritName}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-semibold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                      {mood.shlokaRef}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 italic leading-relaxed line-clamp-2">
                    "{quote}"
                  </p>

                  <div className="mt-3 pt-2 border-t border-amber-100 flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-amber-800 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-600" />
                      <span>Krishna's Antidote</span>
                    </span>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        handleApply(mood);
                      }}
                      className="text-xs text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-1"
                    >
                      <span>Receive Guidance</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {selectedMood && (
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 flex items-center justify-between animate-in fade-in">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-amber-950">
                  Ready to seek guidance for: {selectedMood.name}
                </p>
                <p className="text-[11px] text-slate-600 italic">
                  Lord Krishna will deliver targeted shlokas and daily actionable steps.
                </p>
              </div>
              <button
                onClick={() => handleApply(selectedMood)}
                className="py-2 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-all flex items-center gap-1.5 shrink-0"
              >
                <span>Ask Krishna Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
