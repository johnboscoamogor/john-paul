import React from 'react';
import { CloseIcon } from '../../constants';
import { UserProfile } from '../../types';

interface MobileWorkersStudioProps {
  onClose: () => void;
  userProfile: UserProfile;
}

const MobileWorkersStudio: React.FC<MobileWorkersStudioProps> = ({ onClose, userProfile }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Mobile Workers</h2>
          <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <p className="text-gray-600">This feature is under construction. Soon, you'll be able to find and hire skilled workers here.</p>
        </div>
      </div>
    </div>
  );
};

export default MobileWorkersStudio;