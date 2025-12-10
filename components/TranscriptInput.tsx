import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface TranscriptInputProps {
  onAnalyze: (transcript: string) => void;
  isLoading: boolean;
}

const TranscriptInput: React.FC<TranscriptInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleSample = () => {
    const sample = `John: Alright everyone, let's get started. We need to finalize the Q3 marketing report by Friday.
Sarah: I can handle the data visualization section, but I'll need the raw numbers from Mike.
Mike: Sure, I'll send those over by tomorrow morning. Also, are we still meeting with the client on Thursday?
John: Yes, that's confirmed for 2 PM. Can someone prepare the slide deck?
Sarah: I'm swamped with the report.
Mike: I'll take care of the deck, but it might be a rough draft.
John: That works. Just make sure the budget numbers are accurate. This is high priority.`;
    setText(sample);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-800">Raw Transcript</h2>
        <button 
          type="button"
          onClick={handleSample}
          className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          disabled={isLoading}
        >
          Insert Sample
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <textarea
          className="w-full flex-1 p-4 rounded-lg border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none text-slate-700 placeholder:text-slate-400 font-mono text-sm leading-relaxed mb-4 min-h-[300px]"
          placeholder="Paste your meeting transcript here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
        />
        
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className={`
            w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-white font-medium transition-all
            ${isLoading || !text.trim() 
              ? 'bg-slate-300 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200'
            }
          `}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Analyze Transcript
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default TranscriptInput;