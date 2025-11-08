import React from 'react';
import { CloseIcon } from '../../constants';

interface HustleStudioProps {
  onClose: () => void;
  isLoading: boolean;
  onAction: (type: string, data: any) => void;
}

const HustleStudio: React.FC<HustleStudioProps> = ({ onClose, isLoading, onAction }) => {
  const [input, setInput] = React.useState('');

  const handleSubmit = () => {
    if (input.trim()) {
      onAction('generate_ideas', { input });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Hustle Studio</h2>
          <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-gray-600">Enter a skill or interest to get business ideas.</p>
          <textarea
            rows={3}
            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
            placeholder="e.g., Graphic design, baking, social media..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button onClick={handleSubmit} disabled={isLoading || !input.trim()} className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg disabled:bg-green-300">
            {isLoading ? "Generating..." : 'Get Ideas'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HustleStudio;