import React from 'react';
import { CloseIcon } from '../../constants';

interface LearnStudioProps {
  onClose: () => void;
  onAction: (subjectId: string, skill: string, isTutor: boolean) => void;
}

const LearnStudio: React.FC<LearnStudioProps> = ({ onClose, onAction }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Learn Studio</h2>
          <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <p className="text-gray-600 mb-4">Select a topic to start learning.</p>
          <div className="space-y-2">
            <button onClick={() => onAction('finance', 'financial literacy', false)} className="w-full text-left p-3 bg-gray-100 hover:bg-gray-200 rounded-md">
                Financial Literacy
            </button>
            <button onClick={() => onAction('coding', 'Python basics', false)} className="w-full text-left p-3 bg-gray-100 hover:bg-gray-200 rounded-md">
                Learn to Code (Python)
            </button>
             <button onClick={() => onAction('history', 'the Mali Empire', true)} className="w-full text-left p-3 bg-gray-100 hover:bg-gray-200 rounded-md">
                African History Tutor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnStudio;