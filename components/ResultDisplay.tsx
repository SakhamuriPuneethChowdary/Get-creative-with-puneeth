import React, { useState } from 'react';
import { AudioPlayer } from './AudioPlayer';
import { Loader } from './Loader';
import { ContentType, GeneratedAudio } from '../types';

interface ResultDisplayProps {
  text: string;
  audios: GeneratedAudio[];
  contentType: ContentType;
  onTranslateText: (newLanguage: string) => void;
  onGenerateNewAudio: (newLanguage: string) => void;
  isTranslatingText: boolean;
}

const getAudioHeader = (contentType: ContentType) => {
    switch(contentType) {
        case ContentType.Song: return "Audio Performance";
        case ContentType.Story: return "Audio Narration";
        default: return "Audio Reading";
    }
};

const getDisclaimer = (contentType: ContentType) => {
    switch(contentType) {
        case ContentType.Song:
        return "This is an AI-generated spoken word performance of the lyrics, not a fully produced song with music.";
        case ContentType.Story:
        return "This is an AI-generated dramatic narration of the story.";
        default:
        return "This is an AI-generated audio reading of the script.";
    }
};

const TranslateControls: React.FC<{
    onTranslateText: (lang: string) => void;
    onGenerateNewAudio: (lang: string) => void;
    isTranslatingText: boolean;
    isGeneratingAudio: boolean;
}> = ({ onTranslateText, onGenerateNewAudio, isTranslatingText, isGeneratingAudio }) => {
    const [language, setLanguage] = useState('');

    const handleTranslate = () => {
        if (language.trim()) onTranslateText(language.trim());
    }

    const handleGenerateAudio = () => {
        if (language.trim()) onGenerateNewAudio(language.trim());
    }

    return (
        <div className="bg-slate-800/50 p-4 rounded-lg mt-6">
            <h3 className="text-lg font-semibold text-brand-secondary mb-3">Translate & Adapt</h3>
            <p className="text-sm text-slate-400 mb-4">Enter a new language to translate the text or generate new audio.</p>
            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    placeholder="e.g., Telugu, English, Hindi, Tamil"
                    className="flex-grow bg-slate-800 border-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
                />
                <div className="flex gap-3">
                    <button onClick={handleTranslate} disabled={isTranslatingText || !language.trim()} className="w-full sm:w-auto px-4 py-2 text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-blue-800 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors">
                        {isTranslatingText ? 'Translating...' : 'Translate Text'}
                    </button>
                    <button onClick={handleGenerateAudio} disabled={isGeneratingAudio || !language.trim()} className="w-full sm:w-auto px-4 py-2 text-sm font-medium rounded-md shadow-sm text-white bg-brand-secondary hover:bg-blue-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors">
                        {isGeneratingAudio ? 'Generating...' : 'Generate Audio'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ text, audios, contentType, onTranslateText, onGenerateNewAudio, isTranslatingText }) => {
  const isGeneratingAudio = audios.some(a => a.isLoading);
  
  return (
    <div className="mt-8 pt-6 border-t border-slate-700/50">
      <h2 className="text-2xl font-bold text-brand-light mb-4">Generated Content</h2>
      <div className="space-y-6">
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-brand-secondary mb-3">{contentType}</h3>
          <div className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap">
            {isTranslatingText ? <Loader message="Translating text..." /> : text}
          </div>
        </div>

        {audios.length > 0 && (
            <div className="bg-slate-800/50 p-4 rounded-lg space-y-4">
                <h3 className="text-lg font-semibold text-brand-secondary mb-3">{getAudioHeader(contentType)}</h3>
                {audios.map(({ language, url, isLoading }) => (
                    <div key={language}>
                        <p className="text-sm font-medium text-slate-400 mb-2 capitalize">{language}</p>
                        {isLoading && <Loader message={`Generating ${language} audio...`} />}
                        {url && !isLoading && <AudioPlayer src={url} />}
                    </div>
                ))}
                <p className="text-xs text-slate-500 mt-2 text-center pt-2 border-t border-slate-700/50">{getDisclaimer(contentType)}</p>
            </div>
        )}

        <TranslateControls 
            onTranslateText={onTranslateText}
            onGenerateNewAudio={onGenerateNewAudio}
            isTranslatingText={isTranslatingText}
            isGeneratingAudio={isGeneratingAudio}
        />
      </div>
    </div>
  );
};