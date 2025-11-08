
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CloseIcon, UploadIcon } from '../../constants';

interface ImageStudioProps {
  onClose: () => void;
  onGenerate: (prompt: string, aspectRatio: string) => void;
  onEdit: (image: { data: string, mimeType: string }, prompt: string) => void;
  isLoading: boolean;
  initialPrompt?: string;
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(blob);
    });
};

const ImageStudio: React.FC<ImageStudioProps> = ({ onClose, onGenerate, onEdit, isLoading, initialPrompt }) => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<'generate' | 'edit'>('generate');
    const [prompt, setPrompt] = useState('');
    const [editPrompt, setEditPrompt] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState('1:1');

    useEffect(() => {
        if (initialPrompt) {
            setPrompt(initialPrompt);
            setActiveTab('generate');
        }
    }, [initialPrompt]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (imagePreview) URL.revokeObjectURL(imagePreview);
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };
    
    const handleGenerate = () => {
        if (prompt.trim()) onGenerate(prompt, aspectRatio);
    };

    const handleEdit = async () => {
        if (editPrompt.trim() && imageFile) {
            const base64Data = await blobToBase64(imageFile);
            onEdit({ data: base64Data, mimeType: imageFile.type }, editPrompt);
        }
    };

    const TabButton: React.FC<{ tab: 'generate' | 'edit', label: string }> = ({ tab, label }) => (
        <button onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeTab === tab ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-200'}`}>
            {label}
        </button>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-800">{t('studios.image.title')}</h2>
                    <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200"><CloseIcon className="w-5 h-5" /></button>
                </div>
                <div className="p-6">
                    <div className="flex gap-2 mb-6">
                        <TabButton tab="generate" label="Generate" />
                        <TabButton tab="edit" label="Edit" />
                    </div>
                    {activeTab === 'generate' && (
                        <div className="space-y-4">
                            <textarea rows={4} className="w-full p-2 border border-gray-300 rounded-md text-gray-900" placeholder="A futuristic Lagos skyline..." value={prompt} onChange={(e) => setPrompt(e.target.value)} disabled={isLoading} />
                            <div className="grid grid-cols-3 gap-2">
                                <button onClick={() => setAspectRatio('1:1')} className={`py-2 text-sm rounded-md ${aspectRatio === '1:1' ? 'bg-green-600 text-white' : 'bg-gray-100'}`}>Square (1:1)</button>
                                <button onClick={() => setAspectRatio('16:9')} className={`py-2 text-sm rounded-md ${aspectRatio === '16:9' ? 'bg-green-600 text-white' : 'bg-gray-100'}`}>Landscape (16:9)</button>
                                <button onClick={() => setAspectRatio('9:16')} className={`py-2 text-sm rounded-md ${aspectRatio === '9:16' ? 'bg-green-600 text-white' : 'bg-gray-100'}`}>Portrait (9:16)</button>
                            </div>
                            <button onClick={handleGenerate} disabled={isLoading || !prompt.trim()} className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg disabled:bg-green-300">
                                {isLoading ? t('common.generating') : 'Generate Image'}
                            </button>
                        </div>
                    )}
                    {activeTab === 'edit' && (
                        <div className="space-y-4">
                             <label htmlFor="edit-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-gray-50">
                                {imagePreview ? <img src={imagePreview} alt="Preview" className="h-full object-contain" /> : <UploadIcon className="w-8 h-8 text-gray-400" />}
                                <input id="edit-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                            </label>
                            <textarea rows={3} className="w-full p-2 border border-gray-300 rounded-md text-gray-900" placeholder="Add a futuristic car..." value={editPrompt} onChange={(e) => setEditPrompt(e.target.value)} disabled={isLoading} />
                            <button onClick={handleEdit} disabled={isLoading || !editPrompt.trim() || !imageFile} className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg disabled:bg-green-300">
                                {isLoading ? t('common.generating') : 'Apply Edits'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageStudio;
