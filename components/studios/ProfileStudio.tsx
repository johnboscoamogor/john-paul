import React from 'react';
import { CloseIcon, UserIcon } from '../../constants';
import { UserProfile } from '../../types';

interface ProfileStudioProps {
  onClose: () => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
}

const ProfileStudio: React.FC<ProfileStudioProps> = ({ onClose, userProfile }) => {
  const xpForNextLevel = userProfile.level * 100;
  const progressPercentage = (userProfile.xp / xpForNextLevel) * 100;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">My Profile</h2>
          <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-10 h-10 text-gray-500" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900">{userProfile.name}</h3>
                    <p className="text-sm text-gray-500">{userProfile.email}</p>
                </div>
            </div>

            <div>
                <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-semibold text-gray-700">Level {userProfile.level}</span>
                    <span className="text-xs text-gray-500">{userProfile.xp} / {xpForNextLevel} XP</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>
             <p className="text-center text-sm text-gray-500 pt-2">Full profile editing is coming soon!</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileStudio;