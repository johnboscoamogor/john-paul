import React from 'react';
import { CloseIcon, CoffeeIcon } from '../constants';
import { playSound } from '../services/audioService';

interface SupportModalProps {
  onClose: () => void;
}

const SupportModal: React.FC<SupportModalProps> = ({ onClose }) => {

    const handleClose = () => {
        playSound('click');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="support-modal-title">
            <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-md transform transition-all relative border border-gray-700">
                <button onClick={handleClose} className="absolute top-3 right-3 p-1.5 rounded-full text-gray-400 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500">
                    <CloseIcon className="w-5 h-5" />
                </button>
                <div className="p-8 text-center">
                     <div className="inline-block bg-yellow-500/10 p-3 rounded-full mb-4">
                        <CoffeeIcon className="w-8 h-8 text-yellow-400" />
                    </div>
                    <h2 id="support-modal-title" className="text-2xl font-bold text-white">Support Us</h2>
                    <p className="mt-2 text-gray-400">
                        This feature is under construction. Soon, you'll be able to support the development of Ratel AI here.
                    </p>
                    <button
                        onClick={handleClose}
                        className="mt-6 w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SupportModal;