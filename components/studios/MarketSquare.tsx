import React from 'react';
import { CloseIcon } from '../../constants';
import { UserProfile } from '../../types';

interface MarketSquareProps {
  onClose: () => void;
  isLoading: boolean;
  onAiSearch: (item: string, location: string) => void;
  userProfile: UserProfile;
}

const MarketSquare: React.FC<MarketSquareProps> = ({ onClose, isLoading, onAiSearch, userProfile }) => {
    const [item, setItem] = React.useState('');
    const [location, setLocation] = React.useState('');

    const handleSearch = () => {
        if (item.trim() && location.trim()) {
            onAiSearch(item, location);
        }
    }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Market Square</h2>
          <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-gray-600">Use AI to find items for sale near you. This feature is under construction.</p>
           <div>
              <label htmlFor="item-search" className="block text-sm font-medium text-gray-700">What are you looking for?</label>
              <input
                type="text"
                id="item-search"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md text-gray-900"
                placeholder="e.g., Toyota Camry"
              />
           </div>
            <div>
              <label htmlFor="location-search" className="block text-sm font-medium text-gray-700">Where are you located?</label>
              <input
                type="text"
                id="location-search"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md text-gray-900"
                placeholder="e.g., Ikeja, Lagos"
              />
           </div>
           <button onClick={handleSearch} disabled={isLoading || !item.trim() || !location.trim()} className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg disabled:bg-green-300">
                {isLoading ? "Searching..." : 'Search with AI'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketSquare;