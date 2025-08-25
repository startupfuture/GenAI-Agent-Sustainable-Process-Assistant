
import React from 'react';
import { Source } from '../types';
import LoadingSpinner from './LoadingSpinner';
import SourceLink from './SourceLink';

interface AdviceCardProps {
  title: string;
  icon: React.ReactNode;
  advice: string | null;
  sources: Source[];
  isLoading: boolean;
}

const AdviceCard: React.FC<AdviceCardProps> = ({ title, icon, advice, sources, isLoading }) => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg flex-1 min-w-[300px]">
      <div className="flex items-center mb-4">
        <span className="text-emerald-600 mr-3">{icon}</span>
        <h3 className="text-xl font-semibold text-slate-700">{title}</h3>
      </div>
      {isLoading ? (
        <div className="py-10">
          <LoadingSpinner />
        </div>
      ) : advice ? (
        <div className="text-slate-600 space-y-3 whitespace-pre-wrap text-sm leading-relaxed">
            {advice}
        </div>
      ) : (
        <p className="text-slate-500 italic">No advice generated yet. Please describe your process and click "Get Advice".</p>
      )}
      {!isLoading && sources && sources.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-200">
          <h4 className="text-md font-semibold text-slate-600 mb-2">Sources:</h4>
          <ul className="list-disc list-inside space-y-1 pl-2">
            {sources.map((source, index) => (
              <SourceLink key={index} source={source} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdviceCard;
    