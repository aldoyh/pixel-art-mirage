
import React, { useState, useCallback } from 'react';
import { translateAndEnhancePrompt, generatePixelArt } from './services/geminiService';
import { applyWatermark } from './utils/watermark';
import { LOGO_DATA_URL } from './constants';
import { Logo } from './components/Logo';
import { LoadingSpinner, ErrorIcon, ImageIcon } from './components/Icons';
import AnimatedBackground from './components/AnimatedBackground';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to generate an image.');
      return;
    }
    if (!process.env.API_KEY) {
      setError('API key is not configured. Please set the API_KEY environment variable.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      // Step 1: Translate and enhance the prompt
      const enhancedPrompt = await translateAndEnhancePrompt(prompt);
      
      // Step 2: Generate the image
      const base64ImageBytes = await generatePixelArt(enhancedPrompt);
      const rawImageDataUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

      // Step 3: Apply watermark
      const watermarkedImage = await applyWatermark(rawImageDataUrl, LOGO_DATA_URL);
      setGeneratedImage(watermarkedImage);

    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate image. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <>
      <AnimatedBackground />
      <div className="min-h-screen text-white flex flex-col items-center p-4 sm:p-8 font-sans relative">
        <header className="w-full max-w-3xl flex flex-col items-center mb-8">
          <Logo />
          <h1 className="text-4xl sm:text-5xl font-bold text-center mt-4 tracking-tight" style={{fontFamily: "'Cairo', sans-serif"}}>صانع فن البكسل</h1>
          <p className="text-slate-400 mt-2 text-center">Generate Middle Eastern-inspired pixel art with an Arabic flair.</p>
        </header>

        <main className="w-full max-w-xl">
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-2xl border border-slate-700 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A lone knight in the desert"
                className="flex-grow bg-slate-900 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-red-500 focus:outline-none transition-all duration-300"
                disabled={isLoading}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleGenerate()}
                aria-label="Image generation prompt"
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading || !prompt.trim()}
                className="bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                aria-live="polite"
              >
                {isLoading && <LoadingSpinner />}
                <span>{isLoading ? 'Generating...' : 'Generate'}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 w-full p-4 bg-slate-800/50 border border-slate-700 rounded-2xl aspect-square flex items-center justify-center backdrop-blur-sm">
            {isLoading ? (
              <div className="flex flex-col items-center text-slate-400" role="status">
                <LoadingSpinner className="w-12 h-12" />
                <p className="mt-4 text-lg">Conjuring your masterpiece...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center text-red-400 text-center" role="alert">
                <ErrorIcon className="w-12 h-12" />
                <p className="mt-4 font-semibold">Generation Failed</p>
                <p className="text-sm text-slate-400 max-w-md">{error}</p>
              </div>
            ) : generatedImage ? (
              <img 
                src={generatedImage} 
                alt="Generated pixel art" 
                className="rounded-lg shadow-lg object-contain w-full h-full"
              />
            ) : (
              <div className="flex flex-col items-center text-slate-500">
                <ImageIcon className="w-16 h-16" />
                <p className="mt-4 text-lg text-center">Your generated art will appear here</p>
              </div>
            )}
          </div>
        </main>

        <footer className="w-full max-w-3xl mt-16 py-6 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={LOGO_DATA_URL} alt="" className="w-10 h-10 rounded-md"/>
            <div className="text-sm">
              <p className="font-bold text-white" style={{fontFamily: "'Cairo', sans-serif"}}>إذاعة البحرين</p>
              <p className="text-slate-400">Pixel Art Generator</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Powered by <a href="https://deepmind.google/technologies/gemini/" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">Google Gemini</a>
          </p>
        </footer>
      </div>
    </>
  );
};

export default App;