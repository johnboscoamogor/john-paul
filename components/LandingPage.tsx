
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppSettings } from '../types';
import { RatelLogo, UKFlagIcon, FranceFlagIcon, EthiopiaFlagIcon, TanzaniaFlagIcon, NigeriaFlagIcon } from '../constants';

const languages: Record<AppSettings['language'], { name: string; Flag: React.FC<any> }> = {
    en: { name: 'English', Flag: UKFlagIcon },
    fr: { name: 'Français', Flag: FranceFlagIcon },
    am: { name: 'አማርኛ', Flag: EthiopiaFlagIcon },
    sw: { name: 'Kiswahili', Flag: TanzaniaFlagIcon },
    ng: { name: 'Pidgin', Flag: NigeriaFlagIcon },
};

const LanguageSwitcher: React.FC<{ settings: AppSettings; setSettings: React.Dispatch<React.SetStateAction<AppSettings>> }> = ({ settings, setSettings }) => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    const handleLanguageSelect = (lang: AppSettings['language']) => {
        setSettings(prev => ({ ...prev, language: lang }));
        i18n.changeLanguage(lang);
        setIsOpen(false);
    };
    
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const CurrentFlag = languages[settings.language]?.Flag || UKFlagIcon;

    return (
        <div ref={dropdownRef} className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-center w-10 h-10 bg-gray-800/50 rounded-full hover:bg-gray-700/70 transition-colors">
                <CurrentFlag className="w-6 h-6 rounded-full object-cover" />
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg border border-gray-700 z-10">
                    {Object.entries(languages).map(([code, { name, Flag }]) => (
                        <button key={code} onClick={() => handleLanguageSelect(code as AppSettings['language'])} className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-200 hover:bg-gray-700">
                            <Flag className="w-5 h-5 mr-3 rounded-sm" />
                            <span>{name}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

interface LandingPageProps {
  onStartChatting: () => void;
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartChatting, settings, setSettings }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white p-4">
      <div className="absolute top-6 right-6 z-10">
        <LanguageSwitcher settings={settings} setSettings={setSettings} />
      </div>
      <div className="text-center animate-fade-in-up">
        <RatelLogo className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-4 text-green-500" />
        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">{t('landing.title')}</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          {t('landing.subtitle')}
        </p>
        <button
          onClick={onStartChatting}
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg hover:shadow-green-500/30"
        >
          {t('landing.startChatting')}
        </button>
      </div>
      <footer className="absolute bottom-6 text-gray-500 text-sm">
        {t('landing.footer')}
      </footer>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
