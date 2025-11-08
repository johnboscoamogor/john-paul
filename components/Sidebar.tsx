import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChatSession, UserProfile, RatelMode } from '../types';
import { 
    EditIcon, TrashIcon, ChevronLeftIcon, BriefcaseIcon, BookOpenIcon, 
    StorefrontIcon, UsersIcon, SettingsIcon, LogoutIcon, ImageIcon, 
    AudioIcon, WrenchIcon, SparklesIcon, UserIcon
} from '../constants';

interface SidebarProps {
  history: ChatSession[];
  currentChatId: string | null;
  userProfile: UserProfile;
  isOpenOnMobile: boolean;
  onCloseMobile: () => void;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  onRenameChat: (id: string, newTitle: string) => void;
  onOpenImageStudio: (prompt?: string) => void;
  onOpenAudioStudio: () => void;
  onOpenHustleStudio: () => void;
  onOpenLearnStudio: () => void;
  onOpenMarketSquare: () => void;
  onOpenMobileWorkersStudio: () => void;
  onOpenProfileStudio: () => void;
  onOpenExamplesStudio: () => void;
  setPage: (page: 'chat' | 'settings' | 'community' | 'contact' | 'admin') => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  history, currentChatId, userProfile, isOpenOnMobile, onCloseMobile,
  onNewChat, onSelectChat, onDeleteChat, onRenameChat, onOpenImageStudio,
  onOpenAudioStudio, onOpenHustleStudio, onOpenLearnStudio, onOpenMarketSquare,
  onOpenMobileWorkersStudio, onOpenProfileStudio, onOpenExamplesStudio,
  setPage, onLogout
}) => {
  const { t } = useTranslation();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  const handleRename = (id: string, currentTitle: string) => {
    setEditingId(id);
    setRenameValue(currentTitle);
  };

  const handleSaveRename = (id: string) => {
    if (renameValue.trim()) {
      onRenameChat(id, renameValue.trim());
    }
    setEditingId(null);
  };

  const filteredHistory = history.filter(chat =>
    chat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const sidebarContent = (
    <div className="flex flex-col h-full bg-gray-800/90 backdrop-blur-sm text-gray-200 border-r border-gray-700/50">
      <div className="p-4 flex justify-between items-center border-b border-gray-700/50">
          <span className="font-bold text-xl">{t('common.ratelAI')}</span>
          <button onClick={onCloseMobile} className="p-1 rounded-full hover:bg-gray-700 md:hidden">
              <ChevronLeftIcon className="w-6 h-6"/>
          </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 no-scrollbar">
        <button onClick={onNewChat} className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
          {t('sidebar.newChat')}
        </button>

        <div>
            <div className="grid grid-cols-4 gap-2 text-center">
                <StudioButton Icon={BriefcaseIcon} label={t('sidebar.hustleStudio')} onClick={onOpenHustleStudio} />
                <StudioButton Icon={BookOpenIcon} label={t('sidebar.learnStudio')} onClick={onOpenLearnStudio} />
                <StudioButton Icon={StorefrontIcon} label={t('sidebar.marketSquare')} onClick={onOpenMarketSquare} />
                <StudioButton Icon={WrenchIcon} label={t('sidebar.mobileWorkers')} onClick={onOpenMobileWorkersStudio} />
                <StudioButton Icon={UsersIcon} label={t('sidebar.communityStudio')} onClick={() => setPage('community')} />
                <StudioButton Icon={ImageIcon} label={t('sidebar.imageStudio')} onClick={() => onOpenImageStudio()} />
                <StudioButton Icon={AudioIcon} label={t('sidebar.audioStudio')} onClick={onOpenAudioStudio} />
                <StudioButton Icon={SparklesIcon} label="Examples" onClick={onOpenExamplesStudio} />
            </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase text-gray-400 px-1 mb-2">{t('sidebar.history')}</h3>
          <input
              type="text"
              placeholder={t('sidebar.search')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-sm bg-gray-700 border-transparent focus:ring-green-500 focus:border-green-500 rounded-md mb-2 px-3 py-1.5 text-white"
          />
          {filteredHistory.length > 0 ? (
            <ul className="space-y-1">
              {filteredHistory.map(chat => (
                <li key={chat.id} className="group">
                  {editingId === chat.id ? (
                    <input
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onBlur={() => handleSaveRename(chat.id)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(chat.id)}
                      className="w-full p-2 text-sm rounded-md bg-gray-900 border border-green-500 text-white"
                      autoFocus
                    />
                  ) : (
                    <div className={`flex items-center justify-between p-2 rounded-md cursor-pointer ${currentChatId === chat.id ? 'bg-green-600/20 text-white' : 'hover:bg-gray-700'}`}>
                      <span onClick={() => onSelectChat(chat.id)} className="truncate flex-1 text-sm">{chat.title}</span>
                      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleRename(chat.id, chat.title)} className="p-1 hover:text-green-400"><EditIcon className="w-4 h-4" /></button>
                        <button onClick={() => onDeleteChat(chat.id)} className="p-1 hover:text-red-400"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400 px-2">{t('sidebar.noHistory')}</p>
          )}
        </div>
      </div>

      <div className="p-3 border-t border-gray-700/50">
        <div className="flex items-center gap-2">
           <button onClick={onOpenProfileStudio} className="flex items-center gap-2 flex-grow min-w-0 p-1 rounded-md hover:bg-gray-700">
              <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                <UserIcon className="w-6 h-6 text-gray-300" />
              </div>
              <div className="flex-grow min-w-0 text-left">
                <p className="font-semibold text-sm truncate text-white">{userProfile.name}</p>
                <p className="text-xs text-gray-400">{t('sidebar.level', { level: userProfile.level })}</p>
              </div>
            </button>
          <button title="Settings" onClick={() => setPage('settings')} className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white">
            <SettingsIcon className="w-5 h-5" />
          </button>
          <button title="Logout" onClick={onLogout} className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white">
            <LogoutIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block w-72 flex-shrink-0 h-full">{sidebarContent}</aside>
      <div className={`fixed inset-0 z-40 transition-transform transform ${isOpenOnMobile ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
        <div className="w-72 h-full">{sidebarContent}</div>
      </div>
      {isOpenOnMobile && <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={onCloseMobile}></div>}
    </>
  );
};

const StudioButton: React.FC<{Icon: React.FC<any>, label: string, onClick: () => void}> = ({ Icon, label, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center gap-1 p-2 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors">
        <Icon className="w-5 h-5 text-gray-300"/>
        <span className="text-xs font-medium text-gray-300 text-center leading-tight">{label}</span>
    </button>
);

export default Sidebar;