import React from 'react';
import { StoryTemplate } from '../types';
import { STORY_TEMPLATES } from '../constants';

interface Props {
  onSelect: (template: StoryTemplate) => void;
}

export const TemplateSelector: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-2 comic-font text-gray-800">第一步：选择你的故事剧本</h2>
      <p className="text-center text-gray-500 mb-10">选择一个你喜欢的风格，我们将为你定制专属漫画。</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {STORY_TEMPLATES.map((template) => (
          <div 
            key={template.id}
            onClick={() => onSelect(template)}
            className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border-2 border-transparent hover:border-indigo-500 transform hover:-translate-y-2"
          >
            <div className={`h-32 w-full bg-gradient-to-r ${template.themeColor} flex items-center justify-center`}>
              <span className="text-6xl drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                {template.coverEmoji}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-gray-900">{template.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{template.description}</p>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">包含场景</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {template.panels.slice(0, 2).map(p => (
                    <span key={p.id} className="inline-block bg-gray-100 rounded-full px-3 py-1 text-xs font-medium text-gray-600">
                      {p.description}
                    </span>
                  ))}
                  <span className="inline-block bg-gray-100 rounded-full px-3 py-1 text-xs font-medium text-gray-600">...</span>
                </div>
              </div>
              
              <div className="mt-6 flex justify-center">
                 <button className="px-6 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   选择此剧本
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};