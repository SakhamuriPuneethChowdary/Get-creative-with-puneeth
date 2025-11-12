import React from 'react';
import { ContentType } from '../types';

interface ControlsProps {
  contentType: ContentType;
  setContentType: (type: ContentType) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  characters: string;
  setCharacters: (chars: string) => void;
  textLanguage: string;
  setTextLanguage: (lang: string) => void;
  audioLanguage: string;
  setAudioLanguage: (lang: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const LANGUAGES = ['Telugu', 'English', 'Hindi', 'Tamil'];

const LanguageQuickSelect: React.FC<{ onSelect: (lang: string) => void }> = ({ onSelect }) => (
    <div className="flex flex-wrap gap-2 mt-2">
        {LANGUAGES.map(lang => (
            <button
                key={lang}
                type="button"
                onClick={() => onSelect(lang)}
                className="px-2 py-1 text-xs font-medium rounded-md bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-brand-secondary"
            >
                {lang}
            </button>
        ))}
    </div>
);

const ContentTypeSelector: React.FC<{ selected: ContentType, onSelect: (type: ContentType) => void }> = ({ selected, onSelect }) => {
    return (
        <div className="flex items-center space-x-2 rounded-lg bg-slate-800 p-1">
            {Object.values(ContentType).map((type) => (
                <button
                    key={type}
                    onClick={() => onSelect(type)}
                    className={`w-full rounded-md px-3 py-2 text-sm font-medium transition-all duration-200
                        ${selected === type 
                            ? 'bg-brand-secondary text-white shadow-md' 
                            : 'text-slate-300 hover:bg-slate-700/50'
                        }`
                    }
                >
                    {type}
                </button>
            ))}
        </div>
    );
};


const GenerateButton: React.FC<{ onClick: () => void, isLoading: boolean }> = ({ onClick, isLoading }) => (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-secondary hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
    >
      {isLoading ? (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Generating...
        </>
      ) : (
        'Generate Content'
      )}
    </button>
);


export const Controls: React.FC<ControlsProps> = ({
  contentType,
  setContentType,
  prompt,
  setPrompt,
  characters,
  setCharacters,
  textLanguage,
  setTextLanguage,
  audioLanguage,
  setAudioLanguage,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Content Type</label>
        <ContentTypeSelector selected={contentType} onSelect={setContentType} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="textLanguage" className="block text-sm font-medium text-slate-300 mb-2">Language for Text</label>
          <input
            type="text"
            id="textLanguage"
            value={textLanguage}
            onChange={(e) => setTextLanguage(e.target.value)}
            placeholder="Type any language..."
            className="block w-full bg-slate-800 border-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
          />
          <LanguageQuickSelect onSelect={setTextLanguage} />
        </div>
        <div>
          <label htmlFor="audioLanguage" className="block text-sm font-medium text-slate-300 mb-2">Language for Audio</label>
          <input
            type="text"
            id="audioLanguage"
            value={audioLanguage}
            onChange={(e) => setAudioLanguage(e.target.value)}
            placeholder="Type any language..."
            className="block w-full bg-slate-800 border-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
          />
          <LanguageQuickSelect onSelect={setAudioLanguage} />
        </div>
      </div>
      
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
          Topic / Prompt
        </label>
        <textarea
          id="prompt"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={
            contentType === ContentType.Story ? 'e.g., A robot who discovers music for the first time' :
            contentType === ContentType.Song ? 'e.g., The feeling of summer rain in the city' :
            'e.g., Two friends planning a surprise party'
          }
          className="block w-full bg-slate-800 border-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
        />
      </div>
      {contentType === ContentType.Script && (
        <div>
          <label htmlFor="characters" className="block text-sm font-medium text-slate-300 mb-2">Characters</label>
          <input
            type="text"
            id="characters"
            value={characters}
            onChange={(e) => setCharacters(e.target.value)}
            placeholder="e.g., A brave knight and a witty dragon"
            className="block w-full bg-slate-800 border-slate-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm"
          />
        </div>
      )}
      <div className="flex justify-end">
        <GenerateButton onClick={onGenerate} isLoading={isLoading} />
      </div>
    </div>
  );
};