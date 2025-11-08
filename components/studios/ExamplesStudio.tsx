import React from 'react';
import { CloseIcon, SparklesIcon } from '../../constants';
import { playSound } from '../../services/audioService';

interface ExamplesStudioProps {
  onClose: () => void;
  onSelectExample: (prompt: string) => void;
}

const ExampleCard: React.FC<{title: string, description: string, prompt: string, onSelect: (prompt: string) => void}> = 
({ title, description, prompt, onSelect }) => (
    <button onClick={() => onSelect(prompt)} className="w-full p-4 bg-gray-700 rounded-lg text-left hover:bg-gray-600 transition-colors">
        <h3 className="font-semibold text-white">{title}</h3>
        <p className="text-sm text-gray-400 mt-1">{description}</p>
    </button>
);


const ExamplesStudio: React.FC<ExamplesStudioProps> = ({ onClose, onSelectExample }) => {

    const handleClose = () => {
        playSound('click');
        onClose();
    };

    const handleSelect = (prompt: string) => {
        playSound('click');
        onSelectExample(prompt);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="examples-modal-title">
            <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg transform transition-all border border-gray-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <div className="flex items-center gap-2">
                        <SparklesIcon className="w-6 h-6 text-green-400" />
                        <h2 id="examples-modal-title" className="text-lg font-bold text-white">Prompt Examples</h2>
                    </div>
                    <button onClick={handleClose} className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700">
                        <CloseIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 max-h-[70vh] overflow-y-auto space-y-3">
                    <ExampleCard
                        title="Draft an Email"
                        description="Write a professional follow-up email after a job interview."
                        prompt="Please draft a professional follow-up email for me to send after a job interview for a software developer position at XYZ Corp."
                        onSelect={handleSelect}
                    />
                     <ExampleCard
                        title="Plan a Trip"
                        description="Create a 3-day itinerary for a budget trip to Zanzibar."
                        prompt="I'm planning a 3-day budget trip to Zanzibar. Can you create an itinerary for me, including affordable activities and local food spots?"
                        onSelect={handleSelect}
                    />
                    <ExampleCard
                        title="Explain a Concept"
                        description="Explain blockchain technology to me like I'm 10 years old."
                        prompt="Explain blockchain technology to me like I'm 10 years old."
                        onSelect={handleSelect}
                    />
                </div>
            </div>
        </div>
    );
};

export default ExamplesStudio;