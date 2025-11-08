
import React from 'react';
import { useTranslation } from 'react-i18next';
import { AppSettings } from '../types';
import { ChevronLeftIcon, RatelLogo, LogoutIcon, UploadIcon, TrashIcon } from '../constants';

interface SettingsPageProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  onBack: () => void;
  onLogout: () => void;
}

const SettingsSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-6">
    <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
    <div className="space-y-4">{children}</div>
  </div>
);

const predefinedBackgrounds = [
    { id: 'stars', url: 'https://picsum.photos/seed/stars/1200/800' },
    { id: 'mountain', url: 'https://picsum.photos/seed/mountain/1200/800' },
    { id: 'forest', url: 'https://picsum.photos/seed/forest/1200/800' },
    { id: 'beach', url: 'https://picsum.photos/seed/beach/1200/800' },
];

const SettingsPage: React.FC<SettingsPageProps> = ({ settings, setSettings, onBack, onLogout }) => {
  const { t } = useTranslation();

  const handleSettingChange = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleCustomInstructionChange = (field: keyof AppSettings['customInstructions'], value: string) => {
    handleSettingChange('customInstructions', { ...settings.customInstructions, [field]: value });
  };
  
  const handleAppearanceChange = (field: keyof AppSettings['appearance'], value: string) => {
    handleSettingChange('appearance', { ...settings.appearance, [field]: value });
  };

  const handleBackgroundImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
            handleAppearanceChange('backgroundImage', reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 h-full overflow-y-auto no-scrollbar">
      <header className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-700 mr-4">
          <ChevronLeftIcon className="w-6 h-6 text-gray-400" />
        </button>
        <RatelLogo className="w-8 h-8 text-green-500 mr-3" />
        <h1 className="text-3xl font-bold text-white">{t('settings.title')}</h1>
      </header>

      <main>
        <SettingsSection title={t('settings.appearance.title')}>
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{t('settings.appearance.galleryLabel')}</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {predefinedBackgrounds.map(bg => (
                        <button key={bg.id} onClick={() => handleAppearanceChange('backgroundImage', bg.url)} className={`relative rounded-lg overflow-hidden h-24 focus:outline-none ring-offset-2 ring-offset-gray-900 ring-green-500 focus:ring-2 ${settings.appearance.backgroundImage === bg.url ? 'ring-2' : ''}`}>
                            <img src={bg.url} alt={bg.id} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-colors"></div>
                        </button>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-4">
                <input type="file" id="bg-upload" className="hidden" accept="image/*" onChange={handleBackgroundImageUpload} />
                <label htmlFor="bg-upload" className="flex-1 cursor-pointer text-center bg-gray-700 hover:bg-gray-600 text-gray-200 font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <UploadIcon className="w-5 h-5"/> <span>{t('settings.appearance.uploadButton')}</span>
                </label>
                <button onClick={() => handleAppearanceChange('backgroundImage', '')} className="flex-1 bg-red-900/50 hover:bg-red-900/70 text-red-300 font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2" disabled={!settings.appearance.backgroundImage}>
                    <TrashIcon className="w-5 h-5"/> <span>{t('settings.appearance.removeButton')}</span>
                </button>
            </div>
        </SettingsSection>
        
        <SettingsSection title={t('settings.language.title')}>
          <div>
            <label htmlFor="language-select" className="block text-sm font-medium text-gray-300 mb-1">{t('settings.language.label')}</label>
            <select id="language-select" value={settings.language} onChange={(e) => handleSettingChange('language', e.target.value as AppSettings['language'])} className="w-full bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5">
              <option value="en">{t('settings.language.en')}</option>
              <option value="ng">{t('settings.language.ng')}</option>
              <option value="sw">{t('settings.language.sw')}</option>
              <option value="fr">{t('settings.language.fr')}</option>
              <option value="am">{t('settings.language.am')}</option>
            </select>
          </div>
        </SettingsSection>

        <SettingsSection title={t('settings.customInstructions.title')}>
          <InputField label={t('settings.customInstructions.nicknameLabel')} value={settings.customInstructions.nickname} onChange={e => handleCustomInstructionChange('nickname', e.target.value)} placeholder={t('settings.customInstructions.nicknamePlaceholder')} />
          <InputField as="textarea" label={t('settings.customInstructions.aboutYouLabel')} value={settings.customInstructions.aboutYou} onChange={e => handleCustomInstructionChange('aboutYou', e.target.value)} placeholder={t('settings.customInstructions.aboutYouPlaceholder')} />
          <InputField as="textarea" label={t('settings.customInstructions.expectationsLabel')} value={settings.customInstructions.expectations} onChange={e => handleCustomInstructionChange('expectations', e.target.value)} placeholder={t('settings.customInstructions.expectationsPlaceholder')} />
        </SettingsSection>
        
        <div className="mt-8 text-center">
            <button onClick={onLogout} className="flex items-center justify-center gap-2 mx-auto text-red-400 font-semibold py-2 px-4 rounded-lg hover:bg-red-500/20 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-red-500">
                <LogoutIcon className="w-5 h-5" /> <span>{t('settings.logout')}</span>
            </button>
        </div>
      </main>
    </div>
  );
};

const InputField: React.FC<{label: string, value: string, onChange: (e: any) => void, placeholder?: string, as?: 'input' | 'textarea'}> = ({ label, as = 'input', ...props }) => {
    const commonClasses = "w-full bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5";
    return (
        <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
            {as === 'textarea' ? (
                <textarea {...props} rows={4} className={commonClasses} />
            ) : (
                <input type="text" {...props} className={commonClasses} />
            )}
        </div>
    );
};

export default SettingsPage;
