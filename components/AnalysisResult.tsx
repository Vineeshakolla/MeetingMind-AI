import React from 'react';
import { AnalysisResult as IAnalysisResult } from '../types';
import ActionItemCard from './ActionItemCard';
import { ListTodo, FileText } from 'lucide-react';

interface AnalysisResultProps {
  result: IAnalysisResult | null;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
        <FileText className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-lg font-medium">Ready to analyze</p>
        <p className="text-sm">Submit a transcript to see the summary and action items.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 h-full overflow-y-auto pr-2">
      {/* Summary Section */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
          <div className="bg-indigo-100 p-1.5 rounded-md">
            <FileText className="w-5 h-5 text-indigo-600" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Executive Summary</h2>
        </div>
        <ul className="space-y-3">
          {result.summaryPoints.map((point, index) => (
            <li key={index} className="flex gap-3 text-slate-700 leading-relaxed">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs font-bold mt-0.5">
                {index + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Action Items Section */}
      <section className="bg-slate-50 rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-100 p-1.5 rounded-md">
              <ListTodo className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">Action Items</h2>
          </div>
          <span className="bg-white px-2 py-1 rounded-md text-xs font-medium text-slate-500 border border-slate-200 shadow-sm">
            {result.actionItems.length} Tasks
          </span>
        </div>
        
        {result.actionItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.actionItems.map((item, index) => (
              <ActionItemCard key={index} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500 bg-white rounded-lg border border-dashed border-slate-200">
            No specific action items detected.
          </div>
        )}
      </section>
    </div>
  );
};

export default AnalysisResult;