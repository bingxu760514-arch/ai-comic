import React from 'react';
import { GeneratedPanel, StoryTemplate } from '../types';

interface Props {
  template: StoryTemplate;
  panels: GeneratedPanel[];
  onReset: () => void;
}

export const ComicResult: React.FC<Props> = ({ template, panels, onReset }) => {
  
  const handleDownload = () => {
    // Simple print dialog for saving as PDF or user can right click images
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8 print:hidden">
        <button 
          onClick={onReset}
          className="flex items-center text-gray-600 hover:text-indigo-600 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          再画一本
        </button>
        <button 
          onClick={handleDownload}
          className="bg-indigo-600 text-white px-6 py-2 rounded-full font-bold hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30 transition-all"
        >
          保存漫画
        </button>
      </div>

      <div className="bg-white shadow-2xl rounded-sm p-8 print:shadow-none print:p-0">
        {/* Comic Header */}
        <div className="text-center mb-12 border-b-4 border-black pb-6">
          <h1 className="text-5xl font-black uppercase tracking-wider comic-font text-gray-900 mb-4 transform -rotate-1">
            {template.title}
          </h1>
          <div className="flex justify-center gap-2 text-gray-500 text-sm uppercase tracking-widest font-bold">
            <span>Vol. 1</span>
            <span>•</span>
            <span>AI Original</span>
            <span>•</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {/* Comic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black p-4">
          {panels.map((panel, index) => (
            <div key={panel.id} className="relative bg-white p-2 group">
              <div className="aspect-square w-full overflow-hidden border-2 border-black relative">
                <img 
                  src={panel.imageUrl} 
                  alt={`Panel ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Panel Number Badge */}
                <div className="absolute top-0 left-0 bg-yellow-400 border-r-2 border-b-2 border-black px-3 py-1 font-black text-lg z-10 shadow-sm">
                  0{index + 1}
                </div>
              </div>
              
              {/* Caption Area */}
              <div className="mt-2 min-h-[3rem] flex items-center justify-center p-2 border-2 border-black border-dashed bg-gray-50">
                <p className="font-bold text-center text-gray-800 comic-font text-lg leading-tight">
                  {panel.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
           <p className="text-gray-400 text-xs uppercase tracking-widest">Created with Gemini API</p>
        </div>
      </div>
    </div>
  );
};