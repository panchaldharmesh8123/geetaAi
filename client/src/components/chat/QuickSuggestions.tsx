import React from 'react';
import { useChat } from '../../context/ChatContext';
import { Sparkles, Brain, Heart, Briefcase, Flame, ShieldAlert, Compass } from 'lucide-react';

interface QuickSuggestionsProps {
  onSelectPrompt: (prompt: string) => void;
}

export const QuickSuggestions: React.FC<QuickSuggestionsProps> = ({ onSelectPrompt }) => {
  const { language } = useChat();

  const prompts = [
    {
      icon: <Brain className="w-3.5 h-3.5 text-indigo-600" />,
      en: "I am overthinking at night and cannot calm my racing mind.",
      hi: "रात को बहुत अधिक विचार आते हैं और मेरा मन शांत नहीं हो पा रहा है।",
      gu: "રાત્રે ખૂબ વિચારો આવે છે અને મારું મન શાંત થઈ શકતું નથી."
    },
    {
      icon: <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />,
      en: "I have extreme anxiety about my career and future results.",
      hi: "मुझे अपने करियर और भविष्य के परिणामों को लेकर बहुत अधिक चिंता और भय है।",
      gu: "મને મારી કારકિર્દી અને ભવિષ્યના પરિણામો અંગે ખૂબ જ ચિંતા અને ભય છે."
    },
    {
      icon: <Heart className="w-3.5 h-3.5 text-rose-600" />,
      en: "How do I heal from heartbreak and practice detachment without bitterness?",
      hi: "हृदयभंग (ब्रेकअप) के दर्द से कैसे उबरूं और बिना कड़वाहट के वैराग्य कैसे अपनाऊं?",
      gu: "પ્રેમભંગના દર્દમાંથી કેવી રીતે બહાર આવવું અને અનાસક્તિ કેવી રીતે કેળવવી?"
    },
    {
      icon: <Flame className="w-3.5 h-3.5 text-orange-600" />,
      en: "I get angry quickly and end up saying hurtful things to loved ones.",
      hi: "मुझे बहुत जल्दी क्रोध आ जाता है और मैं अपनों को कड़वे शब्द कह बैठता हूँ।",
      gu: "મને ખૂબ ઝડપથી ગુસ્સો આવે છે અને હું સ્વજનોને કડવા વચનો કહી દઉં છું."
    },
    {
      icon: <Compass className="w-3.5 h-3.5 text-teal-600" />,
      en: "I feel confused about my true purpose (Dharma) in life.",
      hi: "मैं अपने जीवन के वास्तविक उद्देश्य और स्वधर्म को लेकर पूरी तरह असमंजस में हूँ।",
      gu: "હું મારા જીવનના સાચા ધર્મ અને ઉદ્દેશ્ય અંગે ખૂબ જ મૂંઝવણમાં છું."
    },
    {
      icon: <Briefcase className="w-3.5 h-3.5 text-blue-600" />,
      en: "How do I perform my daily work without burning out from expectations?",
      hi: "अपेक्षाओं के तनाव से बचे रहकर निष्काम भाव से कर्म कैसे करूं?",
      gu: "અપેક્ષાઓના ભાર વગર શાંતિથી મારું કામ કેવી રીતે કરવું?"
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-4 space-y-2">
      <p className="text-center text-xs font-semibold uppercase tracking-wider text-amber-800/80 font-cinzel flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
        <span>Sacred Life Questions & Dilemmas</span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {prompts.map((p, idx) => {
          const promptText = language === 'hi' ? p.hi : language === 'gu' ? p.gu : p.en;
          return (
            <button
              key={idx}
              onClick={() => onSelectPrompt(promptText)}
              className="text-left p-3 bg-white/80 hover:bg-white border border-amber-200/70 hover:border-amber-400 rounded-2xl transition-all shadow-xs hover:shadow-sm text-xs text-slate-800 flex items-start gap-2.5 group"
            >
              <div className="p-1.5 rounded-lg bg-amber-50 group-hover:bg-amber-100/70 transition-colors shrink-0 mt-0.5">
                {p.icon}
              </div>
              <span className="leading-snug line-clamp-2 font-medium">{promptText}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
