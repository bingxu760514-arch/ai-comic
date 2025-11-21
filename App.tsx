import React, { useState } from 'react';
import { AppStep, StoryTemplate, UploadedImage, GeneratedPanel } from './types';
import { STORY_TEMPLATES } from './constants';
import { Dashboard } from './components/Dashboard';
import { GeneratingView } from './components/GeneratingView';
import { ComicResult } from './components/ComicResult';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.DASHBOARD);
  // Default to the first template (Romeo & Juliet)
  const [selectedTemplate, setSelectedTemplate] = useState<StoryTemplate>(STORY_TEMPLATES[0]);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [generatedPanels, setGeneratedPanels] = useState<GeneratedPanel[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleStartGeneration = () => {
    setStep(AppStep.GENERATING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerationComplete = (panels: GeneratedPanel[]) => {
    setGeneratedPanels(panels);
    setStep(AppStep.RESULT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setStep(AppStep.DASHBOARD);
    setUploadedImages([]);
    setGeneratedPanels([]);
    setError(null);
  };

  const handleError = (msg: string) => {
    setError(msg);
    setStep(AppStep.DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* No header on Dashboard step to match the immersive comic feel */}
      {step !== AppStep.DASHBOARD && (
        <header className="bg-white border-b-4 border-black sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center cursor-pointer" onClick={handleReset}>
                <h1 className="text-2xl font-black italic tracking-tight text-gray-900 comic-title">
                  <span className="text-red-600">AI</span> <span className="text-yellow-500 text-stroke">漫画家</span>
                </h1>
              </div>
            </div>
          </div>
        </header>
      )}

      <main className="flex-grow relative">
        {error && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-lg px-4">
            <div className="bg-red-100 border-4 border-red-600 p-4 shadow-comic">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-black text-red-800">ERROR</h3>
                  <p className="text-sm font-bold text-red-700">{error}</p>
                </div>
                <div className="ml-auto pl-3">
                   <button onClick={() => setError(null)} className="text-red-600 font-black hover:text-red-800 text-xl">X</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === AppStep.DASHBOARD && (
          <Dashboard 
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
            images={uploadedImages}
            setImages={setUploadedImages}
            onStart={handleStartGeneration}
          />
        )}

        {step === AppStep.GENERATING && (
          <div className="bg-white min-h-screen">
             <GeneratingView 
              template={selectedTemplate} 
              images={uploadedImages}
              onComplete={handleGenerationComplete}
              onError={handleError}
            />
          </div>
        )}

        {step === AppStep.RESULT && (
           <div className="bg-white min-h-screen">
            <ComicResult 
              template={selectedTemplate} 
              panels={generatedPanels}
              onReset={handleReset}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;