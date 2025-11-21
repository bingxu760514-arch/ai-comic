import React, { useRef } from 'react';
import { UploadedImage, StoryTemplate } from '../types';

interface Props {
  template: StoryTemplate;
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
  onNext: () => void;
  onBack: () => void;
}

export const PhotoUploader: React.FC<Props> = ({ template, images, setImages, onNext, onBack }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).slice(0, 2 - images.length);
      
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => {
             // Avoid duplicates or exceeding limit
             if (prev.length >= 2) return prev;
             const nextLabel = prev.length === 0 ? template.roleA : template.roleB;
             return [
              ...prev,
              {
                file,
                previewUrl: reader.result as string,
                base64: reader.result as string,
                label: nextLabel
              }
            ];
          });
        };
        reader.readAsDataURL(file);
      });
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
         <h2 className="text-3xl font-bold mb-2 comic-font text-gray-800">第二步：上传主角照片</h2>
         <p className="text-gray-500">请上传两张清晰的面部照片，AI 将让他/她们出演《{template.title}》。</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Slot 1: Role A */}
          <div className="relative group">
             <div className={`h-64 w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all
                ${images[0] ? 'border-indigo-500 bg-gray-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'}`}>
                
                {images[0] ? (
                  <>
                    <img src={images[0].previewUrl} alt="Upload 1" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => removeImage(0)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-1 text-sm font-bold backdrop-blur-sm">
                      {images[0].label}
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <div className="mx-auto h-12 w-12 text-gray-400 mb-2">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-500">上传 {template.roleA}</p>
                  </div>
                )}
             </div>
          </div>

          {/* Slot 2: Role B */}
          <div className="relative group">
             <div className={`h-64 w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all
                ${images[1] ? 'border-indigo-500 bg-gray-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'}`}>
                
                {images[1] ? (
                  <>
                    <img src={images[1].previewUrl} alt="Upload 2" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => removeImage(1)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-1 text-sm font-bold backdrop-blur-sm">
                      {images[1].label}
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <div className="mx-auto h-12 w-12 text-gray-400 mb-2">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-500">上传 {template.roleB}</p>
                  </div>
                )}
             </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-4">
          {images.length < 2 && (
            <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-full transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              选择照片 ({images.length}/2)
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange} 
                className="hidden" 
                ref={fileInputRef}
                multiple
              />
            </label>
          )}
          
          <div className="flex gap-4 mt-4 w-full border-t border-gray-100 pt-6 justify-between">
            <button 
              onClick={onBack}
              className="text-gray-500 hover:text-gray-800 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              返回上一步
            </button>
            <button 
              onClick={onNext}
              disabled={images.length < 2}
              className={`px-8 py-3 rounded-full font-bold shadow-lg text-white transition-all transform
                ${images.length === 2 
                  ? 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105 hover:shadow-indigo-500/30' 
                  : 'bg-gray-300 cursor-not-allowed'}`}
            >
              开始生成漫画 ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};