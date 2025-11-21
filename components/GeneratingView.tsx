import React, { useEffect, useState, useCallback } from 'react';
import { StoryTemplate, UploadedImage, GeneratedPanel } from '../types';
import { generateComicPanel } from '../services/geminiService';

interface Props {
  template: StoryTemplate;
  images: UploadedImage[];
  onComplete: (panels: GeneratedPanel[]) => void;
  onError: (error: string) => void;
}

export const GeneratingView: React.FC<Props> = ({ template, images, onComplete, onError }) => {
  const [progress, setProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState('正在初始化 AI 模型...');

  const generateAllPanels = useCallback(async () => {
    try {
      const panels: GeneratedPanel[] = [];
      const totalPanels = template.panels.length;

      // We generate them one by one to show progress updates clearly, 
      // though Promise.all is faster, sequential feels more "storytelling" and avoids rate limits if strict.
      // However, for UX speed, let's do parallel chunks or all at once if quota allows.
      // Given standard limits, 4 parallel requests might hit rate limits. Let's do sequential for safety and better UX feedback.
      
      for (let i = 0; i < totalPanels; i++) {
        const panelDef = template.panels[i];
        setCurrentAction(`正在绘制第 ${i + 1} 格: ${panelDef.description}...`);
        
        const imgBase64 = await generateComicPanel(
          images[0].base64,
          images[1].base64,
          panelDef.promptSuffix
        );

        panels.push({
          id: panelDef.id,
          description: panelDef.description,
          imageUrl: imgBase64,
          loading: false
        });

        setProgress(((i + 1) / totalPanels) * 100);
      }

      setCurrentAction('即将完成...');
      setTimeout(() => {
        onComplete(panels);
      }, 1000);

    } catch (err: any) {
      onError(err.message || "生成过程中出现错误，请重试。");
    }
  }, [template, images, onComplete, onError]);

  useEffect(() => {
    generateAllPanels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 bg-indigo-100 rounded-full animate-ping opacity-75"></div>
        <div className="relative bg-white rounded-full h-32 w-32 flex items-center justify-center shadow-xl border-4 border-indigo-50">
          <span className="text-4xl animate-bounce">🎨</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-4 comic-font">AI 正在创作中</h2>
      
      <div className="w-full max-w-md bg-gray-200 rounded-full h-4 mb-4 overflow-hidden">
        <div 
          className="bg-indigo-600 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <p className="text-gray-600 font-medium animate-pulse">{currentAction}</p>
      
      <div className="mt-8 bg-yellow-50 border border-yellow-200 p-4 rounded-lg max-w-md text-sm text-yellow-800">
        <p>💡 提示：生成高质量漫画图像可能需要 1-2 分钟，请耐心等待。</p>
      </div>
    </div>
  );
};