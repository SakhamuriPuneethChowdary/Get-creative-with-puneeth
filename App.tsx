import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { generateContent, generateAudio, translateText } from './services/geminiService';
import { ContentType, GeneratedAudio } from './types';

const App: React.FC = () => {
  const [contentType, setContentType] = useState<ContentType>(ContentType.Story);
  const [prompt, setPrompt] = useState('');
  const [characters, setCharacters] = useState('A curious kid and a wise old woman');
  const [textLanguage, setTextLanguage] = useState<string>('English');
  const [audioLanguage, setAudioLanguage] = useState<string>('English');
  
  const [isLoading, setIsLoading] = useState(false);
  const [isTranslatingText, setIsTranslatingText] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [baseEnglishText, setBaseEnglishText] = useState<string | null>(null);
  const [displayText, setDisplayText] = useState<string | null>(null);
  const [generatedAudios, setGeneratedAudios] = useState<GeneratedAudio[]>([]);
  

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a topic or prompt.');
      return;
    }
    if (!textLanguage.trim() || !audioLanguage.trim()) {
        setError('Please specify a language for both text and audio.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setBaseEnglishText(null);
    setDisplayText(null);
    setGeneratedAudios([]);

    try {
      // 1. Always generate base content in English for consistency.
      const englishText = await generateContent(contentType, prompt, characters);
      setBaseEnglishText(englishText);

      // 2. Handle text display: translate if needed.
      if (textLanguage.toLowerCase() === 'english') {
        setDisplayText(englishText);
      } else {
        const translatedText = await translateText(englishText, textLanguage);
        setDisplayText(translatedText);
      }
      
      setIsLoading(false);

      // 3. Handle initial audio generation.
      setGeneratedAudios([{ language: audioLanguage, url: null, isLoading: true }]);
      let textForAudio = englishText;
      if (audioLanguage.toLowerCase() !== 'english') {
        textForAudio = await translateText(englishText, audioLanguage);
      }
      const audioBlob = await generateAudio(textForAudio, contentType, audioLanguage);
      const url = URL.createObjectURL(audioBlob);
      setGeneratedAudios([{ language: audioLanguage, url, isLoading: false }]);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setIsLoading(false);
      setGeneratedAudios(audios => audios.map(a => ({ ...a, isLoading: false })));
    }
  }, [contentType, prompt, characters, textLanguage, audioLanguage]);

  const handleTranslateText = useCallback(async (newLanguage: string) => {
    if (!baseEnglishText || !newLanguage.trim()) return;
    setIsTranslatingText(true);
    setError(null);
    try {
      const translatedText = await translateText(baseEnglishText, newLanguage);
      setDisplayText(translatedText);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to translate text.');
    } finally {
      setIsTranslatingText(false);
    }
  }, [baseEnglishText]);

  const handleGenerateNewAudio = useCallback(async (newLanguage: string) => {
    if (!baseEnglishText || !newLanguage.trim()) return;
    
    // Prevent duplicate generation if already present or loading
    if (generatedAudios.some(a => a.language.toLowerCase() === newLanguage.toLowerCase())) {
        return;
    }

    setError(null);
    setGeneratedAudios(prev => [...prev, { language: newLanguage, url: null, isLoading: true }]);
    
    try {
      const textForAudio = await translateText(baseEnglishText, newLanguage);
      const audioBlob = await generateAudio(textForAudio, contentType, newLanguage);
      const url = URL.createObjectURL(audioBlob);

      setGeneratedAudios(prev => prev.map(audio => 
        audio.language === newLanguage ? { ...audio, url, isLoading: false } : audio
      ));
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : `Failed to generate audio for ${newLanguage}.`);
      // Remove the failed/loading entry
      setGeneratedAudios(prev => prev.filter(a => a.language !== newLanguage));
    }
  }, [baseEnglishText, contentType, generatedAudios]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-slate-900 to-black flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 bg-slate-900/50 backdrop-blur-sm rounded-2xl shadow-2xl ring-1 ring-white/10 p-6 md:p-8">
          <Controls
            contentType={contentType}
            setContentType={setContentType}
            prompt={prompt}
            setPrompt={setPrompt}
            characters={characters}
            setCharacters={setCharacters}
            textLanguage={textLanguage}
            setTextLanguage={setTextLanguage}
            audioLanguage={audioLanguage}
            setAudioLanguage={setAudioLanguage}
            onGenerate={handleGenerate}
            isLoading={isLoading || generatedAudios.some(a => a.isLoading)}
          />
          
          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-500 text-red-300 rounded-lg text-center">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}

          {isLoading && <Loader message="Crafting your content... this might take a moment." />}

          {displayText && (
            <ResultDisplay
              text={displayText}
              audios={generatedAudios}
              contentType={contentType}
              onTranslateText={handleTranslateText}
              onGenerateNewAudio={handleGenerateNewAudio}
              isTranslatingText={isTranslatingText}
            />
          )}
        </main>
        <footer className="text-center text-xs text-gray-500 mt-8">
          <p>Powered by Gemini. Audio generation is an experimental feature.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
