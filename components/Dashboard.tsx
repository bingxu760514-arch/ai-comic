import React, { useRef } from 'react';
import { StoryTemplate, UploadedImage } from '../types';
import { STORY_TEMPLATES } from '../constants';

interface Props {
  selectedTemplate: StoryTemplate;
  onSelectTemplate: (template: StoryTemplate) => void;
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
  onStart: () => void;
}

export const Dashboard: React.FC<Props> = ({ 
  selectedTemplate, 
  onSelectTemplate, 
  images, 
  setImages, 
  onStart 
}) => {
  const fileInputARef = useRef<HTMLInputElement>(null);
  const fileInputBRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => {
          const newImages = [...prev];
          // Ensure array has enough slots
          if (newImages.length <= index) {
             // Fill gaps if necessary (though typically we handle 0 then 1)
             newImages[index] = {
               file,
               previewUrl: reader.result as string,
               base64: reader.result as string,
               label: index === 0 ? selectedTemplate.roleA : selectedTemplate.roleB
             };
          } else {
             newImages[index] = {
               ...newImages[index],
               file,
               previewUrl: reader.result as string,
               base64: reader.result as string,
               label: index === 0 ? selectedTemplate.roleA : selectedTemplate.roleB
             };
          }
          return newImages;
        });
      };
      reader.readAsDataURL(file);
    }
    // Reset input
    e.target.value = '';
  };

  // Helper to get image at index safely
  const getImage = (index: number) => images[index];

  const triggerUpload = (index: number) => {
    if (index === 0) fileInputARef.current?.click();
    else fileInputBRef.current?.click();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="bg-white border-4 border-black shadow-comic-lg w-full max-w-5xl transform rotate-1 md:rotate-0 transition-transform hover:rotate-0">
        
        {/* Title Section */}
        <div className="text-center pt-8 pb-2">
          <h1 className="text-6xl md:text-7xl comic-title uppercase tracking-tighter transform -skew-x-6">
            <span className="text-red-600 drop-shadow-[2px_2px_0_rgba(0,0,0,1)] text-stroke-white" style={{ textShadow: '3px 3px 0 #000' }}>AI </span>
            <span className="text-yellow-400 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" style={{ textShadow: '3px 3px 0 #000' }}>漫画家</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 md:p-10">
          
          {/* Left Column: The Cast */}
          <div>
            <h2 className="text-2xl font-black italic mb-4 border-b-4 border-black inline-block pr-4">1. 演员阵容 (THE CAST)</h2>
            <div className="border-4 border-dashed border-green-500 bg-green-50 p-6 space-y-6 relative">
              <div className="absolute top-2 right-2 text-green-600 font-bold opacity-50 text-xs tracking-widest">READY FOR ACTION</div>

              {/* Role A */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-white border-2 border-green-200 p-2 shadow-sm">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 border-2 border-black flex-shrink-0 overflow-hidden relative">
                   {getImage(0) ? (
                     <img src={getImage(0).previewUrl} alt="Role A" className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-gray-400">
                       <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                     </div>
                   )}
                </div>
                <div className="flex-grow text-center sm:text-left w-full">
                  <h3 className="font-bold text-xl comic-font text-indigo-900 mb-1">{selectedTemplate.roleA} (必须)</h3>
                  <button 
                    onClick={() => triggerUpload(0)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm px-4 py-2 border-2 border-black shadow-comic-sm transition-all active:translate-y-1 active:shadow-none uppercase"
                  >
                    {getImage(0) ? '更换照片 (REPLACE)' : '上传照片 (UPLOAD)'}
                  </button>
                  <input type="file" ref={fileInputARef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 0)} />
                </div>
                {getImage(0) && <div className="text-green-600 font-black text-xl">✓</div>}
              </div>

              {/* Role B */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-white border-2 border-green-200 p-2 shadow-sm">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 border-2 border-black flex-shrink-0 overflow-hidden relative">
                   {getImage(1) ? (
                     <img src={getImage(1).previewUrl} alt="Role B" className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-gray-400">
                       <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                     </div>
                   )}
                </div>
                <div className="flex-grow text-center sm:text-left w-full">
                  <h3 className="font-bold text-xl comic-font text-indigo-900 mb-1">{selectedTemplate.roleB} (必须)</h3>
                  <button 
                    onClick={() => triggerUpload(1)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-sm px-4 py-2 border-2 border-black shadow-comic-sm transition-all active:translate-y-1 active:shadow-none uppercase"
                  >
                    {getImage(1) ? '更换照片 (REPLACE)' : '上传照片 (UPLOAD)'}
                  </button>
                  <input type="file" ref={fileInputBRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 1)} />
                </div>
                {getImage(1) && <div className="text-green-600 font-black text-xl">✓</div>}
              </div>
            </div>
          </div>

          {/* Right Column: The Story */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-black italic mb-4 border-b-4 border-black inline-block pr-4">2. 故事设定 (THE STORY)</h2>
            <div className="border-4 border-black bg-amber-50 p-6 flex-grow flex flex-col gap-6 shadow-comic">
              
              {/* Genre Selector */}
              <div>
                <label className="block font-black text-lg mb-2 uppercase tracking-wide">剧本 (GENRE)</label>
                <div className="relative">
                  <select 
                    className="w-full appearance-none bg-white border-4 border-black px-4 py-3 pr-8 font-bold text-lg shadow-comic-sm focus:outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all comic-font"
                    value={selectedTemplate.id}
                    onChange={(e) => {
                      const t = STORY_TEMPLATES.find(t => t.id === e.target.value);
                      if (t) onSelectTemplate(t);
                    }}
                  >
                    {STORY_TEMPLATES.map(t => (
                      <option key={t.id} value={t.id}>{t.title}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black">
                    <svg className="fill-current h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
                <p className="mt-2 text-sm font-bold text-gray-500 italic">{selectedTemplate.description}</p>
              </div>

              {/* Language Selector (Static) */}
              <div>
                <label className="block font-black text-lg mb-2 uppercase tracking-wide">语言 (LANGUAGE)</label>
                <div className="relative">
                   <select className="w-full appearance-none bg-white border-4 border-black px-4 py-3 pr-8 font-bold text-lg shadow-comic-sm opacity-80 cursor-not-allowed comic-font" disabled>
                     <option>简体中文 (Chinese)</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black">
                    <svg className="fill-current h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              {/* Novel Mode */}
              <div className="mt-auto pt-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-8 h-8 border-4 border-black bg-black flex items-center justify-center shadow-comic-sm group-hover:translate-y-1 group-hover:shadow-none transition-all">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="font-black text-lg italic uppercase">小说模式 (NOVEL MODE)</span>
                </label>
                <p className="ml-11 text-xs font-bold text-gray-400">生成丰富的人物对话 (Rich Dialogue)</p>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Action */}
        <div className="p-6 md:p-10 pt-0">
          <button 
            onClick={onStart}
            disabled={!getImage(0) || !getImage(1)}
            className={`w-full py-5 text-3xl md:text-4xl font-black italic tracking-wider uppercase border-4 border-black shadow-comic transition-all duration-150
              ${(!getImage(0) || !getImage(1)) 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-red-600 text-white hover:bg-red-500 hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-y-2'}`}
          >
            START ADVENTURE!
          </button>
          <p className="text-center text-xs text-gray-400 mt-4 font-bold">
            The Prohibited Use Policy applies. Do not generate content that infringes on others' privacy rights.
          </p>
        </div>

      </div>
    </div>
  );
};