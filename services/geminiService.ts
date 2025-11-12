import { GoogleGenAI, Modality } from '@google/genai';
import { ContentType } from '../types';
import { decode, createWavBlob } from '../utils/audio';

// IMPORTANT: Do not expose this key publicly.
// It is assumed that process.env.API_KEY is securely managed.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (contentType: ContentType, topic: string, characters: string): string => {
  switch (contentType) {
    case ContentType.Story:
      // Enhanced prompt for movie script format.
      return `Write a captivating and engaging movie script scene in English based on the theme: "${topic}". Format it like a professional screenplay. Include scene headings (e.g., INT. COFFEE SHOP - DAY), vivid action descriptions, and natural-sounding dialogue for the characters. The scene must be visually descriptive and emotionally compelling, setting a clear tone and advancing the plot. Make it feel like a real movie scene.`;
    case ContentType.Song:
      return `Write lyrics for a modern, catchy song about "${topic}". The style should appeal to a 'Gen Z' audience, with fresh, relatable themes and contemporary language. The lyrics must be well-composed and have a clear structure (e.g., verse, chorus, bridge, verse, chorus).`;
    case ContentType.Script:
      return `Write a narrative script scene. The topic of the conversation is "${topic}". The script should involve the following characters: ${characters}. The characters can be of any age from kids to adults, and any gender. The script must include character names followed by their dialogue, and brief action descriptions in parentheses. Make the dialogue feel natural and authentic.`;
    default:
      throw new Error('Invalid content type');
  }
};

export const generateContent = async (
  contentType: ContentType,
  prompt: string,
  characters: string
): Promise<string> => {
  const fullPrompt = generatePrompt(contentType, prompt, characters);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: fullPrompt,
      config: {
          temperature: 0.8,
          topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating text content:", error);
    throw new Error("Failed to generate content from Gemini.");
  }
};

export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
    if (targetLanguage.toLowerCase() === 'english') return text;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: `Translate the following English text to ${targetLanguage}. Keep the meaning and tone the same. Text: "${text}"`,
        });
        return response.text;
    } catch (error) {
        console.error(`Error translating text to ${targetLanguage}:`, error);
        throw new Error(`Failed to translate text to ${targetLanguage}.`);
    }
};

export const generateAudio = async (text: string, contentType: ContentType, language: string): Promise<Blob> => {
    let ttsPrompt = text;

    if (contentType === ContentType.Song) {
        ttsPrompt = `Recite the following song lyrics in ${language} with a rhythmic, upbeat, and cheerful tone, as if performing spoken word poetry over a beat: "${text}"`;
    } else if (contentType === ContentType.Story) {
        // Enhanced prompt for a captivating, "feel-good" audio drama experience.
        ttsPrompt = `Act as a master storyteller creating a captivating and feel-good audio drama. Narrate the following story in ${language}. Your voice should be highly expressive, with a warm and engaging tone to make the listener feel good. Use dramatic pauses and varied emotional depth to emphasize key moments. Use your vocal tone to simulate the feeling of gentle background music and subtle, pleasant sound effects, creating a rich, cinematic, and uplifting audio experience. Your performance is the entire soundscape. Story: "${text}"`;
    } else {
        ttsPrompt = `Read the following script in ${language}: "${text}"`;
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-preview-tts',
            contents: [{ parts: [{ text: ttsPrompt }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' }, // A versatile voice
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

        if (!base64Audio) {
            throw new Error("No audio data received from API.");
        }

        const audioBytes = decode(base64Audio);
        return createWavBlob(audioBytes);
    } catch (error) {
        console.error("Error generating audio:", error);
        throw new Error("Failed to generate audio from Gemini.");
    }
};